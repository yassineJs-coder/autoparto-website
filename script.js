// Empty until the app is public on that store: the button then shows as "coming soon".
const STORE_URLS = {
  ios: '',
  android: '',
};

const COPY = {
  en: {
    'nav.how': 'How it works',
    'nav.roles': 'Buyers & sellers',
    'nav.features': 'Features',
    'nav.faq': 'FAQ',
    'nav.cta': 'Coming soon',
    'hero.kicker': 'New · used · rare',
    'hero.title': 'Find any part. Anywhere. Fast.',
    'hero.t1': 'Find any part.',
    'hero.t2': 'Anywhere',
    'hero.t3': 'Fast.',
    'hero.lead': 'AutoPartout connects buyers and sellers of vehicle parts in Morocco. New, used, rare — all in one place.',
    'hero.cta': 'Coming soon',
    'hero.secondary': 'How it works →',
    'hero.note': 'Coming soon to Android and iPhone.',
    'stats.s1v': 'Morocco',
    'stats.s1l': 'Marketplace',
    'stats.s2l': 'Live requests',
    'stats.s3l': 'For buyers',
    'ticker.c1': 'Photos on the request',
    'ticker.c2': 'Chat on the offer',
    'ticker.c3': 'Dual confirmation',
    'ticker.c4': 'Car · Truck · Moto · E-scooter',
    'ticker.c5': 'Pickup or delivery',
    'ticker.c6': 'Part paid outside the app',
    'store.iosTop': 'Coming soon to',
    'store.iosName': 'App Store',
    'store.androidTop': 'Coming soon to',
    'store.androidName': 'Google Play',
    'mock.search': 'Search requests...',
    'mock.part1': 'Brake pads',
    'mock.part2': 'Side mirror',
    'mock.awaiting': 'Awaiting sellers',
    'mock.offers': 'Sellers following',
    'mock.create': 'New request',
    'mock.continue': 'Continue',
    'how.eyebrow': 'The flow',
    'how.title': 'From request to handshake',
    'how.lead': 'You do not pay for the part in the app. AutoPartout helps you agree, then both sides confirm.',
    'how.s1t': 'Post a request',
    'how.s1d': 'Choose the vehicle, describe the part, add photos.',
    'how.s2t': 'Get offers',
    'how.s2d': 'Sellers send a price, condition, and delivery option.',
    'how.s3t': 'Chat on the offer',
    'how.s3d': 'Every conversation stays tied to that offer.',
    'how.s4t': 'Both confirm',
    'how.s4d': 'Buyer confirms receipt. Seller confirms payment. Then it is done.',
    'vehicles.eyebrow': 'Coverage',
    'vehicles.title': 'Built for these vehicles',
    'vehicles.lead': 'Same four categories as in the app.',
    'vehicles.car': 'Car',
    'vehicles.truck': 'Truck',
    'vehicles.moto': 'Motorcycle',
    'vehicles.escooter': 'E-scooter',
    'roles.eyebrow': 'Two sides',
    'roles.title': 'Buyers ask. Sellers answer.',
    'roles.lead': 'You pick buyer or seller once, then the app stays in that mode.',
    'roles.buyerTag': 'For buyers',
    'roles.buyerTitle': 'Skip the shop-hopping',
    'roles.buyerLead': 'You need a part. You do not hunt shop by shop.',
    'roles.b1': 'Create a request in a few steps',
    'roles.b2': 'Compare offers, then accept one',
    'roles.b3': 'Track the request until both confirm',
    'roles.sellerTag': 'For sellers',
    'roles.sellerTitle': 'Find new customers',
    'roles.sellerLead': 'Your store answers requests that match what you stock.',
    'roles.s1': 'Set store name, address, and availability',
    'roles.s2': 'Send an offer with photos and a price in DH',
    'roles.s3': 'Chat, deliver or pickup, confirm payment',
    'features.eyebrow': 'The product',
    'features.title': 'Everything you need. Nothing extra.',
    'features.lead': 'Built for how parts actually move in Morocco — photos, chat, and a clear handshake.',
    'features.f1t': 'Photos on the request',
    'features.f1d': 'Sellers see the part before they quote.',
    'features.f2t': 'Prices in DH',
    'features.f2d': 'No mixed currencies. What you see is what you offer.',
    'features.f3t': 'Deal chat',
    'features.f3d': 'Messages live on the offer, not in a random inbox.',
    'features.f4t': 'Notifications',
    'features.f4d': 'New offer, accept, receipt, and payment updates.',
    'features.f5t': 'English, French, Arabic',
    'features.f5d': 'The app follows the language you pick.',
    'features.f6t': 'History, not clutter',
    'features.f6d': 'Open deals stay in My Deals. Completed ones go to History.',
    'faq.eyebrow': 'FAQ',
    'faq.title': 'Questions',
    'faq.q1': 'How do I create a request?',
    'faq.a1': 'Open Create, pick car / truck / moto / e-scooter, then add the part, photos, and send.',
    'faq.q2': 'How do deals work?',
    'faq.a2': 'A seller sends an offer. You accept or reject it. After accept, buyer confirms receipt and seller confirms payment.',
    'faq.q3': 'Do I pay inside the app?',
    'faq.a3': 'No. You pay the seller directly, outside the app. Then both confirm in the app.',
    'faq.q4': 'How do I message a seller?',
    'faq.a4': 'Chat opens from an offer, so every conversation stays attached to that part.',
    'cta.title': 'Your parts, a few taps away',
    'cta.lead': 'The app is coming to Google Play and the App Store.',
    'cta.button': 'Email AutoPartout',
    'footer.terms': 'Terms',
    'footer.legal': 'Legal notice',
    'footer.privacy': 'Privacy',
    'footer.delete': 'Delete account',
  },
  fr: {
    'nav.how': 'Comment ça marche',
    'nav.roles': 'Acheteurs & vendeurs',
    'nav.features': 'Fonctions',
    'nav.faq': 'FAQ',
    'nav.cta': 'Bientôt',
    'hero.kicker': 'Neuf · occasion · rare',
    'hero.title': 'Toute pièce. Partout. Rapidement.',
    'hero.t1': 'Toute pièce.',
    'hero.t2': 'Partout.',
    'hero.t3': 'Rapidement.',
    'hero.lead': 'AutoPartout relie acheteurs et vendeurs de pièces auto au Maroc. Neuves, d\'occasion ou rares, tout au même endroit.',
    'hero.cta': 'Bientôt disponible',
    'hero.secondary': 'Comment ça marche →',
    'hero.note': 'Bientôt sur Android et iPhone.',
    'stats.s1v': 'Maroc',
    'stats.s1l': 'Marketplace',
    'stats.s2l': 'Demandes en direct',
    'stats.s3l': 'Pour les acheteurs',
    'ticker.c1': 'Photos sur la demande',
    'ticker.c2': 'Chat sur l\'offre',
    'ticker.c3': 'Double confirmation',
    'ticker.c4': 'Voiture · Camion · Moto · Trottinette',
    'ticker.c5': 'Retrait ou livraison',
    'ticker.c6': 'Pièce payée hors de l\'app',
    'store.iosTop': 'Bientôt sur',
    'store.iosName': 'App Store',
    'store.androidTop': 'Bientôt sur',
    'store.androidName': 'Google Play',
    'mock.search': 'Chercher une demande...',
    'mock.part1': 'Plaquettes de frein',
    'mock.part2': 'Rétroviseur',
    'mock.awaiting': 'En attente',
    'mock.offers': 'Suivi par des vendeurs',
    'mock.create': 'Nouvelle demande',
    'mock.continue': 'Continuer',
    'how.eyebrow': 'Le parcours',
    'how.title': 'De la demande à la confirmation',
    'how.lead': 'La pièce ne se paie pas dans l\'app. AutoPartout t\'aide à trouver un accord, puis les deux confirment.',
    'how.s1t': 'Publie une demande',
    'how.s1d': 'Choisis le véhicule, décris la pièce, ajoute des photos.',
    'how.s2t': 'Reçois des offres',
    'how.s2d': 'Les vendeurs envoient prix, état et livraison.',
    'how.s3t': 'Discute sur l\'offre',
    'how.s3d': 'Chaque conversation reste liée à cette offre.',
    'how.s4t': 'Les deux confirment',
    'how.s4d': 'L\'acheteur confirme la réception. Le vendeur confirme le paiement. C\'est terminé.',
    'vehicles.eyebrow': 'Couverture',
    'vehicles.title': 'Pour ces véhicules',
    'vehicles.lead': 'Les quatre catégories de l\'app.',
    'vehicles.car': 'Voiture',
    'vehicles.truck': 'Camion',
    'vehicles.moto': 'Moto',
    'vehicles.escooter': 'Trottinette',
    'roles.eyebrow': 'Deux côtés',
    'roles.title': 'L\'acheteur demande. Le vendeur répond.',
    'roles.lead': "Tu choisis acheteur ou vendeur une fois, puis l'app reste dans ce mode.",
    'roles.buyerTag': 'Pour les acheteurs',
    'roles.buyerTitle': 'Fini le tour des boutiques',
    'roles.buyerLead': 'Tu as besoin d\'une pièce. Tu ne passes plus d\'une boutique à l\'autre.',
    'roles.b1': 'Crée une demande en quelques étapes',
    'roles.b2': 'Compare les offres, puis accepte-en une',
    'roles.b3': 'Suis la demande jusqu\'à la double confirmation',
    'roles.sellerTag': 'Pour les vendeurs',
    'roles.sellerTitle': 'Trouve de nouveaux clients',
    'roles.sellerLead': 'Réponds aux demandes qui correspondent à ton stock.',
    'roles.s1': 'Nom, adresse et disponibilité de ta boutique',
    'roles.s2': 'Envoie une offre avec photos et prix en DH',
    'roles.s3': 'Discute, livre ou prépare le retrait, confirme le paiement',
    'features.eyebrow': 'Le produit',
    'features.title': 'Le nécessaire. Rien de trop.',
    'features.lead': 'Pensé pour le Maroc : photos, chat, et une confirmation claire des deux côtés.',
    'features.f1t': 'Photos sur la demande',
    'features.f1d': 'Le vendeur voit la pièce avant de donner un prix.',
    'features.f2t': 'Prix en DH',
    'features.f2d': 'Une seule devise. Le prix affiché est le prix proposé.',
    'features.f3t': 'Chat de l\'offre',
    'features.f3d': 'Les messages restent sur l\'offre, pas dans une boîte séparée.',
    'features.f4t': 'Notifications',
    'features.f4d': 'Nouvelle offre, acceptation, réception, paiement.',
    'features.f5t': 'Anglais, français, arabe',
    'features.f5d': "L'app suit la langue que tu choisis.",
    'features.f6t': 'Historique clair',
    'features.f6d': 'Les offres ouvertes restent dans Mes offres. Les terminées vont dans l\'historique.',
    'faq.eyebrow': 'FAQ',
    'faq.title': 'Questions',
    'faq.q1': 'Comment créer une demande ?',
    'faq.a1': 'Ouvre Créer, choisis voiture, camion, moto ou trottinette, ajoute la pièce et les photos.',
    'faq.q2': 'Comment marchent les offres ?',
    'faq.a2': 'Un vendeur envoie une offre. Tu acceptes ou tu refuses. Ensuite, l\'acheteur confirme la réception et le vendeur confirme le paiement.',
    'faq.q3': "Est-ce que je paie dans l'app ?",
    'faq.a3': 'Non. Tu paies la pièce directement au vendeur, en dehors de l\'application. Ensuite, les deux confirment dans l\'app.',
    'faq.q4': 'Comment écrire à un vendeur ?',
    'faq.a4': 'Le chat s\'ouvre depuis une offre. Chaque conversation reste liée à cette pièce.',
    'cta.title': 'Bientôt, tes pièces en quelques clics',
    'cta.lead': 'L\'app arrive sur Google Play et l\'App Store.',
    'cta.button': 'Écrire à AutoPartout',
    'footer.terms': 'Conditions',
    'footer.legal': 'Mentions légales',
    'footer.privacy': 'Confidentialité',
    'footer.delete': 'Supprimer le compte',
  },
  ar: {
    'nav.how': 'كيف يعمل',
    'nav.roles': 'مشترٍ وبائع',
    'nav.features': 'المزايا',
    'nav.faq': 'أسئلة',
    'nav.cta': 'قريباً',
    'hero.kicker': 'جديدة · مستعملة · نادرة',
    'hero.title': 'اعثر على أي قطعة. في أي مكان. بسرعة.',
    'hero.t1': 'اعثر على أي قطعة.',
    'hero.t2': 'في أي مكان.',
    'hero.t3': 'بسرعة.',
    'hero.lead': 'يربط \u2066AutoPartout\u2069 مشتري قطع غيار المركبات وبائعيها في المغرب. قطع جديدة ومستعملة ونادرة، كلها في مكان واحد.',
    'hero.cta': 'متوفر قريباً',
    'hero.secondary': 'كيف يعمل',
    'hero.note': 'قريباً على أندرويد وآيفون.',
    'stats.s1v': 'المغرب',
    'stats.s1l': 'سوق القطع',
    'stats.s2l': 'طلبات حيّة',
    'stats.s3l': 'للمشترين',
    'ticker.c1': 'صور على الطلب',
    'ticker.c2': 'محادثة على العرض',
    'ticker.c3': 'تأكيد من الطرفين',
    'ticker.c4': 'سيارة · شاحنة · دراجة · سكوتر',
    'ticker.c5': 'استلام أو توصيل',
    'ticker.c6': 'الدفع خارج التطبيق',
    'store.iosTop': 'قريباً على',
    'store.iosName': 'App Store',
    'store.androidTop': 'قريباً على',
    'store.androidName': 'Google Play',
    'mock.search': 'ابحث في الطلبات...',
    'mock.part1': 'فحمات فرامل',
    'mock.part2': 'مرآة جانبية',
    'mock.awaiting': 'بانتظار البائعين',
    'mock.offers': 'يتابعها بائعون',
    'mock.create': 'طلب جديد',
    'mock.continue': 'متابعة',
    'how.eyebrow': 'المسار',
    'how.title': 'من الطلب إلى التأكيد',
    'how.lead': 'لا يُدفع ثمن القطعة داخل التطبيق. يساعدكم AutoPartout على الاتفاق، ثم يؤكد الطرفان.',
    'how.s1t': 'أنشئ طلباً',
    'how.s1d': 'اختر المركبة، صف القطعة، وأضف الصور.',
    'how.s2t': 'استلم العروض',
    'how.s2d': 'يرسل البائعون السعر والحالة وخيار التوصيل.',
    'how.s3t': 'تحدث على العرض',
    'how.s3d': 'كل محادثة مرتبطة بذلك العرض.',
    'how.s4t': 'يؤكد الطرفان',
    'how.s4d': 'المشتري يؤكد الاستلام. البائع يؤكد الدفع. وتنتهي الصفقة.',
    'vehicles.eyebrow': 'التغطية',
    'vehicles.title': 'لهذه المركبات',
    'vehicles.lead': 'نفس الفئات الأربع الموجودة في التطبيق.',
    'vehicles.car': 'سيارة',
    'vehicles.truck': 'شاحنة',
    'vehicles.moto': 'دراجة نارية',
    'vehicles.escooter': 'سكوتر كهربائي',
    'roles.eyebrow': 'طرفان',
    'roles.title': 'المشتري يطلب. البائع يرد.',
    'roles.lead': 'تختار مشترٍ أو بائع مرة واحدة، ويبقى التطبيق على هذا الوضع.',
    'roles.buyerTag': 'للمشترين',
    'roles.buyerTitle': 'بلا تنقل بين المتاجر',
    'roles.buyerLead': 'تحتاج قطعة. لا تبحث متجراً بعد متجر.',
    'roles.b1': 'أنشئ طلباً في خطوات قليلة',
    'roles.b2': 'قارن العروض ثم اقبل واحداً',
    'roles.b3': 'تابع الطلب حتى يؤكد الطرفان',
    'roles.sellerTag': 'للبائعين',
    'roles.sellerTitle': 'اعثر على زبائن جدد',
    'roles.sellerLead': 'متجرك يرد على الطلبات التي تناسب مخزونك.',
    'roles.s1': 'اسم المتجر والعنوان وحالة التوفر',
    'roles.s2': 'أرسل عرضاً بالصور وسعر بالدرهم',
    'roles.s3': 'تحدث، سلّم أو استلم، ثم أكد الدفع',
    'features.eyebrow': 'المنتج',
    'features.title': 'ما تحتاجه. بلا زيادة.',
    'features.lead': 'مصمم لحركة القطع في المغرب: صور، محادثة، وتأكيد واضح.',
    'features.f1t': 'صور على الطلب',
    'features.f1d': 'يرى البائع القطعة قبل أن يضع السعر.',
    'features.f2t': 'الأسعار بالدرهم',
    'features.f2d': 'بلا عملات مختلطة. ما تراه هو العرض.',
    'features.f3t': 'محادثة العرض',
    'features.f3d': 'الرسائل تبقى على العرض، لا في صندوق عام.',
    'features.f4t': 'إشعارات',
    'features.f4d': 'عرض جديد، قبول، استلام، ودفع.',
    'features.f5t': 'الإنجليزية، الفرنسية، العربية',
    'features.f5d': 'التطبيق يتبع اللغة التي تختارها.',
    'features.f6t': 'سجل مرتب',
    'features.f6d': 'الصفقات المفتوحة في صفقاتي. المنتهية في السجل.',
    'faq.eyebrow': 'أسئلة',
    'faq.title': 'الأسئلة الشائعة',
    'faq.q1': 'كيف أنشئ طلباً؟',
    'faq.a1': 'افتح «إنشاء»، اختر سيارة / شاحنة / دراجة / سكوتر، ثم أضف القطعة والصور.',
    'faq.q2': 'كيف تعمل العروض؟',
    'faq.a2': 'يرسل البائع عرضاً. تقبله أو ترفضه. بعد القبول يؤكد المشتري الاستلام ويؤكد البائع الدفع.',
    'faq.q3': 'هل أدفع داخل التطبيق؟',
    'faq.a3': 'لا. تدفع ثمن القطعة للبائع مباشرةً خارج التطبيق، ثم يؤكد الطرفان داخل التطبيق.',
    'faq.q4': 'كيف أراسل بائعاً؟',
    'faq.a4': 'تُفتح المحادثة من العرض، لتبقى كل رسالة مرتبطة بتلك القطعة.',
    'cta.title': 'قطعك على بُعد نقرات قليلة',
    'cta.lead': 'التطبيق قادم إلى Google Play وApp Store.',
    'cta.button': 'راسل AutoPartout',
    'footer.terms': 'الشروط',
    'footer.legal': 'الإشعار القانوني',
    'footer.privacy': 'الخصوصية',
    'footer.delete': 'حذف الحساب',
  },
};

