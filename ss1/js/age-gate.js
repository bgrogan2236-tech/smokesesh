/* ==========================================================================
   SmokeSesh Age Gate (21+ Mandatory Verification)
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});
  var STORAGE_KEY = 'smokesesh_age_verified_v1';
  var TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

  function isVerified() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.verified !== true) return false;
      if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
        window.localStorage.removeItem(STORAGE_KEY);
        return false;
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function saveVerification(method) {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          verified: true,
          method: method || 'confirm',
          verifiedAt: Date.now(),
          expiresAt: Date.now() + TTL_MS
        })
      );
    } catch (e) {
      // Ignore storage quota errors in restricted browsers
    }
  }

  function calculateAge(year, month, day) {
    var today = new Date();
    var birth = new Date(year, month - 1, day);
    if (
      isNaN(birth.getTime()) ||
      birth.getFullYear() !== year ||
      birth.getMonth() !== month - 1 ||
      birth.getDate() !== day ||
      year < 1900 ||
      birth > today
    ) {
      return -1;
    }
    var age = today.getFullYear() - birth.getFullYear();
    var monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  }

  function removeOverlay() {
    var existing = document.getElementById('age-gate-overlay');
    if (existing) existing.remove();
    document.body.classList.remove('age-gate-locked');
  }

  function mountGate() {
    if (document.getElementById('age-gate-overlay')) return;

    document.body.classList.add('age-gate-locked');

    var overlay = document.createElement('div');
    overlay.id = 'age-gate-overlay';
    overlay.className = 'age-gate-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'age-gate-title');

    overlay.innerHTML =
      '<div class="age-gate-card" id="age-gate-card">' +
      '  <div class="age-gate-main">' +
      '    <div class="age-gate-stamp" aria-hidden="true">21+</div>' +
      '    <div class="age-gate-brand">SmokeSesh Hardware • Freedom Through Craft</div>' +
      '    <h2 class="age-gate-title" id="age-gate-title">Age Verification Required</h2>' +
      '    <p class="age-gate-desc">You must be <strong>21 years of age or older</strong> (or the legal smoking accessory purchase age in your jurisdiction) to enter SmokeSesh and browse water pipes, induction heaters, dab hardware, hookah gear, and vape devices.</p>' +
      '    <div class="age-gate-actions">' +
      '      <button type="button" class="btn btn-primary btn-lg" id="age-gate-confirm">I Am 21 or Older — Enter SmokeSesh</button>' +
      '      <button type="button" class="btn btn-ghost" id="age-gate-deny">I Am Under 21 — Exit</button>' +
      '    </div>' +
      '    <button type="button" class="age-gate-dob-toggle" id="age-gate-dob-toggle" aria-expanded="false">Verify using exact Date of Birth instead</button>' +
      '    <form class="age-gate-dob-panel" id="age-gate-dob-panel" novalidate>' +
      '      <label class="pdp-option-label" for="dob-month">Enter Birthdate (MM / DD / YYYY)</label>' +
      '      <div class="age-gate-dob-grid">' +
      '        <input type="number" id="dob-month" class="age-gate-input" placeholder="MM" min="1" max="12" aria-label="Birth month">' +
      '        <input type="number" id="dob-day" class="age-gate-input" placeholder="DD" min="1" max="31" aria-label="Birth day">' +
      '        <input type="number" id="dob-year" class="age-gate-input" placeholder="YYYY" min="1900" max="2026" aria-label="Birth year">' +
      '      </div>' +
      '      <button type="submit" class="btn btn-cyan" style="width:100%;">Verify Date of Birth</button>' +
      '    </form>' +
      '    <div class="age-gate-error" id="age-gate-error" role="alert"></div>' +
      '    <p class="age-gate-legal">10% of every SmokeSesh purchase funds freedom, expungement, and community relief charities. By entering, you certify you are 21+ and agree to our terms. All hardware is intended strictly for legal botanical and aromatherapy use.</p>' +
      '  </div>' +
      '  <div class="age-gate-restricted">' +
      '    <div class="age-gate-stamp" aria-hidden="true">STOP</div>' +
      '    <div class="age-gate-brand">Access Restricted</div>' +
      '    <h2 class="age-gate-title">You Must Be 21+ to Enter</h2>' +
      '    <p class="age-gate-desc">SmokeSesh sells adult-only hardware and smoking accessories. Access is restricted to visitors aged 21 and older.</p>' +
      '    <div class="age-gate-actions">' +
      '      <a href="https://www.google.com" class="btn btn-secondary">Leave This Site</a>' +
      '      <button type="button" class="btn btn-ghost" id="age-gate-retry">Go Back &amp; Re-verify</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(overlay);

    var card = document.getElementById('age-gate-card');
    var confirmBtn = document.getElementById('age-gate-confirm');
    var denyBtn = document.getElementById('age-gate-deny');
    var retryBtn = document.getElementById('age-gate-retry');
    var dobToggle = document.getElementById('age-gate-dob-toggle');
    var dobPanel = document.getElementById('age-gate-dob-panel');
    var errorEl = document.getElementById('age-gate-error');

    confirmBtn.focus();

    confirmBtn.addEventListener('click', function () {
      saveVerification('self-confirm');
      removeOverlay();
      if (SS.Toast) SS.Toast.show('21+ age verified. Welcome to SmokeSesh.');
    });

    denyBtn.addEventListener('click', function () {
      card.classList.add('is-restricted');
    });

    retryBtn.addEventListener('click', function () {
      card.classList.remove('is-restricted');
      errorEl.classList.remove('is-visible');
      confirmBtn.focus();
    });

    dobToggle.addEventListener('click', function () {
      var open = dobPanel.classList.toggle('is-open');
      dobToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        document.getElementById('dob-month').focus();
      }
    });

    dobPanel.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = parseInt(document.getElementById('dob-month').value, 10);
      var d = parseInt(document.getElementById('dob-day').value, 10);
      var y = parseInt(document.getElementById('dob-year').value, 10);
      var age = calculateAge(y, m, d);
      if (age < 0) {
        errorEl.textContent = 'Please enter a valid calendar date (MM / DD / YYYY).';
        errorEl.classList.add('is-visible');
        return;
      }
      if (age < 21) {
        errorEl.textContent = 'Verification failed: You must be 21 or older to enter SmokeSesh.';
        errorEl.classList.add('is-visible');
        card.classList.add('is-restricted');
        return;
      }
      saveVerification('dob');
      removeOverlay();
      if (SS.Toast) SS.Toast.show('Date of birth verified (21+). Welcome to SmokeSesh.');
    });

    // Trap keyboard focus inside the gate while locked
    overlay.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        return;
      }
      if (e.key !== 'Tab') return;
      var focusables = overlay.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href]');
      var visible = [];
      for (var i = 0; i < focusables.length; i++) {
        if (focusables[i].offsetParent !== null) visible.push(focusables[i]);
      }
      if (!visible.length) return;
      var first = visible[0];
      var last = visible[visible.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  SS.AgeGate = {
    isVerified: isVerified,
    init: function () {
      if (!isVerified()) {
        mountGate();
      }
    },
    reset: function () {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      mountGate();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', SS.AgeGate.init);
  } else {
    SS.AgeGate.init();
  }
})(window);
