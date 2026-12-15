/* ==========================================================================
   Page-Specific Initializers:
   - Homepage Featured Products
   - Toker Poker Interactive Anatomy & Collection
   - Dab & Hookah Compatibility & Curated Grids
   - Vape Hardware Grid & Voltage Guide
   - Support FAQ Accordion & Contact Form
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});

  function renderCategoryGrid(mountId, categoryName, limit) {
    var el = document.getElementById(mountId);
    if (!el || !SS.PRODUCTS) return;
    var list = SS.PRODUCTS.filter(function (p) {
      return categoryName === 'Featured' ? p.featured : p.category === categoryName;
    });
    if (limit) list = list.slice(0, limit);
    el.innerHTML = list.map(SS.renderProductCard).join('');
  }

  function initTokerPokerAnatomy() {
    var listEl = document.getElementById('tp-anatomy-list');
    var detailEl = document.getElementById('tp-anatomy-detail');
    if (!listEl || !detailEl) return;

    var features = [
      {
        title: '1. Fold-In Stainless Steel Poker',
        badge: 'Retractable 304 SS',
        desc: 'Precision-tapered stainless steel poker folds cleanly flush into the sleeve spine. Clears clogged bowl holes, stirs ash evenly, and doubles as an emergency concentrate pick.'
      },
      {
        title: '2. Integrated Stainless Steel Tamper Base',
        badge: 'Bottom Bowl Packer',
        desc: 'Flat stainless tamper cap built directly into the base lets you pack loose dry herb or tamp down an active bowl for slow, even airflow without scorching your thumb.'
      },
      {
        title: '3. Recessed 5 ft Hemp Wick Channel',
        badge: 'Butane-Free Ignition',
        desc: 'Molded ergonomic body groove neatly stores and dispenses up to 5 feet of beeswax hemp wick—just wrap once, light the wick tip, and enjoy pure botanical flavor.'
      },
      {
        title: '4. Precision Full-Size BIC Fit (~3" × 1.5")',
        badge: 'Snug Ergonomic Grip',
        desc: 'Contoured specifically around classic full-size BIC lighters (lighter not included) with thumb-friendly ridges that eliminate hand fatigue during group sessions.'
      },
      {
        title: '5. Toker Poker 2.0 Hemp + Bottle Opener',
        badge: 'Michigan-Grown Hemp Plastic',
        desc: 'Eco-forward 2.0 editions use sustainable Michigan-grown hemp bio-plastic and integrate a stainless steel bottle opener for camping, concerts, and tailgates.'
      }
    ];

    var active = 0;

    function render() {
      listEl.innerHTML = features
        .map(function (f, i) {
          return (
            '<button type="button" class="anatomy-btn' + (i === active ? ' is-active' : '') + '" data-tp-idx="' + i + '">' +
            '  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">' +
            '    <strong>' + f.title + '</strong>' +
            '    <span class="badge badge--crimson">' + f.badge + '</span>' +
            '  </div>' +
            '</button>'
          );
        })
        .join('');

      var cur = features[active];
      detailEl.innerHTML =
        '<span class="badge badge--cyan" style="margin-bottom:10px;">' + cur.badge + '</span>' +
        '<h3 style="font-size:1.35rem;margin-bottom:10px;">' + cur.title + '</h3>' +
        '<p style="color:var(--text-secondary);font-size:0.96rem;">' + cur.desc + '</p>';

      listEl.querySelectorAll('[data-tp-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          active = parseInt(btn.getAttribute('data-tp-idx'), 10);
          render();
        });
      });
    }

    render();
  }

  function initModularityExplorer() {
    var root = document.getElementById('modular-14mm-explorer');
    if (!root) return;

    var configs = [
      {
        id: 'induction',
        title: 'Mode A: CUBE-1 + Modular Induction Top',
        port: '14mm Male Glass Joint + Silicone Grommet',
        desc: 'Drop the self-contained induction heating head into the crimson CNC lid. Ideal for 350°F–600°F concentrate dabs or dry-material vaporization with magnetic joystick airflow and USB-C pass-through.'
      },
      {
        id: 'hookah',
        title: 'Mode B: CUBE-1 + Traditional Bowl & Cast-Aluminum HMD',
        port: '14mm Port w/ High-Temp Grommet',
        desc: 'Swap out the induction head for the included ceramic/silicone phunnel bowl and cast-aluminum Heat Management Device (HMD), pair with the 1.5 m coiled crimson hose, and fire up coconut coals.'
      },
      {
        id: 'rig',
        title: 'Mode C: Induction Top on 14mm Glass Dab Rig',
        port: 'Universal 14mm Female Borosilicate Rig',
        desc: 'Because the CUBE-1 induction module terminates in a standard 14mm male glass joint, you can lift it off the cube and drop it straight onto our Obsidian 14mm Borosilicate Recycler Rig.'
      }
    ];

    var active = 0;

    function render() {
      root.innerHTML =
        '<div class="filter-tabs" style="margin-bottom:18px;">' +
        configs
          .map(function (c, i) {
            return '<button type="button" class="filter-tab' + (i === active ? ' is-active' : '') + '" data-mod-idx="' + i + '">' + c.title + '</button>';
          })
          .join('') +
        '</div>' +
        '<div class="card" style="background:var(--bg-obsidian);border-color:var(--border-medium);">' +
        '  <span class="badge badge--cyan" style="margin-bottom:10px;">Interface: ' + configs[active].port + '</span>' +
        '  <h3 style="font-size:1.3rem;margin-bottom:8px;">' + configs[active].title + '</h3>' +
        '  <p style="color:var(--text-secondary);">' + configs[active].desc + '</p>' +
        '</div>';

      root.querySelectorAll('[data-mod-idx]').forEach(function (b) {
        b.addEventListener('click', function () {
          active = parseInt(b.getAttribute('data-mod-idx'), 10);
          render();
        });
      });
    }

    render();
  }

  function initFaqAndSupport() {
    document.querySelectorAll('.faq-item__trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        if (!item) return;
        var open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });

    var supportForm = document.getElementById('support-contact-form');
    if (supportForm) {
      supportForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (SS.Toast) {
          SS.Toast.show('Support ticket submitted! Our hardware team responds within 24 hours.');
        }
        supportForm.reset();
      });
    }
  }

  SS.Pages = {
    init: function () {
      renderCategoryGrid('home-featured-grid', 'Featured', 8);
      renderCategoryGrid('toker-poker-grid', 'Toker Poker');
      renderCategoryGrid('dab-rigs-grid', 'Dab Rigs & Parts');
      renderCategoryGrid('hookah-gear-grid', 'Hookah Gear');
      renderCategoryGrid('vape-hardware-grid', 'Vape Hardware');
      initTokerPokerAnatomy();
      initModularityExplorer();
      initFaqAndSupport();
    }
  };
})(window);