const LANG_LABEL = { en: 'EN', fr: 'FR', ar: 'AR' };

function detectLang() {
  const saved = localStorage.getItem('autopartout_lang') || localStorage.getItem('autoparto_lang');
  if (saved && COPY[saved]) return saved;
  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('ar')) return 'ar';
  if (nav.startsWith('fr')) return 'fr';
  return 'en';
}

function applyLang(lang) {
  const dict = COPY[lang] || COPY.en;
  document.documentElement.lang = lang === 'ar' ? 'ar' : lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.title =
    lang === 'ar'
      ? 'AutoPartout — اعثر على أي قطعة. في أي مكان. بسرعة.'
      : lang === 'fr'
        ? 'AutoPartout — Toute pièce. Partout. Rapidement.'
        : 'AutoPartout — Find any part. Anywhere. Fast.';
  const meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.setAttribute('content', dict['hero.lead']);
  }
  document.getElementById('langToggle').textContent = LANG_LABEL[lang];
  document.querySelectorAll('#langMenu button').forEach((btn) => {
    if (btn.dataset.lang === lang) {
      btn.setAttribute('aria-current', 'true');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
  localStorage.setItem('autopartout_lang', lang);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('autopartout_theme', theme);
}

const startLang = detectLang();
const startTheme = localStorage.getItem('autopartout_theme') || localStorage.getItem('autoparto_theme') || 'dark';

function applyStoreLinks() {
  Object.entries(STORE_URLS).forEach(([store, url]) => {
    if (!url) return;
    document.querySelectorAll(`.js-store-${store}`).forEach((link) => {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  });
}

applyStoreLinks();
applyLang(startLang);
applyTheme(startTheme);

const langBox = document.querySelector('.lang');
document.getElementById('langToggle').addEventListener('click', (event) => {
  event.stopPropagation();
  setMenu(false);
  langBox.classList.toggle('open');
});
document.getElementById('langMenu').addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-lang]');
  if (!btn) return;
  applyLang(btn.dataset.lang);
  langBox.classList.remove('open');
});
document.addEventListener('click', () => langBox.classList.remove('open'));

document.getElementById('themeToggle').addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
function setMenu(open) {
  mobileNav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  langBox.classList.remove('open');
  setMenu(!mobileNav.classList.contains('open'));
});
mobileNav.addEventListener('click', (event) => {
  event.stopPropagation();
  if (event.target.tagName === 'A') setMenu(false);
});
document.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

document.querySelectorAll('.faq-item button').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});
