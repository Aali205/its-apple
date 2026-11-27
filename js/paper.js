/* ==========================================================================
   paper.js — the site's "cut paper" visual language, drawn in SVG.
   The It's Apple logo is made of stacked paper cut‑outs (blue, purple, pink,
   orange). Everything here reuses that idea: flat coloured shapes + a soft
   baked shadow + paper grain, so products without a photo still look on‑brand.
   ========================================================================== */
(function () {
  const C = { blue: "#6C73D6", indigo: "#4E52C0", pink: "#EE6AB0", orange: "#F7882F", purple: "#9B5BC8", navy: "#26287A", cream: "#FFF7EE", white: "#ffffff", ink: "#1f2150" };
  let uid = 0;

  /* Shared defs: paper grain + baked drop shadow (rasterised once, then only transformed). */
  function defs(id) {
    return `<defs>
      <filter id="sh${id}" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#1f2150" flood-opacity=".22"/>
      </filter>
      <filter id="gr${id}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${id % 9}" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .09 0" result="g"/>
        <feComposite in="g" in2="SourceGraphic" operator="in" result="gi"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gi"/></feMerge>
      </filter>
    </defs>`;
  }
  /* layer(d, fill) → one paper cut‑out */
  const L = (id, d, fill, extra = "") => `<g filter="url(#sh${id})"><path d="${d}" fill="${fill}" filter="url(#gr${id})" ${extra}/></g>`;

  /* Background blob that sits behind every illustration */
  const BLOB = "M150 22C214 18 270 62 276 130C282 200 246 268 170 278C96 288 30 246 24 168C18 96 80 26 150 22Z";

  const ART = {
    speaker: (id) => [L(id, BLOB, "#EDEBFB"), L(id, "M92 70h116a22 22 0 0 1 22 22v126a22 22 0 0 1-22 22H92a22 22 0 0 1-22-22V92a22 22 0 0 1 22-22Z", C.indigo),
      L(id, "M150 112a46 46 0 1 1 0 92a46 46 0 1 1 0-92Z", C.orange), L(id, "M150 136a22 22 0 1 1 0 44a22 22 0 1 1 0-44Z", C.navy), L(id, "M150 84a10 10 0 1 1 0 20a10 10 0 1 1 0-20Z", C.pink)],
    speaker2: (id) => [L(id, BLOB, "#FDE9F3"), L(id, "M150 60c50 0 78 40 78 98s-28 96-78 96-78-38-78-96 28-98 78-98Z", C.purple),
      L(id, "M150 90c32 0 50 28 50 66s-18 66-50 66-50-28-50-66 18-66 50-66Z", "#C9A6EA"), L(id, "M150 130a26 26 0 1 1 0 52a26 26 0 1 1 0-52Z", C.pink)],
    charger: (id) => [L(id, BLOB, "#FFEBDD"), L(id, "M104 100h92a16 16 0 0 1 16 16v100a16 16 0 0 1-16 16h-92a16 16 0 0 1-16-16V116a16 16 0 0 1 16-16Z", C.white),
      L(id, "M120 62h14v42h-14zM166 62h14v42h-14z", C.navy), L(id, "M156 132l-26 44h22l-8 34 30-48h-22l10-30Z", C.orange)],
    powerbank: (id) => [L(id, BLOB, "#FDE9F3"), L(id, "M96 66h108a20 20 0 0 1 20 20v130a20 20 0 0 1-20 20H96a20 20 0 0 1-20-20V86a20 20 0 0 1 20-20Z", C.blue),
      L(id, "M104 182h92v28h-92z", C.navy), L(id, "M112 190h18v12h-18zM136 190h18v12h-18zM160 190h18v12h-18z", C.orange), L(id, "M158 98l-24 38h20l-8 30 28-44h-20l8-24Z", C.white)],
    powerbank2: (id) => [L(id, BLOB, "#E7F6EF"), L(id, "M84 84h132a22 22 0 0 1 22 22v92a22 22 0 0 1-22 22H84a22 22 0 0 1-22-22v-92a22 22 0 0 1 22-22Z", C.indigo),
      L(id, "M238 128h10a6 6 0 0 1 6 6v32a6 6 0 0 1-6 6h-10z", C.navy), L(id, "M84 106h70v72H84z", C.pink), L(id, "M84 106h40v72H84z", C.orange)],
    station: (id) => [L(id, BLOB, "#EDEBFB"), L(id, "M70 100h160a18 18 0 0 1 18 18v104a18 18 0 0 1-18 18H70a18 18 0 0 1-18-18V118a18 18 0 0 1 18-18Z", C.navy),
      L(id, "M100 70h100v30h-20V88h-60v12h-20z", C.indigo), L(id, "M76 126h80v52H76z", C.blue), L(id, "M176 134a12 12 0 1 1 0 24a12 12 0 1 1 0-24ZM206 134a12 12 0 1 1 0 24a12 12 0 1 1 0-24Z", C.orange), L(id, "M76 196h148v18H76z", C.pink)],
    case: (id) => [L(id, BLOB, "#FFEBDD"), L(id, "M110 46h80a26 26 0 0 1 26 26v156a26 26 0 0 1-26 26h-80a26 26 0 0 1-26-26V72a26 26 0 0 1 26-26Z", "#8B5A3C"),
      L(id, "M100 60h56a10 10 0 0 1 10 10v54a10 10 0 0 1-10 10h-56z", "#6E442C"), L(id, "M116 76a12 12 0 1 1 0 24a12 12 0 1 1 0-24ZM142 92a12 12 0 1 1 0 24a12 12 0 1 1 0-24Z", C.navy), L(id, "M150 170a18 18 0 1 1 0 36a18 18 0 1 1 0-36Z", "#B9825C")],
    case2: (id) => [L(id, BLOB, "#EDEBFB"), L(id, "M110 46h80a26 26 0 0 1 26 26v156a26 26 0 0 1-26 26h-80a26 26 0 0 1-26-26V72a26 26 0 0 1 26-26Z", C.purple),
      L(id, "M98 58h70a12 12 0 0 1 12 12v66a12 12 0 0 1-12 12H98z", "#7C45AD"), L(id, "M120 74a14 14 0 1 1 0 28a14 14 0 1 1 0-28ZM150 96a14 14 0 1 1 0 28a14 14 0 1 1 0-28ZM120 112a14 14 0 1 1 0 28a14 14 0 1 1 0-28Z", C.navy), L(id, "M166 220h40v12h-40z", C.orange)],
    ssd: (id) => [L(id, BLOB, "#EDEBFB"), L(id, "M88 76h124a18 18 0 0 1 18 18v112a18 18 0 0 1-18 18H88a18 18 0 0 1-18-18V94a18 18 0 0 1 18-18Z", "#3A3D52"),
      L(id, "M70 130h160v12H70z", C.orange), L(id, "M120 224h60v22a8 8 0 0 1-8 8h-44a8 8 0 0 1-8-8z", C.navy), L(id, "M136 246h28v30h-28z", "#A7AAC0")],
    cable: (id) => [L(id, BLOB, "#E7F6EF"), L(id, "M80 210c0-60 40-60 70-60s70 0 70-60", "none", 'stroke="#26287A" stroke-width="12" stroke-linecap="round"'),
      L(id, "M200 50h40v50h-40z", C.white), L(id, "M210 100h20v20h-20z", C.navy), L(id, "M60 200h40v50H60z", C.pink), L(id, "M70 180h20v20H70z", C.navy)],
    massager: (id) => [L(id, BLOB, "#FFEBDD"), L(id, "M70 90h130a30 30 0 0 1 30 30v0a30 30 0 0 1-30 30H70z", C.navy),
      L(id, "M120 150h40v110h-40z", C.indigo), L(id, "M40 90h30v60H40z", C.orange), L(id, "M20 104a16 16 0 1 1 0 32a16 16 0 1 1 0-32Z", C.pink)],
    mic: (id) => [L(id, BLOB, "#FDE9F3"), L(id, "M120 70h60v90a30 30 0 0 1-60 0z", C.navy), L(id, "M132 84h36v60h-36z", "#3A3D7A"),
      L(id, "M100 150a50 50 0 0 0 100 0", "none", 'stroke="#EE6AB0" stroke-width="12" stroke-linecap="round"'), L(id, "M144 200h12v40h-12zM118 236h64v14h-64z", C.orange)],
    mic2: (id) => [L(id, BLOB, "#EDEBFB"), L(id, "M92 92h70a14 14 0 0 1 14 14v70a14 14 0 0 1-14 14H92a14 14 0 0 1-14-14v-70a14 14 0 0 1 14-14Z", C.indigo),
      L(id, "M150 120h62a12 12 0 0 1 12 12v62a12 12 0 0 1-12 12h-62z", C.blue), L(id, "M104 112a14 14 0 1 1 0 28a14 14 0 1 1 0-28ZM186 140a12 12 0 1 1 0 24a12 12 0 1 1 0-24Z", C.orange)],
    mic3: (id) => [L(id, BLOB, "#FFEBDD"), L(id, "M140 40h20a20 20 0 0 1 20 20v120a20 20 0 0 1-20 20h-20a20 20 0 0 1-20-20V60a20 20 0 0 1 20-20Z", C.purple),
      L(id, "M140 52h20v60h-20z", "#C9A6EA"), L(id, "M110 200h80v16h-80zM124 216h52v40h-52z", C.navy)],
    gimbal: (id) => [L(id, BLOB, "#E7F6EF"), L(id, "M136 150h28v110h-28z", C.navy), L(id, "M110 110h80v44h-80z", C.indigo),
      L(id, "M180 70h40v60h-40z", "#3A3D52"), L(id, "M200 90a10 10 0 1 1 0 20a10 10 0 1 1 0-20Z", C.blue), L(id, "M144 190h12v12h-12zM144 210h12v12h-12z", C.orange)]
  };

  /* Public: paper illustration (string) */
  window.paperArt = function (kind, label) {
    const id = ++uid; const parts = (ART[kind] || ART.speaker)(id);
    return `<svg class="paper-art" viewBox="0 0 300 300" role="img" aria-label="${label || ""}">${defs(id)}${parts.join("")}</svg>`;
  };

  /* ---------- Small paper icons for categories ---------- */
  const CI = {
    scooter: (c) => `<path d="M14 40h22l8-26h6" fill="none" stroke="${C.navy}" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="42" r="7" fill="${c}"/><circle cx="46" cy="42" r="7" fill="${c}"/><circle cx="14" cy="42" r="2.5" fill="#fff"/><circle cx="46" cy="42" r="2.5" fill="#fff"/>`,
    headphones: (c) => `<path d="M12 36v-6a18 18 0 0 1 36 0v6" fill="none" stroke="${C.navy}" stroke-width="4"/><rect x="8" y="30" width="12" height="18" rx="5" fill="${c}"/><rect x="40" y="30" width="12" height="18" rx="5" fill="${c}"/>`,
    powerbank: (c) => `<rect x="16" y="8" width="28" height="44" rx="6" fill="${c}"/><path d="M33 16l-8 13h7l-3 11 10-15h-7l3-9z" fill="#fff"/>`,
    case: (c) => `<rect x="17" y="6" width="26" height="48" rx="7" fill="${c}"/><circle cx="25" cy="15" r="4" fill="${C.navy}"/><circle cx="33" cy="20" r="4" fill="${C.navy}"/>`,
    bag: (c) => `<path d="M22 20v-4a8 8 0 0 1 16 0v4" fill="none" stroke="${C.navy}" stroke-width="4"/><rect x="10" y="20" width="40" height="32" rx="8" fill="${c}"/><rect x="24" y="30" width="12" height="5" rx="2" fill="#fff"/>`,
    robot: (c) => `<circle cx="30" cy="34" r="20" fill="${c}"/><circle cx="30" cy="34" r="12" fill="#fff" opacity=".9"/><circle cx="30" cy="34" r="4" fill="${C.navy}"/><rect x="26" y="10" width="8" height="6" rx="2" fill="${C.navy}"/>`,
    mic: (c) => `<rect x="22" y="6" width="16" height="28" rx="8" fill="${c}"/><path d="M14 28a16 16 0 0 0 32 0" fill="none" stroke="${C.navy}" stroke-width="4" stroke-linecap="round"/><path d="M30 44v8M22 54h16" stroke="${C.navy}" stroke-width="4" stroke-linecap="round"/>`,
    truck: (c) => `<rect x="6" y="16" width="30" height="24" rx="4" fill="${c}"/><path d="M36 24h10l8 9v7H36z" fill="${C.navy}"/><circle cx="16" cy="44" r="6" fill="${C.navy}"/><circle cx="44" cy="44" r="6" fill="${C.navy}"/>`,
    shield: (c) => `<path d="M30 6l20 8v14c0 13-9 22-20 26-11-4-20-13-20-26V14z" fill="${c}"/><path d="M21 30l7 7 12-14" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    boxes: (c) => `<rect x="8" y="28" width="22" height="22" rx="3" fill="${c}"/><rect x="30" y="28" width="22" height="22" rx="3" fill="${C.navy}"/><rect x="19" y="8" width="22" height="20" rx="3" fill="${C.orange}"/>`,
    store: (c) => `<path d="M8 22l5-12h34l5 12z" fill="${c}"/><rect x="11" y="22" width="38" height="28" rx="3" fill="${C.navy}"/><rect x="24" y="32" width="12" height="18" rx="2" fill="#fff"/>`
  };
  window.paperIcon = function (kind, color) {
    const f = CI[kind] || CI.case;
    return `<svg class="paper-icon" viewBox="0 0 60 60" aria-hidden="true"><g style="filter:drop-shadow(0 3px 2px rgba(31,33,80,.18))">${f(color || C.blue)}</g></svg>`;
  };

  /* ---------- Line UI icons ---------- */
  const U = {
    cart: '<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
    heart: '<path d="M12 20s-7-4.4-8.6-9A4.8 4.8 0 0 1 12 6.6 4.8 4.8 0 0 1 20.6 11C19 15.6 12 20 12 20z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9S14.6 18.4 12 21c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
    home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.6.8-.6.3-1.6.4-3.2-.3a9 9 0 0 1-3.8-3.6c-.7-1.4-.5-2.4-.3-3.1z" fill="currentColor" stroke="none"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    sparkle: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>', tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/>'
  };
  window.icon = (n, cls = "") => `<svg class="ui-icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${U[n] || ""}</svg>`;

  /* ---------- Hero sheets = the REAL logo cut into its paper layers ----------
     assets/img/logo-layers/l0…l6.png were separated from the logo by colour
     (bottom → top). Stacked flat with no gap they rebuild the logo exactly;
     hidden parts of each layer are filled so it still reads as a whole sheet
     when the stack lifts apart.
     c = the layer's centre (used to fan the layers outward on phones); at = where the label's dot sits (% of the square);
     side = which way the label runs, always away from the centre so it doesn't cover the colours. */
  window.LOGO_LAYERS = [
    { img: "assets/img/logo-layers/l0.png", color: C.blue, cat: "scooters", c: [50, 52], at: [24, 30], side: "l" },
    { img: "assets/img/logo-layers/l1.png", color: C.purple, cat: "audio", c: [67, 82], at: [74, 87], side: "r", sideSm: "l" },
    { img: "assets/img/logo-layers/l2.png", color: C.indigo, cat: "power", c: [50, 54], at: [47, 56], side: "r" },
    { img: "assets/img/logo-layers/l3.png", color: C.pink, cat: "bags", c: [38, 72], at: [22, 64], side: "l" },
    { img: "assets/img/logo-layers/l4.png", color: C.orange, cat: "accessories", c: [62, 46], at: [78, 34], side: "r", sideSm: "l" },
    { img: "assets/img/logo-layers/l5.png", color: C.indigo, cat: "home", c: [29, 84], at: [27, 87], side: "l" },
    { img: "assets/img/logo-layers/l6.png", color: C.purple, cat: "creators", c: [46, 52], at: [60, 8], side: "l", sideSm: "r" }
  ];

  /* (older abstract collage, kept for reference — no longer used by the hero) */
  window.HERO_SHEETS = [
    { d: "M200 60C285 40 360 95 362 190C365 290 300 360 205 362C110 365 40 300 38 205C36 110 110 80 200 60Z", fill: C.blue, cat: "scooters", at: [32, 22] },
    { d: "M250 170C320 160 352 230 335 290C318 345 255 362 205 340C170 324 180 270 205 235C220 210 225 175 250 170Z", fill: C.purple, cat: "audio", at: [78, 78] },
    { d: "M150 120C200 100 260 115 270 170C282 235 262 300 205 312C150 322 118 280 115 220C112 165 120 132 150 120Z", fill: C.indigo, cat: "power", at: [50, 52] },
    { d: "M60 200C70 160 120 160 125 205C130 250 160 275 205 270C250 266 270 300 250 330C225 362 130 360 90 320C62 292 55 240 60 200Z", fill: C.pink, cat: "bags", at: [24, 80] },
    { d: "M235 90C290 70 345 100 340 150C336 190 300 195 300 225C300 255 330 270 315 300C295 335 240 320 228 285C215 245 245 230 230 190C215 150 200 105 235 90Z", fill: C.orange, cat: "accessories", at: [80, 34] },
    { d: "M95 140C120 120 150 135 145 165C140 195 105 200 95 180C88 165 80 152 95 140ZM100 268C112 262 124 270 122 284L116 322C114 334 98 334 96 322L92 284C90 274 94 270 100 268Z", fill: C.orange, cat: "home", at: [28, 44] },
    { d: "M215 12C250 0 280 15 270 45C262 70 228 80 210 62C198 48 195 22 215 12Z", fill: C.purple, cat: "creators", at: [60, 6] }
  ];
  window.sheetSVG = function (s, i) {
    const id = 900 + i;
    return `<svg viewBox="0 0 400 400" aria-hidden="true">${defs(id)}<g filter="url(#sh${id})"><path d="${s.d}" fill="${s.fill}" filter="url(#gr${id})"/></g></svg>`;
  };
})();
