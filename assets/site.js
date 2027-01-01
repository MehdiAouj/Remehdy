/* =========================================================
   Remehdy — the "alive" layer for the new home page
   - headline letters that follow the mouse (a slow wave on phones)
   - live notifications on the hero phone
   - words that light up while scrolling
   - one website that turns into every business (scroll)
   - two rows of demo sites that never stop moving
   - cards that catch the light and tilt, buttons that lean
   - a gold line that fills the process, a gold-dust logo
   - gold cursor, click sparks, scroll progress
   Texts come from core.js (window.remehdyT) so EN / FR / AR all work.
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $all = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var t = function (k) { return window.remehdyT ? window.remehdyT(k) : k; };
  var isAr = function () { return root.lang === 'ar'; };
  var lerp = function (a, b, n) { return a + (b - a) * n; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var mouse = { x: innerWidth / 2, y: innerHeight / 2, inHero: false };
  var visible = {}; // which heavy parts are on screen

  function watch(el, key, margin) {
    if (!el) return;
    new IntersectionObserver(function (es) { visible[key] = es[0].isIntersecting; }, { rootMargin: margin || '100px 0px' }).observe(el);
  }

  /* ---------- 1. Split text into letters / words ---------- */
  var chars = [], cState = [];
  function splitHeadline() {
    var i = 0;
    $all('h1[data-letters] .line').forEach(function (line) {
      var words = line.textContent.trim().split(/\s+/);
      line.innerHTML = words.map(function (w) {
        var inner = isAr() ? '<span class="ch">' + esc(w) + '</span>' // Arabic letters must stay joined
          : w.split('').map(function (c) { return '<span class="ch">' + esc(c) + '</span>'; }).join('');
        return '<span class="wd" style="--i:' + (i++) + '">' + inner + '</span>';
      }).join(' ');
    });
    chars = $all('h1[data-letters] .ch');
    cState = chars.map(function () { return { y: 0, s: 1, r: 0 }; });
  }
  var words = [];
  function splitSay() {
    var p = $('[data-say]'); if (!p) return;
    $all('span[data-i18n], em[data-i18n]', p).forEach(function (part) {
      part.innerHTML = part.textContent.split(/(\s+)/).map(function (w) {
        return !w || /^\s+$/.test(w) ? w : '<span class="w">' + esc(w) + '</span>';
      }).join('');
    });
    words = $all('.w', p);
  }

  /* ---------- 2. Hero phone: clock + notifications ---------- */
  var NOTES = [
    { i: '📅', bg: '#2F6BFF', k: 'n1' }, { i: '💬', bg: '#25D366', k: 'n2', gold: true }, { i: '🔎', bg: '#EA4335', k: 'n3' },
    { i: '🛍', bg: '#C2185B', k: 'n4' }, { i: '⚖️', bg: '#3F51B5', k: 'n5' }, { i: '🥐', bg: '#B26A00', k: 'n6' },
    { i: '🏠', bg: '#00897B', k: 'n7', gold: true }, { i: '⭐', bg: '#F9A825', k: 'n8' }
  ];
  var feed = $('[data-feed]'), clockEl = $('[data-clock]'), dateEl = $('[data-date]'), nIdx = 0;
  function tick() {
    var d = new Date();
    if (clockEl) clockEl.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    var loc = isAr() ? 'ar-MA' : root.lang === 'fr' ? 'fr-FR' : 'en-GB';
    try { if (dateEl) dateEl.textContent = d.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) {}
  }
  function pushNote() {
    if (!feed) return;
    var d = NOTES[nIdx % NOTES.length]; nIdx++;
    var el = document.createElement('div');
    el.className = 'note-n' + (d.gold ? ' is-gold' : '');
    el.innerHTML = '<i style="background:' + d.bg + '" aria-hidden="true">' + d.i + '</i><div><b>' + esc(t(d.k + 'a')) + '</b><p>' + esc(t(d.k + 't')) + '</p></div><time>' + esc(t('n.now')) + '</time>';
    $all('time', feed).forEach(function (tm, k) { tm.textContent = t('n.min').replace('{n}', (k + 1) * 2); });
    feed.insertBefore(el, feed.firstChild);
    var all = $all('.note-n', feed);
    if (all.length > 4) { var last = all[all.length - 1]; last.classList.add('out'); setTimeout(function () { last.remove(); }, reduce ? 0 : 350); }
  }
  function resetFeed() { if (!feed) return; feed.innerHTML = ''; nIdx = 0; for (var k = 0; k < (reduce ? 4 : 2); k++) pushNote(); }
  tick(); setInterval(tick, 30000);
  if (!reduce) setInterval(function () { if (visible.hero && !document.hidden) pushNote(); }, 2300);

  /* ---------- 3. Demo sites (two moving rows) ---------- */
  // Real demo websites in /sites, shown with their screenshots (url: a demo that lives on its own address)
  var REAL = {
    'ocozy':       { name: 'O\'Cozy', k: 'k.restaurant', url: 'https://ocozy.remehdy.com/' },
    'dar-zitoun':  { name: 'Dar Zitoun', k: 'k.restaurant' },
    'nour-beauty': { name: 'Nour Beauty Lounge', k: 'k.salon' },
    'al-bassama':  { name: 'Al Bassama', k: 'k.dental' },
    'riad-nakhla': { name: 'Riad Nakhla', k: 'k.riad' },
    'maison-lina': { name: 'Maison Lina', k: 'k.boutique' },
    'atlas-gym':      { name: 'Atlas Gym', k: 'k.gym' },
    'cabinet-alami':  { name: 'Cabinet Alami', k: 'k.law' },
    'rent-car-rabat': { name: 'Rent Car Rabat', k: 'k.car' },
    'al-wafa':        { name: 'Boulangerie Al Wafa', k: 'k.bakery' },
    'immo-hay-riad':  { name: 'Immo Hay Riad', k: 'k.estate' },
    'clinique-nour':      { name: 'Clinique Nour', k: 'k.dental' },
    'ecole-les-oliviers': { name: 'École Les Oliviers', k: 'k.school' },
    'garage-auto-pro':    { name: 'Garage Auto Pro', k: 'k.garage' },
    'yoga-sale':          { name: 'Yoga Salé', k: 'k.yoga' },
    'pharmacie-agdal':    { name: 'Pharmacie Agdal', k: 'k.pharma' },
    'k-bennani':          { name: 'K. Bennani Architecte', k: 'k.arch' },
    'dyafa-traiteur':     { name: 'Dyafa Traiteur', k: 'k.cater' }
  };
  var ROWS = [
    ['ocozy', 'atlas-gym', 'dar-zitoun', 'cabinet-alami', 'nour-beauty', 'rent-car-rabat', 'ecole-les-oliviers', 'al-bassama', 'k-bennani'],
    ['al-wafa', 'riad-nakhla', 'garage-auto-pro', 'immo-hay-riad', 'dyafa-traiteur', 'clinique-nour', 'maison-lina', 'yoga-sale', 'pharmacie-agdal']
  ];
  function cardHTML(slug, hidden) {
    var ah = hidden ? ' aria-hidden="true" tabindex="-1"' : '', r = REAL[slug];
    return '<a class="site" href="' + (r.url || 'sites/' + slug + '/') + '" target="_blank" rel="noopener"' + ah + '>' +
      '<div class="shot"><img src="assets/shots/' + slug + '-desk-720.webp" alt="" loading="lazy" decoding="async" width="720" height="450"></div>' +
      '<div class="meta"><div><b>' + esc(r.name) + '</b><span>' + esc(t(r.k)) + '</span></div><span class="tag tag--live">' + esc(t('any.live')) + ' ↗</span></div></a>';
  }
  var rowEls = $all('[data-row]'), rowOff = [0, 0], rowHold = [false, false];
  function renderRows() {
    rowEls.forEach(function (row, k) {
      var list = ROWS[k] || [];
      row.innerHTML = list.map(function (id) { return cardHTML(id, false); }).join('') + list.map(function (id) { return cardHTML(id, true); }).join('');
      if (!reduce) {
        row.onpointerenter = function () { rowHold[k] = true; };
        row.onpointerleave = function () { rowHold[k] = false; };
      }
    });
    bindCards();
  }
  // Fetch every card picture just before the rows come into view, so none slides in empty
  if (rowEls[0]) { var rowIO = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { $all('[data-row] img').forEach(function (m) { m.loading = 'eager'; }); rowIO.disconnect(); } }, { rootMargin: '700px 0px' }); rowIO.observe(rowEls[0]); }

  /* ---------- 4. Morph: one website, every business ---------- */
  var THEMES = [
    { k: 'gym', url: 'atlasgym.ma', name: 'Atlas Gym', bg: '#0F0F10', fg: '#FFFFFF', ac: '#FF3B30', acfg: '#fff', f: '"Archivo"', w: 800, r: '6px', art: 'linear-gradient(135deg,#FF3B30,#5E0B07)', shape: '18px', rot: '8deg' },
    { k: 'dental', url: 'cliniquenour.ma', name: 'Clinique Nour', bg: '#EAF7F6', fg: '#0B3B3A', ac: '#0FA3A0', acfg: '#fff', f: '"Instrument Sans"', w: 600, r: '999px', art: 'radial-gradient(circle at 30% 30%,#9BEAE6,#0FA3A0)', shape: '50%', rot: '0deg' },
    { k: 'bakery', url: 'alwafa.ma', name: 'Al Wafa', bg: '#F6E7CF', fg: '#4A2A12', ac: '#B5651D', acfg: '#fff', f: '"Fraunces"', w: 700, r: '10px', art: 'radial-gradient(circle at 40% 35%,#F5C27E,#A85A16)', shape: '62% 38% 46% 54% / 48% 56% 44% 52%', rot: '-12deg' },
    { k: 'law', url: 'cabinetalami.ma', name: 'Cabinet Alami', bg: '#F3EEE4', fg: '#1D2B45', ac: '#1D2B45', acfg: '#F3EEE4', f: '"Fraunces"', w: 600, r: '2px', art: 'linear-gradient(160deg,#D2BE93,#7F6A45)', shape: '50% 50% 0 0', rot: '0deg' },
    { k: 'car', url: 'rentcarrabat.ma', name: 'Rent Car Rabat', bg: '#FF7A00', fg: '#141414', ac: '#141414', acfg: '#FF7A00', f: '"Archivo"', w: 800, r: '999px', art: 'linear-gradient(135deg,#141414,#444)', shape: '999px 0 0 999px', rot: '0deg' },
    { k: 'estate', url: 'immohayriad.ma', name: 'Immo Hay Riad', bg: '#1E1F24', fg: '#F2F2F2', ac: '#C8A96A', acfg: '#1E1F24', f: '"Bricolage Grotesque"', w: 700, r: '8px', art: 'linear-gradient(160deg,#D9BE85,#6E5A33)', shape: '14px', rot: '-6deg' }
  ];
  // Point at a name (or tap it) and the website changes. Left alone, it changes by itself. No scrolling needed.
  var morph = $('[data-morph]'), browser = $('[data-browser]'), curTheme = -1, picks = [];
  var mTime = 0, mHold = false, mRest = 0, M_EVERY = 3400;
  if (morph) {
    var mList = $('[data-mlist]', morph);
    mList.innerHTML = THEMES.map(function (th) { // on a computer each name is a small shop sign, in that business's own look
      return '<button type="button" style=\'--sb:' + th.bg + ';--sf:' + th.fg + ';--sa:' + th.art + ';--ss:' + th.shape + ';--sr:' + th.rot + ';--st:' + th.f + ';--sw:' + th.w + '\'><span></span>' +
        '<i class="sg-art" aria-hidden="true"></i><svg class="sg-ic" aria-hidden="true"><use href="#z-' + th.k + '"/></svg></button>';
    }).join('');
    picks = $all('button', mList);
    var pick = function (i) { mTime = 0; mRest = performance.now() + 9000; setTheme(i); };
    picks.forEach(function (b, i) {
      b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') pick(i); });
      b.addEventListener('click', function () { pick(i); });
      b.addEventListener('focus', function () { if (b.matches(':focus-visible')) pick(i); });
    });
    [mList, browser].forEach(function (el) {
      el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') mHold = true; });
      el.addEventListener('pointerleave', function () { mHold = false; });
    });
    var sx = null, sy0 = 0; // phones: swipe the website sideways
    browser.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy0 = e.touches[0].clientY; }, { passive: true });
    browser.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy0; sx = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      var d = (dx < 0 ? 1 : -1) * (root.dir === 'rtl' ? -1 : 1);
      pick((curTheme + d + THEMES.length) % THEMES.length);
    }, { passive: true });
  }
  var LATIN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', ARAB = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
  function scramble(el, to) {
    if (!el) return;
    if (reduce) { el.textContent = to; return; }
    var glyphs = isAr() ? ARAB : LATIN, len = to.length, start = performance.now(), dur = 520;
    clearInterval(el._t);
    el._t = setInterval(function () {
      var k = Math.min(1, (performance.now() - start) / dur), out = '';
      for (var i = 0; i < len; i++) out += (i < len * k || to[i] === ' ') ? to[i] : glyphs[(Math.random() * glyphs.length) | 0];
      el.textContent = out;
      if (k >= 1) { clearInterval(el._t); el.textContent = to; }
    }, 30);
  }
  function setTheme(i, force) {
    if (!browser || (i === curTheme && !force)) return;
    curTheme = i;
    var th = THEMES[i], b = browser.style, key = 'mt.' + th.k + '.';
    b.setProperty('--m-bg', th.bg); b.setProperty('--m-fg', th.fg); b.setProperty('--m-ac', th.ac); b.setProperty('--m-acfg', th.acfg);
    b.setProperty('--m-f', th.f); b.setProperty('--m-w', th.w); b.setProperty('--m-r', th.r); b.setProperty('--m-art', th.art);
    b.setProperty('--m-shape', th.shape); b.setProperty('--m-rot', th.rot);
    morph.style.setProperty('--m-ac', th.ac);
    scramble($('[data-mh]', browser), t(key + 'h'));
    picks.forEach(function (b, k) {
      b.firstChild.textContent = t('mt.' + THEMES[k].k + '.kind');
      b.setAttribute('aria-pressed', String(k === i)); b.style.setProperty('--f', 0);
    });
    var on = picks[i], box = on && on.parentNode; // phones: keep the chosen name in view, without moving the page
    if (box && box.scrollWidth > box.clientWidth) box.scrollBy({ left: on.getBoundingClientRect().left + on.offsetWidth / 2 - box.getBoundingClientRect().left - box.clientWidth / 2, behavior: 'smooth' });
    $('[data-url]', browser).textContent = th.url;
    $('[data-mname]', browser).textContent = th.name;
    $('[data-mcta]', browser).textContent = t(key + 'cta');
    $('[data-mp]', browser).textContent = t(key + 'p');
    $('[data-mgo]', browser).textContent = t(key + 'go');
    $('[data-mchips]', browser).innerHTML = t(key + 'c').split('|').map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('');
    var fl = $('.flash', browser); fl.classList.remove('on'); void fl.offsetWidth; if (!reduce) fl.classList.add('on');
  }
  function morphFrame(ms, now) {
    if (!morph || reduce) return;
    if (!mHold && now > mRest) {
      mTime += ms;
      if (mTime >= M_EVERY) { mTime = 0; setTheme((curTheme + 1) % THEMES.length); }
      if (picks[curTheme]) picks[curTheme].style.setProperty('--f', (mTime / M_EVERY).toFixed(3));
    }
    if (!reduce) {
      var mx = fine ? mouse.x / innerWidth - .5 : 0, my = fine ? mouse.y / innerHeight - .5 : 0;
      var dir = root.dir === 'rtl' ? -1 : 1;
      browser.style.setProperty('--ry', ((-8 + mx * 10) * dir + Math.sin(now / 1600) * 1.5).toFixed(2) + 'deg');
      browser.style.setProperty('--rx', (4 - my * 6).toFixed(2) + 'deg');
    }
  }

  /* ---------- 0. The opening: the logo is drawn, then flies to its place in the menu ---------- */
  (function () {
    if (!root.classList.contains('intro-on')) return;
    var op = $('.opening'), mark = $('.op-mark', op), home = $('.top .logo svg'), left = false;
    function end() { root.classList.add('intro-out', 'intro-done'); if (op.parentNode) op.remove(); }
    function leave() {
      if (left) return; left = true;
      root.classList.add('intro-out');
      if (!mark.animate || !home) { end(); return; }
      var a = mark.getBoundingClientRect(), b = home.getBoundingClientRect(), ease = 'cubic-bezier(.7,0,.2,1)';
      var say = $all('.op-say', op); say.forEach(function (p) { p.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-14px)' }], { duration: 260, fill: 'forwards' }); });
      $('.op-bg', op).animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 660, easing: ease, fill: 'forwards' });
      var fly = mark.animate([{ transform: 'none' }, { transform: 'translate(' + (b.left - a.left) + 'px,' + (b.top - a.top) + 'px) scale(' + b.width / a.width + ')' }], { duration: 660, easing: ease, fill: 'forwards' });
      fly.onfinish = end; setTimeout(end, 1100);
    }
    // Leave once the logo and the sentence are really finished, however slowly the page started
    var parts = op.getAnimations ? op.getAnimations({ subtree: true }).map(function (x) { return x.finished; }) : [];
    if (parts.length) Promise.all(parts).then(function () { setTimeout(leave, 300); }, leave);
    setTimeout(leave, parts.length ? 4000 : 1800);
    ['pointerdown', 'wheel', 'keydown', 'touchmove'].forEach(function (e) { addEventListener(e, leave, { once: true, passive: true }); });
  })();

  /* ---------- 5. Reveal, light on cards, tilt, lean ---------- */
  var rvIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); rvIO.unobserve(e.target); } });
  }, { threshold: .15, rootMargin: '99999px 0px -40px 0px' });
  $all('[data-rv]').forEach(function (el) { rvIO.observe(el); });

  function bindGlow(el) {
    if (el._glow) return; el._glow = true;
    if (fine) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--gx', (e.clientX - r.left) + 'px'); el.style.setProperty('--gy', (e.clientY - r.top) + 'px');
      });
    }
  }
  $all('.glow').forEach(bindGlow);
  if (!fine) { // phones: cards light up as they reach the middle of the screen
    var litIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('is-lit', e.isIntersecting); });
    }, { rootMargin: '-35% 0px -35% 0px' });
    $all('.glow').forEach(function (el) { litIO.observe(el); });
  }

  function bindTilt(el, lift, max) {
    if (!fine || reduce || el._tilt) return; el._tilt = true;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.transform = 'perspective(900px) translateY(' + (-lift) + 'px) rotateX(' + ((.5 - py) * max) + 'deg) rotateY(' + ((px - .5) * max) + 'deg)';
      el.style.setProperty('--gx', px * 100 + '%'); el.style.setProperty('--gy', py * 100 + '%');
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  }
  $all('.tilt').forEach(function (el) { bindTilt(el, 4, 6); });
  function bindCards() { $all('.row .site').forEach(function (c) { c._tilt = false; bindTilt(c, 8, 14); bindCursor(c); }); }

  if (fine && !reduce) {
    $all('.btn:not(.btn-xl), .talk, .logo').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- 6. Gold cursor + click sparks ---------- */
  var cur = $('.cur'), dot = $('.cur-dot'), cp = { x: mouse.x, y: mouse.y };
  function bindCursor(el) {
    if (!fine || !cur || el._cur) return; el._cur = true;
    el.addEventListener('pointerenter', function () { cur.classList.add('big'); });
    el.addEventListener('pointerleave', function () { cur.classList.remove('big'); });
  }
  addEventListener('pointermove', function (e) {
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (fine && !reduce && e.pointerType === 'mouse') root.classList.add('has-cur');
  }, { passive: true });
  document.addEventListener('pointerleave', function () { root.classList.remove('has-cur'); });
  if (fine && !reduce) {
    $all('a, button, summary, label.chip, input, select, textarea').forEach(bindCursor);
    addEventListener('pointerdown', function () { cur.classList.add('press'); });
    addEventListener('pointerup', function () { cur.classList.remove('press'); });
  }
  function sparks(x, y, n) {
    if (reduce || !Element.prototype.animate) return;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span'); s.className = 'spark';
      s.style.left = x + 'px'; s.style.top = y + 'px';
      document.body.appendChild(s);
      var a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 50;
      s.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) scale(0)', opacity: 0 }],
        { duration: 500 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = (function (el) { return function () { el.remove(); }; })(s);
    }
  }
  document.addEventListener('click', function (e) {
    var hit = e.target.closest('.btn, .try-tabs button, .billing button, .ch-chip, .chip, .site');
    if (hit) sparks(e.clientX, e.clientY, 12);
  });

  /* ---------- 7. Nav: highlight the section on screen; WhatsApp bubble after the hero ---------- */
  var navLinks = $all('.nav a');
  var secIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      navLinks.forEach(function (a) { a.classList.toggle('is-here', a.getAttribute('href') === '#' + (e.target.id || 'top')); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['demos', 'try', 'packages', 'process', 'faq', 'services', 'about', 'contact'].forEach(function (id) { var s = document.getElementById(id); if (s) secIO.observe(s); });
  if ($('.hero')) secIO.observe($('.hero')); // the hero is "Home"
  var fab = $('.fab');

  /* ---------- 8. Gold-dust logo ---------- */
  var cv = $('[data-dust]'), ctx = cv && cv.getContext('2d'), dots = [], dpr = Math.min(2, devicePixelRatio || 1), dm = { x: -9999, y: -9999 };
  function buildDust() {
    if (!cv) return;
    var size = cv.clientWidth; if (!size) return;
    cv.width = cv.height = Math.round(size * dpr);
    var mark = document.getElementById('mark');
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="166 171 399 399" width="400" height="400" style="color:#fff">' + mark.innerHTML + '</svg>';
    var img = new Image();
    img.onload = function () {
      var off = document.createElement('canvas'); off.width = off.height = 400;
      var o = off.getContext('2d'); o.drawImage(img, 0, 0, 400, 400);
      var data = o.getImageData(0, 0, 400, 400).data, step = size < 340 ? 4 : 3, sc = cv.width / 400 * .84, pad = cv.width * .08, old = dots;
      dots = [];
      for (var y = 0; y < 400; y += step) for (var x = 0; x < 400; x += step) {
        if (data[(y * 400 + x) * 4 + 3] > 120) {
          var o2 = old[dots.length];
          dots.push({ tx: pad + x * sc, ty: pad + y * sc, x: o2 ? o2.x : Math.random() * cv.width, y: o2 ? o2.y : Math.random() * cv.height, vx: 0, vy: 0,
            c: dustPal()[(Math.random() * 4) | 0], s: (Math.random() * 1.1 + 1.4) * dpr, ph: Math.random() * 6.28 });
        }
      }
      if (reduce) { dots.forEach(function (d) { d.x = d.tx; d.y = d.ty; }); drawDust(0); }
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function isLight() { return root.getAttribute('data-theme') === 'light'; }
  function dustPal() { return isLight() ? ['#9A6A12', '#B5832A', '#7A520B', '#C79A3A'] : ['#E3B655', '#F6DC97', '#C79A3A', '#FFF1C9']; }
  new MutationObserver(function () {
    var pal = dustPal(); dots.forEach(function (d) { d.c = pal[(Math.random() * 4) | 0]; });
    if (reduce && dots.length) drawDust(0);
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  function scatterDust() {
    dots.forEach(function (d) { var a = Math.random() * 6.28, r = cv.width * (.6 + Math.random() * .6); d.x = cv.width / 2 + Math.cos(a) * r; d.y = cv.height / 2 + Math.sin(a) * r; d.vx = d.vy = 0; });
  }
  function drawDust(now) {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.globalCompositeOperation = isLight() ? 'source-over' : 'lighter';
    var R = 90 * dpr;
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      if (!reduce) {
        var dx = d.x - dm.x, dy = d.y - dm.y, dd = dx * dx + dy * dy;
        if (dd < R * R) { var dist = Math.sqrt(dd) || 1, push = (1 - dist / R) * 6 * dpr; d.vx += dx / dist * push; d.vy += dy / dist * push; }
        d.vx += (d.tx + Math.sin(now / 700 + i) * .25 * dpr - d.x) * .045; d.vy += (d.ty - d.y) * .045;
        d.vx *= .82; d.vy *= .82; d.x += d.vx; d.y += d.vy;
      }
      ctx.globalAlpha = reduce ? .9 : .55 + .45 * Math.sin(now / 500 + d.ph);
      ctx.fillStyle = d.c; ctx.fillRect(d.x, d.y, d.s, d.s);
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
  if (cv) {
    var dustMove = function (e) { var r = cv.getBoundingClientRect(); dm.x = (e.clientX - r.left) * dpr; dm.y = (e.clientY - r.top) * dpr; };
    cv.addEventListener('pointermove', dustMove);
    cv.addEventListener('pointerdown', function (e) {
      dustMove(e);
      dots.forEach(function (d) { var dx = d.x - dm.x, dy = d.y - dm.y, dd = Math.hypot(dx, dy) || 1; d.vx += dx / dd * 18 * dpr; d.vy += dy / dd * 18 * dpr; });
    });
    cv.addEventListener('pointerleave', function () { dm.x = dm.y = -9999; });
    new IntersectionObserver(function (es) {
      var was = visible.dust; visible.dust = es[0].isIntersecting;
      if (visible.dust && !was && !reduce) scatterDust(); // fly in each time it appears
    }, { threshold: .3 }).observe(cv);
    buildDust();
    addEventListener('resize', function () { clearTimeout(buildDust._t); buildDust._t = setTimeout(buildDust, 200); });
  }

  /* ---------- 9. Hero letters ---------- */
  var hero = $('.hero'), heroCopy = $('.hero-copy'), phone = $('.phone'), tilt = { x: 0, y: 0 }, hm = { x: -9999, y: -9999 };
  if (hero && fine && !reduce) {
    hero.addEventListener('pointermove', function (e) {
      hm.x = e.clientX; hm.y = e.clientY;
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (e.clientX - r.left) + 'px'); hero.style.setProperty('--my', (e.clientY - r.top) + 'px'); hero.style.setProperty('--lit', 1);
    });
    hero.addEventListener('pointerleave', function () { hm.x = hm.y = -9999; hero.style.setProperty('--lit', 0); });
  }
  // Where each letter rests on the page. Measured once, so the browser is not asked 60+ times a second.
  function measureLetters() {
    cState.forEach(function (st, i) {
      var c = chars[i], x = c.offsetWidth / 2, y = c.offsetHeight / 2;
      for (var n = c; n; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      st.cx = x; st.cy = y;
    });
  }
  if (hero && fine) hero.addEventListener('pointerenter', measureLetters);
  function letters(dt, now) {
    var shift = Math.min(scrollY, innerHeight) * .16 - scrollY;
    for (var i = 0; i < chars.length; i++) {
      var c = chars[i], st = cState[i], f = 0;
      if (fine && hm.x > -999 && st.cx) {
        var cx = st.cx, cy = st.cy + shift;
        f = Math.max(0, 1 - Math.hypot(hm.x - cx, hm.y - cy) / 190); f = f * f * (3 - 2 * f);
        st.r = lerp(st.r, (hm.x - cx) / 190 * f * -10, .18 * dt);
      } else st.r = lerp(st.r, 0, .18 * dt);
      var idle = fine ? 0 : Math.sin(now / 420 - i * .35) * 3;
      st.y = lerp(st.y, -f * 26 + idle, .18 * dt);
      st.s = lerp(st.s, 1 + f * .22, .18 * dt);
      var still = Math.abs(st.y) < .02 && Math.abs(st.r) < .02 && st.s < 1.001;
      if (still && st.still) continue; // resting letters cost nothing
      st.still = still;
      c.style.transform = still ? '' : 'translateY(' + st.y.toFixed(2) + 'px) scale(' + st.s.toFixed(3) + ') rotate(' + st.r.toFixed(2) + 'deg)';
      c.style.color = f > .35 ? 'var(--gold)' : '';
    }
  }

  /* ---------- 9b. Hero: floating cards + business band ---------- */
  var fcs = $all('.fc').map(function (el) { return { el: el, d: +el.getAttribute('data-depth') || 40, x: 0, y: 0 }; });
  var band = $('[data-band]'), bandOff = 0;
  var BAND = ['restaurant', 'dental', 'gym', 'law', 'car', 'bakery', 'estate', 'salon', 'riad', 'school', 'pharma', 'garage'];
  function renderBand() {
    if (!band) return;
    var one = BAND.map(function (k) { return '<span>' + esc(t('k.' + k)) + '</span><i>✦</i>'; }).join('');
    band.innerHTML = one + one;
  }

  /* ---------- 9c. Statement: a 2 AM search where your business climbs to the top ---------- */
  var srch = $('[data-search]'), sQ = srch && $('[data-q]', srch), sName = srch && $('[data-sname]', srch), sRows = srch ? $all('.r', srch) : [], sTimer = null, sIdx = 0;
  function srchState(top) {
    sRows.forEach(function (r) {
      var you = r.classList.contains('r--you'), i = +r.getAttribute('data-i') || 0;
      r.style.setProperty('--p', top ? (you ? 0 : i + 1) : (you ? 3 : i));
    });
    srch.classList.toggle('is-top', top);
  }
  function srchCycle() {
    if (!srch) return;
    clearTimeout(sTimer);
    var qs = t('say.q').split('|'), ns = t('say.n').split('|'), i = sIdx % qs.length, q = qs[i], k = 0;
    sIdx++;
    sName.textContent = ns[i] || ns[0];
    var ic = ['dental', 'car', 'restaurant'][i % 3]; $('[data-sicon]', srch).setAttribute('href', '#z-' + ic); srch.setAttribute('data-kind', ic);
    if (reduce) { sQ.textContent = q; srch.classList.add('is-res'); srchState(true); return; }
    srch.classList.remove('is-res'); srchState(false); sQ.textContent = '';
    (function type() {
      if (!visible.say) { sTimer = setTimeout(type, 400); return; }
      sQ.textContent = q.slice(0, ++k);
      if (k < q.length) { sTimer = setTimeout(type, 55 + Math.random() * 55); return; }
      sTimer = setTimeout(function () {
        srch.classList.add('is-res');
        sTimer = setTimeout(function () { srchState(true); sTimer = setTimeout(srchCycle, 2800); }, 900);
      }, 380);
    })();
  }

  /* ---------- 9d. Services: the little scenes only play while on screen ---------- */
  var svcGrid = $('.svc-grid');
  if (svcGrid) new IntersectionObserver(function (es) { svcGrid.classList.toggle('is-live', es[0].isIntersecting); }).observe(svcGrid);

  /* ---------- 9e. About: Mehdi's name runs behind him, a light follows the mouse on his photo ---------- */
  var nameTrack = $('[data-name-track]'), aboutSec = $('#about'), nameOff = 0;
  if (nameTrack) { var nm = '<span>Mehdi Aoujdad</span><i>✦</i>'; nameTrack.innerHTML = nm + nm + nm + nm + nm + nm; }
  var portrait = $('[data-portrait]');
  if (portrait && fine) {
    portrait.addEventListener('pointermove', function (e) {
      var r = portrait.getBoundingClientRect();
      portrait.style.setProperty('--lx', (e.clientX - r.left) + 'px'); portrait.style.setProperty('--ly', (e.clientY - r.top) + 'px');
    });
  }
  if (portrait && !fine) new IntersectionObserver(function (es) { portrait.classList.toggle('is-lit', es[0].isIntersecting); }, { rootMargin: '-30% 0px -30% 0px' }).observe(portrait);

  /* ---------- 9f. Sections far from the screen stop animating ---------- */
  var offIO = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('is-off', !e.isIntersecting); }); }, { rootMargin: '150px 0px' });
  $all('main > section').forEach(function (x) { offIO.observe(x); });

  /* ---------- 10. One loop for everything that moves ---------- */
  var prog = $('.progress'), stepsList = $('[data-steps-line]'), stepItems = $all('.step'), sayP = $('[data-say]');
  var lastY = scrollY, vel = 0, last = performance.now();
  watch(hero, 'hero', '0px'); watch(srch, 'say'); watch(aboutSec, 'about'); watch($('.chat-phone'), 'chat', '0px'); watch($('.contact-main'), 'form', '0px'); watch($('[data-rows]'), 'rows'); watch(morph, 'morph', '0px');
  function frame(now) {
    var dt = Math.min(50, now - last) / 16.67; last = now;
    var y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    vel = lerp(vel, y - lastY, .2); lastY = y;
    if (prog) prog.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (fab) fab.classList.toggle('is-on', y > innerHeight * .8 && !visible.chat && !visible.form);

    if (visible.hero && !reduce) {
      var hy = Math.min(y, innerHeight);
      heroCopy.style.transform = 'translateY(' + (hy * .16).toFixed(1) + 'px)';
      heroCopy.style.opacity = (1 - hy / (innerHeight * 1.2)).toFixed(3);
      var tx = fine ? (mouse.y / innerHeight - .5) * -14 : Math.sin(now / 1400) * 4, ty = fine ? (mouse.x / innerWidth - .5) * 18 : Math.cos(now / 1700) * 6;
      tilt.x = lerp(tilt.x, tx, .08 * dt); tilt.y = lerp(tilt.y, ty, .08 * dt);
      phone.style.transform = 'translateY(' + (hy * -.08).toFixed(1) + 'px) rotateX(' + tilt.x.toFixed(2) + 'deg) rotateY(' + tilt.y.toFixed(2) + 'deg)';
      phone.style.setProperty('--glare', (45 + tilt.y * 2).toFixed(1) + '%');
      letters(dt, now);
      for (var f = 0; f < fcs.length; f++) {
        var c = fcs[f], mx = fine ? (mouse.x / innerWidth - .5) * c.d : 0, my = fine ? (mouse.y / innerHeight - .5) * c.d : 0;
        c.x = lerp(c.x, mx, .07 * dt); c.y = lerp(c.y, my, .07 * dt);
        c.el.style.transform = 'translate3d(' + c.x.toFixed(1) + 'px,' + (c.y + Math.sin(now / 1100 + f * 1.7) * 7 - hy * c.d / 300).toFixed(1) + 'px,0)';
      }
      if (band) {
        var bw = band.scrollWidth / 2;
        bandOff = (bandOff + (.7 + Math.min(Math.abs(vel) * .45, 14)) * dt) % bw;
        band.style.transform = 'translateX(' + (-bandOff).toFixed(1) + 'px)';
      }
    }
    if (visible.about && nameTrack && !reduce) {
      var ar = aboutSec.getBoundingClientRect(), ap = (innerHeight - ar.top) / (innerHeight + ar.height), half = nameTrack.scrollWidth / 2;
      nameOff += .5 * dt;
      nameTrack.style.transform = 'translateX(' + (-((nameOff + ap * 700) % half)).toFixed(1) + 'px)';
    }

    if (visible.morph) morphFrame(dt * 16.67, now);

    if (visible.rows && !reduce) {
      rowEls.forEach(function (row, k) {
        var dir = +row.getAttribute('data-row'), half = (row.scrollWidth + 16) / 2;
        var speed = rowHold[k] ? .12 : .55 + Math.min(Math.abs(vel) * .35, 14);
        rowOff[k] = (rowOff[k] + speed * dt) % half;
        var x = dir > 0 ? -rowOff[k] : rowOff[k] - half;
        row.style.transform = 'translateX(' + x.toFixed(1) + 'px) skewX(' + clamp(-vel * .12 * dir, -6, 6).toFixed(2) + 'deg)';
      });
    }

    if (sayP) {
      var r = sayP.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) {
        var p = (innerHeight * .85 - r.top) / (r.height + innerHeight * .35);
        var lit = reduce ? words.length : Math.round(clamp(p, 0, 1) * words.length);
        for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < lit);
      }
    }

    if (stepsList && !root.classList.contains('route-steps')) { // on computer route.js does this
      var sr = stepsList.getBoundingClientRect();
      if (sr.top < innerHeight && sr.bottom > 0) {
        var sp = reduce ? 1 : clamp((innerHeight * .7 - sr.top) / (sr.height * .9 + innerHeight * .25), 0, 1);
        stepsList.style.setProperty('--line', sp.toFixed(3));
        stepItems.forEach(function (s, k) { s.classList.toggle('on', sp >= k / Math.max(1, stepItems.length - 1) - .02); });
      }
    }

    if (visible.dust && dots.length && !reduce) drawDust(now);

    if (fine && !reduce && cur) {
      cp.x = lerp(cp.x, mouse.x, .22 * dt); cp.y = lerp(cp.y, mouse.y, .22 * dt);
      cur.style.transform = 'translate(' + cp.x.toFixed(1) + 'px,' + cp.y.toFixed(1) + 'px)';
      dot.style.transform = 'translate(' + mouse.x + 'px,' + mouse.y + 'px)';
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Start, and redo the texts when the language changes ---------- */
  function renderTexts() {
    splitHeadline(); splitSay(); tick(); resetFeed(); renderRows(); renderBand(); sIdx = 0; srchCycle();
    if (morph) setTheme(Math.max(0, curTheme), true);
  }
  renderTexts();
  document.addEventListener('remehdy:lang', renderTexts);
  requestAnimationFrame(frame);
})();
