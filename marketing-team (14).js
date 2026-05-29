/**
 * oauth.js — Meta OAuth (Instagram + Facebook) for the standalone server.
 *   GET /oauth/meta/start?token=<supabase_access_token>  -> Facebook login
 *   GET /oauth/meta/callback?code=...&state=...           -> save channels
 */

'use strict';

const express = require('express');
const crypto = require('crypto');
const meta = require('../ai/providers/meta');

let createClient; try { ({ createClient } = require('@supabase/supabase-js')); } catch {}
let WS; try { WS = require('ws'); } catch {}

const router = express.Router();
function publicBase() { return (process.env.PUBLIC_URL || process.env.APP_ORIGIN || 'http://localhost:3000').replace(/\/+$/, ''); }
function sign(v) { return crypto.createHmac('sha256', process.env.STATE_SECRET || process.env.META_APP_SECRET || 'tenvora').update(v).digest('hex').slice(0, 24); }
function sb() { return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false }, realtime: { transport: WS } }); }

router.get('/meta/start', async (req, res) => {
  try {
    if (!meta.hasApp()) return res.status(500).send('META app not configured.');
    const token = req.query.token || '';
    const { data, error } = await sb().auth.getUser(token);
    if (error || !data?.user) return res.status(401).send('Please sign in first.');
    const ts = Date.now().toString();
    const state = `${data.user.id}.${ts}.${sign(data.user.id + '.' + ts)}`;
    return res.redirect(meta.getAuthUrl(state, publicBase()));
  } catch (e) { return res.status(500).send('OAuth start error: ' + e.message); }
});

router.get('/meta/callback', async (req, res) => {
  const appUrl = `${publicBase()}/app/index.html`;
  try {
    const { code, state } = req.query;
    const parts = String(state || '').split('.');
    if (parts.length !== 3 || sign(parts[0] + '.' + parts[1]) !== parts[2] || Date.now() - Number(parts[1]) > 600000) {
      return res.redirect(`${appUrl}?link=error`);
    }
    const userId = parts[0];
    const accounts = await meta.exchangeCode(code, publicBase());
    const c = sb();
    let n = 0;
    for (const a of accounts) {
      await c.from('channel_connections').upsert({
        user_id: userId, platform: a.platform, account_handle: a.account_handle,
        account_name: a.account_name, account_avatar: a.account_avatar,
        external_account_id: a.external_account_id, access_token: a.access_token,
        token_expires_at: new Date(Date.now() + (a.token_expires_in || 5184000) * 1000).toISOString(),
        status: 'connected', updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id,platform' });
      n++;
    }
    return res.redirect(`${appUrl}?link=meta_ok&n=${n}`);
  } catch (e) { return res.redirect(`${appUrl}?link=error&msg=${encodeURIComponent(e.message)}`); }
});

module.exports = router;
