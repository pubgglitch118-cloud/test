/**
 * meta.js — PRODUCTION Meta Graph API engine (Instagram + Facebook)
 * ════════════════════════════════════════════════════════════════
 * One OAuth flow links BOTH a Facebook Page and its connected
 * Instagram Business account. Publishing, comments, DMs, insights,
 * and automatic long-lived token refresh — all here.
 *
 * Reference: Graph API v21.0
 *   IG publish:  POST /{ig-id}/media -> poll status -> /{ig-id}/media_publish
 *   FB publish:  POST /{page-id}/photos | /videos | /feed
 *   Comments:    GET/POST /{object-id}/comments , /{comment-id}/replies
 *   Insights:    GET /{id}/insights
 */

'use strict';

const APP_ID = process.env.META_APP_ID;
const APP_SECRET = process.env.META_APP_SECRET;
const API_VERSION = process.env.META_API_VERSION || 'v21.0';
const GRAPH = `https://graph.facebook.com/${API_VERSION}`;

// Scopes cover Instagram + Facebook publishing, engagement and insights.
const SCOPES = [
  // Instagram
  'instagram_basic',
  'instagram_content_publish',
  'instagram_manage_comments',
  'instagram_manage_insights',
  'instagram_manage_messages',
  // Facebook Pages
  'pages_show_list',
  'pages_read_engagement',
  'pages_manage_posts',
  'pages_manage_engagement',
  'pages_manage_metadata',
  'pages_messaging',
  'read_insights',
  'business_management',
].join(',');

function ensureApp() {
  if (!APP_ID || !APP_SECRET) throw new Error('META_APP_ID / META_APP_SECRET missing');
}
function redirectUri(publicBase) {
  return String(publicBase).replace(/\/+$/, '') + '/oauth/meta/callback';
}

/* ── small fetch helper with clear errors + JSON ── */
async function gget(url) {
  const r = await fetch(url);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error('Meta GET: ' + (j.error?.message || r.status));
  return j;
}
async function gpost(url, body) {
  const r = await fetch(url, { method: 'POST', body });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error('Meta POST: ' + (j.error?.message || r.status));
  return j;
}

/* ════════════════ OAUTH ════════════════ */
function getAuthUrl(state, publicBase) {
  ensureApp();
  const p = new URLSearchParams({
    client_id: APP_ID,
    redirect_uri: redirectUri(publicBase),
    scope: SCOPES,
    response_type: 'code',
    state: state || '',
  });
  return `https://www.facebook.com/${API_VERSION}/dialog/oauth?${p}`;
}

/**
 * Exchange code -> long-lived user token, then enumerate every Page
 * and (if present) its connected Instagram Business account.
 * Returns an array of connectable accounts (one per platform).
 */
async function exchangeCode(code, publicBase) {
  ensureApp();
  const ruri = redirectUri(publicBase);

  // short-lived
  const short = await gget(`${GRAPH}/oauth/access_token?` + new URLSearchParams({
    client_id: APP_ID, client_secret: APP_SECRET, redirect_uri: ruri, code,
  }));
  // long-lived user token (~60 days)
  const long = await gget(`${GRAPH}/oauth/access_token?` + new URLSearchParams({
    grant_type: 'fb_exchange_token', client_id: APP_ID, client_secret: APP_SECRET,
    fb_exchange_token: short.access_token,
  }));
  const userToken = long.access_token || short.access_token;
  const expiresIn = long.expires_in || 5184000;

  // all pages + connected IG accounts (page tokens are long-lived too)
  const pages = await gget(`${GRAPH}/me/accounts?` + new URLSearchParams({
    fields: 'id,name,access_token,picture{url},instagram_business_account{id,username,name,profile_picture_url,followers_count}',
    access_token: userToken,
  }));

  const accounts = [];
  for (const page of (pages.data || [])) {
    const pageToken = page.access_token || userToken;
    // Facebook Page as a channel
    accounts.push({
      platform: 'facebook',
      external_account_id: page.id,
      account_handle: page.name,
      account_name: page.name,
      account_avatar: page.picture?.data?.url || null,
      access_token: pageToken,
      token_expires_in: expiresIn,
      meta: { page_id: page.id },
    });
    // Instagram Business account (if linked to this page)
    const ig = page.instagram_business_account;
    if (ig) {
      accounts.push({
        platform: 'instagram',
        external_account_id: ig.id,
        account_handle: ig.username ? '@' + ig.username : ig.name,
        account_name: ig.name || ig.username || 'Instagram',
        account_avatar: ig.profile_picture_url || null,
        access_token: pageToken,                 // IG publishes via the linked page token
        token_expires_in: expiresIn,
        meta: { page_id: page.id, ig_id: ig.id, followers: ig.followers_count || 0 },
      });
    }
  }
  if (!accounts.length) {
    throw new Error('No Facebook Page found. Create a Page (and link an Instagram Business account) then try again.');
  }
  return accounts;
}

