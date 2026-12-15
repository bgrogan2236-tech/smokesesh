/* ==========================================================================
   Charity Impact Calculator & Partner Nomination Form (impact.html)
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});

  function initImpact() {
    var slider = document.getElementById('impact-order-slider');
    var causeSel = document.getElementById('impact-cause-select');
    var orderValEl = document.getElementById('impact-order-val');
    var donationEl = document.getElementById('impact-donation-val');
    var outcomeEl = document.getElementById('impact-outcome-text');

    if (slider && causeSel && orderValEl && donationEl && outcomeEl) {
      function updateCalc() {
        var amount = parseFloat(slider.value) || 249;
        var donation = amount * 0.10;
        orderValEl.textContent = '$' + amount.toFixed(0);
        donationEl.textContent = '$' + donation.toFixed(2);

        var cause = causeSel.value;
        if (cause === 'freedom-expungement') {
          var filings = Math.max(1, Math.round(donation / 8));
          outcomeEl.textContent = 'Helps underwrite ~' + filings + ' legal clinic intake packet(s) for non-violent cannabis expungement.';
        } else if (cause === 'harm-reduction') {
          var kits = Math.max(1, Math.round(donation / 6));
          outcomeEl.textContent = 'Funds ~' + kits + ' community wellness & peer recovery support resource kit(s).';
        } else {
          var liters = Math.round(donation * 45);
          outcomeEl.textContent = 'Provides ~' + liters.toLocaleString() + ' liters of clean community water filtration relief.';
        }
      }

      slider.addEventListener('input', updateCalc);
      causeSel.addEventListener('change', updateCalc);
      updateCalc();
    }

    var nomForm = document.getElementById('charity-nomination-form');
    if (nomForm) {
      nomForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var org = document.getElementById('nom-org-name');
        if (SS.Toast) {
          SS.Toast.show('Nomination received for ' + (org && org.value ? org.value : 'partner organization') + '. Thank you!');
        }
        nomForm.reset();
      });
    }
  }

  SS.Impact = {
    init: initImpact
  };
})(window);
