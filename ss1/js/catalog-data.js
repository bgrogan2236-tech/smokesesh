/* ==========================================================================
   SmokeSesh Product Catalog, CUBE-1 Technical Specs, Presets & Charity Causes
   ========================================================================== */
(function (window) {
  'use strict';

  var SS = (window.SmokeSesh = window.SmokeSesh || {});

  SS.CHARITY_CAUSES = [
    {
      id: 'freedom-expungement',
      name: 'Freedom & Expungement Fund',
      short: 'Record clearing & reentry legal aid',
      desc: 'Funds pro-bono legal clinics clearing non-violent cannabis records and supporting community reentry.'
    },
    {
      id: 'harm-reduction',
      name: 'Harm Reduction & Mental Health',
      short: 'Peer recovery & veteran support',
      desc: 'Supports trauma-informed community wellness, peer counseling, and safer-use education programs.'
    },
    {
      id: 'clean-water-relief',
      name: 'Clean Water & Community Relief',
      short: 'Mutual aid & filtration access',
      desc: 'Direct micro-grants providing portable filtration, mutual aid supplies, and emergency neighborhood relief.'
    }
  ];

  SS.CUBE_BASE_SPECS = [
    ['Product Type', 'Compact Portable Cube Hookah / Water Pipe System'],
    ['Form Factor', 'Cube Box / Flat-Base Desktop Design'],
    ['Dimensions', '150 mm (W) x 150 mm (D) x 165 mm (H) (body, excluding top piece and hose assembly)'],
    ['Weight', '~1.4 kg (dry / unladen)'],
    ['Main Tank Material', 'Optical-grade, heavy-wall injection-molded Acrylic (PMMA, 5 mm wall thickness)'],
    ['Lid Material', 'CNC-machined 6061-T6 Anodized Aluminum (Crimson Red finish)'],
    ['Downstem & Fittings', 'Food-grade 304 Stainless Steel & Anodized Aluminum with slotted/perforated diffuser'],
    ['Hose Assembly', 'High-flexibility ribbed red PVC/silicone coiled spring hose (1.5 m extended length) with anodized aluminum mouthpiece wand'],
    ['Illumination', 'Submersible 10-LED RGB circular puck lamp, IP68 waterproof rated, powered by 3x AAA batteries'],
    ['Lighting Controls', '16-color wireless infrared remote control (strobe, fade, flash, smooth, dimming)'],
    ['Sealing System', 'High-temperature food-grade silicone O-rings (air-tight friction fit and threaded twist-lock "OPEN / CLOSE" waterproof base cap)'],
    ['Water Capacity', 'Optimal fill volume ~0.9 to 1.1 Liters (marked water level line)'],
    ['Purge Valve', 'Embedded ball-bearing one-way pressure release purge valve in the aluminum lid'],
    ['Portability', 'Custom-fitted black shockproof tactical EVA foam travel case (320 x 240 x 180 mm) with carrying handle and shoulder strap']
  ];

  SS.CUBE_INDUCTION_SPECS = [
    ['Mounting Interface', 'Standard 14mm male glass joint + high-temp silicone grommet (drop-in fit for cube lid)'],
    ['Heating Technology', 'Sealed omnidirectional electromagnetic induction coil (zero direct coil-to-material contact)'],
    ['Induction Cup', 'Removable 20mm medical-grade Titanium insert (standard) / optional 20mm Quartz insert'],
    ['Carb Cap', 'Magnetic borosilicate glass directional joystick cap'],
    ['Temperature Control', 'Contact RTD sensor with 5 color-coded LED ring presets (350°F, 420°F, 480°F, 540°F, 600°F)'],
    ['Heat-Up Time', '~8–15 seconds (depending on preset and insert material)'],
    ['Power & Charging', 'Compact integrated Li-ion ring cell with USB-C pass-through (plug-in desktop mode supported)'],
    ['Housing Material', 'Matte black & matching crimson anodized 6061 aluminum outer shell with insulated inner quartz sleeve'],
    ['Maintenance', 'Electronics fully sealed; titanium/quartz cup lifts out for simple isopropyl alcohol soaking']
  ];

  SS.AFFORDABILITY_TRADEOFFS = [
    {
      title: 'Direct-Induction 20mm Titanium Cup (Default)',
      tag: '~$25 Inserts',
      desc: 'Medical-grade titanium heats directly in the electromagnetic field without a complex two-piece metal-plus-ceramic assembly, supports both concentrates and dry material, resists breakage, and keeps replacement inserts affordable (~$25), with an optional 20mm quartz insert available.'
    },
    {
      title: 'Tactile 5-Preset LED Ring Interface',
      tag: 'Contact RTD Sensor',
      desc: 'Uses a single button with 5 color-coded temperature presets (350°F–600°F) regulated by a reliable contact RTD sensor instead of high-cost IR cameras or Bluetooth/app modules.'
    },
    {
      title: 'USB-C Pass-Through Power',
      tag: 'Zero Proprietary Brick',
      desc: 'Compact integrated Li-ion ring cell with USB-C desktop pass-through eliminates the cost and bulk of a heavy proprietary multi-cell battery pack.'
    },
    {
      title: 'Shared Standard Hardware',
      tag: '14mm Universal Fit',
      desc: 'Uses standard 14mm glass joints, silicone grommets, and off-the-shelf CNC cylindrical aluminum sleeves for lifelong serviceability.'
    }
  ];

  SS.EXPLODED_PARTS = [
    {
      num: 1,
      name: 'Magnetic Glass Joystick Carb Cap',
      material: 'Borosilicate Glass + Neodymium Ring',
      spec: 'Directional airflow nozzle with magnetic collar',
      detail: 'Seals the induction chamber to prevent combustion and spins directional airflow across the 20mm cup walls for even vaporization.'
    },
    {
      num: 2,
      name: 'Removable 20mm Titanium / Quartz Induction Cup',
      material: 'Medical-Grade Titanium (Default) / Optional Quartz',
      spec: '20mm OD lift-out chamber • ~$25 Ti replacement',
      detail: 'Titanium heats directly inside the electromagnetic field for 8–12s heat-up; lifts straight out for effortless isopropyl alcohol soaking.'
    },
    {
      num: 3,
      name: 'Sealed Induction Heating Module',
      material: 'Matte Black & Crimson Anodized 6061 Aluminum + Quartz Sleeve',
      spec: 'Internal copper coil • Cyan LED RTD button • USB-C port',
      detail: 'Fully sealed omnidirectional induction chamber isolates electronics from vapor path while regulating 5 presets from 350°F to 600°F.'
    },
    {
      num: 4,
      name: '14mm Glass Joint Adapter & High-Temp Silicone Grommet',
      material: '14mm Male Borosilicate + Food-Grade Silicone',
      spec: 'Drop-in universal 14mm port interface',
      detail: 'Provides true drop-in compatibility with the cube lid or any standard 14mm female dab rig, keeping lower electronics separated.'
    },
    {
      num: 5,
      name: 'Anodized Red Aluminum Top Lid',
      material: 'CNC-Machined 6061-T6 Aluminum (Crimson Anodized)',
      spec: 'Embedded ball-bearing one-way purge valve & dual ports',
      detail: 'Precision-milled lid creates an air-tight friction O-ring seal on the acrylic cube and integrates the one-way pressure release valve.'
    },
    {
      num: 6,
      name: 'Red Coiled Flexible Hose & Anodized Aluminum Mouthpiece',
      material: 'Ribbed PVC/Silicone Spring Hose + Anodized Aluminum Wand',
      spec: '1.5 m extended reach • Kink-resistant spring coil',
      detail: 'High-flexibility coiled hose keeps desktop tension balanced while delivering cool, unrestricted draw through a machined crimson wand.'
    },
    {
      num: 7,
      name: 'Central Downstem with Slotted Diffuser',
      material: 'Food-Grade 304 Stainless Steel & Anodized Aluminum',
      spec: 'Slotted/perforated underwater diffuser',
      detail: 'Breaks vapor or smoke into fine micro-bubbles inside the 0.9–1.1 L water chamber for smooth filtration with minimal drag.'
    },
    {
      num: 8,
      name: 'Clear Acrylic Water Chamber',
      material: 'Optical-Grade Heavy-Wall PMMA Acrylic (5 mm wall)',
      spec: '150 x 150 x 150 mm chamber • 0.9–1.1 L fill line',
      detail: 'Crystal-clear 5 mm wall injection-molded cube disperses the 16-color RGB puck glow. Clean with warm soapy water (avoid harsh ISO on acrylic).'
    },
    {
      num: 9,
      name: 'Remote-Controlled Submersible RGB LED Module & 16-Color Remote',
      material: 'IP68 Waterproof Sealed Housing (3x AAA powered)',
      spec: '10-LED circular puck + 16-color wireless IR remote',
      detail: 'Offers Strobe, Fade, Flash, Smooth, and Dimming modes across 16 vivid colors to illuminate water percolation from underneath.'
    },
    {
      num: 10,
      name: 'Threaded Waterproof Base Cap (OPEN / CLOSE)',
      material: 'Heavy-Wall PMMA Cap + High-Temp Silicone O-Ring',
      spec: 'Twist-lock OPEN / CLOSE waterproof seal',
      detail: 'Unscrews cleanly from the bottom of the cube for instant battery replacement and full chamber rinsing without disturbing the top lid.'
    }
  ];

  SS.TRAVEL_KIT_ITEMS = [
    { title: 'Shockproof Tactical EVA Travel Case', detail: '320 x 240 x 180 mm black shell with precision-molded EVA foam inserts, handle & shoulder strap' },
    { title: 'Assembled CUBE-1 Water Pipe Unit', detail: '5 mm clear PMMA acrylic chamber with CNC 6061-T6 crimson anodized aluminum lid & 304 SS downstem' },
    { title: 'Modular Induction Heating Top Piece', detail: '20mm medical-grade Titanium cup installed, magnetic glass joystick cap, and braided USB-C cable' },
    { title: 'Traditional Bowl + Cast-Aluminum HMD', detail: 'Drop-in ceramic/silicone hookah bowl and cast-aluminum Heat Management Device for classic sessions' },
    { title: 'Coiled Red Flexible Spring Hose', detail: '1.5 m extended ribbed PVC/silicone hose with matching crimson anodized aluminum mouthpiece wand' },
    { title: 'Submersible RGB Puck & Wireless Remote', detail: 'IP68 10-LED circular puck (3x AAA) + 16-color IR remote with Strobe, Fade, Flash, Smooth & Dimming' },
    { title: 'Full Field Maintenance Kit', detail: 'Stainless steel serrated tongs, spare high-temp silicone grommets, cleaning brush, and user manual' }
  ];

  SS.INDUCTION_PRESETS = [
    { temp: 350, label: '350°F', name: 'Cyan — Terpene Reserve', color: '#22D3EE', tiTime: '8s', qzTime: '11s', use: 'Low-temp live rosin, delicate terpenes & light aromatic herb' },
    { temp: 420, label: '420°F', name: 'Cobalt — Smooth Botanical', color: '#3B82F6', tiTime: '10s', qzTime: '12s', use: 'Balanced flavor & vapor density for dry botanicals or cold-cure hash' },
    { temp: 480, label: '480°F', name: 'Emerald — Daily Driver', color: '#10B981', tiTime: '11s', qzTime: '13s', use: 'Sweet-spot daily preset for BHO, shatter, wax, and dense convection draws' },
    { temp: 540, label: '540°F', name: 'Amber — Heavy Cloud', color: '#F59E0B', tiTime: '13s', qzTime: '14s', use: 'High-output concentrate clouds with rapid directional joystick spin' },
    { temp: 600, label: '600°F', name: 'Crimson — Full Extraction', color: '#D92638', tiTime: '14s', qzTime: '15s', use: 'Maximum thermal extraction and fast burn-off cleaning cycles' }
  ];

  SS.RGB_COLORS = [
    { name: 'Crimson', hex: '#D92638' },
    { name: 'Scarlet', hex: '#EF4444' },
    { name: 'Amber', hex: '#F59E0B' },
    { name: 'Solar Gold', hex: '#FACC15' },
    { name: 'Lime', hex: '#84CC16' },
    { name: 'Freedom Emerald', hex: '#10B981' },
    { name: 'Teal', hex: '#14B8A6' },
    { name: 'Induction Cyan', hex: '#22D3EE' },
    { name: 'Sky', hex: '#38BDF8' },
    { name: 'Cobalt', hex: '#3B82F6' },
    { name: 'Indigo', hex: '#6366F1' },
    { name: 'Violet', hex: '#8B5CF6' },
    { name: 'Magenta', hex: '#D946EF' },
    { name: 'Rose', hex: '#F43F5E' },
    { name: 'Ice White', hex: '#F8FAFC' },
    { name: 'Warm Glow', hex: '#FDE68A' }
  ];

  SS.PRODUCTS = [
    // --- CUBE SYSTEMS & MODULAR INDUCTION (6) ---
    {
      id: 'cube-1-kit',
      sku: 'SS-CUBE1-KIT',
      name: 'SmokeSesh CUBE-1 Complete Tactical Kit',
      category: 'Cube Systems',
      price: 249.00,
      compareAt: 289.00,
      image: 'assets/images/cube-hero.jpg',
      badge: 'Flagship',
      featured: true,
      tags: ['CUBE-1', '14mm', 'Induction', 'Hookah', 'USB-C'],
      shortDesc: 'Heavy-wall 5mm PMMA acrylic cube water pipe + CNC crimson 6061-T6 lid + drop-in 14mm induction top, traditional bowl/HMD, IP68 RGB puck, and tactical EVA case.',
      specs: ['150 × 150 × 165 mm • ~1.4 kg', '20mm Titanium Cup + Magnetic Joystick Cap', '16-Color IP68 RGB Puck + 1.5m Coiled Hose'],
      variants: ['20mm Titanium Cup (Standard)', 'Titanium + Extra 20mm Quartz Cup (+$25)']
    },
    {
      id: 'induction-top',
      sku: 'SS-IND-TOP',
      name: 'CUBE-1 Modular Induction Heating Top Piece',
      category: 'Cube Systems',
      price: 119.00,
      compareAt: 139.00,
      image: 'assets/images/cube-hero.jpg',
      badge: '14mm Drop-In',
      featured: true,
      tags: ['Induction', '14mm', 'USB-C', 'Dab Rig'],
      shortDesc: 'Self-contained omnidirectional electromagnetic induction head. Fits the CUBE-1 or any 14mm female rig with 5 RTD presets (350°F–600°F) & USB-C pass-through.',
      specs: ['8–15s Heat-Up • Contact RTD Sensor', 'Includes 20mm Ti Cup + Magnetic Joystick Cap', 'Sealed copper coil • Zero coil contact'],
      variants: ['Crimson & Matte Black (20mm Ti Cup)', 'Crimson & Matte Black (20mm Quartz)']
    },
    {
      id: 'ti-cup-20mm',
      sku: 'SS-CUP-TI20',
      name: '20mm Medical-Grade Titanium Induction Cup',
      category: 'Cube Systems',
      price: 25.00,
      compareAt: null,
      image: 'assets/images/dab-rig-kit.jpg',
      badge: '~$25 Insert',
      featured: false,
      tags: ['CUBE-1', 'Titanium', '20mm'],
      shortDesc: 'Direct-induction medical-grade titanium insert engineered to heat evenly in the CUBE-1 electromagnetic field without fragile ceramic heaters.',
      specs: ['20mm OD • Direct Induction', 'Supports concentrates & dry herb', 'Lift-out for simple ISO soaking'],
      variants: ['Single 20mm Ti Cup', '2-Pack 20mm Ti Cups']
    },
    {
      id: 'quartz-cup-20mm',
      sku: 'SS-CUP-QZ20',
      name: '20mm Optional Quartz Induction Insert',
      category: 'Cube Systems',
      price: 28.00,
      compareAt: null,
      image: 'assets/images/dab-rig-kit.jpg',
      badge: 'Pure Flavor',
      featured: false,
      tags: ['CUBE-1', 'Quartz', '20mm'],
      shortDesc: 'High-purity lab quartz 20mm insert cup for ultra-clean terpene flavor profiles inside the CUBE-1 induction chamber.',
      specs: ['20mm OD • Beveled Rim', 'Thermal shock resistant quartz', 'ISO soak friendly'],
      variants: ['Single 20mm Quartz Insert']
    },
    {
      id: 'joystick-carb-cap',
      sku: 'SS-CAP-JOY',
      name: 'Magnetic Borosilicate Glass Joystick Carb Cap',
      category: 'Cube Systems',
      price: 32.00,
      compareAt: null,
      image: 'assets/images/dab-rig-kit.jpg',
      badge: 'Directional Air',
      featured: false,
      tags: ['CUBE-1', 'Carb Cap', 'Borosilicate'],
      shortDesc: 'OEM replacement magnetic directional borosilicate joystick cap that snaps cleanly onto the CUBE-1 induction top to spin vapor evenly.',
      specs: ['Precision borosilicate airflow tube', 'Anodized crimson magnetic collar', 'Fits 20mm cups'],
      variants: ['Crimson Collar / Clear Glass']
    },
    {
      id: 'tactical-eva-case',
      sku: 'SS-CASE-EVA',
      name: 'Shockproof Tactical EVA Foam Travel Case',
      category: 'Cube Systems',
      price: 44.00,
      compareAt: 54.00,
      image: 'assets/images/tactical-case.jpg',
      badge: '320×240×180mm',
      featured: false,
      tags: ['CUBE-1', 'Travel', 'EVA'],
      shortDesc: 'Custom-fitted black shockproof tactical EVA travel case with precision-molded foam cutouts, reinforced handle, and padded shoulder strap.',
      specs: ['320 × 240 × 180 mm exterior', 'Molded slots for Cube, Hose & Induction Top', 'Water-resistant ballistic weave'],
      variants: ['Matte Tactical Black']
    },

    // --- TOKER POKER COLLECTION (4) ---
    {
      id: 'toker-poker-classic',
      sku: 'SS-TP-CLASSIC',
      name: 'Toker Poker Classic Lighter Sleeve Multi-Tool',
      category: 'Toker Poker',
      price: 12.95,
      compareAt: null,
      image: 'assets/images/toker-poker.jpg',
      badge: 'Everyday Carry',
      featured: false,
      tags: ['Toker Poker', 'BIC Fit', 'Hemp Wick'],
      shortDesc: 'The iconic all-in-one lighter sleeve engineered for classic full-size BIC lighters: fold-in stainless steel poker, bottom tamper base, and 5ft hemp wick groove.',
      specs: ['Fits classic full-size BIC lighters', 'Retractable stainless poker & bottom tamper', 'Holds up to 5 ft hemp wick (~3" × 1.5")'],
      variants: ['Crimson Obsidian', 'Stealth Matte Black', 'Induction Cyan']
    },
    {
      id: 'toker-poker-hemp',
      sku: 'SS-TP-HEMP2',
      name: 'Toker Poker 2.0 Eco Hemp Edition',
      category: 'Toker Poker',
      price: 15.95,
      compareAt: 18.95,
      image: 'assets/images/products/toker-poker-hemp.webp',
      badge: '2.0 + Opener',
      featured: false,
      tags: ['Toker Poker', 'Eco Hemp', 'Bottle Opener'],
      shortDesc: 'Molded from sustainable Michigan-grown hemp plastic with a flip-out stainless poker, stainless bowl tamper, 5ft hemp wick channel, and integrated bottle opener.',
      specs: ['Michigan-grown hemp bio-plastic', 'Built-in steel bottle opener', 'Ergonomic contour grip (Lighter not included)'],
      variants: ['Natural Hemp + Crimson', 'Charcoal Hemp']
    },
    {
      id: 'toker-poker-glow',
      sku: 'SS-TP-GLOW',
      name: 'Toker Poker Glow-in-the-Dark Session Edition',
      category: 'Toker Poker',
      price: 14.95,
      compareAt: null,
      image: 'assets/images/products/toker-poker-glow.webp',
      badge: 'Night Sesh',
      featured: false,
      tags: ['Toker Poker', 'Glow'],
      shortDesc: 'UV-charged luminescent lighter sleeve so your poker, tamper, and hemp wick never disappear into the couch during late-night sessions.',
      specs: ['Phosphorescent polymer shell', 'Stainless steel fold-out poker & tamper', 'Fits standard full-size BIC'],
      variants: ['Cyan Glow', 'Emerald Glow']
    },
    {
      id: 'hemp-wick-spool',
      sku: 'SS-TP-WICK20',
      name: 'Organic Beeswax Hemp Wick Refill (20 ft)',
      category: 'Toker Poker',
      price: 6.50,
      compareAt: null,
      image: 'assets/images/products/hemp-wick-spool.webp',
      badge: 'Butane-Free',
      featured: false,
      tags: ['Toker Poker', 'Hemp Wick'],
      shortDesc: 'Slow-burning European hemp twine coated in 100% pure organic beeswax for clean, low-temp flower ignition without inhaling butane.',
      specs: ['20 ft spool (4× Toker Poker wraps)', '1.0 mm standard gauge', 'Zero chemical accelerants'],
      variants: ['20 ft Spool']
    },

    // --- DAB RIGS & DAB RIG PARTS (6) ---
    {
      id: 'obsidian-recycler',
      sku: 'SS-DAB-REC14',
      name: 'Obsidian 14mm Borosilicate Recycler Dab Rig',
      category: 'Dab Rigs & Parts',
      price: 139.00,
      compareAt: 165.00,
      image: 'assets/images/dab-rig-kit.jpg',
      badge: '14mm Female',
      featured: true,
      tags: ['Dab Rig', '14mm', 'Borosilicate'],
      shortDesc: 'Hand-blown 5mm borosilicate glass Klein recycler engineered for concentrate flavor. Works seamlessly with quartz bangers or the CUBE-1 14mm Induction Top.',
      specs: ['14mm 90° Female Ground Joint', 'Continuous vortex water recycling', 'Heavy flared stability base'],
      variants: ['Clear & Crimson Accent', 'Smoke Obsidian Tint']
    },
    {
      id: 'quartz-banger-14mm',
      sku: 'SS-DAB-QZB14',
      name: '14mm Flat-Top Beveled Quartz Banger (4mm Base)',
      category: 'Dab Rigs & Parts',
      price: 34.00,
      compareAt: 42.00,
      image: 'assets/images/products/quartz-banger-14mm.webp',
      badge: 'Full-Weld',
      featured: false,
      tags: ['Dab Parts', 'Quartz', '14mm'],
      shortDesc: '25mm OD beveled-edge flat-top quartz banger with a 4mm thick opaque heat-retaining base and full-weld 14mm male 90° joint.',
      specs: ['14mm Male 90° Joint', '25mm OD • 4mm thick floor', 'Compatible with directional carb caps'],
      variants: ['14mm Male 90°', '14mm Male 45°']
    },
    {
      id: 'ruby-terp-pearls',
      sku: 'SS-DAB-PEARL',
      name: 'Lab-Grown Ruby Terp Pearls & Pillar Set (6mm)',
      category: 'Dab Rigs & Parts',
      price: 19.00,
      compareAt: null,
      image: 'assets/images/products/ruby-terp-pearls.webp',
      badge: 'Heat Retention',
      featured: false,
      tags: ['Dab Parts', 'Terp Pearls'],
      shortDesc: 'Synthetic corundum ruby pearls and hollow terp pillar engineered to spin effortlessly under directional carb airflow and boost low-temp vaporization.',
      specs: ['2× 6mm Ruby Pearls + 1× Terp Pillar', 'High thermal conductivity', 'Fits 20mm & 25mm cups/bangers'],
      variants: ['Ruby Set (2 Pearls + Pillar)']
    },
    {
      id: 'titanium-dab-tool',
      sku: 'SS-DAB-TOOL',
      name: 'Knurled Titanium Dual-Tip Dab Tool',
      category: 'Dab Rigs & Parts',
      price: 22.00,
      compareAt: null,
      image: 'assets/images/dab-rig-kit.jpg',
      badge: 'Grade-2 Ti',
      featured: false,
      tags: ['Dab Parts', 'Titanium'],
      shortDesc: 'Machined medical-grade titanium loading tool featuring a precision flat scoop on one end and a pointed pick for shatter, rosin, and crumble.',
      specs: ['Grade-2 Titanium • 135 mm', 'Anti-roll hexagonal collar', 'Anodized crimson grip ring'],
      variants: ['Crimson Grip Ti', 'Raw Machined Ti']
    },
    {
      id: 'iso-dunk-station',
      sku: 'SS-DAB-ISO',
      name: 'Modular Borosilicate ISO Dunk & Swab Station',
      category: 'Dab Rigs & Parts',
      price: 29.00,
      compareAt: null,
      image: 'assets/images/products/iso-dunk-station.webp',
      badge: 'Clean Station',
      featured: false,
      tags: ['Dab Parts', 'Maintenance'],
      shortDesc: 'Dual-chamber tabletop cleaning station with removable stainless dunk basket for soaking 20mm induction cups and quartz bangers plus a cotton-swab caddy.',
      specs: ['Airtight silicone seal lid', 'Fits 20mm cups & 25mm bangers', 'Holds 100+ precision swabs'],
      variants: ['Obsidian Base / Crimson Lid']
    },
    {
      id: 'grommet-rebuild-kit',
      sku: 'SS-PART-SEAL',
      name: '14mm High-Temp Silicone Grommet & O-Ring Kit',
      category: 'Dab Rigs & Parts',
      price: 14.00,
      compareAt: null,
      image: 'assets/images/products/grommet-rebuild-kit.webp',
      badge: 'OEM Spares',
      featured: false,
      tags: ['CUBE-1', '14mm', 'Spares'],
      shortDesc: 'Complete sealing service kit for the CUBE-1 and 14mm modular rigs: lid O-rings, base cap gasket, purge ball seal, and 14mm port grommets.',
      specs: ['Food-grade high-temp silicone', '2× 14mm port grommets included', 'Lid & threaded base cap O-rings'],
      variants: ['Complete CUBE-1 Seal Pack']
    },

    // --- HOOKAH STUFF (4) ---
    {
      id: 'crimson-coiled-hose',
      sku: 'SS-HK-HOSE15',
      name: '1.5m Ribbed Crimson Coiled Hose & Anodized Wand',
      category: 'Hookah Gear',
      price: 36.00,
      compareAt: 44.00,
      image: 'assets/images/products/crimson-coiled-hose.webp',
      badge: '1.5m Reach',
      featured: true,
      tags: ['Hookah', 'Hose', 'CUBE-1'],
      shortDesc: 'High-flexibility ribbed red PVC/silicone coiled spring hose paired with a CNC-machined crimson anodized aluminum mouthpiece wand. Zero kinks, zero ghosting.',
      specs: ['1.5 m extended spring-coil length', '6061 anodized aluminum handle', '100% washable food-grade interior'],
      variants: ['Crimson Red Hose + Wand']
    },
    {
      id: 'phunnel-hmd-bundle',
      sku: 'SS-HK-HMD',
      name: 'Ceramic/Silicone Phunnel Bowl & Cast-Aluminum HMD',
      category: 'Hookah Gear',
      price: 48.00,
      compareAt: 58.00,
      image: 'assets/images/hookah-gear.jpg',
      badge: 'Classic Heat',
      featured: false,
      tags: ['Hookah', 'HMD', '14mm'],
      shortDesc: 'Traditional hybrid ceramic/silicone phunnel bowl paired with a vented cast-aluminum Heat Management Device (HMD) for effortless coconut-coal shisha sessions.',
      specs: ['Drops into 14mm top port w/ grommet', 'Rotating heat-control vent lid', 'Holds 2–3 cube coals cleanly'],
      variants: ['Matte Black Bowl + Brushed HMD']
    },
    {
      id: 'rgb-puck-remote',
      sku: 'SS-HK-RGB16',
      name: 'IP68 Submersible 10-LED RGB Puck + 16-Color Remote',
      category: 'Hookah Gear',
      price: 24.00,
      compareAt: null,
      image: 'assets/images/products/rgb-puck-remote.webp',
      badge: 'IP68 Waterproof',
      featured: false,
      tags: ['Hookah', 'RGB', 'CUBE-1'],
      shortDesc: 'Submersible 10-LED circular RGB puck lamp powered by 3x AAA batteries with a 16-color infrared wireless remote (Strobe, Fade, Flash, Smooth, Dimming).',
      specs: ['IP68 fully submersible rating', '10 high-output RGB LEDs', '16 colors + 4 dynamic modes + dim'],
      variants: ['Puck + 16-Color IR Remote']
    },
    {
      id: 'hookah-tongs-coals',
      sku: 'SS-HK-TONGS',
      name: 'Serrated 304 Stainless Tongs + 72pc Coconut Coals',
      category: 'Hookah Gear',
      price: 26.00,
      compareAt: null,
      image: 'assets/images/hookah-gear.jpg',
      badge: 'Session Pack',
      featured: false,
      tags: ['Hookah', 'Coals', '304 Stainless'],
      shortDesc: 'Heavy-gauge 304 stainless steel serrated charcoal tongs paired with 72 odorless natural coconut-shell hookah cubes for clean, long-burning HMD sessions.',
      specs: ['220 mm serrated 304 SS tongs', '100% natural coconut shell coals', 'Low ash (<2.5%), 75-min burn'],
      variants: ['Tongs + 1kg (72pc) Coal Box']
    },

    // --- VAPE STUFF (4) ---
    {
      id: 'volt-510-pro',
      sku: 'SS-VP-VOLT510',
      name: 'SmokeSesh Volt-510 Variable Voltage USB-C Battery',
      category: 'Vape Hardware',
      price: 38.00,
      compareAt: 46.00,
      image: 'assets/images/products/volt-510-pro.webp',
      badge: 'USB-C • 650mAh',
      featured: true,
      tags: ['Vape', '510', 'USB-C'],
      shortDesc: 'Precision CNC-machined anodized crimson & matte black 510 thread battery with tactile 2.0V–4.2V voltage tuning, 10s preheat mode, and USB-C pass-through.',
      specs: ['2.0V – 4.2V fine control', '650 mAh cell • USB-C charging', 'Universal 510 magnetic & direct thread'],
      variants: ['Crimson & Obsidian', 'Stealth Matte Black']
    },
    {
      id: 'convect-mini-vape',
      sku: 'SS-VP-CONVECT',
      name: 'Convect-Mini Dry Herb & Concentrate Portable Vape',
      category: 'Vape Hardware',
      price: 129.00,
      compareAt: 149.00,
      image: 'assets/images/vape-hardware.jpg',
      badge: 'Cyan LED Ring',
      featured: true,
      tags: ['Vape', 'Dry Herb', 'USB-C'],
      shortDesc: 'Pocket-sized hybrid convection vaporizer sharing SmokeSesh’s signature single-button cyan LED ring interface, magnetic mouthpiece, and 14mm WPA support.',
      specs: ['350°F–430°F precision airflow', 'Isolated stainless vapor path', 'USB-C fast charge + pass-through'],
      variants: ['Obsidian / Crimson Trim']
    },
    {
      id: 'ceramic-510-empty',
      sku: 'SS-VP-CART3',
      name: '510 Full-Ceramic Refillable Cartridge Pack (3-Pack)',
      category: 'Vape Hardware',
      price: 18.00,
      compareAt: null,
      image: 'assets/images/products/ceramic-510-empty.webp',
      badge: 'Zero Heavy Metals',
      featured: false,
      tags: ['Vape', '510', 'Ceramic'],
      shortDesc: '1.0 mL press-fit borosilicate and porous full-ceramic core cartridges engineered for pure terpene flavor with zero exposed metal center posts.',
      specs: ['3× 1.0 mL full-ceramic carts', '1.4 ohm porous ceramic core', 'Fits standard 510 batteries'],
      variants: ['3-Pack (1.0 mL Clear)']
    },
    {
      id: 'smell-proof-pouch',
      sku: 'SS-VP-POUCH',
      name: 'Carbon-Lined Tactical Vape & Tool Pouch',
      category: 'Vape Hardware',
      price: 28.00,
      compareAt: 35.00,
      image: 'assets/images/products/smell-proof-pouch.webp',
      badge: 'Odor-Lock',
      featured: false,
      tags: ['Vape', 'Toker Poker', 'Travel'],
      shortDesc: 'Pocket-ready activated-carbon lined utility pouch with elastic loops sized for your Volt-510, Toker Poker, dab tool, and 20mm induction cup tin.',
      specs: ['Activated carbon odor barrier', 'Waterproof sealed zipper', '185 × 110 × 45 mm'],
      variants: ['Tactical Black / Crimson Pulls']
    },
    {
      id: 'cart-tip-ceramic-round',
      sku: 'SS-CART-TIP-CERAMIC-ROUND',
      name: 'Round Ceramic Tip (5-Pack)',
      category: 'Cartridge Tips',
      price: 8,
      compareAt: null,
      image: 'assets/images/products/cartridge-tips-assortment.webp',
      badge: 'Replacement Tips',
      featured: false,
      tags: ['Cartridge Tips', '510', 'Dab Oil'],
      shortDesc: 'Five replacement mouthpieces in a round profile. Match the cap and stem interface to your cartridge series before ordering.',
      specs: ['Round profile', '5 replacement mouthpieces', 'Cartridge body compatibility must be confirmed'],
      variants: ['Gloss White', 'Matte Black', 'Crimson']
    },
    {
      id: 'cart-tip-ceramic-duckbill',
      sku: 'SS-CART-TIP-CERAMIC-DUCKBILL',
      name: 'Ceramic Duckbill Tip (5-Pack)',
      category: 'Cartridge Tips',
      price: 8,
      compareAt: null,
      image: 'assets/images/products/cartridge-tips-assortment.webp',
      badge: 'Replacement Tips',
      featured: false,
      tags: ['Cartridge Tips', '510', 'Dab Oil'],
      shortDesc: 'Five replacement mouthpieces in a flat duckbill profile. Match the cap and stem interface to your cartridge series before ordering.',
      specs: ['Flat duckbill profile', '5 replacement mouthpieces', 'Cartridge body compatibility must be confirmed'],
      variants: ['Gloss White', 'Matte Black', 'Crimson']
    },
    {
      id: 'cart-tip-ceramic-tapered',
      sku: 'SS-CART-TIP-CERAMIC-TAPERED',
      name: 'Tapered Ceramic Tip (5-Pack)',
      category: 'Cartridge Tips',
      price: 8,
      compareAt: null,
      image: 'assets/images/products/cartridge-tips-assortment.webp',
      badge: 'Replacement Tips',
      featured: false,
      tags: ['Cartridge Tips', '510', 'Dab Oil'],
      shortDesc: 'Five replacement mouthpieces in a tapered profile. Match the cap and stem interface to your cartridge series before ordering.',
      specs: ['Tapered profile', '5 replacement mouthpieces', 'Cartridge body compatibility must be confirmed'],
      variants: ['Gloss White', 'Matte Black']
    },
    {
      id: 'cart-tip-steel-round',
      sku: 'SS-CART-TIP-STEEL-ROUND',
      name: 'Round Stainless Steel Tip (5-Pack)',
      category: 'Cartridge Tips',
      price: 9,
      compareAt: null,
      image: 'assets/images/products/cartridge-tips-assortment.webp',
      badge: 'Replacement Tips',
      featured: false,
      tags: ['Cartridge Tips', '510', 'Dab Oil'],
      shortDesc: 'Five replacement mouthpieces in a round profile. Match the cap and stem interface to your cartridge series before ordering.',
      specs: ['Round profile', '5 replacement mouthpieces', 'Cartridge body compatibility must be confirmed'],
      variants: ['Brushed Steel', 'Gunmetal']
    },
    {
      id: 'cart-tip-steel-duckbill',
      sku: 'SS-CART-TIP-STEEL-DUCKBILL',
      name: 'Stainless Steel Duckbill Tip (5-Pack)',
      category: 'Cartridge Tips',
      price: 9,
      compareAt: null,
      image: 'assets/images/products/cartridge-tips-assortment.webp',
      badge: 'Replacement Tips',
      featured: false,
      tags: ['Cartridge Tips', '510', 'Dab Oil'],
      shortDesc: 'Five replacement mouthpieces in a flat duckbill profile. Match the cap and stem interface to your cartridge series before ordering.',
      specs: ['Flat duckbill profile', '5 replacement mouthpieces', 'Cartridge body compatibility must be confirmed'],
      variants: ['Brushed Steel', 'Gunmetal']
    },
    {
      id: 'cart-tip-glass-round',
      sku: 'SS-CART-TIP-GLASS-ROUND',
      name: 'Round Borosilicate Tip (5-Pack)',
      category: 'Cartridge Tips',
      price: 9,
      compareAt: null,
      image: 'assets/images/products/cartridge-tips-assortment.webp',
      badge: 'Replacement Tips',
      featured: false,
      tags: ['Cartridge Tips', '510', 'Dab Oil'],
      shortDesc: 'Five replacement mouthpieces in a round profile. Match the cap and stem interface to your cartridge series before ordering.',
      specs: ['Round profile', '5 replacement mouthpieces', 'Cartridge body compatibility must be confirmed'],
      variants: ['Clear', 'Smoke']
    },
    {
      id: 'cart-tip-glass-tapered',
      sku: 'SS-CART-TIP-GLASS-TAPERED',
      name: 'Tapered Borosilicate Tip (5-Pack)',
      category: 'Cartridge Tips',
      price: 9,
      compareAt: null,
      image: 'assets/images/products/cartridge-tips-assortment.webp',
      badge: 'Replacement Tips',
      featured: false,
      tags: ['Cartridge Tips', '510', 'Dab Oil'],
      shortDesc: 'Five replacement mouthpieces in a tapered profile. Match the cap and stem interface to your cartridge series before ordering.',
      specs: ['Tapered profile', '5 replacement mouthpieces', 'Cartridge body compatibility must be confirmed'],
      variants: ['Clear', 'Smoke']
    },
    {
      id: 'cart-tip-glass-wide',
      sku: 'SS-CART-TIP-GLASS-WIDE',
      name: 'Wide Borosilicate Tip (5-Pack)',
      category: 'Cartridge Tips',
      price: 9,
      compareAt: null,
      image: 'assets/images/products/cartridge-tips-assortment.webp',
      badge: 'Replacement Tips',
      featured: false,
      tags: ['Cartridge Tips', '510', 'Dab Oil'],
      shortDesc: 'Five replacement mouthpieces in a wide profile. Match the cap and stem interface to your cartridge series before ordering.',
      specs: ['Wide profile', '5 replacement mouthpieces', 'Cartridge body compatibility must be confirmed'],
      variants: ['Clear', 'Smoke', 'Amber']
    },
    {
      id: 'empty-cart-compact-05',
      sku: 'SS-EMPTY-CART-COMPACT-05',
      name: '0.5 mL Compact Ceramic 510 Cartridge (3-Pack)',
      category: 'Empty Cartridges',
      price: 15,
      compareAt: null,
      image: 'assets/images/products/empty-dab-oil-cartridges.webp',
      badge: 'Empty Hardware',
      featured: false,
      tags: ['Empty Cartridges', '510', 'Dab Oil'],
      shortDesc: 'Three empty 0.5 mL dab-oil cartridge bodies with press-fit mouthpieces. Wholesale case inquiries are available for dispensaries.',
      specs: ['0.5 mL nominal tank capacity', '510 battery connection', 'Press-fit mouthpiece', '3 unfilled cartridges'],
      variants: ['White Tip', 'Black Tip']
    },
    {
      id: 'empty-cart-standard-10',
      sku: 'SS-EMPTY-CART-STANDARD-10',
      name: '1.0 mL Standard Ceramic 510 Cartridge (3-Pack)',
      category: 'Empty Cartridges',
      price: 18,
      compareAt: null,
      image: 'assets/images/products/empty-dab-oil-cartridges.webp',
      badge: 'Empty Hardware',
      featured: false,
      tags: ['Empty Cartridges', '510', 'Dab Oil'],
      shortDesc: 'Three empty 1.0 mL dab-oil cartridge bodies with press-fit mouthpieces. Wholesale case inquiries are available for dispensaries.',
      specs: ['1.0 mL nominal tank capacity', '510 battery connection', 'Press-fit mouthpiece', '3 unfilled cartridges'],
      variants: ['White Tip', 'Black Tip']
    },
    {
      id: 'empty-cart-threaded-05',
      sku: 'SS-EMPTY-CART-THREADED-05',
      name: '0.5 mL Compact Screw-Tip 510 Cartridge (3-Pack)',
      category: 'Empty Cartridges',
      price: 16,
      compareAt: null,
      image: 'assets/images/products/empty-dab-oil-cartridges.webp',
      badge: 'Empty Hardware',
      featured: false,
      tags: ['Empty Cartridges', '510', 'Dab Oil'],
      shortDesc: 'Three empty 0.5 mL dab-oil cartridge bodies with screw-on mouthpieces. Wholesale case inquiries are available for dispensaries.',
      specs: ['0.5 mL nominal tank capacity', '510 battery connection', 'Screw-on mouthpiece', '3 unfilled cartridges'],
      variants: ['White Tip', 'Black Tip']
    },
    {
      id: 'empty-cart-threaded-10',
      sku: 'SS-EMPTY-CART-THREADED-10',
      name: '1.0 mL Standard Screw-Tip 510 Cartridge (3-Pack)',
      category: 'Empty Cartridges',
      price: 19,
      compareAt: null,
      image: 'assets/images/products/empty-dab-oil-cartridges.webp',
      badge: 'Empty Hardware',
      featured: false,
      tags: ['Empty Cartridges', '510', 'Dab Oil'],
      shortDesc: 'Three empty 1.0 mL dab-oil cartridge bodies with screw-on mouthpieces. Wholesale case inquiries are available for dispensaries.',
      specs: ['1.0 mL nominal tank capacity', '510 battery connection', 'Screw-on mouthpiece', '3 unfilled cartridges'],
      variants: ['White Tip', 'Black Tip']
    },
    {
      id: 'empty-cart-wide-20',
      sku: 'SS-EMPTY-CART-WIDE-20',
      name: '2.0 mL Wide-Body Ceramic 510 Cartridge (3-Pack)',
      category: 'Empty Cartridges',
      price: 22,
      compareAt: null,
      image: 'assets/images/products/empty-dab-oil-cartridges.webp',
      badge: 'Empty Hardware',
      featured: false,
      tags: ['Empty Cartridges', '510', 'Dab Oil'],
      shortDesc: 'Three empty 2.0 mL dab-oil cartridge bodies with press-fit mouthpieces. Wholesale case inquiries are available for dispensaries.',
      specs: ['2.0 mL nominal tank capacity', '510 battery connection', 'Press-fit mouthpiece', '3 unfilled cartridges'],
      variants: ['White Tip', 'Black Tip']
    },
    {
      id: 'hookahdab-cleaner',
      sku: 'SS-HOOKAHDAB-CLEANER',
      name: 'HookahDab Cleaner by SmokeSesh',
      category: 'Dab Cleaners',
      price: 14,
      compareAt: null,
      image: 'assets/images/products/hookahdab-cleaner.webp',
      badge: 'Glass Care',
      featured: false,
      tags: ['Dab Cleaners', 'Hookah', 'Glass Care'],
      shortDesc: 'Concept for a dedicated residue cleaner for removable glass hookah and dab hardware.',
      specs: ['8 fl oz concept size', 'For removable glass parts only', 'Use according to the final product label'],
      variants: ['8 fl oz Bottle']
    },
    {
      id: 'hookahdab-cleaner-kit',
      sku: 'SS-HOOKAHDAB-CLEANER-KIT',
      name: 'HookahDab Cleaner Detail Kit by SmokeSesh',
      category: 'Dab Cleaners',
      price: 22,
      compareAt: null,
      image: 'assets/images/products/hookahdab-cleaner.webp',
      badge: 'Cleaning Kit',
      featured: false,
      tags: ['Dab Cleaners', 'Hookah', 'Glass Care'],
      shortDesc: 'A HookahDab Cleaner bottle, a detail brush, and pointed swabs for removable glass parts.',
      specs: ['8 fl oz concept bottle', 'Detail brush and pointed swabs', 'Use according to the final product label'],
      variants: ['Bottle + Brush + Swabs']
    }
  ];

  SS.getProductById = function (id) {
    for (var i = 0; i < SS.PRODUCTS.length; i++) {
      if (SS.PRODUCTS[i].id === id) return SS.PRODUCTS[i];
    }
    return null;
  };
})(window);
