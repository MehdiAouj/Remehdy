/* Small helpers shared by the newer demos (tools/demos/build.py). Loaded before app.js; uses window.DEMO at run time. */
window.KIT = (function () {
  'use strict';
  var IX = { fr: 0, ar: 1, en: 2 };
  function D() { return window.DEMO; }
  var K = {
    $: function (s, el) { return (el || document).querySelector(s); },
    $all: function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); },
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); },
    L: function (a) { return Array.isArray(a) ? a[IX[D().lang()]] : a; },              // [fr, ar, en] -> the current language
    num: function (n) { return Math.round(n).toLocaleString('fr-FR').replace(/\s/g, '\u00a0'); },
    mad: function (n) { var l = D().lang(), v = K.num(n); return l === 'ar' ? v + '\u00a0درهم' : l === 'en' ? 'MAD\u00a0' + v : v + '\u00a0MAD'; },
    now: function () { return new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Casablanca' })); },
    iso: function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); },
    plus: function (n) { var d = K.now(); d.setDate(d.getDate() + n); return d; },
    day: function (d, o) { if (typeof d === 'string') d = new Date(d + 'T12:00'); return d.toLocaleDateString(D().lang() + '-MA', o || { weekday: 'long', day: 'numeric', month: 'long' }); },
    hm: function (m) { var h = Math.floor(m / 60), x = String(m % 60).padStart(2, '0'); return D().lang() === 'fr' ? h + '\u00a0h' + (x === '00' ? '' : '\u00a0' + x) : h + ':' + x; },
    send: function (lines) { window.open(D().wa(lines.filter(function (x) { return x != null; }).join('\n')), '_blank', 'noopener'); },
    fill: function (s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); },
    // Buttons that behave like one choice: <div data-pick="name"><button data-v="x">
    pick: function (box, value, fn) {
      function set(v) { value = v; K.$all('[data-v]', box).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === v)); }); }
      box.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b && !b.disabled) { set(b.dataset.v); fn(b.dataset.v); } });
      set(value); return { set: set, get: function () { return value; } };
    },
    // A number that rolls to its new value instead of jumping
    roll: function (el, to, fmt) {
      fmt = fmt || K.mad; var from = el.__v; el.__v = to; el.__t = (el.__t || 0) + 1; var id = el.__t, t0 = performance.now();
      if (reduce || from == null || from === to || document.hidden) { el.textContent = fmt(to); return; }
      (function step(now) { if (el.__t !== id) return; var p = Math.min(1, Math.max(0, now - t0) / 420), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(p < 1 ? from + (to - from) * e : to); if (p < 1) requestAnimationFrame(step); })(t0);
    },
    // Form -> WhatsApp. check() returns the message to show, or ''. Only then lines() is sent.
    form: function (f, check, lines) {
      var er = K.$('.form-error', f);
      f.addEventListener('submit', function (e) { e.preventDefault(); er.textContent = check() || ''; if (er.textContent) { er.style.animation = 'none'; void er.offsetWidth; er.style.animation = reduce ? '' : 'shake .4s'; } else K.send(lines()); });
      f.addEventListener('input', function () { er.textContent = ''; });
    },
    // Next n open days as chips. skip(date) -> true leaves a day out. Returns { draw, get }.
    days: function (box, n, skip, fn) {
      var L = [], cur = 0; for (var i = 1; L.length < n && i < 40; i++) { var d = K.plus(i); if (!skip(d)) L.push(d); }
      function draw() { box.innerHTML = L.map(function (d, i) { return '<button type="button" class="chip" data-d="' + i + '" aria-pressed="' + (i === cur) + '" aria-label="' + K.esc(K.day(d)) + '"><span>' + K.esc(K.day(d, { weekday: 'short' }).replace('.', '')) + '</span><b>' + d.getDate() + '</b></button>'; }).join(''); }
      box.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; cur = +b.dataset.d; draw(); K.$('[data-d="' + cur + '"]', box).focus(); if (fn) fn(L[cur]); });
      return { draw: draw, get: function () { return L[cur]; } };
    }
  };

  /* ---------- Motion shared by all these sites. Small on purpose; nothing moves with prefers-reduced-motion. ---------- */
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 1. Titles, texts and pictures arrive as you scroll to them
  K.$all('main .head>h2, main .split2>*, main .t2, main .head>.lead').forEach(function (el) {
    if (el.closest('.hero,.hf') || el.closest('.reveal') || el.matches('form,.form') || K.$('.t2,form', el)) return;
    el.classList.add('reveal');
  });
  K.$all('main form.form, main .form').forEach(function (el) { if (!el.closest('.reveal')) el.classList.add('reveal'); });
  // 2. Groups of cards come in one after the other, once
  var groups = '[data-cars],[data-goods],[data-homes],[data-slots],[data-plans],[data-times],[data-in]';
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return; var g = en.target; io.unobserve(g);
        Array.prototype.forEach.call(g.children, function (c, k) { c.style.setProperty('--k', Math.min(k, 9)); });
        g.classList.remove('k-wait'); g.classList.add('k-in'); setTimeout(function () { g.classList.remove('k-in'); }, 1900);
      });
    }, { rootMargin: '99999px 0px -8% 0px' });
    K.$all(groups).forEach(function (g) { if (g.hasAttribute('data-stagger')) return; g.classList.add('k-wait'); io.observe(g); });
  }
  // 3. Lights pinned to a spot of a photo: <i class="fx glow" data-at="x,y,size"> (0..1 of the photo), next to its <img>
  var fx = K.$all('.fx[data-at]');
  function place() {
    fx.forEach(function (f) {
      var im = K.$(':scope > img', f.parentElement), a = f.dataset.at.split(',').map(Number), W = im.offsetWidth, H = im.offsetHeight, cs = getComputedStyle(im);
      var s = Math.max(W / 1536, H / 1024), op = cs.objectPosition.split(' ').map(parseFloat), x = (W - 1536 * s) * op[0] / 100 + a[0] * 1536 * s, y = (H - 1024 * s) * op[1] / 100 + a[1] * 1024 * s;
      if (document.documentElement.dir === 'rtl' && cs.transform.indexOf('matrix(-') === 0) x = W - x;
      var z = a[2] * 1536 * s; f.style.cssText += ';left:' + (im.offsetLeft + x - z / 2) + 'px;top:' + (im.offsetTop + y - z / 2) + 'px;width:' + z + 'px;height:' + z + 'px;visibility:' + (x < 0 || x > W || y < 0 || y > H ? 'hidden' : 'visible');
    });
  }
  if (fx.length) { addEventListener('resize', place); addEventListener('load', place); new MutationObserver(place).observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] }); setTimeout(place, 60); }
  // 4. The big photo leans a little toward the mouse, and drifts on scroll
  var hm = K.$('.hf-m');
  if (hm && !reduce) {
    var mx = 0, my = 0, cx = 0, cy = 0, run = 0, box = hm.parentElement;
    var tick = function () {
      cx += (mx - cx) * .07; cy += (my - cy) * .07; var sy = Math.min(scrollY, innerHeight);
      hm.style.translate = (cx * -11).toFixed(2) + 'px ' + (cy * -8 + (innerWidth > 760 ? sy * .1 : 0)).toFixed(2) + 'px';
      run = Math.abs(mx - cx) + Math.abs(my - cy) > .003 ? requestAnimationFrame(tick) : 0;
    }, go = function () { if (!run) run = requestAnimationFrame(tick); };
    if (matchMedia('(hover:hover)').matches) box.addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; go(); });
    addEventListener('scroll', function () { if (scrollY < innerHeight * 1.2) go(); }, { passive: true });
  }
  // 5. Tiny floating specks (chalk, flour, pollen): <div class="motes" data-n="14">
  K.$all('.motes').forEach(function (m) {
    if (reduce) return; for (var i = 0; i < +m.dataset.n; i++) { var p = document.createElement('i'); p.style.cssText = 'left:' + (Math.random() * 100) + '%;top:' + (20 + Math.random() * 80) + '%;--s:' + (2 + Math.random() * 4).toFixed(1) + 'px;--x:' + (Math.random() * 80 - 40).toFixed(0) + 'px;animation-duration:' + (9 + Math.random() * 10).toFixed(1) + 's;animation-delay:-' + (Math.random() * 18).toFixed(1) + 's'; m.appendChild(p); }
  });
  // 6. Loops rest while their section is off screen
  if ('IntersectionObserver' in window) { var lo = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('fx-off', !e.isIntersecting); }); }); K.$all('.hero,.hf,[data-loop]').forEach(function (h) { lo.observe(h); }); }
  return K;
})();
