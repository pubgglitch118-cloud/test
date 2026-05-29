/**
 * worker.js — Netlify Scheduled Function: the AI marketing team at work
 * ════════════════════════════════════════════════════════════════
 * Every minute, ONE pass:
 *   1) generate  : team writes campaign (Gemini) + starts Veo (NO MUSIC)
 *   2) poll Veo  : download MP4 -> Supabase Storage -> 'ready'
 *   3) publish   : due 'scheduled' items -> Instagram/Facebook (real)
 *   4) ingest    : pull new comments (IG + FB) -> inbox
 *   5) reply     : community-manager auto-replies (+ optional DM invite)
 *   6) tokens    : refresh Meta tokens nearing expiry
 *
 * Respects plan ENTITLEMENTS at every step.
 */

'use strict';

const { createClient } = require('@supabase/supabase-js');
let WS; try { WS = require('ws'); } catch {}

const team = require('./providers/marketing-team');
const gemini = require('./providers/gemini');
const videoProvider = require('./providers/video-provider');
const { publish } = require('./providers/social-publisher');
const meta = require('./providers/meta');

const BUCKET = 'content-media';
const sb = () => createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false }, realtime: { transport: WS } });

async function entitlementsFor(c, userId) {
  const { data } = await c.from('subscriptions')
    .select('plan_key,status,expires_at,plan_settings(entitlements)')
    .eq('user_id', userId).eq('status', 'approved')
    .order('created_at', { ascending: false }).limit(1).maybeSingle();
  if (!data) return null;
  if (data.expires_at && new Date(data.expires_at) < new Date()) return null;
  return data.plan_settings?.entitlements || {};
}
const briefFor = async (c, u) => (await c.from('brand_briefs').select('*').eq('user_id', u).maybeSingle()).data || {};
const channelFor = async (c, u, p) => (await c.from('channel_connections').select('*').eq('user_id', u).eq('platform', p).maybeSingle()).data || null;
const fail = (c, item, msg) => c.from('content_items').update({ status: 'failed', error_text: String(msg).slice(0, 300), updated_at: new Date().toISOString() }).eq('id', item.id);

async function tick(c) {
  await stepGenerate(c);
  await stepPollVeo(c);
  await stepPublish(c);
  await stepIngestComments(c);
  await stepReply(c);
  await stepRefreshTokens(c);
}

/* 1) team writes campaign + starts Veo */
async function stepGenerate(c) {
  const { data: items } = await c.from('content_items').select('*')
    .eq('status', 'generating').is('ai_meta->>operationName', null).limit(2);
  for (const item of (items || [])) {
    try {
      const ent = await entitlementsFor(c, item.user_id);
      if (!ent) { await fail(c, item, 'NO_ACTIVE_PLAN'); continue; }
      const brief = await briefFor(c, item.user_id);
      const lang = (brief.languages && brief.languages[0]) || 'ar';

      const campaign = await team.createCampaign({ brief, platform: item.platform, language: lang, angle: item.title || '' });
      const vid = await videoProvider.generateVideo({ campaign });

      await c.from('content_items').update({
        hook: campaign.hook, script: campaign.script, caption: campaign.caption,
        hashtags: campaign.hashtags, aspect_ratio: campaign.aspect_ratio, audio_policy: 'no_music',
        ai_provider: vid.provider,
        ai_meta: { ...vid.meta, operationName: vid.operationName || null, strategy: campaign.strategy, hooks: campaign.hooks, visual_style: campaign.visual_style },
        status: vid.status === 'pending' ? 'generating' : 'ready',
        updated_at: new Date().toISOString(),
      }).eq('id', item.id);
    } catch (e) { await fail(c, item, e.message); }
  }
}

/* 2) poll Veo, store MP4 */
async function stepPollVeo(c) {
  const { data: items } = await c.from('content_items').select('*')
    .eq('status', 'generating').not('ai_meta->>operationName', 'is', null).limit(2);
  for (const item of (items || [])) {
    try {
      const r = await videoProvider.pollVideo(item.ai_meta.operationName);
      if (!r.done) continue;
      if (!r.fileUri) { await fail(c, item, 'VEO_NO_FILE'); continue; }
      const key = process.env.GEMINI_API_KEY || process.env.AI_VIDEO_API_KEY;
      const dl = await fetch(r.fileUri + (r.fileUri.includes('?') ? '&' : '?') + 'key=' + key);
      const buf = Buffer.from(await dl.arrayBuffer());
      const path = `${item.user_id}/${item.id}.mp4`;
      await c.storage.createBucket(BUCKET, { public: true }).catch(() => {});
      await c.storage.from(BUCKET).upload(path, buf, { contentType: 'video/mp4', upsert: true });
      const { data: pub } = c.storage.from(BUCKET).getPublicUrl(path);
      await c.from('content_items').update({ status: 'ready', media_path: path, media_url: pub.publicUrl, updated_at: new Date().toISOString() }).eq('id', item.id);
      await c.from('usage_counters').upsert({ user_id: item.user_id, metric: 'ai_videos', period: new Date().toISOString().slice(0, 7), used: 1 }, { onConflict: 'user_id,metric,period' });
    } catch (e) { await fail(c, item, e.message); }
  }
}

