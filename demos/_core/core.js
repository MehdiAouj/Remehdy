/* Remehdy demo core: i18n (FR/AR/EN, RTL), WhatsApp links, mobile nav, lightbox, reveal.
   Each demo defines window.DEMO = { wa: '2126…', i18n: { fr:{}, ar:{}, en:{} }, onLang: fn } before loading this. */
(function () {
  'use strict';
  var D = window.DEMO || {}, I = D.i18n || {}, LANGS = ['fr', 'ar', 'en'];
  var root = document.documentElement;
  var q = new URLSearchParams(location.search).get('lang');
  var lang = LANGS.indexOf(q) > -1 ? q : (localStorage.getItem('demo-lang') || 'fr');
  if (LANGS.indexOf(lang) < 0) lang = 'fr';

  function t(k) { return (I[lang] && I[lang][k]) || (I.fr && I.fr[k]) || ''; }
  D.t = t;
  D.lang = function () { return lang; };
  D.wa = function (text) { return 'https://wa.me/' + D.number + (text ? '?text=' + encodeURIComponent(text) : ''); };

  function apply() {
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var v = t(el.dataset.i18n); if (v) el.textContent = v; });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { var v = t(el.dataset.i18nHtml); if (v) el.innerHTML = v; });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.dataset.i18nAttr.split(';').forEach(function (p) { var a = p.split(':'); var v = t(a[1]); if (v) el.setAttribute(a[0], v); });
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    if (t('meta.title')) document.title = t('meta.title');
    document.querySelectorAll('[data-wa-text]').forEach(function (a) { a.href = D.wa(t(a.dataset.waText)); });
    if (D.onLang) D.onLang(lang);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (b) { lang = b.dataset.lang; localStorage.setItem('demo-lang', lang); apply(); }
  });

  // Mobile nav
  var toggle = document.querySelector('.nav-toggle'), nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', open); nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
    });
  }

  // Header shadow on scroll
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', scrollY > 10); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // Lightbox for [data-lightbox] links
  var box = document.createElement('dialog');
  box.className = 'lightbox';
  box.innerHTML = '<button class="lb-close" aria-label="×">×</button><img alt="">';
  document.body.appendChild(box);
  var lbImg = box.querySelector('img');
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-lightbox]');
    if (!a || !box.showModal) return;
    e.preventDefault();
    lbImg.src = a.getAttribute('href'); lbImg.alt = (a.querySelector('img') || {}).alt || '';
    box.showModal();
  });
  box.addEventListener('click', function (e) { if (e.target !== lbImg) box.close(); });

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add('is-in'); });

  // Lazy Google Map: load the iframe only when near the viewport
  document.querySelectorAll('[data-map]').forEach(function (wrap) {
    var load = function () {
      if (wrap.querySelector('iframe')) return;
      var f = document.createElement('iframe');
      f.src = wrap.dataset.map; f.loading = 'lazy'; f.title = wrap.dataset.mapTitle || 'Google Maps';
      f.referrerPolicy = 'no-referrer-when-downgrade'; wrap.appendChild(f);
    };
    if ('IntersectionObserver' in window) {
      var mo = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { load(); mo.disconnect(); } }, { rootMargin: '300px' });
      mo.observe(wrap);
    } else load();
  });

  var y = document.querySelector('[data-year]'); if (y) y.textContent = new Date().getFullYear();
  apply();
})();
