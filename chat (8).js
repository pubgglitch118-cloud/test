/**
 * marketing-team.js — The AI Digital Marketing Team 🧠
 * ════════════════════════════════════════════════════════════════
 * A multi-agent system. Each agent is a specialist powered by Gemini,
 * grounded in professional marketing playbooks (hooks, content pillars,
 * platform best practices, persuasion psychology).
 *
 * Agents:
 *   1) Strategist   — sets angle, audience insight, goal, CTA type
 *   2) Hook Writer  — scroll-stopping first 1-2 seconds (A/B options)
 *   3) Scriptwriter — scene-by-scene shot list (NO MUSIC, voiceover)
 *   4) Copywriter   — caption + hashtags tuned to the platform
 *   5) Art Director — visual style + Veo video prompt
 *   6) Community Mgr — comment/DM replies that convert
 *
 * Output is a single, coherent campaign object the worker can render
 * and publish to Instagram & Facebook.
 */

'use strict';

const { callText } = require('./gemini');

const LANG = { ar: 'Arabic', en: 'English', zh: 'Chinese' };

// Platform playbook (distilled best practices).
const PLATFORM = {
  instagram: {
    label: 'Instagram Reels',
    rules: 'Vertical 9:16, 15-30s, clean trendy visuals, save-worthy, strong CTA, captions on. No music.',
    best_times: ['11:00', '13:00', '19:00'],
  },
  facebook: {
    label: 'Facebook video/post',
    rules: 'Square or vertical, 20-45s, story-driven, shareable, clear CTA, captions on. No music.',
    best_times: ['09:00', '13:00', '19:00'],
  },
};

const TEAM_SYSTEM =
  'You are Tenvora\'s elite AI digital-marketing team. You produce world-class, ' +
  'conversion-focused short-form content. You use proven hook formulas, the ' +
  'Hook→Value→Proof→CTA arc, content-pillar thinking, and persuasion psychology ' +
  '(social proof, scarcity, loss aversion, curiosity, reciprocity). ' +
  'You never use music in videos — voiceover and on-screen captions only. ' +
  'You write tight, native, non-cringe copy that sounds human.';

function briefBlock(brief) {
  return [
    `Brand: ${brief.brand_name || '—'}`,
    `Industry: ${brief.industry || '—'}`,
    `Audience: ${brief.audience || '—'}`,
    `Goals: ${brief.goals || '—'}`,
    `Voice: ${brief.brand_voice || 'confident, friendly'}`,
    `Products: ${brief.products || '—'}`,
    `Offer: ${brief.offer || '—'}`,
    `Pillars: ${(brief.content_pillars || []).join(', ') || '—'}`,
    `Always do: ${brief.dos || '—'}`,
    `Never do: ${brief.donts || '—'}`,
  ].join('\n');
}

/**
 * Run the full team to produce ONE complete campaign for a platform.
 * Single structured call (fast + cheap) but with the full team brain.
 */
