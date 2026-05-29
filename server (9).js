/**
 * social-publisher.js — publishing router (Instagram + Facebook live)
 */

'use strict';

const meta = require('./meta');

async function publish({ platform, channel, content }) {
  if (platform === 'instagram' || platform === 'facebook') {
    if (!channel || !channel.access_token) throw new Error('CHANNEL_NOT_CONNECTED');
    return meta.publish({ channel, content });
  }
  // Other platforms are not enabled in this build.
  return { ok: false, soon: true, reason: String(platform).toUpperCase() + '_NOT_ENABLED' };
}

module.exports = { publish };