/** Refresh a long-lived token (call when close to expiry). */
async function refreshToken(currentToken) {
  ensureApp();
  const r = await gget(`${GRAPH}/oauth/access_token?` + new URLSearchParams({
    grant_type: 'fb_exchange_token', client_id: APP_ID, client_secret: APP_SECRET,
    fb_exchange_token: currentToken,
  }));
  return { access_token: r.access_token, expires_in: r.expires_in || 5184000 };
}

/* ════════════════ PUBLISHING ════════════════ */
function buildCaption(content) {
  return [content.caption || content.title || '', (content.hashtags || []).join(' ')]
    .filter(Boolean).join('\n\n').trim();
}

async function publish({ channel, content }) {
  if (channel.platform === 'instagram') return publishInstagram({ channel, content });
  if (channel.platform === 'facebook') return publishFacebook({ channel, content });
  throw new Error('UNSUPPORTED_PLATFORM');
}

/* Instagram: Reels (video) or single image, with robust status polling */
async function publishInstagram({ channel, content }) {
  const igId = channel.external_account_id;
  const token = channel.access_token;
  if (!igId || !token) throw new Error('Instagram not connected.');
  const caption = buildCaption(content);

  const body = new URLSearchParams({ caption, access_token: token });
  if (content.media_url && (content.kind || 'video') === 'video') {
    body.set('media_type', 'REELS');
    body.set('video_url', content.media_url);
    body.set('share_to_feed', 'true');
  } else if (content.media_url) {
    body.set('image_url', content.media_url);
  } else {
    throw new Error('No media_url to publish.');
  }

  const created = await gpost(`${GRAPH}/${igId}/media`, body);
  const creationId = created.id;

  // poll container until ready (videos take time to transcode)
  for (let i = 0; i < 40; i++) {
    await sleep(4000);
    const st = await gget(`${GRAPH}/${creationId}?fields=status_code,status&access_token=${token}`);
    if (st.status_code === 'FINISHED') break;
    if (st.status_code === 'ERROR') throw new Error('IG processing failed: ' + (st.status || ''));
    if (i === 39) throw new Error('IG processing timed out.');
  }

  const published = await gpost(`${GRAPH}/${igId}/media_publish`,
    new URLSearchParams({ creation_id: creationId, access_token: token }));
  return { ok: true, external_post_id: published.id, permalink: await safePermalink(published.id, token) };
}

/* Facebook Page: video, photo, or text post to the feed */
async function publishFacebook({ channel, content }) {
  const pageId = channel.external_account_id;
  const token = channel.access_token;
  if (!pageId || !token) throw new Error('Facebook Page not connected.');
  const message = buildCaption(content);

  let res;
  if (content.media_url && (content.kind || 'video') === 'video') {
    res = await gpost(`${GRAPH}/${pageId}/videos`,
      new URLSearchParams({ file_url: content.media_url, description: message, access_token: token }));
  } else if (content.media_url) {
    res = await gpost(`${GRAPH}/${pageId}/photos`,
      new URLSearchParams({ url: content.media_url, caption: message, access_token: token }));
  } else {
    res = await gpost(`${GRAPH}/${pageId}/feed`,
      new URLSearchParams({ message, access_token: token }));
  }
  const postId = res.post_id || res.id;
  return { ok: true, external_post_id: postId };
}

