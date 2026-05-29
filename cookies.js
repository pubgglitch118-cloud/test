/**
 * video-provider.js — video generation router (Veo default, NO MUSIC)
 */

'use strict';

const gemini = require('./gemini');

async function generateVideo({ campaign }) {
  const provider = process.env.AI_VIDEO_PROVIDER || 'veo';
  const prompt = campaign.video_prompt || campaign.hook || 'Marketing short. No music.';

  if (provider === 'veo') {
    const op = await gemini.generateVeoVideo({ prompt, aspectRatio: campaign.aspect_ratio || '9:16' });
    return { provider: 'veo', status: 'pending', operationName: op.operationName, meta: { prompt: op.prompt, audio_policy: 'no_music' } };
  }
  return { provider: 'none', status: 'ready', meta: { audio_policy: 'no_music', note: 'Set AI_VIDEO_PROVIDER=veo' } };
}

async function pollVideo(operationName) { return gemini.pollVeoOperation(operationName); }

module.exports = { generateVideo, pollVideo };