/* 3) publish due */
async function stepPublish(c) {
  const nowIso = new Date().toISOString();
  const { data: due } = await c.from('content_items').select('*')
    .eq('status', 'scheduled').lte('scheduled_at', nowIso).limit(2);
  for (const item of (due || [])) {
    try {
      const ent = await entitlementsFor(c, item.user_id);
      if (!ent || !ent.auto_publish || !item.media_url) continue;
      await c.from('content_items').update({ status: 'publishing', updated_at: nowIso }).eq('id', item.id);
      const channel = await channelFor(c, item.user_id, item.platform);
      const res = await publish({ platform: item.platform, channel, content: item });
      if (res.soon) { await c.from('content_items').update({ status: 'ready', error_text: res.reason }).eq('id', item.id); continue; }
      await c.from('content_items').update({
        status: 'published', published_at: new Date().toISOString(),
        external_post_id: res.external_post_id, updated_at: new Date().toISOString(),
      }).eq('id', item.id);
    } catch (e) { await fail(c, item, e.message); }
  }
}

/* 4) ingest comments (IG + FB) */
async function stepIngestComments(c) {
  const { data: channels } = await c.from('channel_connections').select('*')
    .in('platform', ['instagram', 'facebook']).eq('status', 'connected').limit(15);
  for (const channel of (channels || [])) {
    try {
      const ent = await entitlementsFor(c, channel.user_id);
      if (!ent || !ent.comment_autoreply) continue;
      const comments = await meta.fetchRecentComments({ channel, limit: 10 });
      for (const cm of comments) {
        const { data: exists } = await c.from('inbox_events').select('id').eq('user_id', channel.user_id).eq('external_id', cm.id).maybeSingle();
        if (exists) continue;
        await c.from('inbox_events').insert({
          user_id: channel.user_id, platform: channel.platform, scope: 'comment',
          external_id: cm.id, author_handle: cm.username || '', message: cm.text || '', status: 'pending',
        });
      }
    } catch (e) { /* skip channel */ }
  }
}

/* 5) auto-reply */
async function stepReply(c) {
  const { data: events } = await c.from('inbox_events').select('*').eq('status', 'pending').limit(12);
  for (const ev of (events || [])) {
    try {
      const ent = await entitlementsFor(c, ev.user_id);
      const allowed = ev.scope === 'dm' ? ent?.dm_autoreply : ent?.comment_autoreply;
      if (!ent || !allowed) continue;
      const { data: rule } = await c.from('autoreply_rules').select('*')
        .eq('user_id', ev.user_id).eq('scope', ev.scope).eq('enabled', true).order('created_at').limit(1).maybeSingle();
      const brief = await briefFor(c, ev.user_id);
      const lang = (brief.languages && brief.languages[0]) || 'ar';
      const reply = await team.craftReply({ message: ev.message, rule: rule || {}, brief, language: lang, scope: ev.scope });

      const channel = await channelFor(c, ev.user_id, ev.platform);
      if (channel && ev.external_id) {
        await meta.replyToComment({ channel, commentId: ev.external_id, message: reply });
        if (rule?.move_to_dm) await meta.privateReply({ channel, commentId: ev.external_id, message: reply }).catch(() => {});
      }
      await c.from('inbox_events').update({ status: 'replied', ai_reply: reply, replied_at: new Date().toISOString() }).eq('id', ev.id);
    } catch (e) { await c.from('inbox_events').update({ status: 'failed' }).eq('id', ev.id); }
  }
}

/* 6) refresh tokens nearing expiry (< 7 days) */
async function stepRefreshTokens(c) {
  const soon = new Date(Date.now() + 7 * 86400000).toISOString();
  const { data: channels } = await c.from('channel_connections').select('*')
    .in('platform', ['instagram', 'facebook']).lt('token_expires_at', soon).limit(10);
  for (const ch of (channels || [])) {
    try {
      const r = await meta.refreshToken(ch.access_token);
      await c.from('channel_connections').update({
        access_token: r.access_token,
        token_expires_at: new Date(Date.now() + r.expires_in * 1000).toISOString(),
        updated_at: new Date().toISOString(),
      }).eq('id', ch.id);
    } catch (e) { /* skip */ }
  }
}

// Standalone runner (for `npm run worker` / app-server background)
async function tickOnce() { try { await tick(sb()); } catch (e) { console.error('[tenvora-ai] tick:', e.message); } }
function startWorker(intervalMs = 60000) {
  console.log('[tenvora-ai] Meta worker started, interval', intervalMs, 'ms');
  tickOnce();
  return setInterval(tickOnce, intervalMs);
}
module.exports = { startWorker, tick: tickOnce };
if (require.main === module) startWorker(Number(process.env.WORKER_INTERVAL_MS) || 60000);
