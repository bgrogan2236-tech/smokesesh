/* ==========================================================================
   Shop All Filterable Catalog Page
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});

  function getParam(key) {
    try {
      var params = new URLSearchParams(window.location.search);
      return params.get(key) || '';
    } catch (e) {
      return '';
    }
  }

  function initShop() {
    var grid = document.getElementById('shop-products-grid');
    if (!grid || !SS.PRODUCTS) return;

    var categories = ['All', 'Cube Systems', 'Toker Poker', 'Dab Rigs & Parts', 'Hookah Gear', 'Vape Hardware', 'Cartridge Tips', 'Empty Cartridges', 'Dab Cleaners'];
    var tabsEl = document.getElementById('shop-category-tabs');
    var searchEl = document.getElementById('shop-search-input');
    var sortEl = document.getElementById('shop-sort-select');
    var countEl = document.getElementById('shop-result-count');

    var initialCat = getParam('cat');
    var activeCat = categories.indexOf(initialCat) !== -1 ? initialCat : 'All';
    var searchQuery = getParam('q');
    if (searchEl && searchQuery) searchEl.value = searchQuery;

    function renderTabs() {
      if (!tabsEl) return;
      tabsEl.innerHTML = categories
        .map(function (cat) {
          return '<button type="button" class="filter-tab' + (cat === activeCat ? ' is-active' : '') + '" data-cat="' + cat + '">' + cat + '</button>';
        })
        .join('');

      tabsEl.querySelectorAll('[data-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCat = btn.getAttribute('data-cat');
          renderTabs();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      var q = searchEl ? searchEl.value.trim().toLowerCase() : '';
      var sortBy = sortEl ? sortEl.value : 'featured';

      var filtered = SS.PRODUCTS.filter(function (p) {
        var catMatch = activeCat === 'All' || p.category === activeCat;
        if (!catMatch) return false;
        if (!q) return true;
        return (
          p.name.toLowerCase().indexOf(q) !== -1 ||
          p.category.toLowerCase().indexOf(q) !== -1 ||
          p.shortDesc.toLowerCase().indexOf(q) !== -1 ||
          (p.tags && p.tags.join(' ').toLowerCase().indexOf(q) !== -1)
        );
      });

      if (sortBy === 'price-asc') {
        filtered.sort(function (a, b) { return a.price - b.price; });
      } else if (sortBy === 'price-desc') {
        filtered.sort(function (a, b) { return b.price - a.price; });
      } else if (sortBy === 'name-asc') {
        filtered.sort(function (a, b) { return a.name.localeCompare(b.name); });
      } else {
        filtered.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
      }

      if (countEl) {
        countEl.textContent = 'Showing ' + filtered.length + ' of ' + SS.PRODUCTS.length + ' products';
      }

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="card" style="grid-column:1/-1;text-align:center;padding:48px 24px;">' +
          '  <h3>No matching accessories found</h3>' +
          '  <p style="color:var(--text-secondary);margin:8px 0 18px;">Try clearing your filter or searching for CUBE-1, Toker Poker, 14mm, Titanium, or 510.</p>' +
          '  <button type="button" class="btn btn-primary btn-sm" id="shop-reset-filters">Reset All Filters</button>' +
          '</div>';
        var resetBtn = document.getElementById('shop-reset-filters');
        if (resetBtn) {
          resetBtn.addEventListener('click', function () {
            activeCat = 'All';
            if (searchEl) searchEl.value = '';
            renderTabs();
            renderGrid();
          });
        }
        return;
      }

      grid.innerHTML = filtered.map(SS.renderProductCard).join('');
    }

    if (searchEl) searchEl.addEventListener('input', renderGrid);
    if (sortEl) sortEl.addEventListener('change', renderGrid);

    renderTabs();
    renderGrid();
  }

  SS.Shop = {
    init: initShop
  };
})(window);
