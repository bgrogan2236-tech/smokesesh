/* ==========================================================================
   SmokeSesh Unified Header, Live Search & Mobile Navigation
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});

  var NAV_ITEMS = [
    { href: 'index.html', label: 'Home' },
    { href: 'cube-1.html', label: 'CUBE-1' },
    { href: 'shop.html', label: 'Shop All' },
    { href: 'toker-poker.html', label: 'Toker Poker' },
    { href: 'dab-hookah.html', label: 'Dab & Hookah' },
    { href: 'vapes.html', label: 'Vapes' },
    { href: 'impact.html', label: 'Charity Mission' },
    { href: 'support.html', label: 'Specs & Care' }
  ];

  function getCurrentPage() {
    var path = window.location.pathname || '';
    var file = path.split('/').pop();
    return file || 'index.html';
  }

  function logoSVG() {
    return (
      '<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">' +
      '  <rect x="2" y="2" width="36" height="36" rx="9" fill="#12141A" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>' +
      '  <polygon points="20,7 32,14 20,21 8,14" fill="#D92638"/>' +
      '  <polygon points="8,16 19,22.5 19,33 8,26.5" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>' +
      '  <polygon points="32,16 21,22.5 21,33 32,26.5" fill="rgba(34,211,238,0.16)" stroke="#22D3EE" stroke-width="1"/>' +
      '  <circle cx="20" cy="14" r="2.2" fill="#22D3EE"/>' +
      '</svg>'
    );
  }

  function renderHeader() {
    var mount = document.getElementById('site-header');
    if (!mount) return;

    var current = getCurrentPage();

    var desktopLinks = NAV_ITEMS.map(function (item) {
      var active = current === item.href;
      return (
        '<a href="' + item.href + '" class="primary-nav__link' + (active ? ' is-active' : '') + '"' +
        (active ? ' aria-current="page"' : '') + '>' + item.label + '</a>'
      );
    }).join('');

    var mobileLinks = NAV_ITEMS.map(function (item) {
      var active = current === item.href;
      return (
        '<a href="' + item.href + '" class="mobile-drawer__link' + (active ? ' is-active' : '') + '"' +
        (active ? ' aria-current="page"' : '') + '>' + item.label + '</a>'
      );
    }).join('');

    mount.innerHTML =
      '<div class="announcement-bar">' +
      '  <div class="container announcement-bar__inner">' +
      '    <div class="announcement-bar__msg">' +
      '      <span class="announcement-bar__dot" aria-hidden="true"></span>' +
      '      <span><strong>10% of Every Order</strong> funds freedom &amp; community relief charities • Free tactical shipping $99+</span>' +
      '    </div>' +
      '    <div class="announcement-bar__meta">' +
      '      <span><strong style="color:#FF6B78;">21+</strong> Verified Hardware</span>' +
      '      <span>•</span>' +
      '      <span>Flagship: <strong>CUBE-1 Induction</strong></span>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<div class="site-nav-bar">' +
      '  <div class="container site-nav-bar__inner">' +
      '    <div style="display:flex;align-items:center;gap:12px;">' +
      '      <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false">' +
      '        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
      '      </button>' +
      '      <a href="index.html" class="brand-logo" aria-label="SmokeSesh Home">' +
      '        <span class="brand-logo__mark">' + logoSVG() + '</span>' +
      '        <span class="brand-logo__text">' +
      '          <span class="brand-logo__name">SMOKE<span>SESH</span></span>' +
      '          <span class="brand-logo__tag">Freedom Hardware • 21+</span>' +
      '        </span>' +
      '      </a>' +
      '    </div>' +
      '    <nav class="primary-nav" aria-label="Main navigation">' + desktopLinks + '</nav>' +
      '    <div class="header-actions">' +
      '      <a href="impact.html" class="header-impact-pill" title="10% Charity Pledge">10% For Freedom</a>' +
      '      <button type="button" class="icon-btn" id="header-search-btn" aria-label="Search catalog (Ctrl+K)">' +
      '        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
      '      </button>' +
      '      <button type="button" class="cart-trigger" id="header-cart-btn" aria-label="Open shopping cart">' +
      '        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' +
      '        <span class="cart-trigger__label">Cart</span>' +
      '        <span class="cart-count-badge" id="header-cart-count">0</span>' +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    // Mobile drawer + search overlay appended once to body
    if (!document.getElementById('mobile-drawer')) {
      var drawerWrap = document.createElement('div');
      drawerWrap.innerHTML =
        '<div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>' +
        '<aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation">' +
        '  <div class="mobile-drawer__head">' +
        '    <span class="brand-logo__name">SMOKE<span>SESH</span></span>' +
        '    <button type="button" class="icon-btn" id="mobile-menu-close" aria-label="Close navigation menu">&times;</button>' +
        '  </div>' +
        '  <nav class="mobile-drawer__links">' + mobileLinks + '</nav>' +
        '  <div style="margin-top:auto;padding-top:16px;border-top:1px solid var(--border-subtle);">' +
        '    <span class="badge badge--emerald">10% To Freedom Charities</span>' +
        '  </div>' +
        '</aside>' +
        '<div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="Search SmokeSesh Catalog">' +
        '  <div class="search-panel">' +
        '    <div class="search-panel__bar">' +
        '      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
        '      <input type="search" id="global-search-input" class="search-panel__input" placeholder="Search CUBE-1, Toker Poker, quartz banger, hookah HMD, 510 vape...">' +
        '      <button type="button" class="btn btn-sm btn-ghost" id="search-close-btn">ESC</button>' +
        '    </div>' +
        '    <div class="search-panel__results" id="global-search-results"></div>' +
        '  </div>' +
        '</div>';
      document.body.appendChild(drawerWrap);
    }

    wireHeaderEvents();
  }

  function renderSearchResults(query) {
    var container = document.getElementById('global-search-results');
    if (!container || !SS.PRODUCTS) return;
    var q = (query || '').trim().toLowerCase();
    var matches = SS.PRODUCTS.filter(function (p) {
      if (!q) return p.featured;
      return (
        p.name.toLowerCase().indexOf(q) !== -1 ||
        p.category.toLowerCase().indexOf(q) !== -1 ||
        p.shortDesc.toLowerCase().indexOf(q) !== -1 ||
        (p.tags && p.tags.join(' ').toLowerCase().indexOf(q) !== -1)
      );
    }).slice(0, 7);

    if (!matches.length) {
      container.innerHTML =
        '<div style="padding:24px;text-align:center;color:var(--text-muted);">No hardware found matching "' +
        q.replace(/</g, '&lt;') +
        '". <a href="shop.html" style="color:var(--cyan);text-decoration:underline;">Browse full catalog</a></div>';
      return;
    }

    var heading = q ? 'Matching Hardware' : 'Featured Gear';
    container.innerHTML =
      '<div style="padding:4px 12px;font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;">' +
      heading +
      '</div>' +
      matches
        .map(function (p) {
          var targetHref = p.id === 'cube-1-kit' ? 'cube-1.html' : 'shop.html?q=' + encodeURIComponent(p.name);
          return (
            '<a href="' + targetHref + '" class="search-result-item">' +
            '  <img src="' + p.image + '" alt="' + p.name + '">' +
            '  <div class="search-result-item__info">' +
            '    <div class="search-result-item__name">' + p.name + '</div>' +
            '    <div class="search-result-item__meta">' + p.category + ' • ' + p.sku + '</div>' +
            '  </div>' +
            '  <div class="search-result-item__price">$' + p.price.toFixed(2) + '</div>' +
            '</a>'
          );
        })
        .join('') +
      (q
        ? '<a href="shop.html?q=' + encodeURIComponent(q) + '" class="btn btn-secondary btn-sm" style="margin:6px 12px 4px;">View all results in Shop &rarr;</a>'
        : '');
  }

  function openSearch() {
    var overlay = document.getElementById('search-overlay');
    var input = document.getElementById('global-search-input');
    if (!overlay) return;
    overlay.classList.add('is-open');
    renderSearchResults(input ? input.value : '');
    if (input) setTimeout(function () { input.focus(); }, 30);
  }

  function closeSearch() {
    var overlay = document.getElementById('search-overlay');
    if (overlay) overlay.classList.remove('is-open');
  }

  function wireHeaderEvents() {
    var openMenu = document.getElementById('mobile-menu-open');
    var closeMenu = document.getElementById('mobile-menu-close');
    var drawer = document.getElementById('mobile-drawer');
    var drawerBackdrop = document.getElementById('mobile-drawer-backdrop');

    function setMobileOpen(open) {
      if (!drawer || !drawerBackdrop) return;
      drawer.classList.toggle('is-open', open);
      drawerBackdrop.classList.toggle('is-open', open);
      if (openMenu) openMenu.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (openMenu) openMenu.addEventListener('click', function () { setMobileOpen(true); });
    if (closeMenu) closeMenu.addEventListener('click', function () { setMobileOpen(false); });
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', function () { setMobileOpen(false); });

    var searchBtn = document.getElementById('header-search-btn');
    var searchClose = document.getElementById('search-close-btn');
    var searchOverlay = document.getElementById('search-overlay');
    var searchInput = document.getElementById('global-search-input');

    if (searchBtn) searchBtn.addEventListener('click', openSearch);
    if (searchClose) searchClose.addEventListener('click', closeSearch);
    if (searchOverlay) {
      searchOverlay.addEventListener('click', function (e) {
        if (e.target === searchOverlay) closeSearch();
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderSearchResults(searchInput.value);
      });
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && searchInput.value.trim()) {
          window.location.href = 'shop.html?q=' + encodeURIComponent(searchInput.value.trim());
        }
      });
    }

    var cartBtn = document.getElementById('header-cart-btn');
    if (cartBtn) {
      cartBtn.addEventListener('click', function () {
        if (SS.Cart) SS.Cart.open();
      });
    }
  }

  SS.Header = {
    init: renderHeader,
    openSearch: openSearch,
    closeSearch: closeSearch
  };
})(window);
