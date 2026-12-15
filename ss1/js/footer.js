/* ==========================================================================
   SmokeSesh Unified Footer
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});

  function renderFooter() {
    var mount = document.getElementById('site-footer');
    if (!mount) return;

    mount.innerHTML =
      '<div class="container">' +
      '  <div class="footer-grid">' +
      '    <div>' +
      '      <a href="index.html" class="brand-logo">' +
      '        <span class="brand-logo__text">' +
      '          <span class="brand-logo__name">SMOKE<span>SESH</span></span>' +
      '          <span class="brand-logo__tag">Helping The World Enjoy Freedom</span>' +
      '        </span>' +
      '      </a>' +
      '      <p class="footer-brand__desc">Precision-machined smoking accessories, modular induction hardware, Toker Pokers, dab rigs, hookah setups, and vape gear — built with purpose.</p>' +
      '      <div class="footer-pledge-box">' +
      '        <span style="font-size:1.1rem;" aria-hidden="true">&#10003;</span>' +
      '        <span><strong>10% Freedom Pledge:</strong> Demo checkout shows how a pledge could be calculated.</span>' +
      '      </div>' +
      '    </div>' +
      '    <div>' +
      '      <div class="footer-col__title">Hardware &amp; Gear</div>' +
      '      <ul class="footer-links">' +
      '        <li><a href="cube-1.html">CUBE-1 Induction Pipe</a></li>' +
      '        <li><a href="shop.html">Shop Full Catalog</a></li>' +
      '        <li><a href="toker-poker.html">Toker Poker Collection</a></li>' +
      '        <li><a href="dab-hookah.html">Dab Rigs &amp; 14mm Parts</a></li>' +
      '        <li><a href="dab-hookah.html#hookah-section">Hookah Bowls, HMDs &amp; Hoses</a></li>' +
      '        <li><a href="vapes.html">510 &amp; Portable Vapes</a></li>' +
      '        <li><a href="vapes.html#wholesale">Dispensary Wholesale</a></li>' +
      '      </ul>' +
      '    </div>' +
      '    <div>' +
      '      <div class="footer-col__title">Engineering &amp; Mission</div>' +
      '      <ul class="footer-links">' +
      '        <li><a href="cube-1.html#exploded-section">10-Part Exploded Diagram</a></li>' +
      '        <li><a href="cube-1.html#specs-section">Full Technical Spec Sheet</a></li>' +
      '        <li><a href="impact.html">Charity Impact &amp; Ledger</a></li>' +
      '        <li><a href="support.html">Cleaning &amp; Care Guide</a></li>' +
      '        <li><a href="support.html#faq-section">Technical FAQ</a></li>' +
      '        <li><a href="support.html#contact-section">Wholesale &amp; Support</a></li>' +
      '      </ul>' +
      '    </div>' +
      '    <div>' +
      '      <div class="footer-col__title">Join The Sesh Dispatch</div>' +
      '      <p style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:12px;">Drop alerts for CUBE-1 batches, new Toker Poker runs, and quarterly charity donation reports.</p>' +
      '      <form class="footer-newsletter" id="footer-newsletter-form">' +
      '        <div class="footer-newsletter__row">' +
      '          <label for="footer-email" class="sr-only">Email address</label>' +
      '          <input type="email" id="footer-email" class="footer-input" placeholder="you@domain.com" required>' +
      '          <button type="submit" class="btn btn-primary btn-sm">Join</button>' +
      '        </div>' +
      '      </form>' +
      '      <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap;">' +
      '        <span class="badge badge--crimson">21+ Adult Only</span>' +
      '        <span class="badge badge--cyan">USB-C Pass-Through</span>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="footer-compliance">' +
      '    <p class="footer-compliance__text"><strong>21+ Age Compliance &amp; Intended Use:</strong> This demo is intended for adults 21 years of age or older for legal botanical, aromatherapy, and tobacco-alternative use. Always clean lifted-out titanium/quartz cups with isopropyl alcohol, and clean optical PMMA acrylic tanks with warm soapy water only.</p>' +
      '    <button type="button" class="btn btn-ghost btn-sm" id="reset-age-gate-btn">Reset 21+ Gate</button>' +
      '  </div>' +
      '  <div class="footer-bottom">' +
      '    <span>&copy; 2026 MattyJacks LLC. Demo website prepared by Brian and Matt.</span>' +
      '    <span class="mono" style="font-size:0.75rem;"><a href="privacy-policy.html">Privacy Policy</a> &middot; <a href="terms-of-service.html">Terms of Service</a> &middot; <a href="mailto:Matt@MattyJacks.com">Matt@MattyJacks.com</a></span>' +
      '  </div>' +
      '</div>';

    var form = document.getElementById('footer-newsletter-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = document.getElementById('footer-email');
        if (input && input.value.trim()) {
          if (SS.Toast) SS.Toast.show('Demo signup complete. Your email was not sent.');
          input.value = '';
        }
      });
    }

    var resetBtn = document.getElementById('reset-age-gate-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (SS.AgeGate) SS.AgeGate.reset();
      });
    }
  }

  SS.Footer = {
    init: renderFooter
  };
})(window);
