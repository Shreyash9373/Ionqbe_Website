/* =========================================================
   Hero background (js/hero.js)
   Every element with data-depth moves in the SAME direction as the
   mouse, by an amount proportional to its depth (bigger = moves more).
   - Movement is eased, so it glides instead of jumping.
   - When the mouse is still (or on touch devices) it drifts slowly.
   - It stops when the hero is off screen or the tab is hidden.
   - It is switched off for people who prefer reduced motion.
   ========================================================= */
(function () {
  'use strict';

  var hero = document.querySelector('.hero');
  if (!hero) return;

  var items = Array.prototype.slice.call(hero.querySelectorAll('[data-depth]')).map(function (el) {
    return { el: el, depth: parseFloat(el.getAttribute('data-depth')) || 0 };
  });
  if (!items.length) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  var MAX_SHIFT = 48;      // pixels a depth-1 element moves at the screen edge
  var EASE = 0.07;         // 0 to 1: lower is smoother and slower
  var IDLE_AFTER = 2000;   // ms without mouse movement before the idle drift starts

  var target = { x: 0, y: 0 };
  var current = { x: 0, y: 0 };
  var lastMove = 0;
  var rafId = null;
  var inView = true;

  function clamp(v) { return Math.max(-1, Math.min(1, v)); }

  function onPointerMove(e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    var r = hero.getBoundingClientRect();
    target.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1);
    target.y = clamp(((e.clientY - r.top) / r.height) * 2 - 1);
    lastMove = performance.now();
  }

  function frame(now) {
    var idle = !finePointer.matches || now - lastMove > IDLE_AFTER;
    if (idle) {
      target.x = Math.sin(now / 4200) * 0.55;
      target.y = Math.cos(now / 5300) * 0.45;
    }
    current.x += (target.x - current.x) * EASE;
    current.y += (target.y - current.y) * EASE;

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var dx = current.x * MAX_SHIFT * it.depth;
      var dy = current.y * MAX_SHIFT * it.depth;
      it.el.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0)';
    }
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (rafId !== null || reduceMotion.matches || !inView || document.hidden) return;
    rafId = requestAnimationFrame(frame);
  }
  function stop() {
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
  }
  function reset() {
    items.forEach(function (it) { it.el.style.transform = ''; });
  }

  hero.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      inView ? start() : stop();
    }).observe(hero);
  }

  var onReduceChange = function () { reduceMotion.matches ? (stop(), reset()) : start(); };
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onReduceChange);

  start();
})();