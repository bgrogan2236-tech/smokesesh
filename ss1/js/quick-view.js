/* ==========================================================================
   SmokeSesh Quick View Modal
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});

  function ensureModal() {
    if (document.getElementById('qv-backdrop')) return;
    var el = document.createElement('div');
    el.id = 'qv-backdrop';
    el.className = 'ss-modal-backdrop';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Product Quick View');
    el.innerHTML =
      '<div class="ss-modal">' +
      '  <button type="button" class="ss-modal__close" id="qv-close-btn" aria-label="Close quick view">&times;</button>' +
      '  <div id="qv-content"></div>' +
      '</div>';
    document.body.appendChild(el);

    document.getElementById('qv-close-btn').addEventListener('click', close);
    el.addEventListener('click', function (e) {
      if (e.target === el) close();
    });
  }

  function open(productId) {
    var product = SS.getProductById ? SS.getProductById(productId) : null;
    if (!product) return;
    ensureModal();

    var backdrop = document.getElementById('qv-backdrop');
    var content = document.getElementById('qv-content');
    var donation = (product.price * 0.10).toFixed(2);
    var variants = product.variants || ['Standard'];

    content.innerHTML =
      '<div class="qv-grid">' +
      '  <div class="qv-media"><img src="' + product.image + '" alt="' + product.name + '"></div>' +
      '  <div>' +
      '    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
      '      <span class="badge badge--crimson">' + (product.badge || product.category) + '</span>' +
      '      <span class="badge badge--emerald">+$' + donation + ' (10%) To Charity</span>' +
      '    </div>' +
      '    <div class="mono" style="font-size:0.74rem;color:var(--text-muted);margin-bottom:6px;">SKU: ' + product.sku + '</div>' +
      '    <h2 style="font-size:1.55rem;margin-bottom:10px;">' + product.name + '</h2>' +
      '    <div style="font-family:var(--font-mono);font-size:1.45rem;font-weight:700;margin-bottom:12px;">$' + product.price.toFixed(2) + '</div>' +
      '    <p style="font-size:0.92rem;color:var(--text-secondary);">' + product.shortDesc + '</p>' +
      '    <div class="qv-specs">' +
      (product.specs || [])
        .map(function (s) {
          return '<div><span style="color:var(--cyan);margin-right:6px;">&#9656;</span>' + s + '</div>';
        })
        .join('') +
      '    </div>' +
      '    <div class="form-field">' +
      '      <label for="qv-variant-select">Configuration / Variant</label>' +
      '      <select id="qv-variant-select" class="form-select">' +
      variants
        .map(function (v) {
          return '<option value="' + v + '">' + v + '</option>';
        })
        .join('') +
      '      </select>' +
      '    </div>' +
      '    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">' +
      '      <button type="button" class="btn btn-primary" id="qv-add-btn" style="flex:1;">Add To Gear Bag</button>' +
      (product.id === 'cube-1-kit' || product.id === 'induction-top'
        ? '<a href="cube-1.html" class="btn btn-secondary">Full Specs</a>'
        : '') +
      '    </div>' +
      '  </div>' +
      '</div>';

    backdrop.classList.add('is-open');

    document.getElementById('qv-add-btn').addEventListener('click', function () {
      var sel = document.getElementById('qv-variant-select');
      var chosenVariant = sel ? sel.value : variants[0];
      close();
      if (SS.Cart) SS.Cart.addItem(product.id, chosenVariant, 1);
    });
  }

  function close() {
    var backdrop = document.getElementById('qv-backdrop');
    if (backdrop) backdrop.classList.remove('is-open');
  }

  SS.QuickView = {
    open: open,
    close: close
  };
})(window);
