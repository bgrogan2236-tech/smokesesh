/* ==========================================================================
   SmokeSesh Persistent Cart Drawer, 10% Charity Impact & Simulated Checkout
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});
  var CART_KEY = 'smokesesh_cart_v1';
  var CAUSE_KEY = 'smokesesh_cause_v1';

  var state = {
    items: [],
    causeId: 'freedom-expungement'
  };

  function loadState() {
    try {
      var raw = window.localStorage.getItem(CART_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) state.items = parsed;
      }
      var cause = window.localStorage.getItem(CAUSE_KEY);
      if (cause) state.causeId = cause;
    } catch (e) {}
  }

  function saveState() {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(state.items));
      window.localStorage.setItem(CAUSE_KEY, state.causeId);
    } catch (e) {}
  }

  function formatMoney(n) {
    return '$' + (Number(n) || 0).toFixed(2);
  }

  function getTotals() {
    var count = 0;
    var subtotal = 0;
    state.items.forEach(function (item) {
      count += item.qty;
      subtotal += item.price * item.qty;
    });
    var shipping = subtotal === 0 || subtotal >= 99 ? 0 : 9.95;
    var charity = subtotal * 0.10;
    var total = subtotal + shipping;
    return {
      count: count,
      subtotal: subtotal,
      shipping: shipping,
      charity: charity,
      total: total
    };
  }

  function getSelectedCause() {
    var list = SS.CHARITY_CAUSES || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.causeId) return list[i];
    }
    return list[0] || { id: 'freedom-expungement', name: 'Freedom & Expungement Fund' };
  }

  // Toast Manager
  function ensureToastStack() {
    var stack = document.getElementById('toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toast-stack';
      stack.className = 'toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    return stack;
  }

  SS.Toast = {
    show: function (message, variant) {
      var stack = ensureToastStack();
      var el = document.createElement('div');
      el.className = 'toast' + (variant === 'crimson' ? ' toast--crimson' : '');
      el.innerHTML = '<span>' + message + '</span><button type="button" aria-label="Dismiss" style="color:var(--text-muted);font-size:1.1rem;">&times;</button>';
      el.querySelector('button').addEventListener('click', function () {
        el.remove();
      });
      stack.appendChild(el);
      setTimeout(function () {
        if (el.parentNode) el.remove();
      }, 3600);
    }
  };

  function ensureDrawerDOM() {
    if (document.getElementById('cart-drawer')) return;
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="cart-backdrop" id="cart-backdrop"></div>' +
      '<aside class="cart-drawer" id="cart-drawer" aria-label="Shopping Cart">' +
      '  <div class="cart-drawer__header">' +
      '    <h2 class="cart-drawer__title">Your Gear Bag <span class="badge badge--crimson" id="drawer-count-pill">0</span></h2>' +
      '    <button type="button" class="icon-btn" id="cart-close-btn" aria-label="Close cart">&times;</button>' +
      '  </div>' +
      '  <div class="cart-drawer__body" id="cart-drawer-body"></div>' +
      '  <div class="cart-drawer__footer" id="cart-drawer-footer"></div>' +
      '</aside>' +
      '<div class="ss-modal-backdrop" id="checkout-modal-backdrop" role="dialog" aria-modal="true" aria-label="Checkout & Charity Impact">' +
      '  <div class="ss-modal">' +
      '    <button type="button" class="ss-modal__close" id="checkout-modal-close" aria-label="Close checkout">&times;</button>' +
      '    <div class="checkout-modal__body" id="checkout-modal-body"></div>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(wrap);

    document.getElementById('cart-backdrop').addEventListener('click', closeDrawer);
    document.getElementById('cart-close-btn').addEventListener('click', closeDrawer);
    document.getElementById('checkout-modal-close').addEventListener('click', closeCheckoutModal);
    document.getElementById('checkout-modal-backdrop').addEventListener('click', function (e) {
      if (e.target === this) closeCheckoutModal();
    });
  }

  function updateHeaderBadge() {
    var totals = getTotals();
    var badge = document.getElementById('header-cart-count');
    if (badge) badge.textContent = totals.count > 99 ? '99+' : String(totals.count);
    var pill = document.getElementById('drawer-count-pill');
    if (pill) pill.textContent = String(totals.count);
  }

  function renderDrawer() {
    ensureDrawerDOM();
    updateHeaderBadge();

    var body = document.getElementById('cart-drawer-body');
    var footer = document.getElementById('cart-drawer-footer');
    if (!body || !footer) return;

    var totals = getTotals();

    if (!state.items.length) {
      body.innerHTML =
        '<div class="cart-empty">' +
        '  <div style="font-size:2.2rem;margin-bottom:10px;opacity:0.45;">&#9635;</div>' +
        '  <h3 style="margin-bottom:8px;">Your gear bag is empty</h3>' +
        '  <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:18px;">Explore the CUBE-1 modular induction pipe, Toker Pokers, dab rigs, and hookah hardware. Demo prices and giving estimates are illustrative.</p>' +
        '  <a href="cube-1.html" class="btn btn-primary btn-sm">Inspect CUBE-1 Flagship</a>' +
        '</div>';
      footer.innerHTML = '';
      return;
    }

    var itemsHtml = state.items
      .map(function (item, idx) {
        return (
          '<div class="cart-item">' +
          '  <img class="cart-item__img" src="' + item.image + '" alt="' + item.name + '">' +
          '  <div>' +
          '    <div class="cart-item__top">' +
          '      <div>' +
          '        <div class="cart-item__name">' + item.name + '</div>' +
          '        <div class="cart-item__variant">' + item.variant + '</div>' +
          '      </div>' +
          '      <button type="button" class="cart-item__remove" data-remove-idx="' + idx + '">Remove</button>' +
          '    </div>' +
          '    <div class="cart-item__bottom">' +
          '      <div class="qty-stepper">' +
          '        <button type="button" data-qty-idx="' + idx + '" data-delta="-1" aria-label="Decrease quantity">&minus;</button>' +
          '        <span>' + item.qty + '</span>' +
          '        <button type="button" data-qty-idx="' + idx + '" data-delta="1" aria-label="Increase quantity">+</button>' +
          '      </div>' +
          '      <div class="cart-item__price">' + formatMoney(item.price * item.qty) + '</div>' +
          '    </div>' +
          '  </div>' +
          '</div>'
        );
      })
      .join('');

    var causesHtml = (SS.CHARITY_CAUSES || [])
      .map(function (c) {
        return '<option value="' + c.id + '"' + (c.id === state.causeId ? ' selected' : '') + '>' + c.name + '</option>';
      })
      .join('');

    body.innerHTML =
      itemsHtml +
      '<div class="cart-impact-box">' +
      '  <div class="cart-impact-box__head">' +
      '    <span><strong>10% Freedom Donation</strong> Included</span>' +
      '    <span class="cart-impact-box__amount">+' + formatMoney(totals.charity) + '</span>' +
      '  </div>' +
      '  <label for="cart-cause-select" class="sr-only">Choose Charity Cause</label>' +
      '  <select id="cart-cause-select" class="cart-cause-select">' + causesHtml + '</select>' +
      '</div>';

    var freeShipNote =
      totals.shipping === 0
        ? '<span style="color:#34D399;">FREE ($99+ Tactical Tier)</span>'
        : formatMoney(totals.shipping) + ' <span style="font-size:0.75rem;">(Free at $99)</span>';

    footer.innerHTML =
      '<div class="cart-summary-row"><span>Subtotal</span><span class="mono">' + formatMoney(totals.subtotal) + '</span></div>' +
      '<div class="cart-summary-row"><span>Shipping</span><span class="mono">' + freeShipNote + '</span></div>' +
      '<div class="cart-summary-row" style="color:#34D399;"><span>10% Charity Impact</span><span class="mono">' + formatMoney(totals.charity) + '</span></div>' +
      '<div class="cart-summary-row cart-summary-row--total"><span>Total</span><span class="mono">' + formatMoney(totals.total) + '</span></div>' +
      '<button type="button" class="btn btn-primary btn-lg" id="cart-checkout-btn" style="width:100%;">Email Cart Inquiry &rarr;</button>';

    // Bind item controls
    body.querySelectorAll('[data-qty-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-qty-idx'), 10);
        var delta = parseInt(btn.getAttribute('data-delta'), 10);
        updateQty(idx, delta);
      });
    });

    body.querySelectorAll('[data-remove-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-remove-idx'), 10);
        removeItem(idx);
      });
    });

    var causeSelect = document.getElementById('cart-cause-select');
    if (causeSelect) {
      causeSelect.addEventListener('change', function () {
        state.causeId = causeSelect.value;
        saveState();
      });
    }

    var checkoutBtn = document.getElementById('cart-checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', openCheckoutModal);
    }
  }

  function openDrawer() {
    ensureDrawerDOM();
    renderDrawer();
    document.getElementById('cart-backdrop').classList.add('is-open');
    document.getElementById('cart-drawer').classList.add('is-open');
  }

  function closeDrawer() {
    var bd = document.getElementById('cart-backdrop');
    var dr = document.getElementById('cart-drawer');
    if (bd) bd.classList.remove('is-open');
    if (dr) dr.classList.remove('is-open');
  }

  function addItem(productId, variantLabel, qty, customPrice) {
    var product = SS.getProductById ? SS.getProductById(productId) : null;
    if (!product) return;
    var variant = variantLabel || (product.variants && product.variants[0]) || 'Standard';
    var price = typeof customPrice === 'number' ? customPrice : product.price;
    var addQty = qty || 1;

    for (var i = 0; i < state.items.length; i++) {
      if (state.items[i].id === product.id && state.items[i].variant === variant && state.items[i].price === price) {
        state.items[i].qty += addQty;
        saveState();
        renderDrawer();
        SS.Toast.show('Added ' + product.name + ' to bag.');
        openDrawer();
        return;
      }
    }

    state.items.push({
      id: product.id,
      name: product.name,
      price: price,
      image: product.image,
      variant: variant,
      qty: addQty
    });
    saveState();
    renderDrawer();
    SS.Toast.show('Added ' + product.name + ' to bag.');
    openDrawer();
  }

  function updateQty(idx, delta) {
    if (!state.items[idx]) return;
    state.items[idx].qty += delta;
    if (state.items[idx].qty <= 0) {
      state.items.splice(idx, 1);
    }
    saveState();
    renderDrawer();
  }

  function removeItem(idx) {
    state.items.splice(idx, 1);
    saveState();
    renderDrawer();
  }

  function openCheckoutModal() {
    closeDrawer();
    var backdrop = document.getElementById('checkout-modal-backdrop');
    var body = document.getElementById('checkout-modal-body');
    if (!backdrop || !body) return;

    var totals = getTotals();
    var cause = getSelectedCause();

    body.innerHTML =
      '<span class="badge badge--emerald">SmokeSesh Demo Checkout</span>' +
      '<h2 style="margin-top:12px;">Email Your Cart</h2>' +
      '<p style="color:var(--text-secondary);font-size:0.9rem;margin-top:4px;">Open an email draft addressed to Matt@MattyJacks.com with your cart details. Review and send it from your email app.</p>' +
      '<div class="checkout-grid">' +
      '  <form id="sim-checkout-form">' +
      '    <div class="form-field"><label for="co-cause">Preferred Charity (Demo)</label><select id="co-cause" class="form-select">' +
      (SS.CHARITY_CAUSES || [])
        .map(function (c) {
          return '<option value="' + c.id + '"' + (c.id === cause.id ? ' selected' : '') + '>' + c.name + ' (' + c.short + ')</option>';
        })
        .join('') +
      '    </select></div>' +
      '    <button type="submit" class="btn btn-primary btn-lg" style="width:100%;">Open Email to Matt</button>' +
      '  </form>' +
      '  <div class="card" style="background:var(--bg-obsidian);">' +
      '    <div class="section-eyebrow section-eyebrow--emerald">Demo Cart Summary</div>' +
      '    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">' +
      state.items
        .map(function (it) {
          return '<div style="display:flex;justify-content:space-between;font-size:0.86rem;"><span>' + it.qty + '× ' + it.name + '</span><span class="mono">' + formatMoney(it.price * it.qty) + '</span></div>';
        })
        .join('') +
      '    </div>' +
      '    <div style="border-top:1px solid var(--border-subtle);padding-top:12px;display:flex;flex-direction:column;gap:6px;font-size:0.88rem;">' +
      '      <div style="display:flex;justify-content:space-between;"><span>Subtotal</span><span class="mono">' + formatMoney(totals.subtotal) + '</span></div>' +
      '      <div style="display:flex;justify-content:space-between;"><span>Shipping</span><span class="mono">' + (totals.shipping === 0 ? 'FREE' : formatMoney(totals.shipping)) + '</span></div>' +
      '      <div style="display:flex;justify-content:space-between;color:#34D399;font-weight:700;"><span>Estimated 10% Charity Amount</span><span class="mono">' + formatMoney(totals.charity) + '</span></div>' +
      '      <div style="display:flex;justify-content:space-between;font-size:1.08rem;font-weight:700;padding-top:6px;"><span>Total</span><span class="mono">' + formatMoney(totals.total) + '</span></div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    backdrop.classList.add('is-open');

    document.getElementById('sim-checkout-form').addEventListener('submit', function (e) {
      e.preventDefault();
      state.causeId = document.getElementById('co-cause').value;
      saveState();
      var items = state.items.map(function (item) {
        return item.qty + ' x ' + item.name + ' (' + item.variant + ') — ' + formatMoney(item.price * item.qty);
      });
      var message = [
        'Hi Matt,',
        '',
        'I would like to inquire about the following SmokeSesh items:',
        ''
      ].concat(items, [
        '',
        'Demo subtotal: ' + formatMoney(totals.subtotal),
        'Estimated shipping: ' + formatMoney(totals.shipping),
        'Demo total: ' + formatMoney(totals.total),
        'Preferred charity: ' + getSelectedCause().name,
        '',
        'Please confirm availability and pricing.'
      ]).join('\r\n');
      window.location.href = 'mailto:Matt@MattyJacks.com?subject=' +
        encodeURIComponent('SmokeSesh cart inquiry') + '&body=' + encodeURIComponent(message);
    });
  }

  function closeCheckoutModal() {
    var backdrop = document.getElementById('checkout-modal-backdrop');
    if (backdrop) backdrop.classList.remove('is-open');
  }

  // Reusable Product Card renderer
  SS.renderProductCard = function (product) {
    var donation = (product.price * 0.10).toFixed(2);
    var isBlueprint = product.image.indexOf('cube-exploded') !== -1;
    var linkHref = product.id === 'cube-1-kit' ? 'cube-1.html' : '#';
    var compareHtml = product.compareAt ? '<span class="product-card__compare">$' + product.compareAt.toFixed(2) + '</span>' : '';

    return (
      '<article class="product-card">' +
      '  <div class="product-card__media' + (isBlueprint ? ' product-card__media--blueprint' : '') + '">' +
      '    <img src="' + product.image + '" alt="' + product.name + '" loading="lazy">' +
      '    <div class="product-card__badges">' +
      '      <span class="badge badge--crimson">' + (product.badge || product.category) + '</span>' +
      '      <span class="product-card__charity-tag">+$' + donation + ' Charity</span>' +
      '    </div>' +
      '  </div>' +
      '  <div class="product-card__body">' +
      '    <div class="product-card__cat">' + product.category + '</div>' +
      '    <h3 class="product-card__title">' +
      (linkHref === 'cube-1.html'
        ? '<a href="cube-1.html">' + product.name + '</a>'
        : '<button type="button" style="text-align:left;" data-quick-view="' + product.id + '">' + product.name + '</button>') +
      '    </h3>' +
      '    <p class="product-card__desc">' + product.shortDesc + '</p>' +
      '    <div class="product-card__footer">' +
      '      <div class="product-card__price-wrap">' +
      '        <span class="product-card__price">$' + product.price.toFixed(2) + '</span>' +
      compareHtml +
      '      </div>' +
      '      <div class="product-card__actions">' +
      '        <button type="button" class="btn btn-ghost btn-sm" data-quick-view="' + product.id + '">Specs</button>' +
      '        <button type="button" class="btn btn-primary btn-sm" data-add-to-cart="' + product.id + '">Add</button>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  };

  function bindGlobalClicks() {
    document.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-add-to-cart]');
      if (addBtn) {
        var pid = addBtn.getAttribute('data-add-to-cart');
        var variant = addBtn.getAttribute('data-variant') || null;
        addItem(pid, variant, 1);
        return;
      }
      var qvBtn = e.target.closest('[data-quick-view]');
      if (qvBtn && SS.QuickView) {
        SS.QuickView.open(qvBtn.getAttribute('data-quick-view'));
      }
    });
  }

  SS.Cart = {
    init: function () {
      loadState();
      ensureDrawerDOM();
      renderDrawer();
      bindGlobalClicks();
    },
    addItem: addItem,
    open: openDrawer,
    close: closeDrawer,
    getTotals: getTotals
  };
})(window);