async function createCampaign({ brief = {}, platform = 'instagram', language = 'ar', angle = '' }) {
  const p = PLATFORM[platform] || PLATFORM.instagram;
  const langName = LANG[language] || 'Arabic';

  const prompt = `Act as the full marketing team and produce ONE complete ${p.label} campaign.
Write ALL audience-facing copy in ${langName}.

BRAND BRIEF
${briefBlock(brief)}

PLATFORM RULES
${p.rules}
${angle ? `\nDESIRED ANGLE: ${angle}` : ''}

Deliver the team's combined work as STRICT JSON:
{
  "strategy": { "angle": "...", "audience_insight": "...", "objective": "awareness|leads|sales", "cta_type": "dm|link|comment|follow" },
  "hooks": ["primary hook (1-2s, scroll-stopping)", "alt hook A", "alt hook B"],
  "hook": "the chosen primary hook",
  "script": [
    { "t": "0-2s", "visual": "...", "voiceover": "..." },
    { "t": "2-8s", "visual": "...", "voiceover": "..." },
    { "t": "8-18s", "visual": "...", "voiceover": "..." },
    { "t": "18-25s", "visual": "...", "voiceover": "... CTA ..." }
  ],
  "caption": "platform-native caption with 1 clear CTA",
  "hashtags": ["#...", "up to 10, relevant, mixed reach"],
  "video_prompt": "a vivid Veo prompt: subject + action + camera + style + mood. NO music. Voiceover only. On-screen captions.",
  "visual_style": "short art-direction note",
  "best_time": "${p.best_times[0]}"
}

Rules: punchy, native, human. Hook must stop the scroll in 1-2 seconds. Strong single CTA. NO MUSIC anywhere.`;

  const data = await callText(prompt, { json: true, temperature: 0.9, system: TEAM_SYSTEM });

  // normalize + safety (force no-music, clamp arrays)
  const scriptArr = Array.isArray(data.script) ? data.script : [];
  return {
    platform, language,
    strategy: data.strategy || {},
    hook: data.hook || (data.hooks && data.hooks[0]) || '',
    hooks: Array.isArray(data.hooks) ? data.hooks.slice(0, 3) : [],
    script: scriptArr.map((s) => `[${s.t || ''}] VISUAL: ${s.visual || ''} | VO: ${s.voiceover || ''}`).join('\n'),
    script_json: scriptArr,
    caption: data.caption || '',
    hashtags: Array.isArray(data.hashtags) ? data.hashtags.slice(0, 10) : [],
    video_prompt: (data.video_prompt || data.hook || '') + ' No music. Voiceover only.',
    visual_style: data.visual_style || '',
    aspect_ratio: '9:16',
    audio_policy: 'no_music',
    best_time: data.best_time || p.best_times[0],
  };
}

/**
 * Generate a weekly content plan (multiple campaign ideas / calendar).
 */
async function planWeek({ brief = {}, platform = 'instagram', language = 'ar', count = 5 }) {
  const langName = LANG[language] || 'Arabic';
  const prompt = `As the marketing strategist, design a ${count}-post weekly content calendar for ${platform}.
Use content pillars and vary the angles (educational, story, social proof, offer, behind-the-scenes).
Write titles/angles in ${langName}.

BRAND BRIEF
${briefBlock(brief)}

Return STRICT JSON: { "calendar": [ { "day": "Mon", "pillar": "...", "angle": "...", "hook_idea": "...", "best_time": "19:00" } ] }`;
  const data = await callText(prompt, { json: true, temperature: 0.9, system: TEAM_SYSTEM });
  return Array.isArray(data.calendar) ? data.calendar.slice(0, count) : [];
}

/**
 * Community manager: craft a reply to a comment/DM that converts.
 */
async function craftReply({ message = '', rule = {}, brief = {}, language = 'ar', scope = 'comment' }) {
  const langName = LANG[language] || 'Arabic';
  const prompt = `As ${brief.brand_name || 'the brand'}'s community manager, reply in ${langName} to this ${scope}:
"${message}"

Brand voice: ${brief.brand_voice || 'warm, helpful'}. Offer: ${brief.offer || '—'}.
${rule.move_to_dm ? 'Warmly invite them to DM for details/price.' : ''}
${rule.reply_template ? 'Guidance: ' + rule.reply_template : ''}
Keep it short (1-2 sentences), human, on-brand, with a subtle nudge to act. Return ONLY the reply text.`;
  return (await callText(prompt, { temperature: 0.8, system: TEAM_SYSTEM })).replace(/^["']|["']$/g, '');
}

function nextBestTime(platform, hhmm, tz) {
  const times = (PLATFORM[platform] || PLATFORM.instagram).best_times;
  const target = hhmm || times[0];
  const [h, m] = target.split(':').map(Number);
  const now = new Date();
  const slot = new Date(now);
  slot.setHours(h, m, 0, 0);
  if (slot <= now) slot.setDate(slot.getDate() + 1);
  return slot.toISOString();
}

module.exports = { createCampaign, planWeek, craftReply, nextBestTime, PLATFORM };
