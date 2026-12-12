// autopartout — page behaviour only.
// All visible text is static HTML: French at /, Arabic at /ar/, English at /en/.
// This file does not inject copy, does not rewrite <title>/<meta>/<html lang>, and never picks a language
// for the visitor. Language links are plain <a href> and work without JavaScript.

// WhatsApp number in international format, digits only (e.g. "212600000000").
// While it is empty, every capture button falls back to a mailto: link to support@autopartout.ma.
// Once it is set, the same buttons open WhatsApp (wa.me) with a short prefilled message.
const WHATSAPP_NUMBER = '';

// Store signup form (the "Inscrire mon magasin" dialog).
// FORM_ENDPOINT: Supabase REST URL of the insert-only `store_signups` table (anon may INSERT, never SELECT).
// If it is empty, or the request fails, the form shows the localized error message.
// FORM_API_KEY: the project's public publishable key (safe to expose), sent as `apikey` + `Authorization: Bearer`.
const FORM_ENDPOINT = 'https://jwwtpaspzttmpwgleinr.supabase.co/rest/v1/store_signups';
const FORM_API_KEY = 'sb_publishable_hfhD-yivf_cD8CtnXcqjuA_u3b3ga9G';

// Google Play listing of the autopartout app. The URL is not known yet: leave this empty until it is.
// While it is empty, the Google Play badge in the hero stays hidden and the form's error shows no Play link.
// Once it is set (full https://play.google.com/... URL), the badge appears and links there, and a failed
// form submit offers the same link. Links open the listing in the page language (&hl=fr, &hl=ar or &hl=en).
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.autopartout.app';

function playStoreHref() {
  const url = String(PLAY_STORE_URL || '').trim();
  if (!url) return '';
  const lang = document.documentElement.lang;
  if (!/^https:\/\/play\.google\.com\//.test(url) || !['fr', 'ar', 'en'].includes(lang) || /[?&]hl=/.test(url)) return url;
  return url + (url.includes('?') ? '&' : '?') + 'hl=' + lang;
}

const KEYS = { lang: 'autopartout_lang', dismissed: 'autopartout_lang_hint_dismissed' };

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // storage can be blocked
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // the choice then lasts for this page only
  }
}

/* ---------- theme (system setting by default; a choice made with the toggle is remembered;
   an inline snippet in <head> applies it before paint) ---------- */
(function followSystemTheme() {
  const system = matchMedia('(prefers-color-scheme: light)');
  system.addEventListener('change', () => {
    const saved = read('autopartout_theme');
    if (saved !== 'light' && saved !== 'dark') document.documentElement.dataset.theme = system.matches ? 'light' : 'dark';
  });
})();
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  write('autopartout_theme', theme);
}
document.getElementById('themeToggle').addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

/* ---------- language menu: open/close only; items are real links ---------- */
const langBox = document.querySelector('.lang');
const langToggle = document.getElementById('langToggle');
const mobileNav = document.getElementById('mobileNav');
const menuBtn = document.getElementById('menuBtn');

function setLangMenu(open) {
  langBox.classList.toggle('open', open);
  langToggle.setAttribute('aria-expanded', String(open));
}
function setMenu(open) {
  mobileNav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}

langToggle.addEventListener('click', (event) => {
  event.stopPropagation();
  setMenu(false);
  setLangMenu(!langBox.classList.contains('open'));
});
// Remember an explicit choice (used only to hide the suggestion banner below). Navigation is the link itself.
document.getElementById('langMenu').addEventListener('click', (event) => {
  const link = event.target.closest('a[data-lang]');
  if (link) write(KEYS.lang, link.dataset.lang);
});
document.querySelectorAll('.footer-langs a').forEach((link) => {
  link.addEventListener('click', () => write(KEYS.lang, link.getAttribute('hreflang')));
});
document.addEventListener('click', () => setLangMenu(false));

/* ---------- mobile menu ---------- */
menuBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  setLangMenu(false);
  setMenu(!mobileNav.classList.contains('open'));
});
mobileNav.addEventListener('click', (event) => {
  event.stopPropagation();
  if (event.target.tagName === 'A') setMenu(false);
});
document.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenu(false);
    setLangMenu(false);
  }
});

