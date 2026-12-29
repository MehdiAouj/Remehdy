/* The signature in the footer: a pen writes it, stroke by stroke, with the scroll. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ---------- Footer signature ---------- */
  var word = document.querySelector('[data-word]'), strokes = [], total = 0, wp = 0, ink, tip;
  function paintWord() {
    var at = total * clamp(wp / .97, 0, 1), done = wp >= .97, pt = null;
    strokes.forEach(function (s) {
      var d = clamp(at - s.from, 0, s.len);
      s.el.style.visibility = d > 0 ? 'visible' : 'hidden';
      s.el.style.strokeDashoffset = s.len - d;
      if (d > 0 && d < s.len) pt = s.el.getPointAtLength(d);
    });
    if (done) ink.removeAttribute('mask'); else ink.setAttribute('mask', 'url(#fw-pen)');
    tip.style.opacity = pt && !done ? 1 : 0;
    if (pt) { tip.setAttribute('cx', pt.x); tip.setAttribute('cy', pt.y); }
  }
  if (word) {
    ink = word.querySelector('.fw-ink'); tip = word.querySelector('.fw-tip');
    Array.prototype.forEach.call(word.querySelectorAll('mask path'), function (el) {
      var len = el.getTotalLength();
      el.style.strokeDasharray = len + ' ' + (len + 40);
      strokes.push({ el: el, len: len, from: total }); total += len;
    });
    if (reduce) wp = 1;
    paintWord();
  }

  /* ---------- Loop: runs only while something is being drawn ---------- */
  var running = false, last = 0;
  function frame(now) {
    var dt = Math.min(50, now - last) / 16.67, busy = false, vh = innerHeight; last = now;
    if (word && !reduce) {
      var fr = word.getBoundingClientRect();
      if (fr.top < vh) {
        var left = document.documentElement.scrollHeight - vh - scrollY, g = clamp(1 - (left - 20) / Math.max(200, vh - fr.top + left), 0, 1);
        if (Math.abs(g - wp) > .002) { wp += (g - wp) * Math.min(1, .1 * dt); busy = true; paintWord(); }
      }
    }
    if (busy) requestAnimationFrame(frame); else running = false;
  }
  function wake() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }
  if (!reduce) {
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', wake);
    document.addEventListener('remehdy:lang', wake);
    wake();
  }
})();
