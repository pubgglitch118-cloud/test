/*══════════════════════════════════════════════════════════════
  Tenvora — Shared "Back" button (goes to the LOGICAL previous page)
  Drop-in: import { mountBackButton } from './portal-back.js'
  - Renders a polished floating back chip (top corner, RTL-aware)
  - Always navigates to a defined previous page (NOT a history step)
══════════════════════════════════════════════════════════════*/

let injected = false;
function injectStyles() {
  if (injected) return;
  injected = true;
  const css = `
  .tv-back{position:fixed;top:14px;z-index:9998;font-family:inherit}
  html[dir="rtl"] .tv-back{right:14px}
  html[dir="ltr"] .tv-back{left:14px}
  .tv-back-btn{display:inline-flex;align-items:center;gap:7px;min-height:38px;padding:0 14px;border-radius:999px;
    border:1px solid var(--bd,rgba(255,255,255,.12));background:var(--sf,rgba(20,20,30,.7));
    backdrop-filter:blur(12px);color:var(--tx,#fff);font:inherit;font-size:13px;font-weight:600;cursor:pointer;
    box-shadow:0 4px 16px rgba(0,0,0,.18);transition:transform .2s,border-color .2s,background .2s;text-decoration:none}
  .tv-back-btn:hover{transform:translateY(-1px);border-color:var(--bh,rgba(255,255,255,.3));background:var(--gw1,rgba(99,102,241,.12))}
  .tv-back-btn svg{width:15px;height:15px;flex:none}
  html[dir="rtl"] .tv-back-btn svg{transform:scaleX(-1)}`;
  const tag = document.createElement('style');
  tag.textContent = css;
  document.head.appendChild(tag);
}

const LABELS = { en: 'Back', ar: 'رجوع', zh: '返回' };

function currentLang() {
  const l = (typeof localStorage !== 'undefined' && localStorage.getItem('tenvora_lang')) || 'en';
  return LABELS[l] ? l : 'en';
}

/**
 * Mount the floating back button.
 * @param {object} [opts]
 * @param {string} [opts.fallback] - The LOGICAL previous page to go to (always used).
 * @param {function} [opts.onBack] - custom handler; if it returns false, navigation is skipped.
 */
export function mountBackButton(opts = {}) {
  injectStyles();

  // The defined previous page. Auto-detect a sensible one if not provided.
  let target = opts.fallback;
  if (!target) {
    const depth = (location.pathname.replace(/\/+$/, '').split('/').length - 2);
    target = (depth > 0 ? '../'.repeat(depth) : '') + 'index.html';
  }

  const wrap = document.createElement('div');
  wrap.className = 'tv-back';
  wrap.innerHTML = `
    <a href="${target}" class="tv-back-btn" role="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      <span class="tv-back-label">${LABELS[currentLang()]}</span>
    </a>`;
  document.body.appendChild(wrap);

  const goBack = (e) => {
    if (e) e.preventDefault();
    if (opts.onBack && opts.onBack() === false) return;
    // Always go to the defined logical previous page.
    location.href = target;
  };

  wrap.querySelector('.tv-back-btn').addEventListener('click', goBack);
  // ESC also goes to the previous page
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') goBack(); });

  // keep label in sync if language changes elsewhere
  window.addEventListener('tenvora:langchange', () => {
    const el = wrap.querySelector('.tv-back-label');
    if (el) el.textContent = LABELS[currentLang()];
  });

  return wrap;
}
