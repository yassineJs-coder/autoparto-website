// GitHub Pages serves 404.html for every unknown path, so shared links (/r/ID, /s/ID) land here.
const TEXT = {
  fr: {
    r: ['Une demande partagée avec toi', "Ouvre l'app AutoPartout pour voir cette demande."],
    s: ['Une boutique partagée avec toi', "Ouvre l'app AutoPartout pour voir cette boutique."],
    none: ['Page introuvable', "Ce lien n'existe pas ou plus."],
    open: "Ouvrir dans l'app",
    home: "Aller à l'accueil",
  },
  en: {
    r: ['A request shared with you', 'Open the AutoPartout app to see this request.'],
    s: ['A store shared with you', 'Open the AutoPartout app to see this store.'],
    none: ['Page not found', 'This link does not exist or is no longer available.'],
    open: 'Open in the app',
    home: 'Go to the home page',
  },
  ar: {
    r: ['تمت مشاركة طلب معك', 'افتح تطبيق AutoPartout لرؤية هذا الطلب.'],
    s: ['تمت مشاركة متجر معك', 'افتح تطبيق AutoPartout لرؤية هذا المتجر.'],
    none: ['الصفحة غير موجودة', 'هذا الرابط غير موجود أو لم يعد متاحاً.'],
    open: 'فتح في التطبيق',
    home: 'الصفحة الرئيسية',
  },
};
const APP_ROUTES = { r: 'request', s: 'shop' };

function shareLang() {
  let saved = null;
  try {
    saved = localStorage.getItem('autopartout_lang');
  } catch {
    // Storage can be blocked: the browser language is enough.
  }
  const asked = new URLSearchParams(location.search).get('lang');
  return [asked, saved, (navigator.language || '').slice(0, 2).toLowerCase()].find((code) => Object.hasOwn(TEXT, code ?? '')) ?? 'fr';
}

const lang = shareLang();
const text = TEXT[lang];
// Ids only: nothing else from the address reaches the app link.
const match = location.pathname.match(/^\/([rs])\/([a-z0-9]{10,64})\/?$/);
const [title, body] = text[match ? match[1] : 'none'];

document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
document.title = `${title} — AutoPartout`;
document.getElementById('shareTitle').textContent = title;
document.getElementById('shareText').textContent = body;
document.getElementById('shareHome').textContent = text.home;
if (match) {
  const open = document.getElementById('shareOpen');
  open.textContent = text.open;
  open.href = `autopartout://${APP_ROUTES[match[1]]}/${match[2]}`;
  open.hidden = false;
}
