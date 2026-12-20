// Legal and shared pages. Loaded in <head> so the page never flashes in the other theme.
// The theme chosen on the site wins, then the one of the device.
(() => {
  // The Google Fonts sheet loads as print media and turns on here: an inline onload would break the CSP.
  const fonts = document.getElementById('gfonts');
  if (fonts) {
    const on = () => {
      fonts.media = 'all';
    };
    if (fonts.sheet) on();
    else fonts.addEventListener('load', on);
  }

  const KEY = 'autopartout_theme';
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');

  function saved() {
    try {
      const theme = localStorage.getItem(KEY);
      return theme === 'dark' || theme === 'light' ? theme : null;
    } catch {
      return null;
    }
  }

  function show() {
    root.dataset.theme = saved() ?? (system.matches ? 'dark' : 'light');
  }

  show();
  system.addEventListener('change', show);

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('themeToggle').addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem(KEY, next);
      } catch {
        // Storage can be blocked: the choice then lasts for this page only.
      }
    });
  });
})();
