/**
 * gemini.js — PRODUCTION Google AI engine (Gemini text + Veo video)
 * ════════════════════════════════════════════════════════════════
 * Robust wrapper: retries, JSON-mode, structured calls, and Veo
 * long-running video generation. Node 18+ global fetch.
 *
 * ⛔ NO MUSIC: all video prompts forbid music (voiceover only).
 */

'use strict';

const KEY = process.env.GEMINI_API_KEY || process.env.AI_VIDEO_API_KEY;
const TEXT_MODEL = process.env.GEMINI_TEXT_MODEL || 'gemini-2.5-flash';
const VIDEO_MODEL = process.env.GEMINI_VIDEO_MODEL || 'veo-3.0-generate-001';
const BASE = 'https://generativelanguage.googleapis.com/v1beta';

function ensureKey() { if (!KEY) throw new Error('GEMINI_API_KEY missing'); }

/* Low-level text call with retry + optional JSON mode. */
async function callText(prompt, { json = false, temperature = 0.85, system = '' } = {}) {
  ensureKey();
  const contents = [{ role: 'user', parts: [{ text: prompt }] }];
  const bodyObj = {
    contents,
    generationConfig: { temperature, ...(json ? { responseMimeType: 'application/json' } : {}) },
  };
  if (system) bodyObj.systemInstruction = { parts: [{ text: system }] };

  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(`${BASE}/models/${TEXT_MODEL}:generateContent?key=${KEY}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(bodyObj),
      });
      if (res.status === 429 || res.status >= 500) { await sleep(1500 * (attempt + 1)); continue; }
      if (!res.ok) throw new Error('Gemini ' + res.status + ': ' + (await res.text()).slice(0, 200));
      const data = await res.json();
      const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || (json ? '{}' : '');
      return json ? safeJson(txt) : txt.trim();
    } catch (e) { lastErr = e; await sleep(1000 * (attempt + 1)); }
  }
  throw lastErr || new Error('Gemini failed');
}

function safeJson(txt) {
  try { return JSON.parse(txt); } catch {}
  const m = txt.match(/\{[\s\S]*\}/);
  if (m) { try { return JSON.parse(m[0]); } catch {} }
  return {};
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ── VIDEO: Veo long-running generation (NO MUSIC) ── */
async function generateVeoVideo({ prompt, aspectRatio = '9:16' }) {
  ensureKey();
  const fullPrompt = `${prompt}\n\nVertical ${aspectRatio}. On-screen captions. Voiceover narration only. ABSOLUTELY NO MUSIC, no background soundtrack.`;
  const start = await fetch(`${BASE}/models/${VIDEO_MODEL}:predictLongRunning?key=${KEY}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ instances: [{ prompt: fullPrompt }], parameters: { aspectRatio, personGeneration: 'allow_adult' } }),
  });
  if (!start.ok) throw new Error('Veo start: ' + (await start.text()).slice(0, 250));
  const op = await start.json();
  return { operationName: op.name, prompt: fullPrompt, audio_policy: 'no_music' };
}

async function pollVeoOperation(operationName) {
  ensureKey();
  const res = await fetch(`${BASE}/${operationName}?key=${KEY}`);
  if (!res.ok) throw new Error('Veo poll: ' + (await res.text()).slice(0, 150));
  const data = await res.json();
  if (!data.done) return { done: false };
  const file =
    data?.response?.generateVideoResponse?.generatedSamples?.[0]?.video?.uri ||
    data?.response?.generatedSamples?.[0]?.video?.uri || null;
  return { done: true, fileUri: file };
}

module.exports = { callText, generateVeoVideo, pollVeoOperation, hasKey: () => !!KEY };
