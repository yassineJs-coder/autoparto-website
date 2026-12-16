// Changelog pages: language menu open/close (items are real links) and remembering an explicit language choice.
(() => {
  const langBox = document.querySelector('.lang');
  const langToggle = document.getElementById('langToggle');
  if (!langBox || !langToggle) return;
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const setOpen = (open) => {
    langBox.classList.toggle('open', open);
    langToggle.setAttribute('aria-expanded', String(open));
  };
  langToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    setOpen(!langBox.classList.contains('open'));
  });
  document.getElementById('langMenu').addEventListener('click', (event) => {
    const link = event.target.closest('a[data-lang]');
    if (link) write('autopartout_lang', link.dataset.lang);
  });
  document.querySelectorAll('.footer-langs a').forEach((link) => {
    link.addEventListener('click', () => write('autopartout_lang', link.getAttribute('hreflang')));
  });
  document.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(false); });
})();