/* ---------- FAQ accordion (answers are in the HTML, the accordion only shows/hides them) ---------- */
document.querySelectorAll('.faq-item button').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ---------- capture buttons: WhatsApp when WHATSAPP_NUMBER is set, otherwise the mailto: already in the HTML ----------
   Each .js-cta carries its mailto: href and a data-wa-text (the WhatsApp message in the page language), so the
   page works without JavaScript and no copy lives in this file. */
(function setupCapture() {
  const number = String(WHATSAPP_NUMBER).replace(/\D/g, '');
  const wa = Boolean(number);
  // Only the buyer CTAs go to WhatsApp; the store CTAs open the signup form (their mailto: href is the no-JS fallback).
  document.querySelectorAll('.js-cta[data-cta="buyer"]').forEach((link) => {
    if (wa) {
      link.href = `https://wa.me/${number}?text=${encodeURIComponent(link.dataset.waText || '')}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.dataset.mode = 'wa';
    } else {
      delete link.dataset.mode;
    }
  });
  // The Darija lines go with the WhatsApp button, so they only show when it does.
  document.querySelectorAll('.js-darija').forEach((el) => {
    el.hidden = !wa;
  });
})();

/* ---------- language SUGGESTION (never a redirect) ----------
   If the browser says Arabic while the page is French (or the reverse), show a small dismissible
   banner with a normal link. No automatic redirect: Googlebot, shared links and people who chose a
   language on purpose must always get the URL they asked for. */
(function suggestLanguage() {
  if (read(KEYS.lang) || read(KEYS.dismissed)) return;
  const pageLang = document.documentElement.lang;
  const browser = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
  const target = [...document.querySelectorAll('#langMenu a[data-lang]')].find(
    (a) => browser.startsWith(a.getAttribute('hreflang')) && a.getAttribute('hreflang') !== pageLang,
  );
  if (!target) return;
  // Short, neutral text in the language being suggested.
  const text = { ar: 'هل تفضل قراءة هذه الصفحة بالعربية؟', fr: 'Voir cette page en français ?', en: 'View this page in English?' }[target.getAttribute('hreflang')];
  if (!text) return;

  const bar = document.createElement('div');
  bar.className = 'lang-suggest';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Language');
  bar.lang = target.getAttribute('hreflang');
  bar.dir = target.getAttribute('hreflang') === 'ar' ? 'rtl' : 'ltr';

  const link = document.createElement('a');
  link.href = target.getAttribute('href');
  link.hreflang = target.getAttribute('hreflang');
  link.textContent = text;
  link.addEventListener('click', () => write(KEYS.lang, target.dataset.lang));

  const close = document.createElement('button');
  close.type = 'button';
  close.setAttribute('aria-label', 'OK');
  close.textContent = '×';
  close.addEventListener('click', () => {
    write(KEYS.dismissed, '1');
    bar.remove();
  });

  bar.append(link, close);
  document.body.append(bar);
})();

/* ---------- store signup form (dialog) ---------- */
(function setupSignup() {
  const dialog = document.getElementById('signupDialog');
  const form = document.getElementById('signupForm');
  if (!dialog || !form || typeof dialog.showModal !== 'function') return; // old browsers keep the mailto: link
  const msgs = JSON.parse(document.getElementById('signupMsgs').textContent);
  const errBox = form.querySelector('[data-error]');
  const ok = form.querySelector('[data-ok]');
  const submit = form.querySelector('.su-submit');
  const submitLabel = submit.textContent;
  const endpoint = String(FORM_ENDPOINT || '').trim();
  let openedAt = 0;
  let opener = null;

  function reset() {
    form.reset();
    form.querySelectorAll('.su-err').forEach((e) => { e.hidden = true; e.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach((e) => e.removeAttribute('aria-invalid'));
    errBox.hidden = true;
    ok.hidden = true;
    form.classList.remove('is-done');
    submit.disabled = false;
    submit.textContent = submitLabel;
  }
  function open(trigger) {
    opener = trigger;
    reset();
    openedAt = Date.now();
    dialog.showModal();
    form.querySelector('input[name="shop_name"]').focus();
  }
  function close() {
    dialog.close();
    if (opener) opener.focus();
  }

  document.querySelectorAll('[data-cta="store"]').forEach((a) => {
    a.addEventListener('click', (event) => {
      event.preventDefault();
      open(a);
    });
  });
  form.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close(); // click on the backdrop
  });

  function fail(input, message) {
    const err = form.querySelector(`.su-err[data-for="${input.id}"]`);
    err.textContent = message;
    err.hidden = false;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', err.id || (err.id = `${input.id}-err`));
  }
  function validate() {
    let first = null;
    const bad = (input, message) => {
      fail(input, message);
      first = first || input;
    };
    form.querySelectorAll('.su-err').forEach((e) => { e.hidden = true; });
    form.querySelectorAll('[aria-invalid]').forEach((e) => e.removeAttribute('aria-invalid'));
    ['shop_name', 'city', 'contact_name'].forEach((name) => {
      const input = form.elements[name];
      input.value = input.value.trim().replace(/\s+/g, ' ');
      if (input.value.length < 2) bad(input, msgs.req);
    });
    const phone = form.elements.phone;
    phone.value = phone.value.trim();
    const digits = phone.value.replace(/\D/g, '');
    if (!phone.value) bad(phone, msgs.req);
    else if (!/^\+?[0-9 ().-]{8,25}$/.test(phone.value) || digits.length < 8 || digits.length > 15) bad(phone, msgs.phone);
    const consent = form.elements.consent;
    if (!consent.checked) bad(consent, msgs.consent);
    if (first) first.focus();
    return !first;
  }

  function done() {
    form.classList.add('is-done');
    ok.hidden = false;
    ok.focus();
  }

  // Localized error message only; plus the Google Play link when PLAY_STORE_URL is set. No mailto.
  function showError() {
    errBox.textContent = dialog.dataset.err;
    const play = playStoreHref();
    if (play && dialog.dataset.playLabel) {
      errBox.append(' ');
      const link = document.createElement('a');
      link.href = play;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = dialog.dataset.playLabel;
      errBox.append(link);
    }
    errBox.hidden = false;
    submit.disabled = false;
    submit.textContent = submitLabel;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    errBox.hidden = true;
    if (!validate()) return;
    // Honeypot: real people never see this field. Bots get a fake "thank you" and nothing is sent.
    if (form.elements.website.value) return done();
    const data = {
      shop_name: form.elements.shop_name.value,
      city: form.elements.city.value,
      contact_name: form.elements.contact_name.value,
      phone: form.elements.phone.value,
      consent: true,
      lang: dialog.dataset.lang,
    };
    if (!endpoint) {
      showError();
      return;
    }
    submit.disabled = true;
    submit.textContent = dialog.dataset.sending;
    try {
      const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };
      let body = data;
      if (FORM_API_KEY) {
        headers.apikey = FORM_API_KEY;
        headers.Authorization = `Bearer ${FORM_API_KEY}`;
        headers.Prefer = 'return=minimal';
        // Columns of public.store_signups only (the table has no consent/lang columns).
        body = { store_name: data.shop_name, city: data.city, contact_name: data.contact_name, phone: data.phone };
      }
      const response = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify(body) });
      if (!response.ok) throw new Error(String(response.status));
      done();
    } catch {
      showError();
      submit.disabled = false;
      submit.textContent = submitLabel;
    }
  });
})();

/* ---------- Google Play badge in the hero: shown only when PLAY_STORE_URL is set ---------- */
(function setupPlayBadge() {
  const url = playStoreHref();
  document.querySelectorAll('.js-play').forEach((badge) => {
    if (url) {
      badge.href = url;
      badge.hidden = false;
    } else {
      badge.removeAttribute('href');
      badge.hidden = true;
    }
  });
})();
