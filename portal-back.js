export function applySavedThemeAndLang(body, docEl, getTheme, getLang) {
  const theme = getTheme();
  const lang = getLang();
  body.classList.toggle('light', theme === 'light');
  docEl.lang = lang === 'zh' ? 'zh-CN' : lang;
  docEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
  body.setAttribute('dir', docEl.dir);
  body.classList.toggle('zh', lang === 'zh');
  return { theme, lang };
}

export function watchSavedThemeAndLang(getTheme, getLang, onChange) {
  window.addEventListener('storage', (e) => {
    if (e.key === 'tenvora_theme' || e.key === 'tenvora_lang') {
      onChange({ theme: getTheme(), lang: getLang() });
    }
  });
}
