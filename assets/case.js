/* Remehdy — case-study pages: language, theme, WhatsApp links, reveal. No dependencies. */
(function () {
  'use strict';

  var PHONE = '212752050264';
  var C = window.CASE || { name: '', i18n: {} };
  var d = document.documentElement;

  var COMMON = {
    en: {
      'c.skip': 'Skip to content',
      'c.back': 'All projects',
      'c.concept': 'Concept project',
      'c.type': 'Type',
      'c.where': 'Location',
      'c.langs': 'Languages',
      'c.langsV': 'French · Arabic · English',
      'c.stack': 'Built with',
      'c.stackV': 'Hand-coded HTML, CSS & JS',
      'c.demo': 'Open the live demo',
      'c.want': 'I want a site like this',
      'c.brief': 'The brief',
      'c.does': 'What the site does',
      'c.decisions': 'Three design decisions',
      'c.mobileT': 'Designed for the phone first',
      'c.mobileP': 'Most customers will find this business on their phone, from Instagram or Google Maps. Every section is designed for a thumb first, then scaled up for a computer.',
      'c.palette': 'Palette',
      'c.note': 'This is a concept project: the business, photos and prices are fictional. It shows what a site like this can do for a real shop.',
      'c.next': 'Next project',
      'c.ctaT': 'Your shop could be next.',
      'c.ctaP': 'Tell me about your business on WhatsApp. I reply the same day with ideas and a clear price.',
      'c.ctaB': 'Talk on WhatsApp',
      'c.wa': 'Hello Remehdy! I saw the {name} project and I’d like a site like this for my business.',
      'c.home': 'Back to home',
      'c.rights': 'All rights reserved.',
      'c.suffix': 'Case study',
      'theme.toNight': 'Switch to night mode',
      'theme.toDay': 'Switch to day mode'
    },
    fr: {
      'c.skip': 'Aller au contenu',
      'c.back': 'Tous les projets',
      'c.concept': 'Projet concept',
      'c.type': 'Type',
      'c.where': 'Lieu',
      'c.langs': 'Langues',
      'c.langsV': 'Français · Arabe · Anglais',
      'c.stack': 'Conçu avec',
      'c.stackV': 'Codé à la main : HTML, CSS, JS',
      'c.demo': 'Ouvrir la démo en ligne',
      'c.want': 'Je veux un site comme celui-ci',
      'c.brief': 'Le brief',
      'c.does': 'Ce que fait le site',
      'c.decisions': 'Trois choix de design',
      'c.mobileT': 'Pensé d’abord pour le téléphone',
      'c.mobileP': 'La plupart des clients trouveront ce commerce sur leur téléphone, depuis Instagram ou Google Maps. Chaque section est pensée d’abord pour le pouce, puis agrandie pour l’ordinateur.',
      'c.palette': 'Palette',
      'c.note': 'Ceci est un projet concept : le commerce, les photos et les prix sont fictifs. Il montre ce qu’un tel site peut faire pour un vrai commerce.',
      'c.next': 'Projet suivant',
      'c.ctaT': 'Votre commerce pourrait être le prochain.',
      'c.ctaP': 'Parlez-moi de votre commerce sur WhatsApp. Je réponds dans la journée avec des idées et un prix clair.',
      'c.ctaB': 'Discuter sur WhatsApp',
      'c.wa': 'Bonjour Remehdy ! J’ai vu le projet {name} et j’aimerais un site comme celui-ci pour mon commerce.',
      'c.home': 'Retour à l’accueil',
      'c.rights': 'Tous droits réservés.',
      'c.suffix': 'Étude de cas',
      'theme.toNight': 'Passer en mode nuit',
      'theme.toDay': 'Passer en mode jour'
    },
    ar: {
      'c.skip': 'انتقل إلى المحتوى',
      'c.back': 'كل المشاريع',
      'c.concept': 'مشروع نموذجي',
      'c.type': 'النوع',
      'c.where': 'المكان',
      'c.langs': 'اللغات',
      'c.langsV': 'العربية · الفرنسية · الإنجليزية',
      'c.stack': 'التقنيات',
      'c.stackV': 'برمجة يدوية، بدون قوالب جاهزة',
      'c.demo': 'افتح النسخة الحية',
      'c.want': 'أريد موقعاً مثل هذا',
      'c.brief': 'الفكرة',
      'c.does': 'ما يقدمه الموقع',
      'c.decisions': 'ثلاثة اختيارات في التصميم',
      'c.mobileT': 'مصمم أولاً للهاتف',
      'c.mobileP': 'معظم الزبائن سيجدون هذا المحل على هواتفهم، من إنستغرام أو خرائط Google. لذلك صُمم كل قسم أولاً للإبهام، ثم وُسّع ليناسب الحاسوب.',
      'c.palette': 'الألوان',
      'c.note': 'هذا مشروع نموذجي: المحل والصور والأسعار من وحي الخيال، والهدف إظهار ما يمكن أن يقدمه موقع مثله لمحل حقيقي.',
      'c.next': 'المشروع التالي',
      'c.ctaT': 'قد يكون محلك هو التالي.',
      'c.ctaP': 'حدّثني عن محلك على واتساب، وسأرد في اليوم نفسه بأفكار وسعر واضح.',
      'c.ctaB': 'تحدث معي على واتساب',
      'c.wa': 'مرحباً Remehdy! رأيت مشروع {name} وأريد موقعاً مثله لمحلي.',
      'c.home': 'العودة إلى الرئيسية',
      'c.rights': 'جميع الحقوق محفوظة.',
      'c.suffix': 'دراسة حالة',
      'theme.toNight': 'التبديل إلى الوضع الليلي',
      'theme.toDay': 'التبديل إلى الوضع النهاري'
    }
  };

  var $all = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  function lang() { return COMMON[d.lang] ? d.lang : 'fr'; }
  function t(key) {
    var L = lang(), page = (C.i18n && C.i18n[L]) || {}, pageEn = (C.i18n && C.i18n.en) || {};
    if (key.indexOf('p.') === 0) { var k = key.slice(2); return page[k] || pageEn[k] || ''; }
    return COMMON[L][key] || COMMON.en[key] || '';
  }

  function render() {
    $all('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v) el.textContent = v;
    });
    document.title = C.name + ' — ' + t('c.suffix') + ' · Remehdy';
    $all('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang())); });
    var msg = t('c.wa').replace('{name}', C.name);
    $all('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg); });
    renderTheme();
  }

  function setLang(l) {
    d.lang = l; d.dir = l === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('remehdy-lang', l); } catch (e) {}
    if (l === 'ar' && !document.getElementById('font-ar')) {
      var link = document.createElement('link');
      link.rel = 'stylesheet'; link.id = 'font-ar';
      link.href = 'https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600&display=swap';
      document.head.appendChild(link);
    }
    render();
  }
  $all('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  function renderTheme() {
    var dark = d.getAttribute('data-theme') === 'dark';
    var meta = document.getElementById('meta-theme');
    if (meta) meta.setAttribute('content', dark ? '#14132A' : '#F1EADD');
    $all('.theme-toggle').forEach(function (b) { b.setAttribute('aria-label', t(dark ? 'theme.toDay' : 'theme.toNight')); });
  }
  $all('.theme-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      d.setAttribute('data-theme', next);
      try { localStorage.setItem('remehdy-theme', next); } catch (e) {}
      renderTheme();
    });
  });

  $all('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Header border once the page scrolls
  var header = document.querySelector('.site-header');
  var onScroll = function () { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = $all('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  render();
})();
