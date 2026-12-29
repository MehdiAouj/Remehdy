/* Remehdy demo core: i18n (FR/AR/EN, RTL), WhatsApp links, mobile nav, lightbox, motion.
   Each demo defines window.DEMO = { number: '2126…', i18n: { fr:{}, ar:{}, en:{} }, onLang: fn } before loading this.
   Motion hooks (all optional, all respect prefers-reduced-motion):
     .reveal [data-r=start|end|zoom|img]  reveal once on scroll
     [data-stagger]                       children reveal one after another (works for re-rendered children too)
     .intro / .intro-media                hero entrance sequence
     [data-split=chars|words]             heading letters or words rise in
     [data-parallax="0.2"]                drifts with scroll, relative to its parent
     [data-count]                         number counts up when seen */
(function () {
  'use strict';
  var D = window.DEMO || {}, I = D.i18n || {}, LANGS = ['fr', 'ar', 'en'];
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var q = new URLSearchParams(location.search).get('lang');
  var lang = LANGS.indexOf(q) > -1 ? q : (store.get('demo-lang') || 'fr');
  if (LANGS.indexOf(lang) < 0) lang = 'fr';
  var UI = { fr: ['Fermer', 'Image précédente', 'Image suivante'], ar: ['إغلاق', 'الصورة السابقة', 'الصورة التالية'], en: ['Close', 'Previous image', 'Next image'] };

  function t(k) { return (I[lang] && I[lang][k]) || (I.fr && I.fr[k]) || ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function each(sel, fn, scope) { Array.prototype.forEach.call((scope || document).querySelectorAll(sel), fn); }
  D.t = t;
  D.lang = function () { return lang; };
  D.wa = function (text) { return 'https://wa.me/' + D.number + (text ? '?text=' + encodeURIComponent(text) : ''); };
  // Replay a short "bump" on an element whose value just changed
  D.bump = function (el) { if (!el || reduce) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); };

  // Split a heading into words (and letters for Latin text) so they can rise in one by one
  function split(el) {
    var text = el.textContent.replace(/\s+/g, ' ').trim(), i = 0;
    var chars = el.dataset.split === 'chars' && !/[؀-ۿ]/.test(text);
    el.setAttribute('aria-label', text);
    var html = text.split(' ').map(function (w) {
      var inner = chars ? w.split('').map(function (c) { return '<span class="ch" style="--i:' + (i++) + '">' + esc(c) + '</span>'; }).join('')
                        : '<span class="ch" style="--i:' + (i++ * 2) + '">' + esc(w) + '</span>';
      return '<span class="w" aria-hidden="true">' + inner + '</span>';
    }).join(' ');
    // Letter boxes are laid out in the page direction: keep Latin names left-to-right on Arabic pages
    el.innerHTML = chars ? '<span dir="ltr">' + html + '</span>' : html;
    el.classList.add('split');
  }

  function apply() {
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    each('[data-i18n]', function (el) { var v = t(el.dataset.i18n); if (v) el.textContent = v; });
    each('[data-i18n-html]', function (el) { var v = t(el.dataset.i18nHtml); if (v) el.innerHTML = v; });
    each('[data-i18n-attr]', function (el) {
      el.dataset.i18nAttr.split(';').forEach(function (p) { var a = p.split(':'); var v = t(a[1]); if (v) el.setAttribute(a[0], v); });
    });
    each('[data-lang]', function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    if (t('meta.title')) document.title = t('meta.title');
    each('[data-wa-text]', function (a) { a.href = D.wa(t(a.dataset.waText)); });
    each('[data-split]', split);
    lbLabels();
    if (D.onLang) D.onLang(lang);
    scan();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (b && b.dataset.lang !== lang) { lang = b.dataset.lang; store.set('demo-lang', lang); apply(); }
  });

  // ---------- Mobile nav ----------
  var toggle = document.querySelector('.nav-toggle'), nav = document.getElementById('nav');
  function setNav(open) { if (!toggle) return; toggle.setAttribute('aria-expanded', open); nav.classList.toggle('is-open', open); }
  if (toggle && nav) {
    toggle.innerHTML = '<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>';
    each('a', function (a, k) { a.style.setProperty('--i', k); }, nav);
    toggle.addEventListener('click', function () { setNav(toggle.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); toggle.focus(); } });
    document.addEventListener('click', function (e) { if (nav.classList.contains('is-open') && !e.target.closest('.site-header')) setNav(false); });
  }

  // ---------- Scroll: header state, hide on scroll down, progress line, parallax ----------
  var header = document.querySelector('.site-header');
  var px = reduce ? [] : Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var lastY = scrollY, ticking = false;
  function frame() {
    ticking = false;
    var y = scrollY, vh = innerHeight;
    if (header) {
      header.classList.toggle('is-scrolled', y > 10);
      var dy = y - lastY;
      if (Math.abs(dy) > 6) {
        var open = nav && nav.classList.contains('is-open');
        header.classList.toggle('is-hidden', dy > 0 && y > 360 && !open && !header.contains(document.activeElement));
        lastY = y;
      }
      var max = root.scrollHeight - vh;
      header.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    }
    px.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      el.style.translate = '0 ' + ((r.top + r.height / 2 - vh / 2) * -Number(el.dataset.parallax)).toFixed(1) + 'px';
    });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  if (header) header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });
  frame();

  // Highlight the nav link of the section in view
  if (nav && 'IntersectionObserver' in window) {
    var links = {};
    each('a[href^="#"]', function (a) { var s = a.hash.length > 1 && document.getElementById(a.hash.slice(1)); if (s) links[s.id] = a; }, nav);
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) for (var id in links) links[id].classList.toggle('is-active', id === en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { so.observe(document.getElementById(id)); });
  }

  // ---------- Lightbox for [data-lightbox] links: arrows, keys, swipe, caption ----------
  var ARR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var box = document.createElement('dialog');
  box.className = 'lightbox';
  box.innerHTML = '<p class="lb-count" dir="ltr" aria-live="polite"></p><figure class="lb-fig"><img alt=""><figcaption class="lb-cap"></figcaption></figure>' +
    '<button type="button" class="lb-btn lb-close" data-lb="x"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<button type="button" class="lb-btn lb-prev" data-lb="-1">' + ARR + '</button>' +
    '<button type="button" class="lb-btn lb-next" data-lb="1">' + ARR.replace('M15 5l-7 7 7 7', 'M9 5l7 7-7 7') + '</button>';
  document.body.appendChild(box);
  var lbImg = box.querySelector('img'), lbCap = box.querySelector('.lb-cap'), lbCount = box.querySelector('.lb-count'), items = [], idx = 0;
  function lbLabels() {
    var u = UI[lang];
    box.querySelector('.lb-close').setAttribute('aria-label', u[0]);
    box.querySelector('.lb-prev').setAttribute('aria-label', u[1]);
    box.querySelector('.lb-next').setAttribute('aria-label', u[2]);
  }
  function show(k, dir) {
    idx = (k + items.length) % items.length;
    var a = items[idx], im = a.querySelector('img');
    lbImg.src = a.getAttribute('href'); lbImg.alt = im ? im.alt : '';
    lbCap.textContent = lbImg.alt; lbCount.textContent = (idx + 1) + ' / ' + items.length;
    lbImg.style.setProperty('--dx', (dir || 0) * 40 * (root.dir === 'rtl' ? -1 : 1) + 'px');
    lbImg.classList.remove('lb-anim'); void lbImg.offsetWidth; lbImg.classList.add('lb-anim');
    box.querySelectorAll('.lb-prev,.lb-next').forEach(function (b) { b.hidden = items.length < 2; });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-lightbox]');
    if (!a || !box.showModal) return;
    e.preventDefault();
    var scope = a.closest('.gallery') || document;
    items = Array.prototype.slice.call(scope.querySelectorAll('[data-lightbox]'));
    show(items.indexOf(a), 0); box.showModal();
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]');
    if (b) { if (b.dataset.lb === 'x') box.close(); else show(idx + Number(b.dataset.lb), Number(b.dataset.lb)); return; }
    if (e.target !== lbImg) box.close();
  });
  box.addEventListener('keydown', function (e) {
    var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k || items.length < 2) return;
    if (root.dir === 'rtl') k = -k;
    show(idx + k, k);
  });
  var tx = null;
  box.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (tx === null || items.length < 2) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) < 50) return;
    var k = dx < 0 ? 1 : -1; if (root.dir === 'rtl') k = -k;
    show(idx + k, k);
  });

  // ---------- Reveal on scroll, staggered groups, counters, lazy image fade ----------
  function count(el) {
    var to = Number(el.dataset.count), t0 = 0;
    if (reduce || !to) return;
    (function step(now) {
      t0 = t0 || now; var p = Math.min(1, (now - t0) / 1400);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  var io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in'); io.unobserve(en.target);
      if (en.target.dataset.count) count(en.target);
    });
  }, { rootMargin: '99999px 0px -10% 0px' }) : null;
  function watch(el) {
    if (el.__seen) return; el.__seen = 1;
    if (io) io.observe(el); else el.classList.add('is-in');
  }
  function scan() {
    each('[data-stagger]', function (g) {
      Array.prototype.forEach.call(g.children, function (c, k) { c.style.setProperty('--i', Math.min(k, 9)); });
      watch(g);
    });
    each('.reveal,[data-count]', watch);
    each('img[loading=lazy]:not(.lz-ok)', function (im) {
      im.classList.add('lz-ok');
      if (reduce || (im.complete && im.naturalWidth)) return;
      im.classList.add('lz');
      var done = function () { im.classList.remove('lz'); im.classList.add('lz-in'); };
      im.addEventListener('load', done, { once: true }); im.addEventListener('error', done, { once: true });
    });
  }
  D.scan = scan;
  each('.intro', function (g) { Array.prototype.forEach.call(g.children, function (c, k) { c.style.setProperty('--i', k); }); });
  setTimeout(function () { root.classList.add('intro-done'); }, 3000);

  // Lazy Google Map: load the iframe only when near the viewport
  each('[data-map]', function (wrap) {
    var load = function () {
      if (wrap.querySelector('iframe')) return;
      var f = document.createElement('iframe');
      f.src = wrap.dataset.map; f.loading = 'lazy'; f.title = wrap.dataset.mapTitle || 'Google Maps';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.addEventListener('load', function () { wrap.classList.add('is-loaded'); }, { once: true });
      wrap.appendChild(f);
    };
    if ('IntersectionObserver' in window) {
      var mo = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { load(); mo.disconnect(); } }, { rootMargin: '300px' });
      mo.observe(wrap);
    } else load();
  });

  var y = document.querySelector('[data-year]'); if (y) y.textContent = new Date().getFullYear();
  apply();
})();
