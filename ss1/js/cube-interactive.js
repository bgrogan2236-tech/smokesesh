/* ==========================================================================
   CUBE-1 Flagship Interactive Modules:
   - Gallery Switcher & Purchase Configurator
   - 5-Preset Contact RTD Induction Simulator
   - 16-Color IP68 Submersible RGB Puck Remote Simulator
   - 10-Part Exploded Diagram Explorer
   - Base/Induction Spec Tables, Affordability Trade-Offs & Travel Kit Grid
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});

  function initInductionSimulator(rootId) {
    var root = document.getElementById(rootId);
    if (!root || !SS.INDUCTION_PRESETS) return;

    var state = {
      presetIdx: 0,
      cupType: 'titanium' // 'titanium' | 'quartz'
    };

    function render() {
      var presets = SS.INDUCTION_PRESETS;
      var active = presets[state.presetIdx];
      var heatTime = state.cupType === 'titanium' ? active.tiTime : active.qzTime;

      root.innerHTML =
        '<div class="led-ring-stage">' +
        '  <button type="button" class="led-ring-btn" id="' + rootId + '-ring-btn" title="Click to cycle 5 RTD presets" style="border-color:' + active.color + ';box-shadow:0 0 28px ' + active.color + '66, inset 0 0 16px rgba(0,0,0,0.85);">' +
        '    <span>' + active.label + '</span>' +
        '  </button>' +
        '  <div style="flex:1;min-width:200px;">' +
        '    <div class="mono" style="font-size:0.74rem;color:' + active.color + ';text-transform:uppercase;letter-spacing:0.08em;">Preset ' + (state.presetIdx + 1) + ' of 5 • Contact RTD Regulated</div>' +
        '    <h3 style="font-size:1.25rem;margin-top:4px;">' + active.name + '</h3>' +
        '    <p style="font-size:0.88rem;color:var(--text-secondary);margin-top:6px;">' + active.use + '</p>' +
        '    <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:12px;font-family:var(--font-mono);font-size:0.8rem;">' +
        '      <span>Heat-Up: <strong style="color:var(--text-primary);">~' + heatTime + '</strong></span>' +
        '      <span>Insert: <strong style="color:var(--text-primary);">' + (state.cupType === 'titanium' ? '20mm Titanium (Direct)' : '20mm Quartz (Optional)') + '</strong></span>' +
        '    </div>' +
        '  </div>' +
        '</div>' +
        '<div class="preset-pills">' +
        presets
          .map(function (p, i) {
            var isAct = i === state.presetIdx;
            return (
              '<button type="button" class="preset-pill' + (isAct ? ' is-active' : '') + '" data-preset-idx="' + i + '"' +
              (isAct ? ' style="border-color:' + p.color + ';box-shadow:0 0 14px ' + p.color + '44;"' : '') +
              '>' + p.label + '</button>'
            );
          })
          .join('') +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">' +
        '  <div class="cup-toggle" role="group" aria-label="Induction Cup Material">' +
        '    <button type="button" data-cup="titanium" class="' + (state.cupType === 'titanium' ? 'is-active' : '') + '">20mm Titanium</button>' +
        '    <button type="button" data-cup="quartz" class="' + (state.cupType === 'quartz' ? 'is-active' : '') + '">20mm Quartz</button>' +
        '  </div>' +
        '  <span class="mono" style="font-size:0.74rem;color:var(--text-muted);">Click LED ring or temp pills • USB-C Pass-Through Ready</span>' +
        '</div>';

      document.getElementById(rootId + '-ring-btn').addEventListener('click', function () {
        state.presetIdx = (state.presetIdx + 1) % presets.length;
        render();
      });

      root.querySelectorAll('[data-preset-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.presetIdx = parseInt(btn.getAttribute('data-preset-idx'), 10);
          render();
        });
      });

      root.querySelectorAll('[data-cup]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.cupType = btn.getAttribute('data-cup');
          render();
        });
      });
    }

    render();
  }

  function initRgbSimulator() {
    var root = document.getElementById('rgb-puck-simulator');
    if (!root || !SS.RGB_COLORS) return;

    var colors = SS.RGB_COLORS;
    var modes = ['Static', 'Strobe', 'Fade', 'Flash', 'Smooth'];
    var state = {
      colorIdx: 7, // Induction Cyan
      mode: 'Static',
      brightness: 90
    };
    var timer = null;

    function applyVisuals() {
      var preview = document.getElementById('rgb-chamber-preview');
      var disc = document.getElementById('rgb-puck-disc');
      var label = document.getElementById('rgb-active-label');
      if (!preview || !disc || !label) return;

      var c = colors[state.colorIdx];
      var alpha = (state.brightness / 100).toFixed(2);
      preview.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, ' + c.hex + '44 100%)';
      disc.style.setProperty('--puck-color', c.hex);
      disc.style.boxShadow = '0 0 42px 12px ' + c.hex;
      disc.style.opacity = alpha;
      label.textContent = c.name + ' • ' + state.mode + ' • ' + state.brightness + '%';
    }

    function startEffectLoop() {
      if (timer) clearInterval(timer);
      if (state.mode === 'Static') {
        applyVisuals();
        return;
      }
      var step = 0;
      timer = setInterval(function () {
        var disc = document.getElementById('rgb-puck-disc');
        if (!disc) {
          clearInterval(timer);
          return;
        }
        step++;
        if (state.mode === 'Fade' || state.mode === 'Smooth') {
          state.colorIdx = (state.colorIdx + 1) % colors.length;
          applyVisuals();
        } else if (state.mode === 'Strobe' || state.mode === 'Flash') {
          if (state.mode === 'Flash') {
            state.colorIdx = (state.colorIdx + 1) % colors.length;
          }
          applyVisuals();
          disc.style.opacity = step % 2 === 0 ? (state.brightness / 100).toFixed(2) : '0.18';
        }
      }, state.mode === 'Strobe' ? 240 : state.mode === 'Flash' ? 480 : 850);
    }

    root.innerHTML =
      '<div class="rgb-chamber-preview" id="rgb-chamber-preview">' +
      '  <div style="position:absolute;top:12px;left:16px;right:16px;display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.72rem;color:var(--text-primary);">' +
      '    <span>IP68 10-LED SUBMERSIBLE PUCK (3× AAA)</span>' +
      '    <span id="rgb-active-label">Induction Cyan • Static • 90%</span>' +
      '  </div>' +
      '  <div class="rgb-puck-disc" id="rgb-puck-disc"></div>' +
      '</div>' +
      '<div class="rgb-swatches" id="rgb-swatches">' +
      colors
        .map(function (c, i) {
          return (
            '<button type="button" class="rgb-swatch' + (i === state.colorIdx ? ' is-active' : '') + '" data-rgb-idx="' + i + '" title="' + c.name + '" aria-label="Select ' + c.name + '" style="background:' + c.hex + ';"></button>'
          );
        })
        .join('') +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">' +
      '  <div class="rgb-modes" id="rgb-modes">' +
      modes
        .map(function (m) {
          return '<button type="button" class="filter-tab' + (m === state.mode ? ' is-active' : '') + '" data-rgb-mode="' + m + '">' + m + '</button>';
        })
        .join('') +
      '  </div>' +
      '  <div style="display:flex;align-items:center;gap:10px;min-width:160px;">' +
      '    <label for="rgb-dim-slider" class="mono" style="font-size:0.74rem;color:var(--text-secondary);">Dim</label>' +
      '    <input type="range" id="rgb-dim-slider" class="range-slider" min="20" max="100" value="90">' +
      '  </div>' +
      '</div>';

    root.querySelectorAll('[data-rgb-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.colorIdx = parseInt(btn.getAttribute('data-rgb-idx'), 10);
        root.querySelectorAll('[data-rgb-idx]').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        applyVisuals();
      });
    });

    root.querySelectorAll('[data-rgb-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = btn.getAttribute('data-rgb-mode');
        root.querySelectorAll('[data-rgb-mode]').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        startEffectLoop();
      });
    });

    var slider = document.getElementById('rgb-dim-slider');
    if (slider) {
      slider.addEventListener('input', function () {
        state.brightness = parseInt(slider.value, 10);
        applyVisuals();
      });
    }

    applyVisuals();
  }

  function initExplodedExplorer() {
    var listEl = document.getElementById('exploded-parts-list');
    if (!listEl || !SS.EXPLODED_PARTS) return;

    var activeNum = 1;

    function render() {
      listEl.innerHTML = SS.EXPLODED_PARTS.map(function (part) {
        var isAct = part.num === activeNum;
        return (
          '<button type="button" class="exploded-item' + (isAct ? ' is-active' : '') + '" data-part-num="' + part.num + '">' +
          '  <div class="exploded-item__head">' +
          '    <span class="exploded-item__num">' + part.num + '</span>' +
          '    <span>' + part.name + '</span>' +
          '  </div>' +
          '  <div class="exploded-item__detail">' +
          '    <div><strong>Material:</strong> ' + part.material + '</div>' +
          '    <div style="margin-top:3px;"><strong>Spec:</strong> ' + part.spec + '</div>' +
          '    <p style="margin-top:6px;">' + part.detail + '</p>' +
          '  </div>' +
          '</button>'
        );
      }).join('');

      listEl.querySelectorAll('[data-part-num]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeNum = parseInt(btn.getAttribute('data-part-num'), 10);
          render();
        });
      });
    }

    render();
  }

  function initCubeConfigurator() {
    var cfgRoot = document.getElementById('cube-configurator');
    if (!cfgRoot) return;

    var kitOptions = [
      { id: 'cube-1-kit', label: 'Complete CUBE-1 Tactical Kit', sub: 'Acrylic Cube + Lid + Induction Top + Bowl/HMD + Hose + RGB Puck + EVA Case', basePrice: 249 },
      { id: 'induction-top', label: 'Modular Induction Heating Top Only', sub: 'Drop-in 14mm head for existing CUBE-1 or 14mm female glass rigs', basePrice: 119 }
    ];
    var cupOptions = [
      { id: 'ti-only', label: '20mm Medical-Grade Titanium Cup (Default)', sub: 'Direct electromagnetic heating (~8–14s), concentrates & dry material', extra: 0 },
      { id: 'ti-plus-qz', label: 'Titanium + Optional 20mm Quartz Insert', sub: 'Includes both the default Ti cup and an extra 20mm lab quartz insert', extra: 25 }
    ];

    var selectedKit = 0;
    var selectedCup = 0;

    function render() {
      var kit = kitOptions[selectedKit];
      var cup = cupOptions[selectedCup];
      var total = kit.basePrice + cup.extra;
      var charity = (total * 0.10).toFixed(2);

      cfgRoot.innerHTML =
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
        '  <span class="badge badge--crimson">CUBE-1 Flagship</span>' +
        '  <span class="badge badge--cyan">14mm Modular Induction</span>' +
        '  <span class="badge badge--emerald">+$' + charity + ' (10%) To Charity</span>' +
        '</div>' +
        '<h1 style="font-size:clamp(1.8rem,3vw,2.45rem);">CUBE-1 Modular Water Pipe Concept</h1>' +
        '<p><strong>Concept preview.</strong> Configuration and performance figures are design targets pending engineering verification. Prices are illustrative.</p>' +
        '<p style="color:var(--text-secondary);margin-top:10px;font-size:0.96rem;">Heavy-wall 5 mm PMMA clear acrylic cube, CNC 6061-T6 crimson anodized lid, IP68 16-color RGB puck, 1.5 m coiled hose, and a drop-in 14mm sealed electromagnetic induction heating head.</p>' +
        '<div class="pdp-price-bar">' +
        '  <span class="pdp-price">$' + total.toFixed(2) + '</span>' +
        '  <span class="badge badge--emerald">Free Tactical Shipping</span>' +
        '</div>' +
        '<div class="pdp-option-group">' +
        '  <span class="pdp-option-label">1. Select Hardware Package</span>' +
        '  <div class="pdp-option-cards">' +
        kitOptions
          .map(function (k, idx) {
            return (
              '<button type="button" class="pdp-option-btn' + (idx === selectedKit ? ' is-selected' : '') + '" data-kit-idx="' + idx + '">' +
              '  <div><strong>' + k.label + '</strong><div class="pdp-option-btn__sub">' + k.sub + '</div></div>' +
              '  <span class="mono" style="font-weight:700;">$' + k.basePrice + '</span>' +
              '</button>'
            );
          })
          .join('') +
        '  </div>' +
        '</div>' +
        '<div class="pdp-option-group">' +
        '  <span class="pdp-option-label">2. Induction Cup Configuration</span>' +
        '  <div class="pdp-option-cards">' +
        cupOptions
          .map(function (c, idx) {
            return (
              '<button type="button" class="pdp-option-btn' + (idx === selectedCup ? ' is-selected' : '') + '" data-cup-idx="' + idx + '">' +
              '  <div><strong>' + c.label + '</strong><div class="pdp-option-btn__sub">' + c.sub + '</div></div>' +
              '  <span class="mono" style="font-weight:700;">' + (c.extra ? '+$' + c.extra : 'Included') + '</span>' +
              '</button>'
            );
          })
          .join('') +
        '  </div>' +
        '</div>' +
        '<div style="display:flex;gap:12px;margin-top:24px;flex-wrap:wrap;">' +
        '  <button type="button" class="btn btn-primary btn-lg" id="pdp-add-to-cart" style="flex:1;">Add To Bag — $' + total.toFixed(2) + '</button>' +
        '  <a href="#exploded-section" class="btn btn-secondary btn-lg">Exploded View</a>' +
        '</div>' +
        '<div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border-subtle);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;font-family:var(--font-mono);font-size:0.74rem;color:var(--text-secondary);">' +
        '  <div><strong style="color:var(--text-primary);display:block;">150×150×165mm</strong>~1.4 kg Dry Weight</div>' +
        '  <div><strong style="color:var(--text-primary);display:block;">0.9 – 1.1 L</strong>Marked Water Line</div>' +
        '  <div><strong style="color:var(--text-primary);display:block;">USB-C Pass-Thru</strong>Desktop &amp; Portable</div>' +
        '</div>';

      cfgRoot.querySelectorAll('[data-kit-idx]').forEach(function (b) {
        b.addEventListener('click', function () {
          selectedKit = parseInt(b.getAttribute('data-kit-idx'), 10);
          render();
        });
      });
      cfgRoot.querySelectorAll('[data-cup-idx]').forEach(function (b) {
        b.addEventListener('click', function () {
          selectedCup = parseInt(b.getAttribute('data-cup-idx'), 10);
          render();
        });
      });
      document.getElementById('pdp-add-to-cart').addEventListener('click', function () {
        if (SS.Cart) {
          SS.Cart.addItem(kit.id, cup.label, 1, total);
        }
      });
    }

    render();

    // Gallery thumbnail switcher
    var mainFrame = document.getElementById('pdp-main-img-wrap');
    var mainImg = document.getElementById('pdp-main-img');
    document.querySelectorAll('[data-gallery-src]').forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var src = thumb.getAttribute('data-gallery-src');
        var isBp = thumb.getAttribute('data-blueprint') === 'true';
        if (mainImg) mainImg.src = src;
        if (mainFrame) mainFrame.classList.toggle('is-blueprint-bg', isBp);
        document.querySelectorAll('[data-gallery-src]').forEach(function (t) { t.classList.remove('is-active'); });
        thumb.classList.add('is-active');
      });
    });
  }

  function renderSpecTablesAndKit() {
    var baseBody = document.getElementById('cube-base-specs-body');
    if (baseBody && SS.CUBE_BASE_SPECS) {
      baseBody.innerHTML = SS.CUBE_BASE_SPECS.map(function (row) {
        return '<tr><th>' + row[0] + '</th><td>' + row[1] + '</td></tr>';
      }).join('');
    }

    var indBody = document.getElementById('cube-induction-specs-body');
    if (indBody && SS.CUBE_INDUCTION_SPECS) {
      indBody.innerHTML = SS.CUBE_INDUCTION_SPECS.map(function (row) {
        return '<tr><th>' + row[0] + '</th><td>' + row[1] + '</td></tr>';
      }).join('');
    }

    var tradeGrid = document.getElementById('affordability-tradeoffs-grid');
    if (tradeGrid && SS.AFFORDABILITY_TRADEOFFS) {
      tradeGrid.innerHTML = SS.AFFORDABILITY_TRADEOFFS.map(function (t) {
        return (
          '<article class="card">' +
          '  <span class="badge badge--cyan" style="margin-bottom:12px;">' + t.tag + '</span>' +
          '  <h3 style="font-size:1.12rem;margin-bottom:8px;">' + t.title + '</h3>' +
          '  <p style="font-size:0.9rem;color:var(--text-secondary);">' + t.desc + '</p>' +
          '</article>'
        );
      }).join('');
    }

    var kitGrid = document.getElementById('travel-kit-grid');
    if (kitGrid && SS.TRAVEL_KIT_ITEMS) {
      kitGrid.innerHTML = SS.TRAVEL_KIT_ITEMS.map(function (item, idx) {
        return (
          '<div class="card" style="padding:18px;">' +
          '  <div class="mono" style="font-size:0.74rem;color:var(--crimson);margin-bottom:6px;">KIT ITEM 0' + (idx + 1) + '</div>' +
          '  <h3 style="font-size:1.02rem;margin-bottom:6px;">' + item.title + '</h3>' +
          '  <p style="font-size:0.86rem;color:var(--text-secondary);">' + item.detail + '</p>' +
          '</div>'
        );
      }).join('');
    }
  }

  SS.CubeInteractive = {
    init: function () {
      initInductionSimulator('induction-sim-home');
      initInductionSimulator('induction-sim-pdp');
      initRgbSimulator();
      initExplodedExplorer();
      initCubeConfigurator();
      renderSpecTablesAndKit();
    }
  };
})(window);
