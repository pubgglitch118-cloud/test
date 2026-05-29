/*══════════════════════════════════════════════════════════════
  Tenvora — Shared floating language switcher (for inner pages)
  Drop-in: import { mountLangSwitcher } from './portal-lang.js'
  - Renders a small floating globe button (top corner)
  - Persists choice to localStorage('tenvora_lang')
  - Applies dir/lang/font to <html> & <body>
  - Calls your page re-render callback so text updates live
══════════════════════════════════════════════════════════════*/

export const LANGS = {
  en: { label: 'English', flag: '🇺🇸', dir: 'ltr' },
  ar: { label: 'العربية', flag: '🇪🇬', dir: 'rtl' },
  zh: { label: '中文',     flag: '🇨🇳', dir: 'ltr' }
};

export function getLang() {
  const l = localStorage.getItem('tenvora_lang') || 'en';
  return LANGS[l] ? l : 'en';
}

// Apply direction / language / font to the document
export function applyDir(lang) {
  const dir = LANGS[lang]?.dir || 'ltr';
  const docEl = document.documentElement;
  docEl.setAttribute('lang', lang === 'zh' ? 'zh-CN' : lang);
  docEl.setAttribute('dir', dir);
  docEl.setAttribute('data-lang', lang);
  document.body && document.body.setAttribute('dir', dir);
  if (document.body) {
    if (lang === 'ar') document.body.style.fontFamily = "'Noto Sans Arabic','Inter',sans-serif";
    else if (lang === 'zh') document.body.style.fontFamily = "'Noto Sans SC','Inter',sans-serif";
    else document.body.style.fontFamily = "'Inter',sans-serif";
  }
}

let injected = false;
function injectStyles() {
  if (injected) return;
  injected = true;
  const css = `
  .tv-lang{position:fixed;top:14px;z-index:9999;font-family:inherit}
  html[dir="rtl"] .tv-lang{left:14px}
  html[dir="ltr"] .tv-lang{right:14px}
  .tv-lang-btn{display:flex;align-items:center;gap:6px;min-height:38px;padding:0 12px;border-radius:999px;
    border:1px solid var(--bd,rgba(255,255,255,.12));background:var(--sf,rgba(20,20,30,.7));
    backdrop-filter:blur(12px);color:var(--tx,#fff);font:inherit;font-size:13px;font-weight:600;cursor:pointer;
    box-shadow:0 4px 16px rgba(0,0,0,.18);transition:transform .2s,border-color .2s}
  .tv-lang-btn:hover{transform:translateY(-1px);border-color:var(--bh,rgba(255,255,255,.3))}
  .tv-lang-menu{position:absolute;top:calc(100% + 6px);min-width:150px;padding:6px;border-radius:14px;
    border:1px solid var(--bd,rgba(255,255,255,.12));background:var(--sf,rgba(20,20,30,.92));backdrop-filter:blur(16px);
    box-shadow:0 10px 30px rgba(0,0,0,.3);opacity:0;visibility:hidden;transform:translateY(-6px);transition:all .2s}
  html[dir="rtl"] .tv-lang-menu{left:0}
  html[dir="ltr"] .tv-lang-menu{right:0}
  .tv-lang-menu.open{opacity:1;visibility:visible;transform:translateY(0)}
  .tv-lang-item{display:flex;align-items:center;gap:8px;width:100%;padding:9px 12px;border:none;background:none;
    color:var(--tx2,#cbd5e1);font:inherit;font-size:13px;font-weight:600;cursor:pointer;border-radius:9px;text-align:start}
  .tv-lang-item:hover,.tv-lang-item.on{background:var(--gw1,rgba(99,102,241,.16));color:var(--n1,#818cf8)}`;
  const tag = document.createElement('style');
  tag.textContent = css;
  document.head.appendChild(tag);
}

/**
 * Mount the floating language switcher.
 * @param {(lang:string)=>void} onChange - called after language switches (re-render your texts here)
 */
export function mountLangSwitcher(onChange) {
  injectStyles();
  const current = getLang();
  applyDir(current);

  const wrap = document.createElement('div');
  wrap.className = 'tv-lang';
  wrap.innerHTML = `
    <button type="button" class="tv-lang-btn" aria-haspopup="true">
      <span class="tv-lang-flag">${LANGS[current].flag}</span>
      <span class="tv-lang-name">${LANGS[current].label}</span>
      <span style="font-size:9px;opacity:.7">▼</span>
    </button>
    <div class="tv-lang-menu">
      ${Object.entries(LANGS).map(([code, v]) =>
        `<button type="button" class="tv-lang-item ${code === current ? 'on' : ''}" data-lang="${code}">
           <span>${v.flag}</span><span>${v.label}</span>
         </button>`).join('')}
    </div>`;
  document.body.appendChild(wrap);

  const btn = wrap.querySelector('.tv-lang-btn');
  const menu = wrap.querySelector('.tv-lang-menu');
  btn.addEventListener('click', (e) => { e.stopPropagation(); menu.classList.toggle('open'); });
  document.addEventListener('click', () => menu.classList.remove('open'));

  wrap.querySelectorAll('.tv-lang-item').forEach((item) => {
    item.addEventListener('click', () => {
      const lang = item.dataset.lang;
      localStorage.setItem('tenvora_lang', lang);
      applyDir(lang);
      // update widget visuals
      wrap.querySelector('.tv-lang-flag').textContent = LANGS[lang].flag;
      wrap.querySelector('.tv-lang-name').textContent = LANGS[lang].label;
      wrap.querySelectorAll('.tv-lang-item').forEach((i) => i.classList.toggle('on', i.dataset.lang === lang));
      menu.classList.remove('open');
      try { onChange && onChange(lang); } catch (e) { console.warn('lang onChange:', e); }
    });
  });

  return wrap;
}
