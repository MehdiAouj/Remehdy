/* =========================================================
   Remehdy — the route
   A map road runs down the whole page, behind the content. A gold marker drives along it
   while you scroll, goes around the stops, through the 4 steps, and arrives at the name in the footer.
   The road is built from where things really are on the page, so it is rebuilt when the layout changes.
   ========================================================= */
(function () {
  'use strict';
  var root = document.documentElement, body = document.body;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var ICONS = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    site: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 9h18M7 13h5M7 16h3"/>',
    chat: '<path d="M4 5.5h16v11h-9L6.5 20v-3.500H4z"/><path d="M8.500 11h.01M12 11h.01M15.500 11h.01"/>',
    tag: '<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="8.500" cy="8.500" r="1.300"/>',
    pen: '<path d="m4 20 1-4.500L16 4.500l3.500 3.500L8.500 19z"/><path d="m13.500 7 3.500 3.500"/>',
    ask: '<path d="M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .5-1.500 1.100-1.500 2.300"/><path d="M12 18.200h.01"/>',
    shop: '<path d="M4.500 10v10h15V10M3 9.500 5 4h14l2 5.500a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Z"/><path d="M10 20v-5h4v5"/>'
  };

  var box = document.createElement('div');
  box.className = 'route'; box.setAttribute('aria-hidden', 'true');
  body.insertBefore(box, body.firstChild);
  var steps = document.querySelectorAll('.step');
  var pts, keys, STEP = 6, total = 0, chunks = [], stops = [], me = null, stepLens = [], cur = -1, W = 0;

  /* ---------- Plan the road ---------- */
  function plan() {
    var rtl = root.dir === 'rtl', wide = innerWidth >= 980, sy = scrollY;
    W = root.clientWidth;
    var fx = function (x) { return rtl ? W - x : x; }; // written left-to-right, mirrored for Arabic
    var R = function (s) {
      var el = typeof s === 'string' ? $(s) : s; if (!el) return null;
      var r = el.getBoundingClientRect(), l = rtl ? W - r.right : r.left;
      return { l: l, r: l + r.width, t: r.top + sy, b: r.bottom + sy, cx: l + r.width / 2, cy: (r.top + r.bottom) / 2 + sy };
    };
    // where the words of a title really end
    var T = function (s) {
      var el = $(s), g = document.createRange(); g.selectNodeContents(el);
      var r = g.getBoundingClientRect(), l = rtl ? W - r.right : r.left;
      return { l: l, r: l + r.width, t: r.top + sy, b: r.bottom + sy, cy: (r.top + r.bottom) / 2 + sy };
    };
    var wrap = R('.foot .wrap > .foot-top'), m = Math.max(8, wrap.l * .5), L = m, E = W - m;
    var out = []; // {x, y, a: heading (0 = right, 90 = down, 180 = left), stop, k: scroll key}
    var go = function (x, y, a, extra) { var p = { x: x, y: y, a: a === undefined ? 90 : a }; for (var n in extra) p[n] = extra[n]; out.push(p); };
    var say = R('.say'), svc = R('#services'), mor = R('.morph'), dem = R('#demos'), tr = R('#try'), pk = R('#packages'),
      pr = R('#process'), ab = R('#about'), fq = R('#faq'), ct = R('#contact'), ft = R('.foot'), word = R('.foot-word'), hero = R('.hero');

    // a place along the signature (it is never mirrored, even in Arabic)
    var onWord = function (f) { return word.l + (word.r - word.l) * (rtl ? 1 - f : f); };

    if (wide) {
      var dots = Array.prototype.map.call(document.querySelectorAll('.step-dot'), R);
      go(W * .5, hero.b + 2);
      go(W * .32, say.t + 50, 180);
      go(L, R('[data-say]').t);
      go(L, say.b - 90);
      var h = T('#services-title'); go(W * .46, svc.t + 6, 0); go(Math.min(W * .74, wrap.r - 90), Math.max(h.cy + 30, svc.t + 120), 0, { stop: 'site' });
      go(E, R('.svc-grid').cy);
      h = T('.morph h2'); go(W * .34, mor.t + 6, 180);
      go(L, h.t + 6);
      go(L, mor.b - 90);
      h = T('#demos-title'); go(h.r + 60, h.cy + 40);
      go(h.r + 60, R('[data-rows]').b - 20);
      h = T('#try-title'); go(Math.min(h.r + 110, wrap.r - 60), h.t - 12, 0, { stop: 'chat' });
      go(E, R('.owner').cy);
      go(W * .5, pk.t + 6, 180);
      h = T('#packages-title'); go(Math.max(h.l - 110, wrap.l + 60), h.t - 4, 180, { stop: 'tag' });
      go(L, R('.pk-grid').cy);
      go(L, R('.pk-custom').b);
      h = T('#process-title'); var px = Math.min(Math.max(h.r + 150, W * .7), wrap.r - 170), d0 = dots[0];
      go(W * .42, pr.t + 6, 0);
      go(px, h.cy - 6, 0, { stop: 'pen' });
      var turn = Math.max(h.b + 20, d0.cy - 66);
      go(px + 100, (h.cy + turn) / 2, 90);
      go(W * .5, turn, 180);
      go(Math.max(10, d0.cx - 48), d0.cy - 32, 90);
      dots.forEach(function (d, i) { go(d.cx, d.cy, i ? 0 : 0, { k: d.cy - 40 + i * 70, step: i }); });
      go(E, d0.cy + 48, 90, { k: d0.cy + 230 }); // turns before it reaches the words
      go(E, ab.t + 40);
      go(E, ab.b - 60);
      h = R('#faq .head'); var fl = R('.faq-list'), fy = fl.t + (fl.b - fl.t) * .62;
      go(W * .34, fq.t - 10, 180);
      go(L, fl.t - 6); // (the title is sticky, so the list is measured instead)
      go((h.l + h.r) / 2 - 20, fy, 0, { stop: 'ask' });
      go(h.r - 40, fl.b - 20);
      var side = R('.contact-side'), main = R('.contact-main'), gut = (side.r + main.l) / 2;
      go(gut, main.t + 60);
      go(gut, main.b - 10);
      go(gut - 110, R('.foot-top').cy + 30, 180, { stop: 'shop' });
      go(onWord(rtl ? .91 : .23), word.t - 14);
    } else {
      // Phone: along the edges, crossing over between the sections
      var side2 = false, edge = function () { return side2 ? E : L; };
      go(W * .5, hero.b + 2); go(L, say.t + 60);
      [[svc, 'site'], [mor, 0], [tr, 'chat'], [pk, 'tag'], [pr, 'pen'], [ab, 0], [fq, 'ask'], [ct, 0], [ft, 0]].forEach(function (s) {
        var gap = parseFloat(getComputedStyle(s[0] === svc ? $('#services') : $('#faq')).paddingTop) || 80;
        go(edge(), s[0].t - gap * .75);
        if (s[1]) go(W * .5, s[0].t + 14, side2 ? 180 : 0, { stop: s[1] });
        side2 = !side2;
        go(edge(), s[0].t + gap * .8);
      });
      go(edge(), word.t - 110); go(W * .5, word.t - 34, side2 ? 180 : 0, { stop: 'shop' }); go(onWord(side2 === rtl ? .75 : .23), word.t - 12, 90);
    }
    return { out: out, fx: fx, rtl: rtl, wide: wide, r: wide ? 38 : 26 };
  }

  /* ---------- Draw it ---------- */
  function build() {
    var P = plan(), o = P.out, d = '', marks = [], raw = [], run = 0;
    // The curve is worked out here: asking the browser (getPointAtLength) froze the page for 3 seconds.
    var add = function (x, y) { var z = raw[raw.length - 1]; if (z) run += Math.hypot(x - z[0], y - z[1]); raw.push([x, y, run]); };
    var X = function (x) { return P.fx(x).toFixed(1); }, sw = P.rtl ? 0 : 1;
    var V = function (p) { var a = p.a * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; };
    var lastKey = -1e9, addKey = function (k) { lastKey = Math.max(lastKey + 1, k); marks.push([run, lastKey]); };
    stops = []; stepLens = [];
    o.forEach(function (p, i) {
      if (!i) { d = 'M' + X(p.x) + ' ' + p.y; add(p.x, p.y); }
      else {
        var q = o[i - 1], dx = Math.abs(p.x - q.x), dy = Math.abs(p.y - q.y), v1 = V(q), v2 = V(p);
        var c1 = Math.abs(v1[0]) > .5 ? clamp(dx * .5, 30, 420) : clamp(dy * .5, 30, 420), c2 = Math.abs(v2[0]) > .5 ? clamp(dx * .5, 30, 420) : clamp(dy * .5, 30, 420);
        d += 'C' + X(q.x + v1[0] * c1) + ' ' + (q.y + v1[1] * c1) + ' ' + X(p.x - v2[0] * c2) + ' ' + (p.y - v2[1] * c2) + ' ' + X(p.x) + ' ' + p.y;
        var bx = q.x + v1[0] * c1, by = q.y + v1[1] * c1, ex = p.x - v2[0] * c2, ey = p.y - v2[1] * c2, n = Math.max(24, Math.ceil((dx + dy) / 8));
        for (var j = 1; j <= n; j++) { var t = j / n, w = 1 - t, A = w * w * w, B = 3 * w * w * t, C = 3 * w * t * t, D = t * t * t; add(A * q.x + B * bx + C * ex + D * p.x, A * q.y + B * by + C * ey + D * p.y); }
      }
      if (p.stop) {
        addKey(p.y - 40);
        // a roundabout: one full turn above the road, the stop sits in the middle
        var f = (p.a === 180) ? sw : 1 - sw, r = P.r;
        d += 'A' + r + ' ' + r + ' 0 0 ' + f + ' ' + X(p.x) + ' ' + (p.y - 2 * r) + 'A' + r + ' ' + r + ' 0 0 ' + f + ' ' + X(p.x) + ' ' + p.y;
        for (var h = 1; h <= 48; h++) { var th = Math.PI / 2 + (p.a === 180 ? 1 : -1) * h / 48 * Math.PI * 2; add(p.x + Math.cos(th) * r, p.y - r + Math.sin(th) * r); }
        stops.push({ i: p.stop, x: P.fx(p.x), y: p.y - r, at: marks[marks.length - 1][0] + r * 3 });
        addKey(p.y + 60);
      } else addKey(p.k === undefined ? p.y : p.k);
      if (p.step !== undefined) stepLens.push(marks[marks.length - 1][0]);
    });
    total = run;

    // points every few pixels, each with the scroll height at which the marker reaches it
    pts = []; keys = [];
    for (var l = 0, k = 0, u = 0; l <= total; l += STEP) {
      while (u < raw.length - 2 && raw[u + 1][2] < l) u++;
      var e = raw[u], g2 = raw[u + 1], s2 = g2[2] > e[2] ? (l - e[2]) / (g2[2] - e[2]) : 0;
      pts.push([P.fx(e[0] + (g2[0] - e[0]) * s2), e[1] + (g2[1] - e[1]) * s2]);
      while (k < marks.length - 2 && marks[k + 1][0] < l) k++;
      var a = marks[k], b = marks[k + 1] || a, t = b[0] > a[0] ? clamp((l - a[0]) / (b[0] - a[0]), 0, 1) : 1;
      keys.push(a[1] + (b[1] - a[1]) * t);
    }
    var H = body.offsetHeight;
    box.style.height = H + 'px';
    var svg = '<svg width="' + W + '" height="' + H + '"><path class="rt-road" d="' + d + '"/>';
    // the gold line is cut in short pieces, so only one small piece is repainted while scrolling
    var N = 90; chunks = [];
    for (var i = 0; i < pts.length - 1; i += N) {
      var part = pts.slice(i, i + N + 1);
      chunks.push({ from: i * STEP, len: (part.length - 1) * STEP, v: -1 });
      svg += '<path class="rt-gold" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1" visibility="hidden" d="M' + part.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + '"/>';
    }
    svg += '</svg>' + stops.map(function (s) { return '<span class="rt-stop" style="left:' + s.x.toFixed(1) + 'px;top:' + s.y.toFixed(1) + 'px"><svg viewBox="0 0 24 24">' + ICONS[s.i] + '</svg></span>'; }).join('') +
      '<span class="rt-me"><svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="13" fill="#E3B655" stroke="#fff" stroke-width="2.500"/><path d="M21.500 15 11 9.500l2.300 5.500L11 20.500z" fill="#1A1206"/></svg></span>';
    box.innerHTML = svg;
    var g = box.querySelectorAll('.rt-gold'); chunks.forEach(function (c, i) { c.el = g[i]; });
    var se = box.querySelectorAll('.rt-stop'); stops.forEach(function (s, i) { s.el = se[i]; });
    me = box.querySelector('.rt-me');
    root.classList.toggle('route-steps', P.wide && !reduce);
    cur = goal(); // after a rebuild the marker is already where it should be
    paint();
  }

  function goal() {
    var vh = innerHeight, left = root.scrollHeight - vh - scrollY;
    var y = scrollY + vh * (.6 + .38 * clamp(1 - left / (vh * .7), 0, 1)); // near the end the marker catches up with the footer
    var a = 0, b = keys.length - 1;
    if (y <= keys[0]) return 0;
    while (a < b) { var c = (a + b) >> 1; if (keys[c] < y) a = c + 1; else b = c; }
    return a * STEP;
  }
  function paint() {
    chunks.forEach(function (c) {
      var v = clamp((cur - c.from) / c.len, 0, 1);
      if (v === c.v) return;
      if (!c.v || c.v < 0 || !v) c.el.setAttribute('visibility', v ? 'visible' : 'hidden');
      c.el.setAttribute('stroke-dashoffset', (1 - v).toFixed(4)); c.v = v;
    });
    stops.forEach(function (s) { var on = cur >= s.at; if (on !== s.on) { s.on = on; s.el.classList.toggle('on', on); } });
    if (root.classList.contains('route-steps')) steps.forEach(function (s, i) { s.classList.toggle('on', cur >= stepLens[i] - 14); });
    var f = clamp(cur / STEP, 0, pts.length - 1.001), i = Math.floor(f), t = f - i, p = pts[i], q = pts[i + 1], n = pts[Math.min(pts.length - 1, i + 3)], z = pts[Math.max(0, i - 2)];
    me.style.transform = 'translate(' + (p[0] + (q[0] - p[0]) * t).toFixed(1) + 'px,' + (p[1] + (q[1] - p[1]) * t).toFixed(1) + 'px) rotate(' + (Math.atan2(n[1] - z[1], n[0] - z[0]) * 180 / Math.PI).toFixed(1) + 'deg)';
    me.classList.toggle('on', cur > 4);
  }

  var running = false, last = 0;
  function frame(now) {
    var dt = Math.min(50, now - last) / 16.67, g = goal(); last = now;
    cur += (g - cur) * (reduce ? 1 : 1 - Math.pow(.87, dt));
    if (Math.abs(g - cur) < .5) cur = g;
    paint();
    if (cur !== g) requestAnimationFrame(frame); else running = false;
  }
  function wake() { if (pts && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }

  var tm; function later() { clearTimeout(tm); tm = setTimeout(build, 180); }
  build();
  addEventListener('scroll', wake, { passive: true });
  document.addEventListener('remehdy:lang', later);
  // fonts, pictures, an opened question: anything that moves the page moves the road
  var seen = ''; new ResizeObserver(function () { var s = root.clientWidth + 'x' + $('main').offsetHeight; if (s !== seen) { seen = s; later(); } }).observe($('main'));
})();