async function safePermalink(mediaId, token) {
  try { return (await gget(`${GRAPH}/${mediaId}?fields=permalink&access_token=${token}`)).permalink || null; }
  catch { return null; }
}

/* ════════════════ ENGAGEMENT (comments) ════════════════ */
async function replyToComment({ channel, commentId, message }) {
  const token = channel.access_token;
  // IG and FB both support /{comment-id}/replies (FB) ; IG uses /{comment-id}/replies too
  return gpost(`${GRAPH}/${commentId}/replies`,
    new URLSearchParams({ message, access_token: token }));
}

/** Send a private reply / DM to a comment author (IG & FB Pages). */
async function privateReply({ channel, commentId, message }) {
  const token = channel.access_token;
  // Page-scoped private replies to a comment
  try {
    return await gpost(`${GRAPH}/${channel.external_account_id}/messages`, new URLSearchParams({
      recipient: JSON.stringify({ comment_id: commentId }),
      message: JSON.stringify({ text: message }),
      messaging_type: 'RESPONSE',
      access_token: token,
    }));
  } catch (e) { return { ok: false, error: e.message }; }
}

async function fetchRecentComments({ channel, limit = 15 }) {
  const id = channel.external_account_id;
  const token = channel.access_token;
  const out = [];
  if (channel.platform === 'instagram') {
    const media = await gget(`${GRAPH}/${id}/media?fields=id,caption&limit=5&access_token=${token}`);
    for (const post of (media.data || [])) {
      const cs = await gget(`${GRAPH}/${post.id}/comments?fields=id,text,username,timestamp&limit=${limit}&access_token=${token}`).catch(() => ({}));
      for (const cm of (cs.data || [])) out.push({ ...cm, media_id: post.id, scope: 'comment' });
    }
  } else {
    const posts = await gget(`${GRAPH}/${id}/posts?fields=id,message&limit=5&access_token=${token}`).catch(() => ({}));
    for (const post of (posts.data || [])) {
      const cs = await gget(`${GRAPH}/${post.id}/comments?fields=id,message,from,created_time&limit=${limit}&access_token=${token}`).catch(() => ({}));
      for (const cm of (cs.data || [])) out.push({ id: cm.id, text: cm.message, username: cm.from?.name, media_id: post.id, scope: 'comment' });
    }
  }
  return out;
}

/* ════════════════ INSIGHTS / ANALYTICS ════════════════ */
async function fetchInsights({ channel }) {
  const id = channel.external_account_id;
  const token = channel.access_token;
  try {
    if (channel.platform === 'instagram') {
      const acc = await gget(`${GRAPH}/${id}?fields=followers_count,media_count&access_token=${token}`);
      const ins = await gget(`${GRAPH}/${id}/insights?metric=reach,impressions&period=days_28&access_token=${token}`).catch(() => ({ data: [] }));
      return { followers: acc.followers_count || 0, posts: acc.media_count || 0, insights: ins.data || [] };
    }
    const acc = await gget(`${GRAPH}/${id}?fields=fan_count,followers_count&access_token=${token}`);
    return { followers: acc.followers_count || acc.fan_count || 0, posts: 0, insights: [] };
  } catch (e) { return { followers: 0, posts: 0, insights: [], error: e.message }; }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

module.exports = {
  getAuthUrl, exchangeCode, refreshToken,
  publish, replyToComment, privateReply, fetchRecentComments, fetchInsights,
  SCOPES, hasApp: () => !!(APP_ID && APP_SECRET),
};
