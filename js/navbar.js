/* =========================================================
   Navbar (js/navbar.js)
   1. Turns the navbar solid white after a small scroll.
   2. Shows the text "ionQbe" if a logo image (navbar or footer) is missing.
   ========================================================= */
(function () {
  'use strict';

  var nav = document.getElementById('navbar');
  if (!nav) return;

  function update() {
    nav.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  update();
  window.addEventListener('scroll', update, { passive: true });

  // Show the text "ionQbe" if a logo image (navbar or footer) is missing
  Array.prototype.forEach.call(document.querySelectorAll('.logo img'), function (img) {
    var showFallback = function () {
      var span = document.createElement('span');
      span.className = 'logo-fallback';
      span.textContent = 'ionQbe';
      if (img.parentNode) img.parentNode.replaceChild(span, img);
    };
    img.addEventListener('error', showFallback);
    if (img.complete && img.naturalWidth === 0) showFallback();
  });
})();