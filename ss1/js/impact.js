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

        var selected = causeSel.options[causeSel.selectedIndex];
        outcomeEl.textContent = 'Illustrative allocation for ' + selected.textContent + '. Beneficiaries and transfers are pending approval.';
      }

      slider.addEventListener('input', updateCalc);
      causeSel.addEventListener('change', updateCalc);
      updateCalc();
    }

    var nomForm = document.getElementById('charity-nomination-form');
    if (nomForm) {
      nomForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (SS.Toast) {
          SS.Toast.show('Demo nomination complete. To suggest a beneficiary, email Matt@MattyJacks.com.');
        }
        nomForm.reset();
      });
    }
  }

  SS.Impact = {
    init: initImpact
  };
})(window);
