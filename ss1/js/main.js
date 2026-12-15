/* ==========================================================================
   SmokeSesh Application Bootstrap
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});

  function initScrollAndReveal() {
    var header = document.getElementById('site-header');
    function onScroll() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      reveals.forEach(function (el) { obs.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  function initKeyboardShortcuts() {
    document.addEventListener('keydown', function (e) {
      if (document.body.classList.contains('age-gate-locked')) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (SS.Header) SS.Header.openSearch();
        return;
      }

      if (e.key === 'Escape') {
        if (SS.Header) SS.Header.closeSearch();
        if (SS.Cart) SS.Cart.close();
        if (SS.QuickView) SS.QuickView.close();
        var checkoutBackdrop = document.getElementById('checkout-modal-backdrop');
        if (checkoutBackdrop) checkoutBackdrop.classList.remove('is-open');
      }
    });
  }

  function bootstrap() {
    if (SS.Header) SS.Header.init();
    if (SS.Footer) SS.Footer.init();
    if (SS.Cart) SS.Cart.init();
    if (SS.CubeInteractive) SS.CubeInteractive.init();
    if (SS.Shop) SS.Shop.init();
    if (SS.Impact) SS.Impact.init();
    if (SS.Pages) SS.Pages.init();
    initScrollAndReveal();
    initKeyboardShortcuts();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);
