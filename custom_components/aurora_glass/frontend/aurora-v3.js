/* Aurora Glass v3.10.1 — scheda per Home Assistant (generata da tools/build.py) */

/* ---- disegno.js ---- */
/* ============================================================================
   AURORA GLASS v3 — motore di disegno delle immagini dei pulsanti
   Ogni immagine è una funzione draw(on, t): t va da 0 a 1 e il ciclo si chiude
   da solo (così la GIF si ripete senza scatti). Lo usa tools/render_btn.py per
   produrre i file PNG (spento) e GIF (acceso) in assets/btn/.
   ========================================================================== */
(function (g) {
  var TAU = Math.PI * 2;
  var DEFS = [], N = 0, PFX = '', RC = 0;
  var f = function (n) { return Math.round(n * 100) / 100; };
  var sn = function (t, k, p) { return Math.sin(TAU * (t * (k || 1) + (p || 0))); };
  var cs = function (t, k, p) { return Math.cos(TAU * (t * (k || 1) + (p || 0))); };
  var fr = function (x) { return x - Math.floor(x); };
  var clamp = function (x, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, x)); };
  var hsl = function (h, s, l, a) { return 'hsla(' + h + ',' + s + '%,' + l + '%,' + (a === undefined ? 1 : a) + ')'; };
  function rnd(seed) { var s = (seed * 9301 + 49297) % 2147483647; if (s <= 0) s += 2147483646; return function () { s = (s * 16807) % 2147483647; return (s % 100000) / 100000; }; }
  function uid(p) { return PFX + p + (N++); }

  /* gradienti */
  function lg(stops, o) {
    o = o || {};
    var i = uid('lg');
    DEFS.push('<linearGradient id="' + i + '" x1="' + (o.x1 || 0) + '" y1="' + (o.y1 || 0) + '" x2="' + (o.x2 === undefined ? 0 : o.x2) + '" y2="' + (o.y2 === undefined ? 1 : o.y2) + '">' +
      stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '" stop-opacity="' + (s[2] === undefined ? 1 : s[2]) + '"/>'; }).join('') + '</linearGradient>');
    return 'url(#' + i + ')';
  }
  function rg(stops, o) {
    o = o || {};
    var i = uid('rg');
    DEFS.push('<radialGradient id="' + i + '" cx="' + (o.cx === undefined ? .5 : o.cx) + '" cy="' + (o.cy === undefined ? .5 : o.cy) + '" r="' + (o.r === undefined ? .5 : o.r) + '">' +
      stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '" stop-opacity="' + (s[2] === undefined ? 1 : s[2]) + '"/>'; }).join('') + '</radialGradient>');
    return 'url(#' + i + ')';
  }

  /* primitive */
  function R(x, y, w, h, fill, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '" ' + (ex || '') + '/>'; }
  function C(cx, cy, r, fill, ex) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + fill + '" ' + (ex || '') + '/>'; }
  function E(cx, cy, rx, ry, fill, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" ' + (ex || '') + '/>'; }
  function P(pts, fill, ex) { return '<polygon points="' + pts + '" fill="' + fill + '" ' + (ex || '') + '/>'; }
  function PA(d, fill, ex) { return '<path d="' + d + '" fill="' + fill + '" ' + (ex || '') + '/>'; }
  function ST(d, stroke, w, ex) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (ex || '') + '/>'; }
  function Gr(inner, tf, ex) { return '<g' + (tf ? ' transform="' + tf + '"' : '') + ' ' + (ex || '') + '>' + inner + '</g>'; }
  function glow(cx, cy, r, col, a) { return C(cx, cy, r, rg([[0, col, a === undefined ? 1 : a], [.45, col, (a === undefined ? 1 : a) * .35], [1, col, 0]])); }
  function blur(inner, sd) { return '<g filter="url(#' + PFX + 'b' + sd + ')">' + inner + '</g>'; }
  function cone(xt, yt, wt, xb, yb, wb, col, a) {
    return P(f(xt - wt / 2) + ',' + yt + ' ' + f(xt + wt / 2) + ',' + yt + ' ' + f(xb + wb / 2) + ',' + yb + ' ' + f(xb - wb / 2) + ',' + yb, lg([[0, col, a], [1, col, 0]]));
  }
  function motes(t, x, y, w, h, n, col, seed, r0) {
    var rd = rnd(seed || 3), s = '';
    for (var i = 0; i < n; i++) {
      var px = rd(), py = rd(), ph = rd(), q = fr(t + ph);
      s += C(x + w * px + 7 * sn(t, 1, ph), y + h * (1 - q), (r0 || 1.3) * (0.6 + py * .9), col, 'opacity="' + f(Math.sin(Math.PI * q) * .75) + '"');
    }
    return s;
  }
  function stars(n, x, y, w, h, t, seed, col) {
    var rd = rnd(seed || 5), s = '';
    for (var i = 0; i < n; i++) {
      var px = rd(), py = rd(), ph = rd();
      s += C(x + w * px, y + h * py, 0.7 + rd() * 1.2, col || '#fff', 'opacity="' + f(.35 + .65 * Math.abs(sn(t, 1, ph))) + '"');
    }
    return s;
  }
  function roomBase(hue, floorY) {
    floorY = floorY || 178;
    return R(0, 0, 256, floorY, lg([[0, hsl(hue, 34, 34)], [1, hsl(hue, 38, 21)]])) +
      R(0, floorY, 256, 256 - floorY, lg([[0, hsl(hue, 28, 19)], [1, hsl(hue, 34, 8)]])) +
      R(0, floorY - 5, 256, 6, hsl(hue, 22, 44)) + R(0, floorY + 1, 256, 2, 'rgba(255,255,255,.07)');
  }

  var ART = {};
  function filters() {
    return '<filter id="' + PFX + 'b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>' +
      '<filter id="' + PFX + 'b4" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter>' +
      '<filter id="' + PFX + 'b8" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="8"/></filter>' +
      '<filter id="' + PFX + 'b14" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14"/></filter>' +
      '<filter id="' + PFX + 'off" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0.32"/><feComponentTransfer><feFuncR type="linear" slope=".58"/><feFuncG type="linear" slope=".6"/><feFuncB type="linear" slope=".72" intercept=".02"/></feComponentTransfer></filter>';
  }

  function render(key, on, t) {
    var a = ART[key];
    if (!a) throw new Error('arte sconosciuta: ' + key);
    DEFS = []; N = 0; PFX = 'k' + (RC++) + '_';
    var bg = R(0, 0, 256, 256, lg([[0, hsl(a.hue, 40, 20)], [1, hsl(a.hue, 45, 9)]]));
    var inner = a.draw(!!on, t || 0);
    var dimmed = !on && a.dim !== false;
    var vign = R(0, 0, 256, 256, rg([[.55, '#000', 0], [1, '#000', .38]], { r: .75 }));
    return '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><defs>' + filters() + DEFS.join('') + '</defs>' +
      '<g' + (dimmed ? ' filter="url(#' + PFX + 'off)"' : '') + '>' + bg + inner + '</g>' + vign + '</svg>';
  }

  function begin(prefix) { DEFS = []; N = 0; PFX = prefix || ('k' + (RC++) + '_'); }
  function defs() { return DEFS.join(''); }

  g.AR = { begin: begin, defs: defs, filters: filters, TAU: TAU, f: f, sn: sn, cs: cs, fr: fr, clamp: clamp, hsl: hsl, rnd: rnd, lg: lg, rg: rg, R: R, C: C, E: E, P: P, PA: PA, ST: ST, Gr: Gr,
    glow: glow, blur: blur, uid: uid, cone: cone, motes: motes, stars: stars, roomBase: roomBase, ART: ART, render: render };
})(window);


/* ---- mondi-base.js ---- */
/* ============================================================================
   AURORA GLASS v3 — MONDI: base comune
   - palette continua per ogni ora del giorno (alba → giorno → tramonto → notte)
   - posizione di sole e luna lungo l'arco
   - cielo, stelle, nuvole, uccelli e piccoli helper SMIL riusati da tutti i mondi
   Ogni mondo produce un SVG autonomo e animato (CSS + SMIL): lo stesso file
   funziona come <img>, come sfondo CSS e dentro Home Assistant.
   ========================================================================== */
(function (g) {
  var A = g.AR, f = A.f;
  var poly = A.P, path = A.PA, rect = A.R, circ = A.C, ell = A.E, line = A.ST, grp = A.Gr;

  /* ------------------------------------------------------------- colori */
  function h2r(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join(''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function r2h(r) { return '#' + r.map(function (v) { return ('0' + Math.round(Math.max(0, Math.min(255, v))).toString(16)).slice(-2); }).join(''); }
  function mix(a, b, t) { var x = h2r(a), y = h2r(b); return r2h([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; })); }

  /* fasce: s1..s3 cielo (alto→basso) · hf/hn colline lontane/vicine · win luce finestre · sun · cl nuvole · st stelle
     dy luce del giorno (0 notte → 1 giorno) · b1..b3 colori dello sfondo UI · a1,a2 colori dei pulsanti */
  var KEYS = [
    [0,    { s1: '#070B24', s2: '#141A52', s3: '#2A2A78', hf: '#121A4A', hn: '#0A0F33', win: '#FFD27A', sun: '#FFF1B0', cl: .06, st: 1,   dy: 0,   b1: '#7C5CFF', b2: '#3B82F6', b3: '#22D3EE', a1: '#7C5CFF', a2: '#D946EF' }],
    [5,    { s1: '#070B24', s2: '#141A52', s3: '#2A2A78', hf: '#121A4A', hn: '#0A0F33', win: '#FFD27A', sun: '#FFF1B0', cl: .06, st: 1,   dy: 0,   b1: '#7C5CFF', b2: '#3B82F6', b3: '#22D3EE', a1: '#7C5CFF', a2: '#D946EF' }],
    [6.5,  { s1: '#3A2A7A', s2: '#D9648C', s3: '#FFC38A', hf: '#7A4F93', hn: '#44286B', win: '#FFE3A3', sun: '#FFC27A', cl: .38, st: .3,  dy: .35, b1: '#FB7185', b2: '#F59E0B', b3: '#8B5CF6', a1: '#F43F5E', a2: '#F59E0B' }],
    [8.5,  { s1: '#4A90E6', s2: '#8ACBFB', s3: '#F6E6D2', hf: '#6AB48C', hn: '#3F8F66', win: '#FFF6D2', sun: '#FFF3B8', cl: .7,  st: 0,   dy: .9,  b1: '#38BDF8', b2: '#34D399', b3: '#818CF8', a1: '#0284C7', a2: '#6366F1' }],
    [12,   { s1: '#2F86E6', s2: '#74BFFB', s3: '#D4EEFF', hf: '#6DB98F', hn: '#3F8F66', win: '#FFF6D2', sun: '#FFF3B8', cl: .8,  st: 0,   dy: 1,   b1: '#38BDF8', b2: '#34D399', b3: '#818CF8', a1: '#0284C7', a2: '#6366F1' }],
    [16.5, { s1: '#3B86E0', s2: '#86C2F4', s3: '#F8E6C8', hf: '#6DB98F', hn: '#3F8F66', win: '#FFF6D2', sun: '#FFF3B8', cl: .75, st: 0,   dy: .95, b1: '#38BDF8', b2: '#34D399', b3: '#818CF8', a1: '#0284C7', a2: '#6366F1' }],
    [18.5, { s1: '#35205F', s2: '#C23F7A', s3: '#FF9A62', hf: '#7A3A78', hn: '#4A1F5E', win: '#FFD27A', sun: '#FFB36B', cl: .4,  st: .25, dy: .3,  b1: '#F97316', b2: '#EC4899', b3: '#8B5CF6', a1: '#EA580C', a2: '#DB2777' }],
    [20.5, { s1: '#10103A', s2: '#2B2260', s3: '#4A2D78', hf: '#2A1F58', hn: '#150F3A', win: '#FFD27A', sun: '#FFB36B', cl: .15, st: .8,  dy: .05, b1: '#8B5CF6', b2: '#6366F1', b3: '#22D3EE', a1: '#7C5CFF', a2: '#D946EF' }],
    [22,   { s1: '#070B24', s2: '#141A52', s3: '#2A2A78', hf: '#121A4A', hn: '#0A0F33', win: '#FFD27A', sun: '#FFF1B0', cl: .06, st: 1,   dy: 0,   b1: '#7C5CFF', b2: '#3B82F6', b3: '#22D3EE', a1: '#7C5CFF', a2: '#D946EF' }],
    [24,   { s1: '#070B24', s2: '#141A52', s3: '#2A2A78', hf: '#121A4A', hn: '#0A0F33', win: '#FFD27A', sun: '#FFF1B0', cl: .06, st: 1,   dy: 0,   b1: '#7C5CFF', b2: '#3B82F6', b3: '#22D3EE', a1: '#7C5CFF', a2: '#D946EF' }]
  ];
  function palette(h) {
    h = ((h % 24) + 24) % 24;
    var i = 0; while (i < KEYS.length - 2 && h > KEYS[i + 1][0]) i++;
    var a = KEYS[i], b = KEYS[i + 1], t = (h - a[0]) / (b[0] - a[0]), K = {};
    Object.keys(a[1]).forEach(function (k) {
      var x = a[1][k], y = b[1][k];
      K[k] = typeof x === 'number' ? x + (y - x) * t : mix(x, y, t);
    });
    K.nt = 1 - K.dy;                        // "notte" 0..1
    K.cloud = mix('#ffffff', K.s3, .35);    // colore delle nuvole
    return K;
  }
  function body(h) {
    var sunT = (h - 5.5) / 15, hm = (h >= 19.5) ? h - 19.5 : h + 4.5, moonT = hm / 11;
    function arc(t) { t = Math.min(1, Math.max(0, t)); return { x: 50 + 540 * t, y: 192 - Math.sin(Math.PI * t) * 140 }; }
    var s = arc(sunT), m = arc(moonT);
    return { sun: { x: s.x, y: s.y, vis: (sunT >= 0 && sunT <= 1) ? 1 : 0, t: sunT }, moon: { x: m.x, y: m.y, vis: (moonT >= 0 && moonT <= 1) ? 1 : 0, t: moonT } };
  }

  /* ------------------------------------------------------------- SMIL */
  function an(attr, values, dur, ex) { return '<animate attributeName="' + attr + '" values="' + values + '" dur="' + dur + 's" repeatCount="indefinite" ' + (ex || '') + '/>'; }
  function at(type, values, dur, ex) { return '<animateTransform attributeName="transform" type="' + type + '" values="' + values + '" dur="' + dur + 's" repeatCount="indefinite" ' + (ex || '') + '/>'; }
  function circA(cx, cy, r, fill, inner, ex) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + fill + '" ' + (ex || '') + '>' + inner + '</circle>'; }
  function ellA(cx, cy, rx, ry, fill, inner, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" ' + (ex || '') + '>' + inner + '</ellipse>'; }

  var BASECSS = '.tw{animation:tw 3.2s ease-in-out infinite}@keyframes tw{0%,100%{opacity:.95}50%{opacity:.2}}' +
    '.c1{animation:cl 80s linear infinite}.c2{animation:cl 120s linear infinite;animation-delay:-45s}.c3{animation:cl 100s linear infinite;animation-delay:-75s}' +
    '@keyframes cl{from{transform:translateX(-260px)}to{transform:translateX(900px)}}' +
    '.fl{animation:fl 2.8s steps(1) infinite}@keyframes fl{0%,100%{opacity:1}7%{opacity:.25}12%{opacity:1}55%{opacity:.7}58%{opacity:1}}' +
    '.pu{animation:pu 3s ease-in-out infinite}@keyframes pu{50%{opacity:.45}}';

  /* ------------------------------------------------------------- elementi comuni */
  function stars(K, o) {
    o = o || {};
    var rd = A.rnd(o.seed || 5), n = o.n || 38, s = '', ymax = o.ymax || 130;
    for (var i = 0; i < n; i++) {
      s += '<circle class="tw" cx="' + f(rd() * 640) + '" cy="' + f(rd() * ymax) + '" r="' + f(.5 + rd() * 1.1) + '" fill="#fff" style="animation-delay:-' + f(rd() * 4) + 's;animation-duration:' + f(2.4 + rd() * 2.8) + 's"/>';
    }
    return '<g opacity="' + f(Math.max(K.st, o.min || 0)) + '">' + s + '</g>';
  }
  function sunmoon(K, B, o) {
    o = o || {};
    var s = '';
    s += '<g transform="translate(' + f(B.sun.x) + ' ' + f(B.sun.y) + ')" opacity="' + B.sun.vis + '"><circle r="62" fill="' + A.rg([[0, '#fff', .95], [.22, K.sun, .6], [1, K.sun, 0]]) + '"/><circle r="15" fill="' + K.sun + '"/></g>';
    s += '<g transform="translate(' + f(B.moon.x) + ' ' + f(B.moon.y) + ')" opacity="' + B.moon.vis + '"><circle r="52" fill="' + A.rg([[0, '#DDE6FF', .5], [1, '#DDE6FF', 0]]) + '"/><circle r="13" fill="#EEF2FF"/><circle cx="-4" cy="-3" r="2.4" fill="#C9D3F5"/><circle cx="4" cy="4" r="3" fill="#C9D3F5"/></g>';
    return s;
  }
  function cloud(x, y, sc, cls, K) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')" opacity="' + f(K.cl) + '"><g class="' + cls + '" fill="' + K.cloud + '"><ellipse cx="30" cy="12" rx="34" ry="9"/><ellipse cx="48" cy="5" rx="22" ry="10"/><ellipse cx="14" cy="8" rx="20" ry="8"/></g></g>';
  }
  function sky(K, B, o) {
    o = o || {};
    var s = rect(0, 0, 640, 260, A.lg([[0, K.s1], [.62, K.s2], [1, K.s3]]));
    if (o.stars !== 0) s += stars(K, { n: o.stars, seed: o.seed, min: o.minStar, ymax: o.ymax });
    if (!o.noBodies) s += sunmoon(K, B);
    var n = o.clouds === undefined ? 3 : o.clouds;
    if (n > 0) s += cloud(0, 54, 1, 'c1', K);
    if (n > 1) s += cloud(0, 28, .75, 'c2', K);
    if (n > 2) s += cloud(0, 92, .9, 'c3', K);
    return s;
  }
  function bird(y, dur, delay, sc, col) {
    sc = sc || 1;
    return '<g transform="scale(' + sc + ')"><g>' + at('translate', f(-40 / sc) + ' ' + f(y / sc) + ';' + f(700 / sc) + ' ' + f((y - 14) / sc), dur, 'begin="-' + delay + 's"') +
      '<path d="M0 0 q5 -6 10 0 q5 -6 10 0" fill="none" stroke="' + (col || '#1a1a3a') + '" stroke-width="2" stroke-linecap="round">' +
      an('d', 'M0 0 q5 -6 10 0 q5 -6 10 0;M0 0 q5 4 10 0 q5 4 10 0;M0 0 q5 -6 10 0 q5 -6 10 0', .9) + '</path></g></g>';
  }
  function smoke(x, y, col, n) {
    var s = '';
    n = n || 4;
    for (var i = 0; i < n; i++) {
      var dly = -(i * 4 / n);
      s += '<circle cx="' + x + '" cy="' + y + '" r="3" fill="' + (col || '#cfd6ee') + '" opacity="0">' +
        an('cy', y + ';' + (y - 46), 4, 'begin="' + f(dly) + 's"') + an('cx', x + ';' + (x + 10), 4, 'begin="' + f(dly) + 's"') + an('r', '3;10', 4, 'begin="' + f(dly) + 's"') + an('opacity', '0;.45;0', 4, 'begin="' + f(dly) + 's"') + '</circle>';
    }
    return s;
  }
  function snow(n, seed, col, ymax) {
    var rd = A.rnd(seed || 41), s = '';
    for (var i = 0; i < n; i++) {
      var x = rd() * 640, d = 5 + rd() * 6, r = .9 + rd() * 1.6, dx = 12 + rd() * 22;
      s += '<circle cx="' + f(x) + '" cy="-6" r="' + f(r) + '" fill="' + (col || '#fff') + '" opacity=".85">' +
        an('cy', '-6;' + (ymax || 262), d, 'begin="-' + f(rd() * d) + 's"') + an('cx', f(x) + ';' + f(x + dx) + ';' + f(x - dx * .4) + ';' + f(x), d, 'begin="-' + f(rd() * d) + 's"') + '</circle>';
    }
    return s;
  }

  /* ------------------------------------------------------------- registro */
  var W = {};
  function svg(id, h) {
    var w = W[id];
    var K = palette(h), B = body(h);
    A.begin('w' + id + '_');
    var inner = w.draw(K, h, B);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 260" width="640" height="260"><defs>' + A.filters() + A.defs() + '</defs><style>' + BASECSS + (w.css || '') + '</style>' + inner + '</svg>';
  }
  function dataURL(id, h) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(id, h)); }

  g.AMB = { W: W, palette: palette, body: body, mix: mix, svg: svg, dataURL: dataURL,
    H: { poly: poly, path: path, rect: rect, circ: circ, ell: ell, line: line, grp: grp, an: an, at: at, circA: circA, ellA: ellA, sky: sky, stars: stars, sunmoon: sunmoon, cloud: cloud, bird: bird, smoke: smoke, snow: snow, mix: mix } };
})(window);


/* ---- mondi-a.js ---- */
/* AURORA GLASS v3 — MONDI (1/2): Casetta · Città · Montagna · Mare e faro · Foresta magica */
(function () {
  var A = AR, W = AMB.W, H = AMB.H, f = A.f, mix = H.mix;
  var poly = H.poly, path = H.path, rect = H.rect, circ = H.circ, ell = H.ell, line = H.line, grp = H.grp, an = H.an, at = H.at, circA = H.circA, ellA = H.ellA, sky = H.sky, bird = H.bird, smoke = H.smoke, snow = H.snow;

  /* abete con oscillazione leggera */
  function pine(x, y, hg, col, ph, cap) {
    var w = hg * .42, s = '';
    s += poly(f(x) + ',' + f(y - hg) + ' ' + f(x - w * .55) + ',' + f(y - hg * .62) + ' ' + f(x + w * .55) + ',' + f(y - hg * .62), col);
    s += poly(f(x) + ',' + f(y - hg * .82) + ' ' + f(x - w * .78) + ',' + f(y - hg * .34) + ' ' + f(x + w * .78) + ',' + f(y - hg * .34), col);
    s += poly(f(x) + ',' + f(y - hg * .58) + ' ' + f(x - w) + ',' + f(y - hg * .06) + ' ' + f(x + w) + ',' + f(y - hg * .06), col);
    s += rect(x - w * .09, y - hg * .1, w * .18, hg * .12, col);
    if (cap) s += poly(f(x) + ',' + f(y - hg) + ' ' + f(x - w * .3) + ',' + f(y - hg * .82) + ' ' + f(x + w * .3) + ',' + f(y - hg * .82), cap) + poly(f(x) + ',' + f(y - hg * .82) + ' ' + f(x - w * .42) + ',' + f(y - hg * .6) + ' ' + f(x + w * .42) + ',' + f(y - hg * .6), cap, 'opacity=".9"');
    return '<g>' + at('rotate', '-1.4 ' + f(x) + ' ' + f(y) + ';1.4 ' + f(x) + ' ' + f(y) + ';-1.4 ' + f(x) + ' ' + f(y), 5 + (ph || 0) % 3, 'begin="-' + f(ph || 0) + 's"') + s + '</g>';
  }
  H.pine = pine;
  function winDark(K, ws) { var c = mix('#0b1233', K.s2, K.dy * .55), s = ''; ws.forEach(function (w) { s += rect(w.x, w.y, w.w, w.h, c, 3, 'opacity=".85"'); }); return s; }

  /* ============================================================ CASETTA */
  var WIN_CASA = [{ k: 'camera', x: 398, y: 162, w: 28, h: 20 }, { k: 'cameretta', x: 494, y: 162, w: 28, h: 20 }, { k: 'salotto', x: 398, y: 196, w: 34, h: 22 }, { k: 'cucina', x: 488, y: 196, w: 34, h: 22 }, { k: 'ingresso', x: 447, y: 190, w: 26, h: 36 }];
  W.casetta = { name: 'Casetta', icon: 'mdi-home-variant', desc: 'Sole, luna, nuvole e la tua casetta con le finestre che si accendono', windows: WIN_CASA, draw: function (K, h, B) {
    var s = sky(K, B, { clouds: 3 }), dark = mix(K.hn, '#000', .34), roof = mix(K.hn, '#000', .45);
    s += path('M-10 190 Q90 140 190 176 T380 160 T650 178 V260 H-10Z', K.hf) + path('M-10 232 Q120 200 270 220 T650 212 V260 H-10Z', K.hn);
    s += pine(312, 224, 50, dark, 0) + pine(601, 222, 54, dark, 1.5) + pine(622, 227, 36, dark, 3);
    s += rect(441, 104, 16, 30, roof) + poly('366,154 460,98 554,154', roof) + rect(380, 150, 160, 76, mix(K.hn, '#1b2350', .25), 2) + circ(460, 128, 9, 'rgba(0,0,0,.35)');
    s += winDark(K, WIN_CASA) + poly('447,226 473,226 502,260 418,260', 'rgba(255,255,255,.07)');
    s += smoke(449, 100, K.cloud) + bird(60, 34, 0, 1) + bird(84, 46, 18, .8);
    return s;
  } };

  /* ============================================================ CITTÀ */
  var WIN_CITTA = [{ k: 'salotto', x: 396, y: 118, w: 15, h: 17 }, { k: 'cucina', x: 430, y: 118, w: 15, h: 17 }, { k: 'camera', x: 396, y: 156, w: 15, h: 17 }, { k: 'cameretta', x: 430, y: 156, w: 15, h: 17 }];
  function car(y, dir, dur, dly, col, K) {
    var body = rect(0, 0, 28, 8, col, 3) + poly('5,0 9,-6 20,-6 24,0', col) + rect(10, -5, 4, 4, 'rgba(255,255,255,.55)', 1) + rect(16, -5, 4, 4, 'rgba(255,255,255,.55)', 1) + circ(27, 3, 2.6, '#fff') + circ(1, 3, 2, '#ff3b4e') + circ(8, 8, 3, '#111') + circ(21, 8, 3, '#111');
    var glow = circ(30, 3, 14, A.rg([[0, '#fff', .55 * K.nt + .1], [1, '#fff', 0]])) + rect(-34, 1, 34, 4, A.lg([[0, '#ff3b4e', 0], [1, '#ff3b4e', .5 * K.nt + .15]], { x1: 0, y1: 0, x2: 1, y2: 0 }));
    var x0 = dir > 0 ? -60 : 700, x1 = dir > 0 ? 700 : -60;
    return '<g>' + at('translate', x0 + ' ' + y + ';' + x1 + ' ' + y, dur, 'begin="-' + dly + 's"') + '<g transform="scale(' + (dir > 0 ? 1 : -1) + ' 1)">' + glow + body + '</g></g>';
  }
  W.citta = { name: 'Città', icon: 'mdi-city-variant', desc: 'Grattacieli con finestre che si accendono, auto, aereo e insegne al neon', windows: WIN_CITTA, draw: function (K, h, B) {
    var s = sky(K, B, { clouds: 2, stars: 34 }), rd = A.rnd(77), far = mix(K.hf, K.s3, .3), lit = K.nt * .72 + .05;
    var x = -10; while (x < 640) { var w = 24 + rd() * 20, hh = 44 + rd() * 66; s += rect(x, 222 - hh, w, hh + 20, far); x += w + 2 + rd() * 4; }
    var B2 = [[-14, 56, 112], [38, 62, 98], [96, 50, 152], [150, 62, 112], [216, 46, 134], [310, 58, 120], [360, 100, 178], [466, 56, 112], [526, 60, 144], [588, 62, 104]];
    var dark = mix(K.hn, '#000', .12);
    B2.forEach(function (b, bi) {
      var bx = b[0], bw = b[1], bh = b[2], top = 232 - bh;
      s += rect(bx, top, bw, bh + 4, dark) + rect(bx, top, bw, 3, mix(dark, K.s3, .25));
      var cols = Math.floor((bw - 8) / 11), rows = Math.floor((bh - 12) / 13);
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
        var wx = bx + 6 + c * 11, wy = top + 9 + r * 13, reserved = false;
        WIN_CITTA.forEach(function (w) { if (wx + 5 > w.x - 2 && wx < w.x + w.w + 2 && wy + 6 > w.y - 2 && wy < w.y + w.h + 2) reserved = true; });
        if (reserved) continue;
        var on = rd() < lit;
        s += rect(wx, wy, 5.5, 7, on ? K.win : mix(K.hn, K.s2, .2 + .2 * K.dy), 0.8, (on && rd() < .12) ? 'class="fl" style="animation-delay:-' + f(rd() * 3) + 's"' : (on ? '' : 'opacity=".75"'));
      }
      if (bi === 8) { // insegna neon
        s += rect(bx + 8, top - 26, 44, 20, '#12041f', 3) +
          '<rect x="' + (bx + 11) + '" y="' + (top - 23) + '" width="38" height="14" rx="2" fill="#FF3DA8" opacity="' + f(.35 + .6 * K.nt) + '">' + an('fill', '#FF3DA8;#22D3EE;#FF3DA8', 4) + '</rect>' +
          circ(bx + 30, top - 16, 22, A.rg([[0, '#FF3DA8', .5 * K.nt], [1, '#FF3DA8', 0]])) + rect(bx + 14, top - 6, 2, 6, '#555') + rect(bx + 44, top - 6, 2, 6, '#555');
      }
      if (bi === 2) s += rect(bx + 24, top - 18, 2, 18, '#666') + circA(bx + 25, top - 19, 2.4, '#ff3b4e', an('opacity', '1;.1;1', 1.4));
    });
    // torre
    s += poly('282,232 304,232 298,70 288,70', mix(K.hn, '#000', .2)) + rect(292, 40, 2, 34, '#777') + ell(293, 120, 18, 4, mix(K.hn, K.s3, .25)) + ell(293, 150, 14, 3.4, mix(K.hn, K.s3, .25)) +
      '<circle cx="293" cy="38" r="3" fill="#ff3b4e">' + an('opacity', '1;.1;1', 1.6) + '</circle>' + circ(293, 38, 14, A.rg([[0, '#ff3b4e', .6 * K.nt], [1, '#ff3b4e', 0]]));
    s += winDark(K, WIN_CITTA);
    // strada
    s += rect(0, 236, 640, 24, '#0b0e1c') + rect(0, 235, 640, 2, mix(K.hn, K.s3, .25));
    for (var d = 0; d < 14; d++) s += rect(d * 50 + 8, 247, 26, 2.4, 'rgba(255,255,255,.5)', 1);
    s += car(238, 1, 9, 2, '#E85D75', K) + car(250, -1, 13, 5, '#FBBF24', K) + car(238, 1, 17, 11, '#22D3EE', K);
    // aereo
    s += '<g opacity="' + f(.35 + .65 * K.nt) + '"><g>' + at('translate', '-30 44;680 24', 38, 'begin="-12s"') + ell(0, 0, 9, 2.4, '#d6dcf0') + poly('-2,0 -8,-6 -4,0', '#d6dcf0') + poly('0,0 6,5 2,0', '#aeb6d2') + circA(-9, 0, 1.6, '#ff3b4e', an('opacity', '1;0;1', 1)) + '</g></g>';
    return s;
  } };

  /* ============================================================ MONTAGNA */
  W.montagna = { name: 'Montagna', icon: 'mdi-image-filter-hdr', desc: 'Cime innevate, funivia, baita, aurora boreale e neve che cade', windows: [{ k: 'salotto', x: 484, y: 222, w: 10, h: 9 }, { k: 'cucina', x: 500, y: 222, w: 10, h: 9 }], draw: function (K, h, B) {
    var s = sky(K, B, { clouds: 2, stars: 44 });
    var snowc = mix('#ffffff', K.s3, .22 + .3 * K.nt);
    // aurora
    var au = K.nt * .8;
    if (au > .02) {
      var g1 = A.lg([[0, '#22FFA8', 0], [.5, '#22FFA8', .75], [1, '#8B5CF6', 0]]), g2 = A.lg([[0, '#22D3EE', 0], [.5, '#B07CFF', .6], [1, '#FF5CCB', 0]]);
      s += '<g opacity="' + f(au) + '" filter="url(#' + 'wmontagna_b14)">' +
        '<g>' + at('translate', '-24 0;24 8;-24 0', 11) + path('M-40 120 C 80 20 200 100 300 40 S 520 90 700 30 L700 100 C 520 150 400 80 300 110 S 80 150 -40 120Z', g1) + '</g>' +
        '<g>' + at('translate', '20 0;-20 6;20 0', 14) + path('M-40 150 C 120 70 240 120 340 70 S 540 110 700 60 L700 120 C 540 160 420 110 340 130 S 120 170 -40 150Z', g2, 'opacity=".8"') + '</g></g>';
    }
    // montagne
    s += poly('-10,206 60,134 108,172 170,88 242,182 300,122 372,192 440,98 520,172 584,132 650,182 650,262 -10,262', mix(K.hf, K.s3, .35));
    [[170, 88, 18, 26], [440, 98, 18, 26], [300, 122, 12, 18]].forEach(function (p) {
      s += poly(p[0] + ',' + p[1] + ' ' + (p[0] - p[2]) + ',' + (p[1] + p[3]) + ' ' + (p[0] - p[2] * .45) + ',' + (p[1] + p[3] - 6) + ' ' + (p[0] - p[2] * .1) + ',' + (p[1] + p[3] + 3) + ' ' + (p[0] + p[2] * .3) + ',' + (p[1] + p[3] - 5) + ' ' + (p[0] + p[2]) + ',' + (p[1] + p[3]), snowc);
    });
    s += poly('-10,236 80,170 150,216 230,160 320,226 420,174 520,224 600,180 650,214 650,262 -10,262', K.hf) + poly('230,160 214,182 224,178 232,188 244,176', snowc, 'opacity=".9"') + poly('420,174 404,194 414,190 424,200 438,188', snowc, 'opacity=".9"');
    // funivia
    s += line('M20 56 L610 128', mix(K.hn, '#000', .2), 1.6) + rect(330, 80, 3, 48, mix(K.hn, '#000', .3)) + poly('322,78 341,78 336,70 327,70', mix(K.hn, '#000', .3));
    s += '<g>' + '<animateMotion dur="16s" repeatCount="indefinite" path="M20 56 L610 128" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"/>' + rect(-1, 0, 2, 12, mix(K.hn, '#000', .3)) + rect(-8, 12, 16, 11, '#E85D75', 2) + rect(-6, 14, 5, 5, mix('#FFE9B0', K.win, .5), 1) + rect(1, 14, 5, 5, mix('#FFE9B0', K.win, .5), 1) + '</g>';
    // foresta
    var rd = A.rnd(12), tc = mix(K.hn, '#06140f', .55);
    for (var i = 0; i < 30; i++) { var x = i * 22 + rd() * 10; if (x > 460 && x < 520) continue; s += pine(x, 244 + rd() * 6, 28 + rd() * 22, i % 2 ? tc : mix(tc, K.hn, .3), rd() * 4, snowc); }
    s += rect(-10, 244, 660, 20, mix('#ffffff', K.s3, .35 + .3 * K.nt));
    // baita
    s += rect(476, 214, 40, 28, mix('#7a4a2b', K.hn, .35 + .3 * K.nt)) + poly('470,216 496,198 522,216', mix('#3b2a22', K.hn, .3)) + rect(504, 200, 6, 12, mix('#3b2a22', K.hn, .3)) + poly('470,216 496,198 522,216 518,216 496,202 474,216', snowc) + rect(484, 222, 10, 9, mix('#0b1233', K.s2, K.dy * .5)) + rect(500, 222, 10, 9, mix('#0b1233', K.s2, K.dy * .5)) + smoke(507, 198, K.cloud);
    s += snow(16, 61, '#fff', 262);
    return s;
  } };

  /* ============================================================ MARE E FARO */
  function waves(y, col, op, dur, dir) {
    var d = 'M-160 ' + y; for (var i = 0; i < 12; i++) d += ' q20 -9 40 0 t40 0';
    d += ' V270 H-160Z';
    return '<g opacity="' + op + '"><g>' + at('translate', dir > 0 ? '0 0;80 0' : '0 0;-80 0', dur) + path(d, col) + '</g></g>';
  }
  W.mare = { name: 'Mare e faro', icon: 'mdi-lighthouse', desc: 'Onde che scorrono, barca a vela, gabbiani, delfino e un faro che gira', windows: [], draw: function (K, h, B) {
    var s = sky(K, B, { clouds: 3 }), hz = 158;
    var sea1 = mix(mix(K.s2, '#0b3a6b', .55), K.s3, .2), sea2 = mix(mix(K.s1, '#06203f', .6), '#000', .1);
    s += rect(0, hz, 640, 110, A.lg([[0, sea1], [1, sea2]]));
    // riflesso di sole/luna
    [[B.sun, K.sun], [B.moon, '#DDE8FF']].forEach(function (p) {
      var b = p[0]; if (!b.vis || b.y > hz - 6) return;
      for (var i = 0; i < 9; i++) s += '<ellipse cx="' + f(b.x) + '" cy="' + (hz + 6 + i * 11) + '" rx="' + f(6 + i * 3) + '" ry="1.8" fill="' + p[1] + '" opacity="' + f(.55 - i * .045) + '">' + an('rx', f(6 + i * 3) + ';' + f(9 + i * 3.6) + ';' + f(6 + i * 3), 2.2 + i * .17) + an('opacity', f(.55 - i * .045) + ';' + f(.3 - i * .02) + ';' + f(.55 - i * .045), 2.2 + i * .17) + '</ellipse>';
    });
    s += rect(0, hz - 1, 640, 2, 'rgba(255,255,255,.18)');
    s += waves(176, mix(sea1, '#fff', .12), .35, 9, 1) + waves(198, mix(sea1, '#000', .1), .4, 6.5, -1) + waves(226, mix(sea2, '#000', .1), .55, 4.5, 1);
    // faro
    var fx = 540, lx = fx, ly = 128;
    s += poly('486,262 516,226 566,228 596,262', mix(K.hn, '#000', .3)) + poly('524,230 556,230 548,140 532,140', '#F4F6FF') + poly('528,205 552,205 550,188 530,188', '#E5484D') + poly('534,168 548,168 546,152 536,152', '#E5484D');
    s += rect(526, 134, 28, 6, mix(K.hn, '#000', .4), 1) + rect(532, 118, 16, 16, mix(K.hn, '#000', .35), 2) + poly('528,118 540,104 552,118', '#E5484D') + rect(534, 122, 12, 10, mix('#2a3350', K.win, K.nt), 1);
    var nl = K.nt;
    if (nl > .05) {
      var beam = A.lg([[0, '#FFF3C4', .85 * nl], [1, '#FFF3C4', 0]], { x1: 0, y1: 0, x2: 1, y2: 0 });
      s += circ(lx, 127, 26, A.rg([[0, '#FFF3C4', .9 * nl], [1, '#FFF3C4', 0]]));
      s += '<g transform="translate(' + lx + ' 127)"><g>' + at('scale', '1 1;.87 1;.5 1;.04 1;-.5 1;-.87 1;-1 1;-.87 1;-.5 1;-.04 1;.5 1;.87 1;1 1', 9) +
        poly('0,-5 -330,-26 -330,26 0,5', A.lg([[0, '#FFF3C4', .85 * nl], [1, '#FFF3C4', 0]], { x1: 1, y1: 0, x2: 0, y2: 0 })) + poly('0,-5 330,-26 330,26 0,5', A.lg([[0, '#FFF3C4', .85 * nl], [1, '#FFF3C4', 0]], { x1: 0, y1: 0, x2: 1, y2: 0 })) + '</g></g>';
    }
    // barca
    s += '<g><g>' + at('translate', '0 0;0 -3;0 0', 3.4) + '<g>' + at('rotate', '-3 200 214;3 200 214;-3 200 214', 4.2) +
      poly('170,214 230,214 220,230 180,230', '#8E5A33') + rect(170, 211, 60, 4, '#E9C46A') + rect(199, 150, 3, 62, '#C9CCDD') + poly('201,152 201,206 238,206', '#FFFFFF') + poly('199,160 199,206 172,206', '#FFE3C4') + poly('201,150 214,154 201,158', '#E5484D') + '</g></g></g>';
    // delfino
    s += '<g opacity="' + f(K.dy) + '"><g><animateMotion dur="11s" begin="-3s" repeatCount="indefinite" rotate="auto" path="M60 214 Q130 120 220 216" keyTimes="0;1" keyPoints="0;1" calcMode="linear"/>' +
      path('M-18 0 Q-6 -10 10 -4 Q18 -2 22 -5 Q20 2 14 3 Q4 8 -18 0Z', '#5B8FB9') + poly('-4,-7 2,-16 4,-6', '#4A7BA0') + poly('-18,0 -26,-6 -24,3', '#4A7BA0') + circ(14, -3, 1.2, '#fff') + '</g></g>';
    s += bird(70, 40, 5, 1, '#fff') + bird(96, 52, 30, .8, '#fff') + bird(54, 62, 14, .7, '#fff');
    return s;
  } };

  /* ============================================================ FORESTA MAGICA */
  W.foresta = { name: 'Foresta magica', icon: 'mdi-pine-tree', desc: 'Raggi di sole di giorno, lucciole, funghi luminosi e un gufo di notte', windows: [], draw: function (K, h, B) {
    var s = sky(K, B, { clouds: 1, stars: 36 }), rd = A.rnd(33), nl = K.nt, dl = K.dy;
    var far = mix(K.hf, K.s3, .25), mid = mix(K.hn, '#0b2a1c', .35), nea = mix(K.hn, '#04120c', .6);
    // raggi di sole
    if (dl > .1) {
      var ray = A.lg([[0, K.sun, .6], [1, K.sun, 0]]), rs = '';
      [90, 160, 240, 330].forEach(function (x, i) { rs += '<g>' + an('opacity', '.35;.8;.35', 5 + i, 'begin="-' + i + 's"') + poly(x + ',-10 ' + (x + 26) + ',-10 ' + (x + 120) + ',260 ' + (x + 54) + ',260', ray) + '</g>'; });
      s += '<g opacity="' + f(dl * .65) + '">' + rs + '</g>';
    }
    // alberi lontani e medi
    s += path('M-10 200 Q80 170 170 196 T340 190 T520 194 T650 188 V262 H-10Z', far);
    for (var i = 0; i < 16; i++) s += pine(i * 42 + rd() * 14, 206, 52 + rd() * 36, far, rd() * 4);
    s += path('M-10 226 Q100 204 220 222 T440 220 T650 214 V262 H-10Z', mid);
    for (var j = 0; j < 12; j++) { var x = j * 56 + rd() * 20; s += pine(x, 232, 70 + rd() * 44, mid, rd() * 4); }
    // nebbia
    [[120, 214, 120], [380, 222, 150], [560, 212, 110]].forEach(function (m, i) {
      s += '<g opacity="' + f(.22 + .12 * nl) + '" filter="url(#wforesta_b14)"><g>' + at('translate', '-34 0;34 0;-34 0', 14 + i * 3) + ell(m[0], m[1], m[2], 14, mix('#ffffff', K.s3, .3)) + '</g></g>';
    });
    // stagno
    s += ell(300, 246, 88, 12, mix(K.s2, '#0b1d2a', .45)) + ell(300, 246, 88, 12, 'rgba(255,255,255,.08)');
    var refl = B.moon.vis ? '#DDE8FF' : K.sun;
    s += ellA(310, 246, 16 + 8 * dl, 4, refl, an('rx', '14;22;14', 3.6), 'opacity="' + f(.3 + .3 * nl) + '"');
    ['0', '-1.4'].forEach(function (b) { s += '<ellipse cx="270" cy="248" rx="4" ry="1.2" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1">' + an('rx', '4;30', 2.8, 'begin="' + b + 's"') + an('ry', '1.2;6', 2.8, 'begin="' + b + 's"') + an('opacity', '.8;0', 2.8, 'begin="' + b + 's"') + '</ellipse>'; });
    // terreno scuro
    s += path('M-10 250 Q120 236 300 252 T650 244 V262 H-10Z', nea);
    // funghi
    [[70, 248, 1, '#FF7AC8'], [118, 252, .7, '#22D3EE'], [468, 250, 1.1, '#FF7AC8'], [520, 254, .8, '#B07CFF'], [572, 248, .9, '#22D3EE']].forEach(function (m, i) {
      var gl = .25 + .65 * nl;
      s += '<g opacity="' + f(gl) + '">' + circ(m[0], m[1] - 10 * m[2], 30 * m[2], A.rg([[0, m[3], .7], [1, m[3], 0]])) + '</g>' + rect(m[0] - 2.4 * m[2], m[1] - 10 * m[2], 4.8 * m[2], 10 * m[2], '#EDE7F6', 1.5) + path('M' + f(m[0] - 11 * m[2]) + ' ' + f(m[1] - 9 * m[2]) + ' Q' + m[0] + ' ' + f(m[1] - 28 * m[2]) + ' ' + f(m[0] + 11 * m[2]) + ' ' + f(m[1] - 9 * m[2]) + 'Z', m[3]) + circ(m[0] - 3 * m[2], m[1] - 16 * m[2], 1.6 * m[2], 'rgba(255,255,255,.7)') + circ(m[0] + 4 * m[2], m[1] - 14 * m[2], 1.2 * m[2], 'rgba(255,255,255,.7)');
    });
    // gufo su un ramo
    s += path('M470 118 Q520 112 600 122 L600 128 Q520 120 470 124Z', '#3a2a22') + ell(552, 100, 11, 15, '#7A5A44') + poly('544,88 542,78 550,86', '#7A5A44') + poly('560,88 562,78 554,86', '#7A5A44') + ell(552, 105, 7, 9, '#C9A98A') +
      '<g>' + circ(548, 96, 4.6, '#FFE29A') + circ(556, 96, 4.6, '#FFE29A') + '<ellipse cx="548" cy="96" rx="4.6" ry="4.6" fill="#1b1330">' + an('ry', '0.1;0.1;4.6;4.6;4.6', 5.4, 'keyTimes="0;.03;.06;.3;1"') + '</ellipse><ellipse cx="556" cy="96" rx="4.6" ry="4.6" fill="#1b1330">' + an('ry', '0.1;0.1;4.6;4.6;4.6', 5.4, 'keyTimes="0;.03;.06;.3;1"') + '</ellipse>' + circ(548, 96, 1.8, '#1b1330') + circ(556, 96, 1.8, '#1b1330') + poly('552,98 550,101 554,101', '#E9B44C') + '</g>' + circ(552, 96, 26, A.rg([[0, '#FFE29A', .35 * nl], [1, '#FFE29A', 0]]));
    // lucciole
    var ff = '';
    for (var k = 0; k < 26; k++) {
      var fx = 30 + rd() * 580, fy = 120 + rd() * 120, d = 6 + rd() * 6, dx = (rd() - .5) * 60, dy = (rd() - .5) * 36;
      ff += '<g>' + at('translate', '0 0;' + f(dx) + ' ' + f(dy) + ';' + f(-dx * .5) + ' ' + f(dy * .6) + ';0 0', d, 'begin="-' + f(rd() * d) + 's"') + circ(fx, fy, 9, A.rg([[0, '#FFF59A', .8], [1, '#FFF59A', 0]])) + '<circle cx="' + f(fx) + '" cy="' + f(fy) + '" r="1.6" fill="#FFFBD0">' + an('opacity', '1;.15;1', 1.6 + rd() * 2, 'begin="-' + f(rd() * 3) + 's"') + '</circle></g>';
    }
    s += '<g opacity="' + f(nl * .95) + '">' + ff + '</g>';
    return s;
  } };
})();


/* ---- mondi-b.js ---- */
/* AURORA GLASS v3 — MONDI (2/2): Spazio · Giappone · Cyberpunk · Natale · Oceano */
(function () {
  var A = AR, W = AMB.W, H = AMB.H, f = A.f, mix = H.mix;
  var poly = H.poly, path = H.path, rect = H.rect, circ = H.circ, ell = H.ell, line = H.line, grp = H.grp, an = H.an, at = H.at, circA = H.circA, ellA = H.ellA,
      sky = H.sky, bird = H.bird, smoke = H.smoke, snow = H.snow, pine = H.pine;
  function winDark(K, ws) { var c = mix('#0b1233', K.s2, K.dy * .55), s = ''; ws.forEach(function (w) { s += rect(w.x, w.y, w.w, w.h, c, 3, 'opacity=".85"'); }); return s; }

  /* ============================================================ SPAZIO */
  W.spazio = { name: 'Spazio', icon: 'mdi-rocket-launch', desc: 'Nebulose, pianeta con anelli, astronauta che fluttua, stelle cadenti, satellite e UFO', windows: [], draw: function (K, h, B) {
    var s = rect(0, 0, 640, 260, A.lg([[0, mix('#04010d', K.s1, .45)], [1, mix('#0a0730', K.s2, .5)]]));
    var neb = [[120, 90, 190, 70, K.b1, 18], [420, 60, 200, 60, K.b2, 23], [300, 200, 230, 50, K.b3, 29]];
    neb.forEach(function (n, i) { s += '<g opacity=".5" filter="url(#wspazio_b14)"><g>' + at('translate', '-18 0;18 10;-18 0', n[5]) + ell(n[0], n[1], n[2], n[3], n[4]) + '</g></g>'; });
    s += H.stars(K, { n: 80, seed: 9, ymax: 260, min: 1 });
    // pianeta con anelli
    var px = 520, py = 168;
    s += '<g>' + at('translate', '0 0;-6 5;0 0', 14) + '<g transform="rotate(-16 ' + px + ' ' + py + ')">' + '<ellipse cx="' + px + '" cy="' + py + '" rx="112" ry="22" fill="none" stroke="' + mix(K.b1, '#ffffff', .4) + '" stroke-width="8" opacity=".55"/>' + '<ellipse cx="' + px + '" cy="' + py + '" rx="94" ry="18" fill="none" stroke="' + mix(K.b3, '#ffffff', .3) + '" stroke-width="3" opacity=".5"/></g>';
    var pg = A.lg([[0, mix(K.b2, '#ffffff', .25)], [.5, mix(K.b1, '#2a1a6a', .3)], [1, mix(K.b1, '#0b0630', .7)]], { x1: 0, y1: 0, x2: .7, y2: 1 }), pcid = A.uid('pc');
    s += '<clipPath id="' + pcid + '"><circle cx="' + px + '" cy="' + py + '" r="62"/></clipPath><g clip-path="url(#' + pcid + ')">' + circ(px, py, 62, pg);
    [-34, -14, 8, 30].forEach(function (dy, i) { s += rect(px - 70, py + dy, 140, 7 + i * 2, 'rgba(255,255,255,' + (.14 + i * .03) + ')'); });
    s += circ(px - 24, py - 24, 70, A.rg([[0, '#fff', .3], [1, '#fff', 0]])) + '</g>' + circ(px, py, 62, 'none', 'stroke="rgba(255,255,255,.2)" stroke-width="1.5"');
    s += '<g transform="rotate(-16 ' + px + ' ' + py + ')"><path d="M' + (px - 112) + ' ' + py + ' A112 22 0 0 0 ' + (px + 112) + ' ' + py + '" fill="none" stroke="' + mix(K.b1, '#ffffff', .4) + '" stroke-width="8" opacity=".75"/><path d="M' + (px - 94) + ' ' + py + ' A94 18 0 0 0 ' + (px + 94) + ' ' + py + '" fill="none" stroke="' + mix(K.b3, '#ffffff', .3) + '" stroke-width="3" opacity=".7"/></g></g>';
    // lune
    s += circ(110, 56, 20, A.lg([[0, '#EEF0FF'], [1, '#8E93C6']], { x1: 0, y1: 0, x2: 1, y2: 1 })) + circ(103, 50, 4, 'rgba(60,60,110,.35)') + circ(116, 63, 5, 'rgba(60,60,110,.3)') + circ(116, 48, 2.6, 'rgba(60,60,110,.3)');
    s += circ(52, 196, 14, A.lg([[0, '#FF9A7A'], [1, '#B8402E']], { x1: 0, y1: 0, x2: 1, y2: 1 })) + circ(48, 192, 3, 'rgba(120,30,20,.4)');
    // astronauta
    var astro = path('M-6 -4 Q-30 -22 -52 -46', 'none', 'stroke="#C9CEDB" stroke-width="2.4" stroke-linecap="round" opacity=".7"') +
      rect(-17, -9, 8, 22, '#C9CEDB', 3) + rect(-12, -10, 24, 28, '#F4F6FF', 8) + rect(-12, 8, 24, 5, '#E5484D') + rect(6, -2, 11, 5, '#F4F6FF', 3) + grp(rect(-20, -2, 11, 5, '#F4F6FF', 3), 'rotate(18 -9 0)') +
      grp(rect(-11, 16, 8, 18, '#F4F6FF', 4) + rect(-12, 30, 10, 5, '#98A3B8', 2), 'rotate(8 -7 16)') + grp(rect(3, 16, 8, 18, '#F4F6FF', 4) + rect(2, 30, 10, 5, '#98A3B8', 2), 'rotate(-12 7 16)') +
      circ(0, -22, 15, '#F4F6FF') + ell(0, -22, 11.5, 10, A.lg([[0, '#1d2a5c'], [1, '#6b8cff']], { x1: 0, y1: 0, x2: 1, y2: 1 })) + ell(-4, -26, 4, 2.6, 'rgba(255,255,255,.55)') + circ(0, -22, 15, 'none', 'stroke="#C9CEDB" stroke-width="1.4"') + rect(-4, -3, 8, 5, '#C9CEDB', 2);
    s += '<g transform="translate(330 124)"><g>' + at('translate', '0 0;5 -9;0 0', 6.5) + '<g>' + at('rotate', '-9 0 0;9 0 0;-9 0 0', 9) + astro + '</g></g></g>';
    // stelle cadenti
    [[560, 14, 9, 0], [440, 20, 13, -4]].forEach(function (m, i) {
      s += '<g opacity="0">' + an('opacity', '0;1;0;0', m[2], 'keyTimes="0;.02;.11;1" begin="' + m[3] + 's"') + at('translate', m[0] + ' ' + m[1] + ';' + (m[0] - 250) + ' ' + (m[1] + 150) + ';' + (m[0] - 250) + ' ' + (m[1] + 150), m[2], 'keyTimes="0;.11;1" begin="' + m[3] + 's"') +
        '<line x1="0" y1="0" x2="60" y2="-36" stroke="' + A.lg([[0, '#fff', 1], [1, '#fff', 0]], { x1: 0, y1: 0, x2: 1, y2: 0, }) + '" stroke-width="2.4" stroke-linecap="round"/>' + circ(0, 0, 2.6, '#fff') + '</g>';
    });
    // satellite
    s += '<g>' + at('translate', '-40 70;700 36', 38, 'begin="-14s"') + rect(-5, -3, 10, 6, '#C9CEDB', 1) + rect(-22, -2, 15, 5, '#4F7BFF', 1) + rect(7, -2, 15, 5, '#4F7BFF', 1) + rect(-1, -7, 2, 4, '#98A3B8') + circA(0, -8, 1.6, '#ff3b4e', an('opacity', '1;0;1', 1.2)) + '</g>';
    // UFO
    s += '<g>' + at('translate', '-60 44;190 28;410 58;700 34', 46, 'begin="-30s"') + ell(0, 0, 17, 5, A.lg([[0, '#D6DAEA'], [1, '#7C84A6']])) + path('M-8 -2 Q0 -14 8 -2Z', 'rgba(140,255,200,.7)') + circA(-9, 1.4, 1.5, '#FFE29A', an('opacity', '1;.2;1', .9)) + circA(0, 2, 1.5, '#FF7AC8', an('opacity', '.2;1;.2', .9)) + circA(9, 1.4, 1.5, '#7FD6FF', an('opacity', '1;.2;1', .9, 'begin="-.4s"')) + '</g>';
    return s;
  } };

  /* ============================================================ GIAPPONE */
  W.giappone = { name: 'Giappone', icon: 'mdi-temple-buddhist', desc: 'Monte Fuji, torii, pagoda, ciliegio con petali che cadono e lanterne', windows: [], draw: function (K, h, B) {
    var s = sky(K, B, { clouds: 2, stars: 40 }), nl = K.nt, rd = A.rnd(58);
    var red = mix('#D6362D', K.hn, .35 * nl + .08), dark = mix(K.hn, '#000', .28);
    // fuji
    s += path('M110 226 Q214 196 258 108 Q290 58 322 108 Q368 196 470 226Z', mix(K.hf, K.s3, .4)) + path('M256 116 Q290 56 324 116 L312 108 L302 124 L292 108 L282 126 L270 110Z', mix('#ffffff', K.s3, .15 + .3 * nl));
    s += '<g opacity="' + f(.45) + '" filter="url(#wgiappone_b14)"><g>' + at('translate', '-30 0;30 0;-30 0', 16) + ell(300, 168, 130, 10, mix('#ffffff', K.s3, .4)) + '</g></g>';
    s += path('M-10 200 Q100 172 220 200 T450 196 T650 200 V262 H-10Z', K.hf) + path('M-10 232 Q150 208 300 228 T650 220 V262 H-10Z', K.hn);
    // pagoda
    var px = 540, wt = '';
    for (var i = 0; i < 5; i++) {
      var yb = 226 - i * 30, w = 78 - i * 11;
      s += rect(px - (w - 20) / 2, yb - 26, w - 20, 22, dark) + poly(f(px - w / 2 - 8) + ',' + (yb - 25) + ' ' + f(px + w / 2 + 8) + ',' + (yb - 25) + ' ' + f(px + w / 2 - 4) + ',' + (yb - 36) + ' ' + f(px - w / 2 + 4) + ',' + (yb - 36), mix(dark, '#000', .25)) + path('M' + f(px - w / 2 - 8) + ' ' + (yb - 25) + ' q-6 -2 -9 -8 q6 2 9 4Z', mix(dark, '#000', .25)) + path('M' + f(px + w / 2 + 8) + ' ' + (yb - 25) + ' q6 -2 9 -8 q-6 2 -9 4Z', mix(dark, '#000', .25));
      wt += rect(px - 4, yb - 22, 8, 12, K.win, 1, 'opacity="' + f(.15 + .85 * nl) + '"');
    }
    s += wt + rect(px - 1.6, 226 - 4 * 30 - 62, 3.2, 28, dark) + circ(px, 226 - 4 * 30 - 62, 3, '#E9C46A');
    // torii
    var tx = 150;
    s += rect(tx - 36, 150, 9, 82, red) + rect(tx + 27, 150, 9, 82, red) + path('M' + (tx - 56) + ' 152 Q' + tx + ' 138 ' + (tx + 56) + ' 152 L' + (tx + 54) + ' 162 Q' + tx + ' 150 ' + (tx - 54) + ' 162Z', mix(red, '#000', .25)) + rect(tx - 46, 170, 92, 7, red) + rect(tx - 4, 160, 8, 12, red);
    [[tx - 20, 0], [tx, .6], [tx + 20, 1.2]].forEach(function (l) {
      s += '<g>' + at('rotate', '-5 ' + l[0] + ' 177;5 ' + l[0] + ' 177;-5 ' + l[0] + ' 177', 3.4, 'begin="-' + l[1] + 's"') + rect(l[0] - .6, 177, 1.2, 8, '#222') + circ(l[0], 196, 22, A.rg([[0, '#FF8A4D', .75 * nl], [1, '#FF8A4D', 0]])) + ell(l[0], 193, 6, 8, '#E5484D') + rect(l[0] - 4, 185, 8, 2, '#3a1d1d') + rect(l[0] - 4, 199, 8, 2, '#3a1d1d') + '</g>';
    });
    // ciliegio
    var cc = mix('#F9A8C9', K.hn, .5 * nl);
    s += path('M52 238 C 44 204 60 184 40 142 M48 196 C 62 188 74 170 90 168', 'none', 'stroke="' + mix('#6b4a3a', K.hn, .4) + '" stroke-width="9" stroke-linecap="round"');
    for (var c = 0; c < 22; c++) s += circ(20 + rd() * 110, 100 + rd() * 62, 16 + rd() * 16, rd() > .5 ? cc : mix(cc, '#ffffff', .25), 'opacity="' + f(.75 + rd() * .2) + '"');
    for (var p = 0; p < 26; p++) {
      var x0 = 10 + rd() * 130, y0 = 110 + rd() * 50, d = 6 + rd() * 6, dx = 50 + rd() * 120;
      s += '<g>' + at('translate', f(x0) + ' ' + f(y0) + ';' + f(x0 + dx) + ' 258', d, 'begin="-' + f(rd() * d) + 's"') + '<g>' + at('rotate', '0;360', 2 + rd() * 3) + ell(0, 0, 3, 1.7, mix('#FFC1D8', K.hn, .35 * nl), 'opacity=".95"') + '</g></g>';
    }
    return s;
  } };

  /* ============================================================ CYBERPUNK */
  function fcar(y, dir, dur, dly, col) {
    var x0 = dir > 0 ? -60 : 700, x1 = dir > 0 ? 700 : -60;
    return '<g>' + at('translate', x0 + ' ' + y + ';' + x1 + ' ' + (y + 6), dur, 'begin="-' + dly + 's"') + '<g transform="scale(' + dir + ' 1)">' + rect(-44, -1, 44, 2.6, A.lg([[0, col, 0], [1, col, .85]], { x1: 0, y1: 0, x2: 1, y2: 0 })) + ell(0, 0, 11, 3.6, '#20243a') + ell(2, -2.2, 5, 2.6, col, 'opacity=".9"') + circ(10, 0, 7, A.rg([[0, '#fff', .8], [1, col, 0]])) + '</g></g>';
  }
  W.cyberpunk = { name: 'Cyberpunk', icon: 'mdi-robot-industrial', desc: 'Metropoli al neon sotto la pioggia: insegne che sfarfallano, auto volanti, ologramma', windows: [], draw: function (K, h, B) {
    var nl = K.nt, rd = A.rnd(91);
    var s = rect(0, 0, 640, 260, A.lg([[0, mix(K.s1, '#2a0a4a', .55)], [.6, mix(K.s2, '#8a1d6a', .3 + .25 * nl)], [1, mix(K.s3, '#ff5aa8', .25 + .3 * nl)]]));
    s += H.stars(K, { n: 24, seed: 3, ymax: 90 }) + H.sunmoon(K, B) + H.cloud(0, 60, 1, 'c1', K);
    var far = mix('#2a0a4a', K.s2, .45);
    for (var i = 0; i < 18; i++) {
      var x = i * 38 + rd() * 10, w = 26 + rd() * 22, hh = 80 + rd() * 100;
      s += rect(x, 232 - hh, w, hh, far) + '<line x1="' + f(x + 6) + '" y1="' + f(232 - hh + 8) + '" x2="' + f(x + 6) + '" y2="228" stroke="' + (i % 2 ? '#22D3EE' : '#FF3DA8') + '" stroke-width="2" stroke-dasharray="2 5" opacity="' + f(.15 + .65 * nl) + '"/><line x1="' + f(x + w - 7) + '" y1="' + f(232 - hh + 14) + '" x2="' + f(x + w - 7) + '" y2="228" stroke="#FFD27A" stroke-width="2" stroke-dasharray="2 6" opacity="' + f(.1 + .5 * nl) + '"/>';
    }
    // ologramma
    s += '<g transform="translate(330 70)" opacity="' + f(.35 + .6 * nl) + '"><g>' + at('scale', '1 1;.05 1;-1 1;.05 1;1 1', 6) + poly('0,-34 22,0 0,34 -22,0', 'rgba(34,211,238,.18)', 'stroke="#22D3EE" stroke-width="1.6"') + poly('0,-34 0,34', 'none', 'stroke="#22D3EE" stroke-width="1"') + ell(0, 0, 22, 6, 'none', 'stroke="#FF3DA8" stroke-width="1.2"') + '</g>' + circ(0, 0, 42, A.rg([[0, '#22D3EE', .35], [1, '#22D3EE', 0]])) + '</g>';
    // torri
    var T = [[-6, 70, 150, '#FF3DA8'], [78, 54, 124, '#22D3EE'], [150, 66, 176, '#FF3DA8'], [296, 70, 150, '#22D3EE'], [380, 58, 120, '#FF3DA8'], [452, 70, 170, '#22D3EE'], [540, 66, 134, '#FF3DA8'], [598, 60, 152, '#22D3EE']];
    T.forEach(function (t, i) {
      var top = 238 - t[2], body = mix('#150626', K.s1, .3);
      s += rect(t[0], top, t[1], t[2] + 4, body) + rect(t[0], top, 2.4, t[2], t[3], 0, 'opacity="' + f(.35 + .6 * nl) + '"') + rect(t[0] + t[1] - 2.4, top, 2.4, t[2], t[3], 0, 'opacity="' + f(.2 + .5 * nl) + '"') + rect(t[0] - 1, top - 2, t[1] + 2, 3, t[3], 0, 'opacity="' + f(.4 + .6 * nl) + '"');
      for (var r = 0; r < Math.floor(t[2] / 16); r++) for (var c = 0; c < Math.floor((t[1] - 12) / 11); c++) if (rd() < .22 + .5 * nl) s += rect(t[0] + 7 + c * 11, top + 9 + r * 16, 5, 6, rd() > .5 ? '#FFD27A' : (rd() > .5 ? '#22D3EE' : '#FF7AC8'), 0.8, 'opacity=".85"');
      if (i % 2 === 0) s += '<g class="' + (i % 4 === 0 ? 'fl' : 'pu') + '" style="animation-delay:-' + f(rd() * 3) + 's">' + rect(t[0] + t[1] / 2 - 4, top + 24, 8, 54, t[3], 2, 'opacity="' + f(.3 + .7 * nl) + '"') + rect(t[0] + t[1] / 2 - 4, top + 24, 8, 54, 'none', 2, 'stroke="#fff" stroke-width="1" opacity="' + f(.6 * nl) + '"') + circ(t[0] + t[1] / 2, top + 50, 24, A.rg([[0, t[3], .5 * nl], [1, t[3], 0]])) + '</g>';
      if (i % 3 === 1) s += rect(t[0] + t[1] / 2 - 1, top - 20, 2, 18, '#777') + circA(t[0] + t[1] / 2, top - 21, 2.2, '#ff3b4e', an('opacity', '1;.1;1', 1.3));
    });
    // auto volanti
    s += fcar(52, 1, 9, 1, '#FF3DA8') + fcar(92, -1, 13, 6, '#22D3EE') + fcar(130, 1, 17, 12, '#FFD27A');
    // strada bagnata
    s += rect(0, 238, 640, 24, '#0a0414') + rect(0, 238, 640, 2, '#FF3DA8', 0, 'opacity="' + f(.3 + .5 * nl) + '"');
    [[60, '#FF3DA8'], [190, '#22D3EE'], [330, '#FF3DA8'], [470, '#22D3EE'], [580, '#FF3DA8']].forEach(function (r, i) { s += '<g opacity="' + f(.2 + .5 * nl) + '" filter="url(#wcyberpunk_b8)">' + ell(r[0], 250, 38, 4, r[1], 'class="pu" style="animation-delay:-' + i * .6 + 's"') + '</g>'; });
    [[120, 248, 0], [260, 252, -1], [410, 247, -2], [540, 251, -.5]].forEach(function (r) { s += '<ellipse cx="' + r[0] + '" cy="' + r[1] + '" rx="2" ry=".6" fill="none" stroke="rgba(200,230,255,.7)" stroke-width="1">' + an('rx', '2;18', 1.8, 'begin="' + r[2] + 's"') + an('ry', '.6;4', 1.8, 'begin="' + r[2] + 's"') + an('opacity', '.9;0', 1.8, 'begin="' + r[2] + 's"') + '</ellipse>'; });
    // pioggia
    for (var q = 0; q < 46; q++) {
      var rx = rd() * 700 - 30, d = .8 + rd() * .5;
      s += '<g opacity="' + f(.35 + .3 * rd()) + '">' + at('translate', f(rx) + ' -20;' + f(rx - 50) + ' 270', d, 'begin="-' + f(rd() * d) + 's"') + '<line x1="0" y1="0" x2="-4" y2="13" stroke="#BFE0FF" stroke-width="1.1" stroke-linecap="round"/></g>';
    }
    return s;
  } };

  /* ============================================================ NATALE */
  W.natale = { name: 'Natale', icon: 'mdi-pine-tree-variant', desc: 'Casa innevata con luci colorate, albero, pupazzo di neve e la slitta di Babbo Natale', windows: [{ k: 'camera', x: 398, y: 162, w: 28, h: 20 }, { k: 'cameretta', x: 494, y: 162, w: 28, h: 20 }, { k: 'salotto', x: 398, y: 196, w: 34, h: 22 }, { k: 'cucina', x: 488, y: 196, w: 34, h: 22 }, { k: 'ingresso', x: 447, y: 190, w: 26, h: 36 }], draw: function (K, h, B) {
    var s = sky(K, B, { clouds: 2, stars: 44 }), nl = K.nt;
    var sn1 = mix('#ffffff', K.s3, .3 + .3 * nl), sn2 = mix('#ffffff', K.s2, .38 + .3 * nl), dark = mix(K.hn, '#000', .3), roof = mix(K.hn, '#000', .4);
    s += path('M-10 192 Q90 150 190 180 T380 166 T650 182 V262 H-10Z', sn1) + path('M-10 234 Q120 206 270 224 T650 216 V262 H-10Z', sn2);
    // slitta
    s += '<g>' + at('translate', '-150 70;780 40', 32, 'begin="-10s"') + '<g>' + at('translate', '0 0;0 -8;0 0', 3) + '<g transform="scale(.9)">' +
      path('M-90 6 q8 -14 24 -10 l-4 8z', '#8E5A33') + ell(-56, 0, 12, 6, '#A86D3F') + circ(-44, -6, 5, '#A86D3F') + circ(-40, -10, 1.4, '#222') + path('M-44 -10 l-3 -10 m3 6 l5 -9', 'none', 'stroke="#6B4423" stroke-width="1.6" stroke-linecap="round"') + circA(-39, -5, 1.8, '#ff3b4e', an('opacity', '1;.3;1', .8)) + path('M-30 0 h20', 'none', 'stroke="#c9a06a" stroke-width="1"') +
      ell(-14, 0, 12, 6, '#A86D3F') + circ(-2, -6, 5, '#A86D3F') + path('M-2 -10 l-3 -10 m3 6 l5 -9', 'none', 'stroke="#6B4423" stroke-width="1.6" stroke-linecap="round"') +
      path('M2 4 Q10 -2 18 4 L32 4 Q34 16 22 16 L4 16Z', '#E5484D') + path('M0 16 Q20 22 36 14', 'none', 'stroke="#E9C46A" stroke-width="2.4" stroke-linecap="round"') + ell(12, -6, 7, 8, '#E5484D') + circ(12, -14, 4, '#FBD3B5') + poly('8,-16 12,-24 16,-16', '#E5484D') + rect(20, -4, 12, 8, '#2a8f5b', 2) + '</g></g>' +
      circ(-110, 6, 34, A.rg([[0, '#FFE29A', .5], [1, '#FFE29A', 0]])) + '</g>';
    // alberi
    s += pine(300, 226, 46, dark, 1, '#fff') + pine(336, 228, 34, dark, 2, '#fff') + pine(16, 232, 56, dark, 0, '#fff') + pine(54, 234, 40, dark, 3, '#fff');
    // casa con neve
    s += rect(441, 104, 16, 30, roof) + poly('366,154 460,98 554,154', roof) + rect(380, 150, 160, 76, mix(K.hn, '#5a3a40', .35), 2) + poly('362,157 460,96 558,157 548,157 460,106 372,157', '#fff', 'opacity=".95"') + rect(439, 98, 20, 6, '#fff') + winDark(K, [{ x: 398, y: 162, w: 28, h: 20 }, { x: 494, y: 162, w: 28, h: 20 }, { x: 398, y: 196, w: 34, h: 22 }, { x: 488, y: 196, w: 34, h: 22 }, { x: 447, y: 190, w: 26, h: 36 }]) + poly('447,226 473,226 502,260 418,260', 'rgba(255,255,255,.12)') + smoke(449, 96, K.cloud);
    // luci sul tetto
    var cols = ['#FF4D4D', '#FFD93D', '#4DD2FF', '#7CFF6B'], k = 0;
    for (var t = 0; t <= 1.001; t += 1 / 8) { [[366, 154, 460, 98], [460, 98, 554, 154]].forEach(function (sg, si) { if (si === 1 && t === 0) return; var x = sg[0] + (sg[2] - sg[0]) * t, y = sg[1] + (sg[3] - sg[1]) * t + 3; var c = cols[(k++) % 4]; s += circA(x, y, 3, c, an('opacity', '1;.25;1', 1.6, 'begin="-' + f((k % 4) * .4) + 's"')) + circ(x, y, 9, A.rg([[0, c, .5], [1, c, 0]])); }); }
    // albero di Natale
    var gx = 592, gy = 228;
    s += rect(gx - 4, gy - 10, 8, 12, '#6B4423') + poly(gx + ',' + (gy - 74) + ' ' + (gx - 20) + ',' + (gy - 40) + ' ' + (gx + 20) + ',' + (gy - 40), '#1f7a4d') + poly(gx + ',' + (gy - 58) + ' ' + (gx - 26) + ',' + (gy - 22) + ' ' + (gx + 26) + ',' + (gy - 22), '#26925a') + poly(gx + ',' + (gy - 40) + ' ' + (gx - 32) + ',' + (gy - 8) + ' ' + (gx + 32) + ',' + (gy - 8), '#2fae6a');
    [[-8, -50, '#FF4D4D'], [10, -36, '#FFD93D'], [-16, -22, '#4DD2FF'], [14, -16, '#FF7AC8'], [0, -28, '#FFD93D']].forEach(function (b, i) { s += circA(gx + b[0], gy + b[1], 3.2, b[2], an('opacity', '1;.4;1', 1.8, 'begin="-' + i * .3 + 's"')); });
    s += '<g transform="translate(' + gx + ' ' + (gy - 78) + ')"><g>' + at('scale', '1 1;1.25 1.25;1 1', 1.6) + '<path d="M0 -8 L2.4 -2 L8.4 -2 L3.6 1.8 L5.4 8 L0 4.4 L-5.4 8 L-3.6 1.8 L-8.4 -2 L-2.4 -2Z" fill="#FFE066"/>' + circ(0, 0, 16, A.rg([[0, '#FFE066', .8], [1, '#FFE066', 0]])) + '</g></g>';
    // pupazzo
    var mx = 250, my = 232;
    s += ell(mx, my + 1, 24, 4, 'rgba(0,0,0,.2)') + circ(mx, my - 14, 16, '#fff') + circ(mx, my - 38, 12, '#fff') + circ(mx, my - 56, 9, '#fff') + rect(mx - 9, my - 66, 18, 3, '#222') + rect(mx - 6, my - 78, 12, 13, '#222', 1) + circ(mx - 3, my - 57, 1.2, '#222') + circ(mx + 3, my - 57, 1.2, '#222') + poly((mx) + ',' + (my - 55) + ' ' + (mx + 11) + ',' + (my - 53) + ' ' + mx + ',' + (my - 51), '#FF8A3D') + rect(mx - 10, my - 48, 20, 4, '#E5484D', 2) + '<g>' + at('rotate', '-4 ' + mx + ' ' + (my - 46) + ';6 ' + mx + ' ' + (my - 46) + ';-4 ' + mx + ' ' + (my - 46), 2.4) + rect(mx + 4, my - 48, 4, 14, '#E5484D', 2) + '</g>' + circ(mx, my - 38, 1.5, '#222') + circ(mx, my - 30, 1.5, '#222');
    s += snow(46, 17, '#fff', 262);
    return s;
  } };

  /* ============================================================ OCEANO */
  function fish(col, sc) { return '<g transform="scale(' + (sc || 1) + ')">' + ell(0, 0, 9, 4.4, col) + poly('-8,0 -15,-5 -15,5', col) + circ(5, -1, 1.1, '#111') + path('M-1 -4 Q1 0 -1 4', 'none', 'stroke="rgba(255,255,255,.55)" stroke-width="1.4"') + '</g>'; }
  function school(y, dir, dur, dly, col, n, rdSeed) {
    var rd = A.rnd(rdSeed), s = '';
    for (var i = 0; i < n; i++) s += '<g transform="translate(' + f(i * 15 * -dir + rd() * 8) + ' ' + f((rd() - .5) * 30) + ')">' + '<g>' + at('translate', '0 0;0 ' + f(3 + rd() * 3) + ';0 0', 1.8 + rd(), 'begin="-' + f(rd() * 2) + 's"') + '<g transform="scale(' + dir + ' 1)">' + fish(col, .8 + rd() * .3) + '</g></g></g>';
    var x0 = dir > 0 ? -90 : 740, x1 = dir > 0 ? 740 : -90;
    return '<g>' + at('translate', x0 + ' ' + y + ';' + x1 + ' ' + (y + 12), dur, 'begin="-' + dly + 's"') + s + '</g>';
  }
  function jelly(x, y, sc, col, dly) {
    var tent = '';
    [-8, -3, 3, 8].forEach(function (tx, i) { tent += path('M' + tx + ' 2 q-3 8 0 16 t0 16 t0 12', 'none', 'stroke="' + col + '" stroke-width="2" stroke-linecap="round" opacity=".7"', '') .replace('/>', '>' + an('d', 'M' + tx + ' 2 q-3 8 0 16 t0 16 t0 12;M' + tx + ' 2 q3 8 0 16 t0 16 t0 12;M' + tx + ' 2 q-3 8 0 16 t0 16 t0 12', 2.4, 'begin="-' + i * .4 + 's"') + '</path>'); });
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')"><g>' + at('translate', '0 0;6 -14;0 0', 7, 'begin="-' + dly + 's"') + '<g>' + at('scale', '1 1;1.1 .88;1 1', 2.6, 'begin="-' + dly + 's"') + circ(0, -4, 26, A.rg([[0, col, .4], [1, col, 0]])) + path('M-15 0 A15 13 0 0 1 15 0 Q0 6 -15 0Z', col, 'opacity=".85"') + path('M-9 -4 Q-4 -10 2 -9', 'none', 'stroke="rgba(255,255,255,.6)" stroke-width="1.6" stroke-linecap="round"') + tent + '</g></g></g>';
  }
  W.oceano = { name: 'Oceano', icon: 'mdi-fish', desc: 'Sott\'acqua: banchi di pesci, meduse luminose, balena, sottomarino, alghe e bolle', windows: [], draw: function (K, h, B) {
    var dl = K.dy, nl = K.nt;
    var top = mix('#0A2A5A', '#4CCFE6', dl), mid = mix('#07204A', '#1E88C8', dl), bot = mix('#040B24', '#0A3C6E', dl);
    var s = rect(0, 0, 640, 260, A.lg([[0, top], [.55, mid], [1, bot]]));
    if (dl > .08) {
      var ray = A.lg([[0, '#fff', .55], [1, '#fff', 0]]), rs = '', sx = Math.min(560, Math.max(80, B.sun.x));
      [-120, -50, 20, 90, 160].forEach(function (dx, i) { rs += '<g>' + an('opacity', '.3;.9;.3', 4.5 + i * .7, 'begin="-' + i + 's"') + poly((sx + dx * .3) + ',-10 ' + (sx + dx * .3 + 22) + ',-10 ' + (sx + dx + 70) + ',262 ' + (sx + dx - 10) + ',262', ray) + '</g>'; });
      s += '<g opacity="' + f(dl * .5) + '">' + rs + '</g>';
    }
    if (B.moon.vis) s += circ(B.moon.x, 4, 70, A.rg([[0, '#DDE8FF', .4], [1, '#DDE8FF', 0]]));
    // balena
    s += '<g opacity="' + f(.28 + .1 * dl) + '"><g>' + at('translate', '-220 70;760 56', 64, 'begin="-24s"') + path('M0 0 Q40 -26 110 -12 Q150 -4 170 8 L196 -10 L192 14 L200 30 L172 18 Q140 30 90 24 Q30 26 0 0Z', mix(K.hn, '#0a1a3a', .5)) + circ(30, -4, 1.6, '#fff') + '</g></g>';
    // sabbia + corallo
    s += path('M-10 240 Q100 224 220 240 T450 238 T650 232 V262 H-10Z', mix('#E8D2A6', '#0a1a3a', .55 - .35 * dl)) + path('M-10 252 Q140 240 300 252 T650 246 V262 H-10Z', mix('#CDB68A', '#08122a', .6 - .35 * dl));
    [[60, '#FF7AA8'], [330, '#FF9A5C'], [590, '#B07CFF']].forEach(function (c) {
      var cc = mix(c[1], '#0a1a3a', .45 - .3 * dl);
      s += path('M' + c[0] + ' 244 q-4 -22 -14 -30 M' + c[0] + ' 244 q2 -30 -2 -44 M' + c[0] + ' 244 q8 -20 18 -26 M' + (c[0] - 7) + ' 222 q-8 -6 -10 -14 M' + (c[0] + 6) + ' 214 q10 -4 14 -12', 'none', 'stroke="' + cc + '" stroke-width="7" stroke-linecap="round"');
    });
    // alghe
    [[20, 56, '#2FA66B'], [110, 70, '#3CC47C'], [160, 44, '#2FA66B'], [420, 64, '#3CC47C'], [470, 48, '#2FA66B'], [610, 74, '#3CC47C']].forEach(function (a, i) {
      var c = mix(a[2], '#0a2a3a', .5 - .4 * dl);
      s += '<g transform="translate(' + a[0] + ' 250)"><g>' + at('skewX', '-7;7;-7', 3.4 + i * .4, 'begin="-' + i * .5 + 's"') + path('M0 0 q-9 ' + f(-a[1] / 3) + ' 0 ' + f(-a[1] / 2) + ' q9 ' + f(-a[1] / 3) + ' 0 ' + f(-a[1] / 2), 'none', 'stroke="' + c + '" stroke-width="6" stroke-linecap="round"') + '</g></g>';
    });
    // pesci
    s += school(70, 1, 24, 6, '#FFB347', 7, 3) + school(130, -1, 30, 14, '#4DD2FF', 6, 5) + school(190, 1, 20, 3, '#FF7AC8', 5, 8);
    // sottomarino
    s += '<g>' + at('translate', '-140 176;760 152', 52, 'begin="-30s"') + '<g>' + at('translate', '0 0;0 -4;0 0', 3.6) + ell(0, 0, 36, 13, '#F2B544') + rect(-10, -22, 18, 12, '#E09A24', 3) + rect(-3, -30, 3, 10, '#C9CEDB') + rect(-3, -32, 10, 3, '#C9CEDB') + circ(-16, -1, 5.6, '#1d3a5a') + circ(-16, -1, 3.6, mix('#8FEFFF', '#fff', .2)) + circ(0, -1, 5.6, '#1d3a5a') + circ(0, -1, 3.6, '#8FEFFF') + circ(16, -1, 5.6, '#1d3a5a') + circ(16, -1, 3.6, '#8FEFFF') + circ(0, -1, 26, A.rg([[0, '#8FEFFF', .3 + .3 * nl], [1, '#8FEFFF', 0]])) + '<g transform="translate(-38 0)">' + '<g>' + at('rotate', '0;360', .5) + rect(-1.4, -9, 2.8, 18, '#C9CEDB') + rect(-9, -1.4, 18, 2.8, '#C9CEDB') + '</g></g></g></g>';
    // meduse
    s += jelly(150, 150, 1, mix('#FF7AC8', '#ffffff', .15), 0) + jelly(400, 110, .8, mix('#7FD6FF', '#ffffff', .1), 3) + jelly(560, 170, 1.1, mix('#C084FC', '#ffffff', .1), 5);
    // bolle
    var rd = A.rnd(14);
    for (var b = 0; b < 16; b++) { var bx = rd() * 640, d = 6 + rd() * 5, r = 1.6 + rd() * 3; s += '<circle cx="' + f(bx) + '" cy="270" r="' + f(r) + '" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.65)" stroke-width="1">' + an('cy', '270;-10', d, 'begin="-' + f(rd() * d) + 's"') + an('cx', f(bx) + ';' + f(bx + 12) + ';' + f(bx - 6) + ';' + f(bx), d, 'begin="-' + f(rd() * d) + 's"') + '</circle>'; }
    return s;
  } };
})();


/* ---- effetti.js ---- */
/* ============================================================================
   AURORA GLASS v3 — EFFETTI (meteo e atmosfera) disegnati su canvas.
   Si possono sovrapporre a qualsiasi mondo: pioggia, temporale, neve, nebbia,
   foglie, petali, lucciole, stelle cadenti, fuochi d'artificio, bolle, coriandoli.
   ========================================================================== */
(function (g) {
  var TAU = Math.PI * 2, rnd = Math.random;
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }

  function Fx(canvas, o) {
    o = o || {};
    this.c = canvas; this.x = canvas.getContext('2d');
    this.kind = 'none'; this.P = []; this.w = 1; this.h = 1; this.dpr = 1; this.t = 0; this.last = 0;
    this.k = o.k || 1;                 // moltiplicatore densità
    this.alpha = o.alpha === undefined ? 1 : o.alpha;
    this.running = false; this.onFlash = o.onFlash || null;
    this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.S = {};                       // stato per effetto (timer, fulmini…)
    var self = this;
    this._loop = function (ts) { self.loop(ts); };
  }
  Fx.prototype.resize = function () {
    var r = this.c.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.w = Math.max(1, r.width); this.h = Math.max(1, r.height);
    this.c.width = Math.round(this.w * this.dpr); this.c.height = Math.round(this.h * this.dpr);
    this.x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.init();
  };
  Fx.prototype.set = function (kind) {
    this.kind = kind || 'none';
    this.S = {};
    this.resize();
    if (this.kind === 'none') { this.stop(); this.x.clearRect(0, 0, this.w, this.h); }
    else this.start();
  };
  Fx.prototype.start = function () { if (!this.running) { this.running = true; this.last = 0; requestAnimationFrame(this._loop); } };
  Fx.prototype.stop = function () { this.running = false; };
  Fx.prototype.init = function () { var e = E[this.kind]; this.P = []; if (e && e.init) e.init(this); };
  Fx.prototype.loop = function (ts) {
    if (!this.running) return;
    var e = E[this.kind];
    if (!e || document.hidden) { this.last = 0; requestAnimationFrame(this._loop); return; }
    /* 3.9.1 · al massimo ~60 disegni al secondo: sugli schermi a 120 Hz dei telefoni il doppio non si vede e raddoppia il lavoro */
    if (this.last && ts - this.last < 15) { requestAnimationFrame(this._loop); return; }
    var dt = this.last ? Math.min(.05, (ts - this.last) / 1000) : .016;
    this.last = ts; this.t += dt;
    var x = this.x;
    x.clearRect(0, 0, this.w, this.h);
    x.globalAlpha = this.alpha;
    if (this.reduced) { dt = 0; }
    e.draw(this, dt);
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    requestAnimationFrame(this._loop);
  };
  function area(fx, per) { return Math.max(8, Math.round(fx.w * fx.h / per * fx.k)); }

  /* ---------------------------------------------------------------- pioggia / temporale */
  function rainInit(heavy) {
    return function (fx) {
      var n = area(fx, heavy ? 3200 : 5200);
      for (var i = 0; i < n; i++) fx.P.push({ x: rnd() * (fx.w + 120) - 40, y: rnd() * fx.h, v: 650 + rnd() * 520, l: 10 + rnd() * 14, a: .22 + rnd() * .38 });
      fx.S.sp = []; fx.S.next = 2 + rnd() * 4; fx.S.flash = 0; fx.S.bolt = null; fx.S.boltT = 0;
    };
  }
  function bolt(fx) {
    var pts = [], x = fx.w * (.2 + rnd() * .6), y = 0, ty = fx.h * (.55 + rnd() * .3);
    pts.push([x, y]);
    while (y < ty) { y += 10 + rnd() * 16; x += (rnd() - .5) * 34; pts.push([x, y]); }
    var br = [], k = 1 + Math.floor(rnd() * 2);
    for (var i = 0; i < k; i++) { var s = pts[2 + Math.floor(rnd() * (pts.length - 4))], bx = s[0], by = s[1], seg = [[bx, by]]; for (var j = 0; j < 4; j++) { bx += (rnd() - .3) * 28; by += 8 + rnd() * 12; seg.push([bx, by]); } br.push(seg); }
    return { main: pts, br: br };
  }
  function rainDraw(heavy) {
    return function (fx, dt) {
      var x = fx.x, S = fx.S, wind = -.22;
      if (heavy) { x.fillStyle = 'rgba(8,10,34,.16)'; x.fillRect(0, 0, fx.w, fx.h); }
      x.lineWidth = 1.1; x.lineCap = 'round';
      for (var i = 0; i < fx.P.length; i++) {
        var d = fx.P[i], dy = d.v * dt;
        d.y += dy; d.x += dy * wind;
        if (d.y > fx.h) { if (S.sp.length < 36 && rnd() < .5) S.sp.push({ x: d.x, y: fx.h - 2, t: 0 }); d.y = -d.l; d.x = rnd() * (fx.w + 120) - 20; }
        x.strokeStyle = 'rgba(190,222,255,' + d.a + ')';
        x.beginPath(); x.moveTo(d.x, d.y); x.lineTo(d.x + d.l * wind, d.y + d.l); x.stroke();
      }
      for (var s = S.sp.length - 1; s >= 0; s--) {
        var p = S.sp[s]; p.t += dt * 3.2;
        if (p.t >= 1) { S.sp.splice(s, 1); continue; }
        x.strokeStyle = 'rgba(210,235,255,' + (.5 * (1 - p.t)) + ')';
        x.beginPath(); x.ellipse(p.x, p.y, 2 + p.t * 9, 1 + p.t * 2.4, 0, 0, TAU); x.stroke();
      }
      if (heavy) {
        S.next -= dt;
        if (S.next <= 0) { S.next = 3 + rnd() * 6; S.flash = 1; S.bolt = bolt(fx); S.boltT = .22; }
        if (S.flash > .01) {
          x.fillStyle = 'rgba(214,228,255,' + (S.flash * .42) + ')'; x.fillRect(0, 0, fx.w, fx.h);
          S.flash *= Math.pow(.02, dt * 2.2);
          if (fx.onFlash) fx.onFlash(S.flash);
        } else if (S.flash !== 0) { S.flash = 0; if (fx.onFlash) fx.onFlash(0); }
        if (S.bolt && S.boltT > 0) {
          S.boltT -= dt;
          x.save(); x.shadowColor = '#bcd4ff'; x.shadowBlur = 18; x.strokeStyle = 'rgba(255,255,255,' + Math.min(1, S.boltT * 7) + ')'; x.lineWidth = 2.4; x.lineJoin = 'round';
          function poly(pp) { x.beginPath(); pp.forEach(function (q, i) { i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); x.stroke(); }
          poly(S.bolt.main); x.lineWidth = 1.3; S.bolt.br.forEach(poly); x.restore();
        }
      }
    };
  }

  /* ---------------------------------------------------------------- neve */
  function snowInit(fx) { var n = area(fx, 4800); for (var i = 0; i < n; i++) fx.P.push({ x: rnd() * fx.w, y: rnd() * fx.h, r: 1 + rnd() * 2.6, v: 24 + rnd() * 56, ph: rnd() * TAU, sw: 8 + rnd() * 22 }); }
  function snowDraw(fx, dt) {
    var x = fx.x; x.fillStyle = '#fff';
    fx.P.forEach(function (p) {
      p.y += p.v * dt; p.x += Math.sin(fx.t * .9 + p.ph) * p.sw * dt;
      if (p.y > fx.h + 4) { p.y = -4; p.x = rnd() * fx.w; }
      x.globalAlpha = fx.alpha * (.45 + p.r / 5.2); x.beginPath(); x.arc(p.x, p.y, p.r, 0, TAU); x.fill();
    });
  }

  /* ---------------------------------------------------------------- nebbia */
  function fogInit(fx) { var n = Math.max(5, Math.round(fx.w / 150 * fx.k)); for (var i = 0; i < n; i++) fx.P.push({ x: rnd() * fx.w, y: fx.h * (.2 + rnd() * .8), r: 90 + rnd() * 170, v: (5 + rnd() * 14) * (rnd() > .5 ? 1 : -1), a: .10 + rnd() * .12 }); }
  function fogDraw(fx, dt) {
    var x = fx.x;
    fx.P.forEach(function (p) {
      p.x += p.v * dt; if (p.x > fx.w + p.r) p.x = -p.r; if (p.x < -p.r) p.x = fx.w + p.r;
      var gr = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); gr.addColorStop(0, 'rgba(236,242,255,' + p.a + ')'); gr.addColorStop(1, 'rgba(236,242,255,0)');
      x.fillStyle = gr; x.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    });
  }

  /* ---------------------------------------------------------------- foglie / petali */
  var LEAF = ['#E8742B', '#C8402A', '#F2B544', '#A8461F', '#D9A21B'];
  var PET = ['#FFC1D8', '#F9A8C9', '#FFD6E6', '#F48FB1'];
  function leafInit(petal) {
    return function (fx) {
      var n = area(fx, petal ? 6500 : 8500);
      for (var i = 0; i < n; i++) fx.P.push({ x: rnd() * fx.w, y: rnd() * fx.h, s: petal ? 3 + rnd() * 3 : 5 + rnd() * 5, v: 28 + rnd() * 48, ph: rnd() * TAU, rot: rnd() * TAU, rv: (rnd() - .5) * 4, sw: 20 + rnd() * 34, c: petal ? pick(PET) : pick(LEAF) });
    };
  }
  function leafDraw(petal) {
    return function (fx, dt) {
      var x = fx.x;
      fx.P.forEach(function (p) {
        p.y += p.v * dt; p.x += (Math.sin(fx.t * 1.2 + p.ph) * p.sw + (petal ? 26 : 8)) * dt; p.rot += p.rv * dt;
        if (p.y > fx.h + 12) { p.y = -12; p.x = rnd() * fx.w; }
        if (p.x > fx.w + 12) p.x = -12;
        x.save(); x.translate(p.x, p.y); x.rotate(p.rot); x.fillStyle = p.c; x.beginPath();
        if (petal) { x.ellipse(0, 0, p.s, p.s * .55, 0, 0, TAU); }
        else { x.moveTo(0, -p.s); x.quadraticCurveTo(p.s * .95, -p.s * .2, 0, p.s); x.quadraticCurveTo(-p.s * .95, -p.s * .2, 0, -p.s); }
        x.fill();
        if (!petal) { x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = .8; x.beginPath(); x.moveTo(0, -p.s); x.lineTo(0, p.s); x.stroke(); }
        x.restore();
      });
    };
  }

  /* ---------------------------------------------------------------- lucciole */
  function flyInit(fx) { var n = area(fx, 9000); for (var i = 0; i < n; i++) fx.P.push({ x: rnd() * fx.w, y: rnd() * fx.h, vx: (rnd() - .5) * 30, vy: (rnd() - .5) * 30, ph: rnd() * TAU, r: 4 + rnd() * 7 }); }
  function flyDraw(fx, dt) {
    var x = fx.x; x.globalCompositeOperation = 'lighter';
    fx.P.forEach(function (p) {
      p.vx += (rnd() - .5) * 90 * dt; p.vy += (rnd() - .5) * 90 * dt; p.vx *= .985; p.vy *= .985;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.x < -10) p.x = fx.w + 10; if (p.x > fx.w + 10) p.x = -10; if (p.y < -10) p.y = fx.h + 10; if (p.y > fx.h + 10) p.y = -10;
      var a = .2 + .8 * (.5 + .5 * Math.sin(fx.t * 1.8 + p.ph)), gr = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.6);
      gr.addColorStop(0, 'rgba(255,248,160,' + a + ')'); gr.addColorStop(.3, 'rgba(255,240,120,' + a * .45 + ')'); gr.addColorStop(1, 'rgba(255,240,120,0)');
      x.fillStyle = gr; x.beginPath(); x.arc(p.x, p.y, p.r * 2.6, 0, TAU); x.fill();
      x.fillStyle = 'rgba(255,255,230,' + a + ')'; x.beginPath(); x.arc(p.x, p.y, 1.4, 0, TAU); x.fill();
    });
  }

  /* ---------------------------------------------------------------- stelle cadenti */
  function metInit(fx) { fx.S.next = .4; fx.S.m = []; var n = area(fx, 7000); for (var i = 0; i < n; i++) fx.P.push({ x: rnd() * fx.w, y: rnd() * fx.h * .75, ph: rnd() * TAU, r: .5 + rnd() * 1.2 }); }
  function metDraw(fx, dt) {
    var x = fx.x, S = fx.S;
    fx.P.forEach(function (p) { x.globalAlpha = fx.alpha * (.25 + .6 * Math.abs(Math.sin(fx.t * 1.3 + p.ph))); x.fillStyle = '#fff'; x.beginPath(); x.arc(p.x, p.y, p.r, 0, TAU); x.fill(); });
    x.globalAlpha = fx.alpha;
    S.next -= dt;
    if (S.next <= 0) { S.next = .9 + rnd() * 2.2; S.m.push({ x: fx.w * (.35 + rnd() * .75), y: -10 + rnd() * fx.h * .3, vx: -(520 + rnd() * 320), vy: 280 + rnd() * 200, len: 90 + rnd() * 80, life: 0 }); }
    for (var i = S.m.length - 1; i >= 0; i--) {
      var m = S.m[i]; m.x += m.vx * dt; m.y += m.vy * dt; m.life += dt;
      if (m.life > 1.3 || m.y > fx.h + 20 || m.x < -120) { S.m.splice(i, 1); continue; }
      var sp = Math.hypot(m.vx, m.vy), tx = m.x - m.vx / sp * m.len, ty = m.y - m.vy / sp * m.len, a = Math.min(1, (1.3 - m.life) * 2);
      var gr = x.createLinearGradient(m.x, m.y, tx, ty); gr.addColorStop(0, 'rgba(255,255,255,' + a + ')'); gr.addColorStop(1, 'rgba(160,190,255,0)');
      x.strokeStyle = gr; x.lineWidth = 2.2; x.lineCap = 'round'; x.beginPath(); x.moveTo(m.x, m.y); x.lineTo(tx, ty); x.stroke();
      x.fillStyle = 'rgba(255,255,255,' + a + ')'; x.beginPath(); x.arc(m.x, m.y, 2, 0, TAU); x.fill();
    }
  }

  /* ---------------------------------------------------------------- fuochi d'artificio */
  function fwInit(fx) { fx.S.next = .3; fx.S.r = []; fx.S.s = []; }
  function fwDraw(fx, dt) {
    var x = fx.x, S = fx.S; x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
    S.next -= dt;
    if (S.next <= 0) { S.next = .7 + rnd() * 1.3; S.r.push({ x: fx.w * (.12 + rnd() * .76), y: fx.h + 4, ty: fx.h * (.14 + rnd() * .36), v: fx.h * (.9 + rnd() * .5), h: Math.floor(rnd() * 360) }); }
    for (var i = S.r.length - 1; i >= 0; i--) {
      var r = S.r[i]; r.y -= r.v * dt; r.v *= (1 - .6 * dt);
      x.strokeStyle = 'hsla(' + r.h + ',100%,80%,.9)'; x.lineWidth = 2; x.beginPath(); x.moveTo(r.x, r.y); x.lineTo(r.x, r.y + 12); x.stroke();
      if (r.y <= r.ty || r.v < 24) {
        var n = 46 + Math.floor(rnd() * 30), two = rnd() > .5;
        for (var k = 0; k < n; k++) { var a = TAU * k / n + rnd() * .1, sp = 50 + rnd() * 140 * (two && k % 2 ? .55 : 1); S.s.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, h: two && k % 2 ? (r.h + 160) % 360 : r.h + rnd() * 24 }); }
        S.r.splice(i, 1);
      }
    }
    for (var s = S.s.length - 1; s >= 0; s--) {
      var p = S.s[s], px = p.x, py = p.y; p.vy += 110 * dt; p.vx *= (1 - .9 * dt); p.vy *= (1 - .5 * dt); p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * .75;
      if (p.life <= 0) { S.s.splice(s, 1); continue; }
      x.strokeStyle = 'hsla(' + p.h + ',100%,' + (62 + 20 * p.life) + '%,' + p.life + ')'; x.lineWidth = 1.8 * p.life + .4; x.beginPath(); x.moveTo(px, py); x.lineTo(p.x, p.y); x.stroke();
    }
  }

  /* ---------------------------------------------------------------- bolle */
  function bubInit(fx) { var n = area(fx, 9500); for (var i = 0; i < n; i++) fx.P.push({ x: rnd() * fx.w, y: rnd() * fx.h, r: 3 + rnd() * 9, v: 20 + rnd() * 44, ph: rnd() * TAU, sw: 6 + rnd() * 14 }); }
  function bubDraw(fx, dt) {
    var x = fx.x;
    fx.P.forEach(function (p) {
      p.y -= p.v * dt; p.x += Math.sin(fx.t * 1.4 + p.ph) * p.sw * dt;
      if (p.y < -p.r * 2) { p.y = fx.h + p.r * 2; p.x = rnd() * fx.w; }
      x.fillStyle = 'rgba(255,255,255,.08)'; x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 1.2;
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, TAU); x.fill(); x.stroke();
      x.strokeStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.arc(p.x, p.y, p.r * .62, Math.PI * 1.15, Math.PI * 1.5); x.stroke();
    });
  }

  /* ---------------------------------------------------------------- coriandoli */
  var CONF = ['#FF4D6D', '#FFD93D', '#4DD2FF', '#7CFF6B', '#B07CFF', '#FF9A3D'];
  function confInit(fx) { var n = area(fx, 5200); for (var i = 0; i < n; i++) fx.P.push({ x: rnd() * fx.w, y: rnd() * fx.h, w: 5 + rnd() * 6, h: 3 + rnd() * 4, v: 50 + rnd() * 90, rot: rnd() * TAU, rv: (rnd() - .5) * 6, ph: rnd() * TAU, sw: 14 + rnd() * 26, c: pick(CONF) }); }
  function confDraw(fx, dt) {
    var x = fx.x;
    fx.P.forEach(function (p) {
      p.y += p.v * dt; p.x += Math.sin(fx.t * 1.6 + p.ph) * p.sw * dt; p.rot += p.rv * dt;
      if (p.y > fx.h + 10) { p.y = -10; p.x = rnd() * fx.w; }
      x.save(); x.translate(p.x, p.y); x.rotate(p.rot); x.scale(1, Math.abs(Math.cos(fx.t * 3 + p.ph)) * .9 + .1); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore();
    });
  }

  var E = {
    pioggia:    { name: 'Pioggia',          icon: 'mdi-weather-pouring',         init: rainInit(false), draw: rainDraw(false) },
    temporale:  { name: 'Temporale',        icon: 'mdi-weather-lightning-rainy', init: rainInit(true),  draw: rainDraw(true) },
    neve:       { name: 'Neve',             icon: 'mdi-weather-snowy',           init: snowInit,        draw: snowDraw },
    nebbia:     { name: 'Nebbia',           icon: 'mdi-weather-fog',             init: fogInit,         draw: fogDraw },
    foglie:     { name: 'Foglie d\'autunno', icon: 'mdi-leaf-maple',              init: leafInit(false), draw: leafDraw(false) },
    petali:     { name: 'Petali',           icon: 'mdi-flower-tulip',            init: leafInit(true),  draw: leafDraw(true) },
    lucciole:   { name: 'Lucciole',         icon: 'mdi-shimmer',                 init: flyInit,         draw: flyDraw },
    stelle:     { name: 'Stelle cadenti',   icon: 'mdi-star-shooting',           init: metInit,         draw: metDraw },
    fuochi:     { name: 'Fuochi d\'artificio', icon: 'mdi-firework',             init: fwInit,          draw: fwDraw },
    bolle:      { name: 'Bolle',            icon: 'mdi-chart-bubble',          init: bubInit,         draw: bubDraw },
    coriandoli: { name: 'Coriandoli',       icon: 'mdi-party-popper',            init: confInit,        draw: confDraw }
  };
  g.FX = { Fx: Fx, E: E };
})(window);


/* ---- lingua.js ---- */
/* ============================================================================
   AURORA GLASS v3 — lingue
   Il codice è scritto in italiano: T("frase") restituisce la frase nella lingua
   scelta. {n}, {p}, ... vengono sostituiti con i valori passati: T("{n} luci", { n: 3 }).
   Per aggiungere una lingua basta un altro dizionario come EN.
   ========================================================================== */
(function (g) {
  var EN = {
    /* stanze e luci di esempio */
    "Salotto": "Living room", "Ingresso": "Entrance", "Corridoio": "Hallway", "Cucina": "Kitchen", "Balcone": "Balcony", "Camera": "Bedroom", "Cameretta": "Kids' room",
    "Bagno piccolo": "Small bathroom", "Bagno doccia": "Shower room", "Lavanderia": "Laundry", "Sgabuzzino": "Storage room",
    "Zona giorno": "Living area", "Zona notte": "Sleeping area", "Bagni": "Bathrooms", "Servizi": "Utility", "Stanza": "Room",
    "Porta ingresso": "Front door", "Balcone salotto": "Living room balcony", "Balcone cucina": "Kitchen balcony", "Finestra cameretta": "Kids' room window",
    "Balcone camera": "Bedroom balcony", "Finestra bagno": "Bathroom window", "Finestra lavanderia": "Laundry window", "Serratura": "Lock",
    "Aperta": "Open", "Chiusa": "Closed", "Aperto": "Open", "Chiuso": "Closed", "Sbloccata": "Unlocked", "Bloccata": "Locked",
    /* libreria immagini */
    "Luci": "Lights", "Scene": "Scenes", "Sensori": "Sensors", "Allarme": "Alarm", "Clima": "Climate",
    "Bagno 1": "Bathroom 1", "Doccia": "Shower", "Notte": "Night", "Esco": "Leaving", "Movimento": "Motion", "Porta": "Door", "Finestra": "Window",
    "Cancello": "Gate", "Off": "Off", "Fuori": "Away", "Scattato": "Triggered",
    /* 3.10.0 · tariffa a fasce o prezzo da un sensore */
    "lun-ven 8-19": "Mon-Fri 8-19", "lun-ven 7-8 e 19-23, sabato 7-23": "Mon-Fri 7-8 and 19-23, Saturday 7-23", "lun-sab 23-7, domenica e festivi": "Mon-Sat 23-7, Sundays and holidays",
    "lun-ven 19-8, sabato, domenica e festivi": "Mon-Fri 19-8, Saturdays, Sundays and holidays",
    "Fino alle {t}": "Until {t}", "Fino a domani alle {t}": "Until tomorrow at {t}", "Fino a {d} alle {t}": "Until {d} at {t}", "{u}, poi {f} a {p}": "{u}, then {f} at {p}",
    "Adesso {f}: {p}": "Now {f}: {p}", "Adesso {p}": "Now {p}", "in corso": "now", "Prezzo non disponibile": "Price not available", "Prezzo letto da {n}": "Price read from {n}",
    "{n} non risponde: aspetto il prossimo prezzo": "{n} is not responding: waiting for its next price", "Prezzo dell'energia (esempio)": "Energy price (example)",
    "Consumi per fascia": "Usage by time band", "Mese": "Month", "Anno": "Year",
    "Per dividere i consumi per fascia serve il contatore dei kWh della casa (Stanze e dispositivi → Energia): Home Assistant ne registra una lettura ogni ora.": "Splitting your usage by time band needs the home's kWh meter (Rooms and devices → Energy): Home Assistant records a reading every hour.",
    "La tariffa (unica, a fasce F1, F2 e F3 o da un sensore) si imposta nella pagina Energia, toccando il prezzo.": "The tariff (single rate, F1, F2 and F3 time bands or from a sensor) is set on the Energy page, by tapping the price.",
    "Tipo di tariffa": "Type of tariff", "Tariffa unica": "Single rate", "un prezzo solo": "one price", "Due fasce": "Two bands", "F1 e F23": "F1 and F23", "Tre fasce": "Three bands", "F1, F2 e F3": "F1, F2 and F3",
    "Da un sensore": "From a sensor", "prezzo variabile": "variable price", "Ho una tariffa a fasce o variabile": "I have a time-of-use or variable rate",
    "Prezzo di un kWh in {f}": "Price of a kWh in {f}",
    "Scrivi quanto ti costa in tutto un kWh in ogni fascia: il prezzo dell'energia in bolletta più trasporto, oneri e imposte. Le ore delle fasce le fissa l'ARERA e sono uguali per tutti i contratti.": "Enter what a kWh costs you all-in for each band: the energy price on your bill plus transport, charges and taxes. F1, F2 and F3 are the Italian time bands: the regulator (ARERA) sets their hours, the same for every contract.",
    "Scegli il sensore che dice quanto costa un kWh adesso: i costi lo seguono ora per ora.": "Choose the sensor that tells what a kWh costs right now: costs follow it hour by hour.",
    "Non trovo sensori con un prezzo al kWh. Servono in €/kWh, centesimi/kWh o €/MWh, come quelli delle integrazioni con i prezzi dell'energia.": "I can't find any sensor with a price per kWh. It needs to be in €/kWh, cents/kWh or €/MWh, like those of the energy price integrations.",
    "Per le ore passate vale il prezzo registrato da Home Assistant. Dove non c'è, il costo è una stima (≈) con il prezzo di adesso.": "Past hours use the price recorded by Home Assistant. Where there is none, the cost is an estimate (≈) at the current price.",
    "Scegli il sensore del prezzo": "Choose the price sensor", "Scrivi un prezzo per ogni fascia, tra {a} e {b}": "Enter a price for every band, between {a} and {b}",
    "Tariffa salvata in Home Assistant": "Tariff saved in Home Assistant", "Viene salvata in Home Assistant: vale su tutti i tuoi dispositivi.": "It is saved in Home Assistant: it applies on all your devices.",
    "Resta salvata su questo dispositivo.": "It stays saved on this device.",
    "La tariffa è salvata in Home Assistant: per cambiarla serve un utente amministratore.": "The tariff is saved in Home Assistant: changing it needs an administrator.",
    "La tariffa è scritta nella configurazione della scheda: si cambia lì.": "The tariff is written in the card configuration: change it there.",
    /* 3.10.0 · più sensori di umidità per zona */
    "sensori in %, anche più di uno per zona": "sensors in %, more than one per zone is fine", "Vicino casa": "Near the house", "In fondo": "Far end",
    /* 3.10.0 · rilevatori di fumo, gas e monossido */
    "Fumo": "Smoke", "Gas": "Gas", "Monossido": "Carbon monoxide", "Fumo e gas": "Smoke and gas", "Simula fumo": "Simulate smoke", "Ho visto": "Got it", "ok": "ok",
    "Nessun fumo": "No smoke", "Nessuna fuga di gas": "No gas leak", "Nessun monossido": "No carbon monoxide",
    "Fumo rilevato": "Smoke detected", "Gas rilevato": "Gas detected", "Monossido rilevato": "Carbon monoxide detected", "Allarme fumo e gas": "Smoke and gas alarm",
    "Controlla subito. Se c'è un incendio, esci e chiama i soccorsi.": "Check right away. If there is a fire, get out and call the emergency services.",
    "Non accendere luci né fiamme: apri le finestre, esci e chiama i soccorsi.": "Don't switch lights on or light a flame: open the windows, get out and call the emergency services.",
    "Esci subito all'aria aperta e chiama i soccorsi: il monossido non si vede e non ha odore.": "Get out into fresh air now and call the emergency services: you can't see or smell carbon monoxide.",
    "Controlla subito. In caso di pericolo esci e chiama i soccorsi.": "Check right away. If you are in danger, get out and call the emergency services.",
    "poi non ha più risposto": "then it stopped responding", "Il rilevatore non risponde: controllalo": "The detector is not responding: check it", "Nessun rilevatore risponde: controllali": "No detector is responding: check them",
    "in allarme": "triggered",
    "Nessun allarme": "No alarm", "{n} rilevatore non risponde": "{n} detector not responding", "{n} rilevatori non rispondono": "{n} detectors not responding",
    "rilevatori di fumo, gas e monossido: se uno scatta, la plancia avvisa in ogni pagina": "smoke, gas and carbon monoxide detectors: if one goes off, every page of the dashboard warns you",
    "{n} rilevatore di fumo o gas": "{n} smoke or gas detector", "{n} rilevatori di fumo o gas": "{n} smoke or gas detectors",
    "I rilevatori di fumo, gas e monossido si scelgono nella scheda Stanze, dentro la loro stanza.": "Smoke, gas and carbon monoxide detectors are chosen in the Rooms tab, inside their room.",
    "Sensori senza tipo": "Sensors without a type", "Non dicono a Home Assistant che cosa sono (capita con quelli fatti con ESP32). Se uno è il tuo, sceglilo lo stesso.": "They don't tell Home Assistant what they are (it happens with home-made ESP32 ones). If one of them is yours, pick it anyway.",
    /* scene */
    "Buongiorno": "Good morning", "Cucina, corridoio, bagno": "Kitchen, hallway, bathroom", "Buongiorno! Cucina, corridoio e bagno accesi.": "Good morning! Kitchen, hallway and bathroom are on.",
    "Cinema": "Cinema", "Solo il salotto": "Living room only", "Scena Cinema: solo il salotto resta acceso.": "Cinema scene: only the living room stays on.",
    "Cena": "Dinner", "Cucina e salotto": "Kitchen and living room", "Scena Cena: cucina e salotto accesi.": "Dinner scene: kitchen and living room are on.",
    "Buonanotte": "Good night", "Spegne tutto · allarme notte": "All off · night alarm", "Buonanotte! Luci spente, allarme in modalità notte.": "Good night! Lights off, alarm in night mode.",
    "Esco di casa": "Leaving home", "Spegne tutto · allarme fuori": "All off · away alarm", "Casa chiusa: luci spente, allarme inserito.": "House locked up: lights off, alarm armed.",
    "Spegne tutte le luci": "Turns all lights off", "Luci spente.": "Lights off.", "Scena {n}: luci impostate.": "{n} scene: lights set.", "Scena {n} avviata.": "{n} scene started.",
    "Scena {n}": "{n} scene", "Scena {n}: invio i comandi…": "{n} scene: sending commands…",
    "{n} luce non ha risposto": "{n} light did not respond", "{n} luci non hanno risposto": "{n} lights did not respond", "luci come previsto": "lights as expected",
    "{n} non raggiungibile": "{n} unreachable", "{n} non raggiungibili": "{n} unreachable",
    /* allarme */
    "Disattivato": "Disarmed", "Casa libera. Scegli una modalità per armare l'allarme.": "Nobody is watching. Pick a mode to arm the alarm.",
    "Allarme off": "Alarm off", "Armato · Notte": "Armed · Night", "Porte e finestre sorvegliate. Il movimento interno viene ignorato.": "Doors and windows are watched. Indoor motion is ignored.",
    "Allarme notte": "Night alarm", "Armato · Fuori casa": "Armed · Away", "Tutta la casa è sorvegliata, compreso il movimento interno.": "The whole house is watched, indoor motion included.",
    "Allarme fuori casa": "Away alarm", "Si sta armando…": "Arming…", "L'allarme si inserirà tra pochi secondi.": "The alarm will arm in a few seconds.",
    "Allarme in inserimento": "Alarm arming", "ALLARME ATTIVO": "ALARM TRIGGERED", "L'allarme è scattato. Controlla le telecamere.": "The alarm went off. Check the cameras.",
    "allarme: serve il codice": "alarm: code needed", "allarme non trovato": "alarm not found", "Centrale allarme non trovata": "Alarm panel not found",
    "Allarme: la centrale non ha eseguito il comando (codice errato o non disponibile)": "Alarm: the panel did not carry out the command (wrong code or unavailable)",
    "Serve il codice per: {m}": "Code needed for: {m}", "Invio: {m}…": "Sending: {m}…", "Allarme attivo!": "Alarm triggered!",
    /* luci e sensori */
    "Non riuscito: {e}": "Failed: {e}", "errore di Home Assistant": "Home Assistant error",
    "Movimento {n}": "Motion {n}", "Luce {n}": "Light {n}", "Spenta": "Off", "Accesa": "On", "Accesa · {p}%": "On · {p}%",
    "{n}: dispositivo non disponibile": "{n}: device unavailable", "{n}: non risponde, non so se il comando è arrivato": "{n}: not responding, the command may not have arrived",
    "{n}: il comando non ha avuto effetto": "{n}: the command had no effect",
    "Nessun movimento": "No motion", "Non disponibile": "Unavailable", "Movimento!": "Motion!", "Movimento: {n}": "Motion: {n}", "Casa tranquilla": "All quiet at home",
    "{n} luce accesa": "{n} light on", "{n} luci accese": "{n} lights on", "Nessuna luce accesa": "No lights on", "Tutte le luci spente": "All lights off",
    "{n} non risponde": "{n} not responding", "{n} non rispondono": "{n} not responding",
    "{n} sensore offline": "{n} sensor offline", "{n} sensori offline": "{n} sensors offline", "Nessuna aperta": "None open", "Tutto chiuso": "All closed",
    "{n} apertura attiva": "{n} opening open", "{n} aperture attive": "{n} openings open",
    "adesso": "just now", "{n} s fa": "{n} s ago", "{n} min fa": "{n} min ago", "{n} h fa": "{n} h ago", "{n} g fa": "{n} d ago", "mai": "never",
    "Luci accese": "Lights on", "Tocca una luce per spegnerla": "Tap a light to turn it off", "Tutte le luci sono spente": "All lights are off", "Spegni tutte": "Turn all off", "Spegni {n}": "Turn off {n}", "{n}: spenta": "{n}: off",
    "Allarme: {s}": "Alarm: {s}", "Sensori di movimento": "Motion sensors", "Nessun movimento adesso": "No motion right now", "Movimento in {n} stanza": "Motion in {n} room", "Movimento in {n} stanze": "Motion in {n} rooms",
    "Movimento adesso": "Motion right now", "Ultimo movimento {t}": "Last motion {t}", "Apri Sicurezza": "Open Security", "Nessun movimento registrato": "No motion recorded yet", "Ultimo movimento: {n}": "Last motion: {n}",
    "Nessuna luce trovata: controlla le entità nella configurazione": "No lights found: check the entities in the configuration",
    "Spengo {n} luci…": "Turning off {n} lights…", "{n} luce è ancora accesa": "{n} light is still on", "{n} luci sono ancora accese": "{n} lights are still on",
    "{n} luce non risponde: non so se sia spenta": "{n} light is not responding: it may still be on", "{n} luci non rispondono: non so se siano spente": "{n} lights are not responding: they may still be on",
    "n.d.": "n/a", "Sensore di temperatura non disponibile": "Temperature sensor unavailable", "Sensori di movimento offline": "Motion sensors offline",
    "Nessun sensore di movimento risponde": "No motion sensor is responding", "Nessun movimento recente": "No recent motion",
    /* mondo, ora, effetti */
    "Mondo: {n}": "World: {n}", "Buon pomeriggio": "Good afternoon", "Buonasera": "Good evening", "Ora reale ripristinata": "Real time restored",
    "Nessuno": "None", "Meteo reale": "Real weather", "Gli effetti seguono il meteo reale": "Effects now follow the real weather",
    "Pioggia, neve, temporale e nebbia seguono il meteo di Home Assistant": "Rain, snow, storms and fog follow the Home Assistant weather",
    "Scegli un'entità meteo per seguire il meteo reale": "Pick a weather entity to follow the real weather", "Il mondo cambierà ogni 30 secondi": "The world will change every 30 seconds",
    "Casetta": "Little house", "Sole, luna, nuvole e la tua casetta con le finestre che si accendono": "Sun, moon, clouds and your little house with windows that light up",
    "Città": "City", "Grattacieli con finestre che si accendono, auto, aereo e insegne al neon": "Skyscrapers with windows that light up, cars, a plane and neon signs",
    "Montagna": "Mountains", "Cime innevate, funivia, baita, aurora boreale e neve che cade": "Snowy peaks, cable car, chalet, northern lights and falling snow",
    "Mare e faro": "Sea and lighthouse", "Onde che scorrono, barca a vela, gabbiani, delfino e un faro che gira": "Rolling waves, a sailing boat, seagulls, a dolphin and a turning lighthouse",
    "Foresta magica": "Magic forest", "Raggi di sole di giorno, lucciole, funghi luminosi e un gufo di notte": "Sunbeams by day, fireflies, glowing mushrooms and an owl at night",
    "Spazio": "Space", "Nebulose, pianeta con anelli, astronauta che fluttua, stelle cadenti, satellite e UFO": "Nebulae, a ringed planet, a floating astronaut, shooting stars, a satellite and a UFO",
    "Giappone": "Japan", "Monte Fuji, torii, pagoda, ciliegio con petali che cadono e lanterne": "Mount Fuji, torii, a pagoda, a cherry tree with falling petals and lanterns",
    "Cyberpunk": "Cyberpunk", "Metropoli al neon sotto la pioggia: insegne che sfarfallano, auto volanti, ologramma": "Neon city in the rain: flickering signs, flying cars, a hologram",
    "Natale": "Christmas", "Casa innevata con luci colorate, albero, pupazzo di neve e la slitta di Babbo Natale": "Snowy house with coloured lights, a tree, a snowman and Santa's sleigh",
    "Oceano": "Ocean", "Sott'acqua: banchi di pesci, meduse luminose, balena, sottomarino, alghe e bolle": "Underwater: schools of fish, glowing jellyfish, a whale, a submarine, seaweed and bubbles",
    "Pioggia": "Rain", "Temporale": "Thunderstorm", "Neve": "Snow", "Nebbia": "Fog", "Foglie d'autunno": "Autumn leaves", "Petali": "Petals", "Lucciole": "Fireflies",
    "Stelle cadenti": "Shooting stars", "Fuochi d'artificio": "Fireworks", "Bolle": "Bubbles", "Coriandoli": "Confetti",
    /* editor immagini */
    "Immagine troppo grande: non riesco a salvarla": "Image too large: it can't be saved",
    "Modifica immagine": "Edit image", "Un'immagine da spento (PNG) e una da acceso (meglio una GIF animata)": "One image for off (PNG) and one for on (an animated GIF works best)",
    "L'immagine mostrata per questo stato": "The image shown for this state", "Clic o trascina un file": "Click or drop a file", "Spento": "Off", "Acceso": "On", "Immagine": "Image",
    "Scegli un file immagine (PNG, JPG, GIF, WebP)": "Choose an image file (PNG, JPG, GIF, WebP)", "File troppo pesante (massimo 3 MB)": "File too large (3 MB max)",
    "Immagine aggiornata": "Image updated", "Immagine «{n}» applicata": "Image “{n}” applied", "Immagine originale ripristinata": "Original image restored",
    /* telecamere */
    "oggi": "today", "Ultimo movimento {t}": "Last motion {t}", "Immagine caricata alle {t}": "Image loaded at {t}", "Telecamera offline": "Camera offline",
    "HA non la raggiunge in questo momento": "Home Assistant can't reach it right now", "Anteprima non disponibile": "Preview unavailable", "tocca per aprire la telecamera": "tap to open the camera",
    "Diretta non disponibile": "Live view unavailable", "Stop": "Stop", "Diretta": "Live", "Aggiorna anteprima": "Refresh preview", "Apri": "Open",
    /* clima */
    "Auto": "Auto", "Freddo": "Cool", "Deumidifica": "Dry", "Ventola": "Fan", "Caldo": "Heat", "Raffrescamento": "Cooling", "Riscaldamento": "Heating",
    "Deumidificazione": "Drying", "Solo ventola": "Fan only", "Automatico": "Automatic", "Aria salone": "Air conditioner", "in pausa": "idle", "In casa {t} °C": "Indoors {t} °C",
    "Il climatizzatore non risponde: controlla la sua integrazione in Home Assistant.": "The air conditioner is not responding: check its integration in Home Assistant.",
    "Acceso ma in pausa: in casa ci sono {c}° e hai impostato {t}°. Abbassa la temperatura per far partire il raffrescamento.": "On but idle: it is {c}° indoors and you set {t}°. Lower the temperature to start cooling.",
    "Acceso ma in pausa: in casa ci sono {c}° e hai impostato {t}°. Alza la temperatura per far partire il riscaldamento.": "On but idle: it is {c}° indoors and you set {t}°. Raise the temperature to start heating.",
    "Clima: {m}": "Climate: {m}", "a {t}° (in casa {c}°)": "at {t}° (indoors {c}°)", "Clima: comando «{m}» a {t}° inviato": "Climate: “{m}” at {t}° sent",
    "Clima: comando «{m}» inviato": "Climate: “{m}” sent", "Climatizzatore non raggiungibile: nessun comando inviato": "Air conditioner unreachable: no command sent",
    /* energia */
    "in tempo reale": "live", "aggiornata ora": "updated just now", "aggiornata {n} s fa": "updated {n} s ago",
    "Lavatrice": "Washing machine", "Asciugatrice": "Dryer", "Lavastoviglie": "Dishwasher", "Forno": "Oven", "Multipresa": "Power strip", "Frigorifero": "Fridge",
    "Dato non disponibile": "Data unavailable", "Solo consumo di fondo": "Baseline only", "Consumo basso": "Low usage", "Consumo nella norma": "Normal usage",
    "Consumo alto": "High usage", "Attenzione: vicino al limite": "Warning: close to the limit",
    "Misura generale della casa · limite di avviso {l}": "Whole-house meter · warning limit {l}", "Tocca per cambiare la tariffa": "Tap to change the tariff",
    "Costa adesso": "Costs now", "Fondo": "Baseline", "Media 3 h": "3 h average", "Tensione": "Voltage",
    "Tariffa {p}": "Tariff {p}", "Tariffa non impostata": "Tariff not set", "Tariffa di esempio {p}": "Example tariff {p}",
    "Salvata in Home Assistant · ogni costo è kWh × tariffa": "Saved in Home Assistant · every cost is kWh × tariff",
    "Salvata su questo dispositivo · ogni costo è kWh × tariffa": "Saved on this device · every cost is kWh × tariff",
    "I costi arrivano dai tuoi sensori (≈ {p}). Imposta la tariffa della bolletta per i costi reali": "Costs come from your sensors (≈ {p}). Set the tariff from your bill for real costs",
    "Imposta il prezzo della tua bolletta per vedere i costi reali": "Set the price from your bill to see real costs", "Modifica": "Edit", "Imposta": "Set",
    "Oggi": "Today", "Ieri": "Yesterday", "Questo mese": "This month", "Stima fine mese ≈ {n} kWh": "End of month estimate ≈ {n} kWh", "Mese scorso": "Last month", "Quest'anno": "This year",
    "Altro (luci, standby…)": "Other (lights, standby…)", "Nessun elettrodomestico acceso": "No appliance running", "{n} kWh oggi": "{n} kWh today",
    "Costo reale:": "Real cost:", "Usa questo": "Use this", "I sensori che avevi già calcolano i costi a circa": "Your existing sensors work out costs at about",
    "Anteprima: la tariffa resta salvata solo in questo browser.": "Preview: the tariff is saved in this browser only.",
    "Viene salvata in Home Assistant ({id}): vale su tutti i tuoi dispositivi.": "It is saved in Home Assistant ({id}): it applies on all your devices.",
    "Al primo salvataggio creo in Home Assistant l'helper {id} (serve un utente amministratore); altrimenti resta su questo dispositivo.": "The first time you save, the helper {id} is created in Home Assistant (an administrator account is needed); otherwise it stays on this device.",
    "Inserisci un prezzo tra {a} e {b}": "Enter a price between {a} and {b}", "Tariffa salvata: {p}": "Tariff saved: {p}", "Tariffa salvata su questo dispositivo": "Tariff saved on this device",
    "Tariffa salvata in Home Assistant: {p}": "Tariff saved in Home Assistant: {p}", "serve un utente amministratore per salvarla in HA": "an administrator account is needed to save it in HA",
    "non sono riuscito a scriverla in HA": "it couldn't be written to HA", "Picco": "Peak", "alle": "at", "Media": "Average", "Linea tratteggiata = consumo di fondo": "Dashed line = baseline usage",
    "Costo giornaliero": "Daily cost", "Consumo giornaliero": "Daily usage", "Storico non disponibile": "History unavailable", "Totale": "Total", "Media al giorno": "Daily average",
    "Calcolato con {p}": "Worked out at {p}", "Aurora Glass · collegata a Home Assistant": "Aurora Glass · connected to Home Assistant",
    /* testi fissi della pagina */
    "Stile": "Style", "Cambia tema chiaro/scuro": "Switch light/dark theme", "Modalità modifica: tocca un pulsante per cambiargli immagine o GIF": "Edit mode: tap a button to change its image or GIF",
    "Fine": "Done", "Tocca scene e luci": "Tap scenes and lights", "Cambia mondo, effetti e ora": "Change world, effects and time", "Modifica le immagini": "Edit the images",
    "Simula intrusione": "Simulate intrusion", "Casa": "Home", "Lunedì 12 ottobre": "Monday 12 October", "Buonasera, Alex": "Good evening, Alex", "Esterno": "Outside",
    "Apri i consumi": "Open energy", "Consumo": "Power", "Aggiornamento in tempo reale": "Live updates", "Scene rapide": "Quick scenes", "un tocco, tutta la casa": "one tap, the whole house",
    "Luci e stanze": "Lights and rooms", "tocca l'immagine per accendere": "tap the image to switch on", "tocca per accendere, tieni premuto per la luminosità": "tap to switch on, hold for brightness", "In casa 23 °C": "Indoors 23 °C", "Temperatura desiderata": "Target temperature",
    "Abbassa": "Lower", "Alza": "Raise", "Modalità": "Mode", "Alette verticali": "Vertical vanes", "Alette orizzontali": "Horizontal vanes", "Preset": "Preset",
    "Sicurezza": "Security", "ALLARME — movimento rilevato in Ingresso": "ALARM — motion detected at the Entrance", "Disattiva": "Disarm", "Centrale allarme": "Alarm panel",
    "Casa libera.": "Nobody is watching.", "Modalità allarme": "Alarm mode", "Fuori casa": "Away", "Porte, finestre e cancello": "Doors, windows and gate", "LIVE": "LIVE",
    "Giardino": "Garden", "Energia": "Energy", "Potenza adesso": "Power now", "Misura generale della casa": "Whole-house meter", "Andamento": "Trend", "Periodo": "Period",
    "3 ore": "3 hours", "24 ore": "24 hours", "7 giorni": "7 days", "Imposta la tariffa dell'energia": "Set the energy tariff", "Tariffa": "Tariff", "ultimi 14 giorni": "last 14 days",
    "Unità": "Unit", "kWh": "kWh", "Elettrodomestici": "Appliances", "consumo adesso e oggi": "power now and today",
    "Aurora Glass · anteprima: non riflette dati reali di un impianto.": "Aurora Glass · preview: not real data from a home.",
    "Navigazione": "Navigation", "Spegni tutto": "All off", "Personalizza lo stile": "Customise the style", "Chiudi": "Close", "Mondo": "World",
    "10 paesaggi animati, tutti con alba, giorno, tramonto e notte": "10 animated landscapes, each with dawn, day, sunset and night",
    "Ora del giorno": "Time of day", "simula cielo e colori": "preview sky and colours", "Simula l'ora del giorno": "Preview the time of day", "Usa l'ora reale": "Use the real time",
    "Meteo ed effetti": "Weather and effects", "si sovrappongono a qualsiasi mondo": "they play over any world", "Anche sullo sfondo della pagina": "On the page background too",
    "Particelle dietro a tutte le card": "Particles behind all the cards", "Effetto su tutta la pagina": "Effect on the whole page", "Sorpresa": "Surprise",
    "Cambia mondo ogni 30 secondi": "Change world every 30 seconds", "Una playlist di paesaggi": "A playlist of landscapes", "Cambia mondo automaticamente": "Change world automatically",
    "Pulsanti": "Buttons", "Immagini e GIF": "Images and GIFs", "Compatti": "Compact", "Modifica le immagini dei pulsanti": "Edit the button images", "Ripristina tutto": "Reset everything",
    "Libreria": "Library", "Puoi anche trascinare un file (PNG, JPG, GIF animata, WebP) sopra un riquadro. Le immagini scelte restano salvate in questo browser.": "You can also drop a file (PNG, JPG, animated GIF, WebP) onto a box. The images you pick are saved in this browser.",
    "Ripristina originale": "Restore original", "Fatto": "Done", "Inserisci il codice": "Enter the code", "Codice allarme": "Alarm code", "Annulla": "Cancel", "Conferma": "Confirm",
    "Costo dell'energia": "Energy cost", "Quanto paghi un kWh in bolletta": "What you pay per kWh on your bill", "Diminuisci": "Decrease", "Prezzo in euro per kWh": "Price per kWh",
    "€ / kWh": "€ / kWh", "Aumenta": "Increase", "Non lo so: calcolalo dalla bolletta": "Not sure? Work it out from your bill", "Totale da pagare": "Total to pay", "es. 84,50": "e.g. 84.50",
    "kWh consumati": "kWh used", "es. 210": "e.g. 210",
    "Dividere il totale per i kWh include anche quota fissa, trasporto e imposte: è il costo reale di ogni kWh che consumi.": "Dividing the total by the kWh also includes standing charges, delivery and taxes: it is the real cost of every kWh you use.",
    "Salva tariffa": "Save tariff",
    /* clima: più climatizzatori, comandi a infrarossi */
    "Climatizzatori": "Air conditioners", "infrarossi": "infrared", "{n} climatizzatori": "{n} air conditioners", "Ultimo comando: {m}": "Last command: {m}",
    "ultimo comando": "last command", "{n}: {t} °C": "{n}: {t} °C",
    "Comandato a infrarossi: Home Assistant ricorda l'ultimo comando inviato, ma non sa se il climatizzatore è davvero acceso. Se lo spegni col telecomando, qui lo stato resta quello di prima.": "Infrared-controlled: Home Assistant remembers the last command it sent, but can't tell whether the unit is really on. If you turn it off with the remote, the state here stays as it was.",
    /* stanze e dispositivi */
    "Stanze e dispositivi": "Rooms and devices", "Cosa mostra la plancia: vale su tutti i tablet e i telefoni": "What the dashboard shows: applies to every tablet and phone",
    "stanze, luci, sensori, clima ed energia": "rooms, lights, sensors, climate and energy", "Sezioni": "Sections", "Salva": "Save", "Scegli": "Choose",
    "Cerca per nome, stanza o entità": "Search by name, room or entity", "Stanze": "Rooms", "Porte e finestre": "Doors and windows", "Temperatura": "Temperature",
    "anche i relè e le prese che accendono una lampada": "relays and plugs that switch a lamp count too", "anche le serrature": "locks too",
    "non trovata": "not found", "non disponibile": "unavailable", "acceso": "on", "spento": "off", "aperta": "open", "chiusa": "closed", "bloccata": "locked",
    "sbloccata": "unlocked", "disattivato": "disarmed", "pronta": "idle",
    "Sembra un elettrodomestico o una presa, non una luce": "Looks like an appliance or a plug, not a light", "Togli {n}": "Remove {n}", "Aggiungi": "Add",
    "questa parte della plancia non compare": "this part of the dashboard is hidden", "Cambia": "Change", "Togli": "Remove",
    "infrarossi: stato presunto": "infrared: assumed state", "si apre con questo": "shown first", "Sposta su": "Move up", "Sposta giù": "Move down",
    "Nessuno: questa parte della plancia non compare": "None: this part of the dashboard is hidden", "{n} luce": "{n} light", "{n} luci": "{n} lights",
    "{n} sensore di movimento": "{n} motion sensor", "{n} sensori di movimento": "{n} motion sensors", "{n} porta o finestra": "{n} door or window",
    "{n} porte e finestre": "{n} doors and windows", "temperatura": "temperature",
    "Tocca una stanza per cambiare nome, immagine, luci e sensori. L'ordine qui è l'ordine nella plancia.": "Tap a room to change its name, image, lights and sensors. The order here is the order on the dashboard.",
    "Senza nome": "Untitled", "da controllare": "check this", "Elimina la stanza": "Delete the room", "Nome": "Name", "area di Home Assistant: {n}": "Home Assistant area: {n}",
    "{n}: sembrano elettrodomestici o prese, non luci. Se è così toglili con la ×: compariranno tra gli elettrodomestici se aggiungi il loro sensore di potenza in Energia.": "{n}: these look like appliances or plugs, not lights. If so, remove them with the ×: they'll show up as appliances once you add their power sensor under Energy.",
    "Aggiungi una stanza": "Add a room", "Con due o più climatizzatori nella plancia compare una riga per passare dall'uno all'altro.": "With two or more air conditioners the dashboard shows a row to switch between them.",
    "Aggiungi un climatizzatore": "Add an air conditioner",
    "Quelli a infrarossi (SwitchBot, Broadlink…) non dicono a Home Assistant se sono accesi: la plancia mostra l’ultimo comando inviato. Se lo stesso climatizzatore ha anche un’integrazione vera (Panasonic, Daikin, LG…), scegli quella.": "Infrared ones (SwitchBot, Broadlink…) don't tell Home Assistant whether they're on: the dashboard shows the last command sent. If the same unit also has a proper integration (Panasonic, Daikin, LG…), pick that one.",
    "Potenza di tutta la casa": "Whole-house power", "in W, attiva la vista Energia": "in W, turns on the Energy view", "Contatore di tutta la casa": "Whole-house meter",
    "in kWh, per oggi, mese, anno e storico": "in kWh, for today, month, year and history", "il sensore di potenza di ognuno: presa smart o relè": "each one's power sensor: smart plug or relay",
    "Meteo": "Weather", "temperatura esterna in alto": "outside temperature at the top", "Telecamere": "Cameras",
    "Cosa accende ogni scena: tutte le altre luci della plancia si spengono. Puoi scegliere anche una scena o uno script di Home Assistant. Una scena vuota non compare.": "What each scene turns on: every other light on the dashboard turns off. You can also pick a Home Assistant scene or script. An empty scene is hidden.",
    "Buonanotte inserisce l'allarme notte": "Good night arms the night alarm", "Esco di casa inserisce l'allarme fuori casa": "Leaving home arms the away alarm",
    "Tocca ancora per eliminare": "Tap again to delete", "Tocca ancora il cestino per eliminare «{n}»": "Tap the bin again to delete “{n}”", "Nuova stanza": "New room",
    "Tocca per aggiungere o togliere, poi Fatto": "Tap to add or remove, then Done", "Tocca quello giusto": "Tap the right one", "già in {n}": "already in {n}",
    "Ce ne sono altre: scrivi qualcosa per cercarle": "There are more: type to search", "Nessuna entità trovata": "No entities found",
    "Se esiste ma non compare, potrebbe essere disattivata: attivala in Impostazioni → Dispositivi e servizi → Entità.": "If it exists but doesn't show up, it may be disabled: enable it in Settings → Devices & services → Entities.",
    "I sensori di System Monitor (CPU, memoria, temperatura, disco) nascono disattivati: per sceglierli qui attivali prima in Impostazioni → Dispositivi e servizi → System Monitor → entità.": "System Monitor sensors (CPU, memory, temperature, disk) are created disabled: to pick them here, first enable them in Settings → Devices & services → System Monitor → entities.",
"{n} scelta": "{n} selected", "{n} scelte": "{n} selected",
    "Scarta le modifiche?": "Discard changes?", "Hai modifiche non salvate: tocca di nuovo per scartarle": "You have unsaved changes: tap again to discard them",
    "Dai un nome a ogni stanza": "Give every room a name", "Salvato: la plancia si aggiorna su tutti i dispositivi": "Saved: the dashboard updates on every device",
    "Non salvato: {e}": "Not saved: {e}", "Non riesco a leggere la configurazione: {e}": "Can't read the configuration: {e}", "Stanze e dispositivi salvati": "Rooms and devices saved",
    "{n}: sembra un elettrodomestico o una presa, non una luce. Se è così toglilo con la ×: comparirà tra gli elettrodomestici se aggiungi il suo sensore di potenza in Energia.": "{n}: this looks like an appliance or a plug, not a light. If so, remove it with the ×: it'll show up as an appliance once you add its power sensor under Energy.",
    "freddo": "cooling", "caldo": "heating", "deumidifica": "dry", "ventola": "fan only", "automatico": "auto",
    "Guida e installazione": "How to install it", "Guida completa e installazione": "Full guide and install",
    /* robot, giardino, meteo, server e nuove funzioni */
    "Taglia": "Mow", "Taglia l'erba": "Mowing", "In attesa": "Waiting", "Robot di casa": "Home robots", "Zona {n}: elettrovalvola": "Zone {n}: valve", "Zona {n}: umidità terreno": "Zone {n}: soil moisture", "es. irrigazione prato": "e.g. lawn irrigation",
    "Aggiungi tutti i robot che hai: aspirapolvere, lavapavimenti e tagliaerba. Con più di uno nella plancia compare una riga per passare dall'uno all'altro.": "Add every robot you have: vacuum, mop and lawn mower. With more than one, a row appears to switch between them.",
    "Ogni zona è un'elettrovalvola (interruttore o valvola di Home Assistant) con, se vuoi, uno o più sensori di umidità del terreno. Le zone senza elettrovalvola né sensore non compaiono. Il nome della zona è quello dell'elettrovalvola.": "Each zone is a valve (a Home Assistant switch or valve) with, if you like, one or more soil moisture sensors. Zones with neither valve nor sensor are hidden. The zone name is the valve's name.",
    "Robot Aspirapolvere": "Robot vacuum", "In pulizia": "Cleaning", "In carica": "Charging", "In pausa": "Paused", "Alla base": "Docked", "Ritorno alla base": "Returning to dock", "Pulisci": "Clean", "Base": "Dock", "Robot": "Robot",
    "Giardino & Irrigazione": "Garden & Irrigation", "Zone smart": "Smart zones", "Umidità suolo": "Soil moisture", "Inattivo": "Idle", "Irrigazione attiva": "Watering active",
    "Stazione Meteo": "Weather Station", "Vento": "Wind", "Pioggia oggi": "Rain today", "Indice UV": "UV Index", "Pressione": "Pressure", "Fulmini": "Lightning", "{n} colpi": "{n} strikes", "Ultimo fulmine a {d} km": "Last strike at {d} km", "Nessun fulmine recente": "No recent strikes",
    "Infrastruttura & Gruppo di Continuità": "Infrastructure & UPS", "Server": "Server", "UPS": "UPS", "Alimentazione da rete": "Grid power", "Alimentazione a batteria": "Battery power", "Autonomia": "Runtime", "Carico": "Load",
    "Sanificazione": "Sanitisation", "Sanificazione consigliata": "Sanitisation recommended", "{n} kWh questo mese": "{n} kWh this month", "Sanificazione: {c}/{l}": "Sanitisation: {c}/{l}", "Cicli completati: {n}": "Completed cycles: {n}",
    "Luce": "Light", "Sirena": "Siren", "Icone MDI": "MDI Icons", "Cronotermostato": "Thermostat", "Termostato": "Thermostat",
    /* 3.8.2 · testi della 3.8.0 rimasti senza traduzione */
    "Scena personalizzata": "Custom scene", "Stile clima: {s}": "Climate style: {s}", "Modello robot impostato: {m}": "Robot model set: {m}", "Batteria": "Battery",
    "Rientro alla base": "Returning to dock", "Errore": "Error", "Rete Online": "Grid online", "Su Batteria!": "On battery!", "Tocca per azzerare il contatore": "Tap to reset the counter",
    "ripristinato": "reset", "Server & UPS": "Server & UPS", "Tipo / Modello di Robot": "Robot type / model", "es. vacuum.roborock_saros_10r": "e.g. vacuum.roborock_saros_10r",
    "Sensore Vento": "Wind sensor", "velocità vento km/h": "wind speed km/h", "Sensore Pioggia": "Rain sensor", "pioggia mm o mm/h": "rain mm or mm/h", "indice raggi ultravioletti": "ultraviolet index",
    "Pressione atmosferica": "Air pressure", "pressione in hPa": "pressure in hPa", "Distanza fulmini": "Lightning distance", "km dal temporale": "km from the storm", "Scariche fulmini": "Lightning strikes", "numero colpi rilevati": "number of strikes detected",
    "Monitoraggio hardware del server Home Assistant (Mini PC) e del gruppo di continuità (UPS tramite NUT).": "Hardware monitoring of the Home Assistant server (mini PC) and of the UPS (via NUT).",
    "Server Home Assistant (Mini PC)": "Home Assistant server (mini PC)", "Utilizzo CPU": "CPU usage", "percentuale %": "percentage %", "Memoria RAM": "RAM", "Temperatura CPU": "CPU temperature", "gradi °C": "degrees °C",
    "Utilizzo Disco": "Disk usage", "Gruppo di Continuità (UPS NUT)": "UPS (NUT)", "Livello Batteria UPS": "UPS battery level", "Carico UPS": "UPS load", "percentuale % o W": "percentage % or W",
    "Autonomia Residua": "Remaining runtime", "minuti rimanenti": "minutes left", "Stato Linea UPS": "UPS line status", "Online / Su batteria": "Online / On battery", "Volt V": "Volts V",
    "Stile Clima & Riscaldamento": "Climate & heating style", "Modello Robot": "Robot model", "Tagliaerba": "Lawn mower", "Pausa": "Pause", "Domani": "Tomorrow", "Previsione meteo del giorno…": "Today's weather…",
    "Apri dettagli stazione meteo": "Open weather station details", "Comandi robot": "Robot controls", "Avvia o riprendi pulizia": "Start or resume cleaning", "Metti in pausa": "Pause", "Torna alla base di ricarica": "Return to the charging dock", "Carico W": "Load W",
    /* 3.8.2 · allarme e altre centrali */
    "Armato · In casa": "Armed · Home", "Porte e finestre sorvegliate mentre sei in casa.": "Doors and windows watched while you are home.", "Allarme in casa": "Alarm home",
    "Armato · Vacanza": "Armed · Vacation", "Tutta la casa è sorvegliata finché sei via.": "The whole house is watched while you are away.", "Allarme vacanza": "Alarm vacation",
    "Armato · Personalizzato": "Armed · Custom", "Armato con le zone escluse che hai scelto.": "Armed with the zones you chose to bypass.", "Allarme personalizzato": "Alarm custom",
    "In casa": "Home", "Vacanza": "Vacation", "Standby": "Standby", "Telecamere giardino": "Garden cameras", "Modalità telecamere e altre centrali": "Camera modes and other alarm panels",
    "i tasti seguono le modalità che la centrale sa fare: In casa, Notte, Fuori casa": "the buttons follow the modes the panel supports: Home, Night, Away",
    "es. Arlo, Blink: Fuori casa, In casa, Standby": "e.g. Arlo, Blink: Away, Home, Standby",
    /* 3.8.2 · telecamere */
    "Faretto": "Spotlight", "Faretto acceso": "Spotlight on", "Faretto spento": "Spotlight off", "Foto": "Photo", "Salva una foto": "Save a photo", "Batteria {p}": "Battery {p}",
    "Tocca ancora Sirena per farla suonare": "Tap Siren again to sound it", "Nessuna immagine da salvare": "No image to save", "Foto scaricata": "Photo downloaded", "Scatto la foto…": "Taking the photo…",
    "Foto salvata in Media › aurora_glass": "Photo saved in Media › aurora_glass", "Foto salvata in Media › {f}": "Photo saved in Media › {f}", "Foto non salvata ({e}): la scarico dall'anteprima": "Photo not saved ({e}): downloading the preview instead",
    "Faretto, sirena e batteria di ogni telecamera vengono trovati da soli tra le entità dello stesso dispositivo. Il tasto Foto salva l'immagine in Media › aurora_glass.": "Each camera's spotlight, siren and battery are found automatically among the entities of the same device. The Photo button saves the image in Media › aurora_glass.",
    /* 3.8.2 · irrigazione */
    "Zona": "Zone", "Zona Prato": "Lawn zone", "Zona Siepe": "Hedge zone", "Irriga": "Water", "Ferma l'irrigazione": "Stop watering", "In irrigazione": "Watering", "In irrigazione · {t}": "Watering · {t}",
    /* 3.9.0 · tapparelle e tende */
    "Tapparella salotto": "Living room shutter", "Tenda camera": "Bedroom curtain", "Si apre…": "Opening…", "Si chiude…": "Closing…",
    "Aperta · {p}%": "Open · {p}%", "Aperto · {p}%": "Open · {p}%", "Posizione di {n}": "Position of {n}",
    "Apri {n}": "Open {n}", "Ferma {n}": "Stop {n}", "Chiudi {n}": "Close {n}", "Apri": "Open", "Ferma": "Stop",
    "Tapparelle e tende": "Covers", "anche persiane, tende da sole e gruppi di tapparelle": "shutters, blinds, curtains, awnings and cover groups",
    "{n} tapparella": "{n} cover", "{n} tapparelle": "{n} covers",
    "Chiusura in corso: Home Assistant riprova finché la valvola non si chiude": "Closing: Home Assistant keeps retrying until the valve is closed",
    "Non disponibile · da chiudere": "Unavailable · to be closed", "Chiusura in corso…": "Closing…",
    "Irrigazione spenta": "Watering stopped","Durata": "Duration", "{n} min": "{n} min", "Durata dell'irrigazione in minuti": "Watering time in minutes", "Umidità terreno": "Soil moisture",
    "Irrigazione avviata: si ferma alle {t}": "Watering started: stops at {t}", "Irrigazione avviata: si ferma da sola alle {t}": "Watering started: stops by itself at {t}",
    "Irrigazione avviata: si ferma alle {t} se la plancia resta aperta": "Watering started: stops at {t} if the dashboard stays open",
    "Nella plancia ogni zona ha un cursore con la durata: Home Assistant chiude l'elettrovalvola da solo allo scadere, anche con la plancia chiusa.": "On the dashboard each zone has a duration slider: Home Assistant closes the valve by itself when time is up, even with the dashboard closed.",
    /* 3.8.2 · meteo e stazione meteo */
    "Temperatura esterna": "Outdoor temperature", "Umidità esterna": "Outdoor humidity", "Temperatura interna": "Indoor temperature", "Umidità interna": "Indoor humidity",
    "Raffica": "Gust", "raffica massima km/h": "max gust km/h", "colpi": "strikes", "All'esterno": "Outdoors", "Dentro casa": "Indoors", "tocca un valore per lo storico": "tap a value for its history", "dati di esempio": "sample data",
    "Apri i dati della stazione meteo": "Open the weather station data", "Apri il meteo": "Open the weather", "Pomeriggio con nubi sparse e schiarite. Vento moderato e clima mite.": "Afternoon with scattered clouds and sunny spells. Moderate wind and mild weather.",
    "previsioni di oggi e domani e temperatura esterna in alto": "today's and tomorrow's forecast and the outdoor temperature at the top", "Frase del meteo (AI)": "Weather sentence (AI)",
    "sensore, input_text o text con la frase da mostrare": "sensor, input_text or text holding the sentence to show", "Stazione Meteo (es. Ecowitt, Netatmo)": "Weather station (e.g. Ecowitt, Netatmo)",
    "si apre toccando la temperatura in alto": "opens when you tap the temperature at the top", "se c'è, sostituisce quella del servizio meteo": "if set, it replaces the weather service's one", "es. la console della stazione": "e.g. the station's console",
    /* 3.8.2 · batterie */
    "Batterie": "Batteries", "dalla più scarica": "lowest first", "Mostra tutte": "Show all", "Mostra tutte ({n})": "Show all ({n})", "Mostra meno": "Show less", "Scarica": "Low", "OK": "OK",
    "{n} da cambiare": "{n} to replace", "{n} da cambiare o ricaricare": "{n} to replace or recharge", "{n} dispositivi, dalla più scarica": "{n} devices, lowest first",
    "Sensore porta ingresso": "Front door sensor", "Telecamera giardino": "Garden camera", "Sensore movimento": "Motion sensor", "Termometro camera": "Bedroom thermometer", "Telecomando": "Remote",
    /* 3.8.2 · colori ed effetti */
    "Colori ed effetti": "Colours and effects", "Colori ed effetti di {n}": "Colours and effects of {n}", "Colore": "Colour", "Scegli un altro colore": "Pick another colour", "Bianco": "White",
    "Luminosità": "Brightness", "Effetti": "Effects", "Altre impostazioni": "More settings", "Calda": "Warm", "Naturale": "Neutral", "Fredda": "Cool",
    "Spenta: scegli un colore per accenderla": "Off: pick a colour to turn it on", "Colore impostato": "Colour set", "Bianco {n}": "White: {n}", "Luminosità {p}%": "Brightness {p}%", "Effetto: {n}": "Effect: {n}"
  };
  var DICT = { en: EN };

  /* "auto" o vuoto: la lingua di Home Assistant (o del browser); tutto ciò che non è italiano diventa inglese */
  function pick(lang) {
    var l = String(lang || "").toLowerCase();
    if (!l || l === "auto") l = (document.documentElement.lang || navigator.language || "it").toLowerCase();
    return l.indexOf("it") === 0 ? "it" : "en";
  }

  g.AuroraI18n = {
    pick: pick,
    dict: DICT,
    make: function (lang) {
      var code = pick(lang), D = DICT[code] || null;
      function T(s, v) {
        var r = D && D[s] !== undefined ? D[s] : s;
        if (v) r = r.replace(/\{(\w+)\}/g, function (m, k) { return v[k] !== undefined && v[k] !== null ? v[k] : m; });
        return r;
      }
      T.lang = code;
      T.loc = code === "it" ? "it-IT" : "en-GB";
      /* traduce i testi fissi già presenti nella pagina (nodi di testo e attributi) */
      T.dom = function (root) {
        if (!D) return;
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
        while ((n = w.nextNode())) list.push(n);
        list.forEach(function (t) {
          var p = t.parentNode && t.parentNode.nodeName;
          if (p === "STYLE" || p === "SCRIPT") return;
          var raw = t.nodeValue, key = raw.replace(/\s+/g, " ").trim();
          if (key && D[key] !== undefined) t.nodeValue = raw.replace(raw.trim(), D[key]);
        });
        var all = root.querySelectorAll ? root.querySelectorAll("[aria-label],[title],[placeholder]") : [];
        Array.prototype.forEach.call(all, function (e) {
          ["aria-label", "title", "placeholder"].forEach(function (a) { var v = e.getAttribute(a); if (v && D[v] !== undefined) e.setAttribute(a, D[v]); });
        });
      };
      return T;
    }
  };
})(window);


/* ---- pacchetti.js ---- */
/* ============================================================================
   AURORA GLASS — presa per i pacchetti
   Un pacchetto è un file JS che si registra così (anche prima che la scheda sia caricata):

     (window.AuroraGlassPacks = window.AuroraGlassPacks || []).push({
       id: "regia", name: "Regia", version: "1.0.0", glass: "3.3.0",   // glass = versione minima di Aurora Glass
       css: "...",                                                       // facoltativo, :root diventa :host dentro HA
       mount: function (api) { ...; return { hass: fn(h), show: fn(view), destroy: fn() }; }
     });

   Ogni scheda Aurora aperta chiama mount() con la sua api (vedi aurora-app.js, packApi).
   I pacchetti li scarica e li attiva l'integrazione: Configura → Pacchetti.
   ========================================================================== */
(function (g) {
  "use strict";
  var list = g.AuroraGlassPacks = g.AuroraGlassPacks || [];
  var hosts = [];   /* schede aperte che vogliono sapere dei pacchetti arrivati dopo */
  if (!list.__aurora) {
    var push = Array.prototype.push;
    list.push = function () {
      var n = push.apply(list, arguments), added = Array.prototype.slice.call(arguments);
      /* 3.10.1 · un attimo dopo, a file finito: un pacchetto si registra in cima e prepara il resto sotto. Acceso subito, se arrivava
         dopo la plancia andava in errore (Cornice) e compariva solo ricaricando la pagina */
      Promise.resolve().then(function () { hosts.slice().forEach(function (h) { added.forEach(function (p) { h(p); }); }); });
      return n;
    };
    Object.defineProperty(list, "__aurora", { value: true });
  }

  /* "3.10.0" >= "3.3.0" */
  function atLeast(have, need) {
    var a = String(have || "0").split("."), b = String(need || "0").split(".");
    for (var i = 0; i < Math.max(a.length, b.length); i++) {
      var x = parseInt(a[i] || "0", 10), y = parseInt(b[i] || "0", 10);
      if (x !== y) return x > y;
    }
    return true;
  }

  /* @property non funziona dentro lo shadow DOM: va nel documento, una volta sola */
  var PROP_RE = /@property\s+--[\w-]+\s*\{[^}]*\}/g;
  function addCss(root, embedded, id, css) {
    if (!css) return null;
    var props = css.match(PROP_RE) || [];
    if (props.length && !document.getElementById("aurora-pack-props-" + id)) {
      var p = document.createElement("style"); p.id = "aurora-pack-props-" + id; p.textContent = props.join("\n"); document.head.appendChild(p);
    }
    css = css.replace(PROP_RE, "");
    if (embedded) css = css.replace(/:root\[([^\]]+)\]/g, ":host([$1])").replace(/:root/g, ":host");
    var st = document.createElement("style"); st.setAttribute("data-pack", id); st.textContent = css;
    (embedded ? root : document.head).appendChild(st);
    return st;
  }

  /* collega i pacchetti a una scheda: makeApi(pack) dà l'api per quel pacchetto */
  function attach(opts) {
    var mounted = {}, handles = [];
    function mount(p) {
      if (!p || !p.id || mounted[p.id] || typeof p.mount !== "function") return;
      if (p.glass && !atLeast(opts.version, p.glass)) {
        console.warn("Aurora Glass: il pacchetto «" + (p.name || p.id) + "» richiede Aurora Glass " + p.glass + " o più recente (questa è " + opts.version + ")");
        return;
      }
      mounted[p.id] = true;
      var style = addCss(opts.root, opts.embedded, p.id, p.css), h = null;
      try { h = p.mount(opts.makeApi(p)) || {}; }
      catch (e) { console.error("Aurora Glass: errore nel pacchetto «" + (p.name || p.id) + "»", e); h = {}; }
      h.__style = style; h.__id = p.id;
      handles.push(h);
      if (opts.hass && h.hass) try { h.hass(opts.hass()); } catch (e) { console.error(e); }
    }
    list.forEach(mount);
    hosts.push(mount);
    function each(fn) { handles.forEach(function (h) { try { fn(h); } catch (e) { console.error("Aurora Glass: errore nel pacchetto «" + h.__id + "»", e); } }); }
    return {
      list: function () { return Object.keys(mounted); },
      hass: function (hs) { each(function (h) { if (h.hass) h.hass(hs); }); },
      shown: function (view) { each(function (h) { if (h.show) h.show(view); }); },
      destroy: function () {
        var i = hosts.indexOf(mount); if (i > -1) hosts.splice(i, 1);
        each(function (h) { if (h.destroy) h.destroy(); if (h.__style) h.__style.remove(); });
        handles = []; mounted = {};
      }
    };
  }

  g.AuroraPacks = { attach: attach, atLeast: atLeast };
})(window);


/* ---- stanze-dispositivi.js ---- */
/* ============================================================================
   AURORA GLASS v3 — «Stanze e dispositivi»
   Finestra dentro la plancia per cambiare stanze, luci, sensori, climatizzatori,
   energia, sicurezza e scene senza rifare la procedura guidata.
   Legge e salva le opzioni dell'integrazione (aurora_glass/config e
   aurora_glass/config/save, vedi editor.py): valgono su tutti i dispositivi.
   Solo per gli amministratori di Home Assistant.
   api = { $, $$, el, esc, hydrate, T, toast, hass(), entryId, images, imageSrc(k), imageName(k), appName(id), saved() }
   ========================================================================== */
(function (g) {
  "use strict";
  var MOTION = ["motion", "occupancy", "presence"], OPEN = ["door", "window", "garage_door", "opening"], SMOKE = ["smoke", "gas", "carbon_monoxide"];
  /* gli elenchi di ogni stanza: lettura, stanza nuova e salvataggio passano tutti da qui, così una chiave nuova non si perde
     per strada (nella 3.8.1 era successo). Le stesse chiavi stanno in editor.py (ROOM_SCHEMA) e helpers.py (build_card_config) */
  var ROOM_LISTS = ["lights", "motion", "openings", "smoke", "temperature", "covers"];
  function dc(s) { return s && s.attributes ? s.attributes.device_class : ""; }
  /* 3.10.0 · i sensori fatti con ESP32 spesso non dicono a Home Assistant che cosa sono (manca device_class): si possono
     scegliere lo stesso, in fondo all'elenco e sotto un titoletto che lo spiega */
  function untyped(id, s) { return /^binary_sensor\./.test(id) && !dc(s); }
  function isBin(id, s, classes) { return /^binary_sensor\./.test(id) && (!dc(s) || classes.indexOf(dc(s)) > -1); }
  function typedFirst(id, s) { return untyped(id, s) ? 0 : 1; }
  /* cosa si può scegliere in ogni campo */
  var KINDS = {
    lights: { ic: "mdi-lightbulb-outline", ok: function (id) { return /^(light|switch)\./.test(id); } },
    motion: { ic: "mdi-motion-sensor", ok: function (id, s) { return isBin(id, s, MOTION); }, rank: typedFirst, loose: true },
    openings: { ic: "mdi-door", ok: function (id, s) { return /^lock\./.test(id) || isBin(id, s, OPEN); }, rank: typedFirst, loose: true },
    smoke: { ic: "mdi-smoke-detector-variant", ok: function (id, s) { return isBin(id, s, SMOKE); }, rank: typedFirst, loose: true },
    temperature: { ic: "mdi-thermometer", ok: function (id, s) { return /^sensor\./.test(id) && dc(s) === "temperature"; } },
    covers: { ic: "mdi-window-shutter", ok: function (id) { return /^cover\./.test(id); } },
    climate: { ic: "mdi-air-conditioner", ok: function (id) { return /^climate\./.test(id); } },
    power: { ic: "mdi-flash", ok: function (id, s) { return /^sensor\./.test(id) && dc(s) === "power"; } },
    energy: { ic: "mdi-counter", ok: function (id, s) { return /^sensor\./.test(id) && dc(s) === "energy"; } },
    alarm: { ic: "mdi-shield-home", ok: function (id) { return /^alarm_control_panel\./.test(id); } },
    weather: { ic: "mdi-weather-partly-cloudy", ok: function (id) { return /^weather\./.test(id); } },
    cameras: { ic: "mdi-cctv", ok: function (id) { return /^camera\./.test(id); } },
    vacuum: { ic: "mdi-robot-vacuum", ok: function (id) { return /^(vacuum|lawn_mower)\./.test(id); } },
    switch_any: { ic: "mdi-toggle-switch", ok: function (id) { return /^(switch|valve|input_boolean)\./.test(id); } },
    humidity: { ic: "mdi-water-percent", ok: function (id, s) { return /^sensor\./.test(id) && dc(s) === "humidity"; } },
    /* frase del meteo: un sensore (anche template), un input_text o un'entità text */
    ai_text: { ic: "mdi-creation", ok: function (id) { return /^(sensor|input_text|text)\./.test(id); },
      /* in cima input_text, text e i sensori che contengono una frase (non un numero) */
      rank: function (id, s) { if (/^(input_text|text)\./.test(id)) return 2; var v = s ? String(s.state) : ""; return isNaN(parseFloat(v)) && v.length > 20 ? 2 : 0; } },
    moisture: { ic: "mdi-water-percent", ok: function (id) { return /^sensor\./.test(id); },
      /* in cima i sensori di umidità del terreno, poi gli altri in % */
      rank: function (id, s) { return dc(s) === "moisture" ? 2 : s && s.attributes.unit_of_measurement === "%" && !dc(s) ? 1 : 0; } },
    sensor_any: { ic: "mdi-gauge", ok: function (id) { return /^(sensor|binary_sensor)\./.test(id); } },
    scene: { ic: "mdi-palette", ok: function (id) { return /^(light|switch|scene|script)\./.test(id); } }
  };
  /* un interruttore che sembra un elettrodomestico o una presa: tra le luci va segnalato */
  var APPLIANCE = /(^|[^a-z])(tv|pc)([^a-z]|$)|lavatric|asciugatric|lavastovigl|frigo|fridge|forno|oven|microonde|microwave|bimby|thermomix|friggitric|fryer|sterilizz|caff|coffee|bollitor|kettle|tostapan|piastra|boiler|scaldabagn|stufa|heater|deumid|condizionat|clima|purific|aspirap|presa|plug|outlet|socket|multipres|(^|[^a-z0-9])(pro\s*)?3?em([^a-z0-9]|$)/i;
  var LAMP = /lamp|luce|luci|light|(^|[^a-z])led|strip|striscia|farett|abat|piantana|lume|lantern|plafonier|applique|albero|natale/i;

  g.AuroraHomeEditor = function (api) {
    var $ = api.$, $$ = api.$$, el = api.el, esc = api.esc, T = api.T;
    var box = $("#homebox"), body = $("#hb-body"), tabsBox = $("#hb-tabs"), pickBox = $("#hb-pick");
    var D = null, orig = "", tab = "rooms", openRoom = -1, P = null, confirmT = 0;
    var TABS = [["rooms", T("Stanze"), "mdi-floor-plan"], ["climate", T("Clima"), "mdi-air-conditioner"], ["energy", T("Energia"), "mdi-lightning-bolt"],
      ["security", T("Sicurezza"), "mdi-shield-home"], ["weather", T("Meteo"), "mdi-weather-partly-cloudy"], ["robot", T("Robot"), "mdi-robot-vacuum"], ["garden", T("Giardino"), "mdi-sprinkler-variant"],
      ["infra", T("Server & UPS"), "mdi-server-network"], ["scenes", T("Scene"), "mdi-palette"]];
    var ROOM_FIELDS = [["lights", T("Luci"), T("anche i relè e le prese che accendono una lampada")], ["motion", T("Sensori di movimento"), ""],
      ["openings", T("Porte e finestre"), T("anche le serrature")], ["smoke", T("Fumo e gas"), T("rilevatori di fumo, gas e monossido: se uno scatta, la plancia avvisa in ogni pagina")], ["covers", T("Tapparelle e tende"), T("anche persiane, tende da sole e gruppi di tapparelle")],
      ["temperature", T("Temperatura"), ""]];

    /* ------------------------------------------------------------------ dati di Home Assistant */
    function H() { return api.hass(); }
    function st(id) { var h = H(); return h && h.states ? h.states[id] : null; }
    function name(id) { var s = st(id); return (s && s.attributes.friendly_name) || String(id).split(".").pop().replace(/_/g, " "); }
    function reg(id) { var h = H(); return h && h.entities ? h.entities[id] : null; }
    function areaOf(id) {
      var h = H(), e = reg(id); if (!e) return null;
      if (e.area_id) return e.area_id;
      var d = e.device_id && h.devices ? h.devices[e.device_id] : null;
      return d ? d.area_id || null : null;
    }
    function areaName(a) { var h = H(), x = a && h.areas ? h.areas[a] : null; return x ? x.name : ""; }
    function na(s) { return !s || s.state === "unavailable" || s.state === "unknown"; }
    function stateTxt(s) {
      if (!s) return T("non trovata");
      if (s.state === "unavailable") return T("non disponibile");
      var u = s.attributes.unit_of_measurement;
      if (u) return s.state + " " + u;
      return { on: T("acceso"), off: T("spento"), open: T("aperta"), closed: T("chiusa"), locked: T("bloccata"), unlocked: T("sbloccata"), disarmed: T("disattivato"), idle: T("pronta"),
        cool: T("freddo"), heat: T("caldo"), dry: T("deumidifica"), fan_only: T("ventola"), heat_cool: T("automatico"), auto: T("automatico"), unknown: "—" }[s.state] || s.state;
    }
    function looksAppliance(id) { var t = id + " " + name(id); return /^switch\./.test(id) && APPLIANCE.test(t) && !LAMP.test(t); }

    /* ------------------------------------------------------------------ percorsi dei campi: r3.lights, d.climate, s.morning
       3.10.0 · g2.moist: tutti i sensori di umidità della zona 2 del giardino. Il primo sta in garden_z2_moist, com'è sempre
       stato, gli altri nell'elenco garden_z2_moist_more */
    function getF(f) {
      var z = /^g(\d)\.moist$/.exec(f);
      if (z) return list(D.devices["garden_z" + z[1] + "_moist"]).concat(list(D.devices["garden_z" + z[1] + "_moist_more"]));
      var p = f.split("."), o = p[0] === "d" ? D.devices : p[0] === "s" ? D.scenes : D.rooms[+p[0].slice(1)];
      return o ? o[p[1]] : null;
    }
    function setF(f, v) {
      var z = /^g(\d)\.moist$/.exec(f);
      if (z) { v = list(v); D.devices["garden_z" + z[1] + "_moist"] = v[0] || null; D.devices["garden_z" + z[1] + "_moist_more"] = v.slice(1); return; }
      var p = f.split("."), o = p[0] === "d" ? D.devices : p[0] === "s" ? D.scenes : D.rooms[+p[0].slice(1)];
      if (o) o[p[1]] = v;
    }
    function list(x) { return Array.isArray(x) ? x.filter(Boolean) : (x ? [x] : []); }
    function newRoom(area, nm, image, from) {
      var o = { area_id: area, name: nm, image: image };
      ROOM_LISTS.forEach(function (k) { o[k] = list(from && from[k]); });
      return o;
    }
    function normalize(r) {
      var d = r.devices || {}, s = r.scenes || {};
      return {
        rooms: (r.rooms || []).map(function (x) { return newRoom(x.area_id || null, x.name || "", x.image || "salotto", x); }),
        devices: {
          alarm: d.alarm || null, weather: d.weather || null, climate: list(d.climate), power: d.power || null, energy: d.energy || null,
          appliances: list(d.appliances), cameras: list(d.cameras), currency: d.currency || null, alarms: list(d.alarms),
          vacuums: list(d.vacuums).length ? list(d.vacuums) : list(d.vacuum), vacuum_model: d.vacuum_model || "Roborock",
          garden_z1_sw: d.garden_z1_sw || null, garden_z1_moist: d.garden_z1_moist || null,
          garden_z2_sw: d.garden_z2_sw || null, garden_z2_moist: d.garden_z2_moist || null,
          garden_z3_sw: d.garden_z3_sw || null, garden_z3_moist: d.garden_z3_moist || null,
          garden_z4_sw: d.garden_z4_sw || null, garden_z4_moist: d.garden_z4_moist || null,
          garden_z1_moist_more: list(d.garden_z1_moist_more), garden_z2_moist_more: list(d.garden_z2_moist_more),
          garden_z3_moist_more: list(d.garden_z3_moist_more), garden_z4_moist_more: list(d.garden_z4_moist_more),
          weather_ai: d.weather_ai || null,
          ws_wind: d.ws_wind || null, ws_rain: d.ws_rain || null, ws_uv: d.ws_uv || null, ws_press: d.ws_press || null,
          ws_lightning_dist: d.ws_lightning_dist || null, ws_lightning_count: d.ws_lightning_count || null,
          ws_temp_out: d.ws_temp_out || null, ws_hum_out: d.ws_hum_out || null, ws_temp_in: d.ws_temp_in || null, ws_hum_in: d.ws_hum_in || null, ws_gust: d.ws_gust || null,
          server_cpu: d.server_cpu || null, server_ram: d.server_ram || null, server_temp: d.server_temp || null, server_disk: d.server_disk || null,
          ups_battery: d.ups_battery || null, ups_load: d.ups_load || null, ups_runtime: d.ups_runtime || null, ups_status: d.ups_status || null, ups_voltage: d.ups_voltage || null
        },
        scenes: { morning: list(s.morning), cinema: list(s.cinema), dinner: list(s.dinner), night_alarm: s.night_alarm !== false, away_alarm: s.away_alarm !== false }
      };
    }
    function dirty() { return D && JSON.stringify(D) !== orig; }

    /* ------------------------------------------------------------------ pezzi dell'interfaccia */
    function chip(f, id, warn) {
      var s = st(id), cls = "hf-chip" + (warn ? " warn" : "") + (na(s) ? " na" : "") + (s && s.state === "on" ? " on" : "");
      var n = f === "d.appliances" ? api.appName(id) : name(id);   /* come nella vista Energia: «Lavastoviglie», non «shelly1pm-E8DB… Potenza» */
      return '<span class="' + cls + '" title="' + esc(id + " · " + stateTxt(s) + (warn ? " · " + T("Sembra un elettrodomestico o una presa, non una luce") : "")) + '">' +
        (warn ? '<i class="mdi mdi-alert"></i>' : '<span class="hf-dot"></span>') + '<span class="hf-cn">' + esc(n) + "</span>" +
        '<button class="hf-x" type="button" data-a="rm" data-f="' + f + '" data-id="' + esc(id) + '" aria-label="' + esc(T("Togli {n}", { n: n })) + '"><i class="mdi mdi-close"></i></button></span>';
    }
    function multi(f, kind, label, sub, warnFn) {
      var ids = list(getF(f));
      return '<div class="hf-group"><h4><i class="mdi ' + KINDS[kind].ic + '"></i>' + esc(label) + (sub ? " <small>" + esc(sub) + "</small>" : "") + '</h4><div class="hf-chips">' +
        ids.map(function (id) { return chip(f, id, warnFn && warnFn(id)); }).join("") +
        '<button class="hf-add" type="button" data-a="add" data-f="' + f + '" data-k="' + kind + '" data-m="1" data-l="' + esc(label) + '"><i class="mdi mdi-plus"></i>' + esc(ids.length ? T("Aggiungi") : T("Scegli")) + "</button></div></div>";
    }
    function one(f, kind, label, sub) {
      var id = getF(f), s = id ? st(id) : null;
      return '<div class="hf-group"><h4><i class="mdi ' + KINDS[kind].ic + '"></i>' + esc(label) + (sub ? " <small>" + esc(sub) + "</small>" : "") + '</h4><div class="hf-one">' +
        (id ? '<span class="hf-ent' + (na(s) ? " na" : "") + '"><b>' + esc(name(id)) + "</b><small>" + esc(id + " · " + stateTxt(s)) + "</small></span>" : '<span class="hf-ent empty"><b>' + esc(T("Nessuno")) + "</b><small>" + esc(T("questa parte della plancia non compare")) + "</small></span>") +
        '<button class="hf-add" type="button" data-a="add" data-f="' + f + '" data-k="' + kind + '" data-m="0" data-l="' + esc(label) + '"><i class="mdi mdi-swap-horizontal"></i>' + esc(id ? T("Cambia") : T("Scegli")) + "</button>" +
        (id ? '<button class="hf-add ghost" type="button" data-a="clr" data-f="' + f + '"><i class="mdi mdi-close"></i>' + esc(T("Togli")) + "</button>" : "") + "</div></div>";
    }
    /* elenco in ordine (il primo climatizzatore è quello mostrato all'apertura) */
    function ordered(f, kind, addLabel) {
      var ids = list(getF(f));
      var rows = ids.map(function (id, i) {
        var s = st(id), tags = [];
        if (s && s.attributes.assumed_state) tags.push('<em class="tag">' + esc(T("infrarossi: stato presunto")) + "</em>");
        if (na(s)) tags.push('<em class="tag warn">' + esc(s ? T("non disponibile") : T("non trovata")) + "</em>");
        if (i === 0 && ids.length > 1) tags.unshift('<em class="tag acc">' + esc(T("si apre con questo")) + "</em>");
        return '<div class="hf-row"><span class="hf-ri"><i class="mdi ' + KINDS[kind].ic + '"></i></span><span class="hf-rt"><b>' + esc(name(id)) + "</b><small>" + esc(id + " · " + stateTxt(s)) + "</small>" + (tags.length ? '<span class="tags">' + tags.join("") + "</span>" : "") + "</span>" +
          '<span class="hf-ra"><button class="hb-ib" type="button" data-a="up" data-f="' + f + '" data-id="' + esc(id) + '" aria-label="' + esc(T("Sposta su")) + '"' + (i === 0 ? " disabled" : "") + '><i class="mdi mdi-arrow-up"></i></button>' +
          '<button class="hb-ib" type="button" data-a="down" data-f="' + f + '" data-id="' + esc(id) + '" aria-label="' + esc(T("Sposta giù")) + '"' + (i === ids.length - 1 ? " disabled" : "") + '><i class="mdi mdi-arrow-down"></i></button>' +
          '<button class="hb-ib" type="button" data-a="rm" data-f="' + f + '" data-id="' + esc(id) + '" aria-label="' + esc(T("Togli {n}", { n: name(id) })) + '"><i class="mdi mdi-close"></i></button></span></div>';
      }).join("");
      return '<div class="hf-list">' + (rows || '<p class="hf-empty">' + esc(T("Nessuno: questa parte della plancia non compare")) + "</p>") + "</div>" +
        '<button class="btn ghost hf-wide" type="button" data-a="add" data-f="' + f + '" data-k="' + kind + '" data-m="1" data-l="' + esc(addLabel) + '"><i class="mdi mdi-plus"></i>' + esc(addLabel) + "</button>";
    }
    function counts(r) {
      var p = [];
      p.push(T(r.lights.length === 1 ? "{n} luce" : "{n} luci", { n: r.lights.length }));
      if (r.motion.length) p.push(T(r.motion.length === 1 ? "{n} sensore di movimento" : "{n} sensori di movimento", { n: r.motion.length }));
      if (r.openings.length) p.push(T(r.openings.length === 1 ? "{n} porta o finestra" : "{n} porte e finestre", { n: r.openings.length }));
      if (r.smoke.length) p.push(T(r.smoke.length === 1 ? "{n} rilevatore di fumo o gas" : "{n} rilevatori di fumo o gas", { n: r.smoke.length }));
      if (r.covers.length) p.push(T(r.covers.length === 1 ? "{n} tapparella" : "{n} tapparelle", { n: r.covers.length }));
      if (r.temperature.length) p.push(T("temperatura"));
      return p.join(" · ");
    }

    /* ------------------------------------------------------------------ schede */
    function renderRooms() {
      var h = '<p class="note-sm">' + esc(T("Tocca una stanza per cambiare nome, immagine, luci e sensori. L'ordine qui è l'ordine nella plancia.")) + "</p>";
      D.rooms.forEach(function (r, i) {
        var open = i === openRoom, warn = r.lights.filter(looksAppliance);
        h += '<article class="hr' + (open ? " open" : "") + (warn.length ? " haswarn" : "") + '" data-i="' + i + '">' +
          '<div class="hr-head" role="button" tabindex="0" data-a="room" data-i="' + i + '" aria-expanded="' + open + '">' +
          '<img class="hr-img" alt="" draggable="false" src="' + esc(api.imageSrc(r.image)) + '"><span class="hr-t"><b>' + esc(r.name || T("Senza nome")) + "</b><small>" + esc(counts(r)) + (warn.length ? ' · <span class="w">' + esc(T("da controllare")) + "</span>" : "") + "</small></span>" +
          '<span class="hr-act"><button class="hb-ib" type="button" data-a="rup" data-i="' + i + '" aria-label="' + esc(T("Sposta su")) + '"' + (i === 0 ? " disabled" : "") + '><i class="mdi mdi-arrow-up"></i></button>' +
          '<button class="hb-ib" type="button" data-a="rdown" data-i="' + i + '" aria-label="' + esc(T("Sposta giù")) + '"' + (i === D.rooms.length - 1 ? " disabled" : "") + '><i class="mdi mdi-arrow-down"></i></button>' +
          '<button class="hb-ib del" type="button" data-a="rdel" data-i="' + i + '" aria-label="' + esc(T("Elimina la stanza")) + '"' + (D.rooms.length < 2 ? " disabled" : "") + '><i class="mdi mdi-delete-outline"></i></button></span>' +
          '<i class="mdi mdi-chevron-down hr-chev"></i></div>';
        if (open) {
          /* sui telefoni i comandi della stanza stanno qui, con le scritte (nell'intestazione non c'è posto) */
          h += '<div class="hr-body"><div class="hr-act2">' +
            '<button class="hf-add ghost" type="button" data-a="rup" data-i="' + i + '"' + (i === 0 ? " disabled" : "") + '><i class="mdi mdi-arrow-up"></i>' + esc(T("Sposta su")) + "</button>" +
            '<button class="hf-add ghost" type="button" data-a="rdown" data-i="' + i + '"' + (i === D.rooms.length - 1 ? " disabled" : "") + '><i class="mdi mdi-arrow-down"></i>' + esc(T("Sposta giù")) + "</button>" +
            '<button class="hf-add ghost hb-ib-del" type="button" data-a="rdel" data-i="' + i + '"' + (D.rooms.length < 2 ? " disabled" : "") + '><i class="mdi mdi-delete-outline"></i>' + esc(T("Elimina la stanza")) + "</button></div>" +
            '<label class="hf-lab">' + esc(T("Nome")) + '<input class="hf-in" type="text" maxlength="60" data-f="r' + i + '.name" value="' + esc(r.name) + '"></label>' +
            '<div class="hf-lab">' + esc(T("Immagine")) + (r.area_id ? ' <small>' + esc(T("area di Home Assistant: {n}", { n: areaName(r.area_id) || r.area_id })) + "</small>" : "") + '</div><div class="hf-imgs" role="radiogroup" aria-label="' + esc(T("Immagine")) + '">' +
            api.images.map(function (k) { return '<button type="button" role="radio" data-a="img" data-i="' + i + '" data-v="' + k + '" aria-checked="' + (r.image === k) + '"><img alt="" draggable="false" src="' + esc(api.imageSrc(k)) + '"><span>' + esc(api.imageName(k)) + "</span></button>"; }).join("") + "</div>";
          if (warn.length) h += '<p class="hf-warn"><i class="mdi mdi-alert"></i>' + esc(T(warn.length === 1
            ? "{n}: sembra un elettrodomestico o una presa, non una luce. Se è così toglilo con la ×: comparirà tra gli elettrodomestici se aggiungi il suo sensore di potenza in Energia."
            : "{n}: sembrano elettrodomestici o prese, non luci. Se è così toglili con la ×: compariranno tra gli elettrodomestici se aggiungi il loro sensore di potenza in Energia.", { n: warn.map(name).join(", ") })) + "</p>";
          ROOM_FIELDS.forEach(function (x) { h += multi("r" + i + "." + x[0], x[0], x[1], x[2], x[0] === "lights" ? looksAppliance : null); });
          h += "</div>";
        }
        h += "</article>";
      });
      return h + '<button class="btn ghost hf-wide" type="button" data-a="radd"><i class="mdi mdi-plus"></i>' + esc(T("Aggiungi una stanza")) + "</button>";
    }
    function renderClimate() {
      var assumed = list(D.devices.climate).some(function (id) { var s = st(id); return s && s.attributes.assumed_state; });
      return '<p class="note-sm">' + esc(T("Con due o più climatizzatori nella plancia compare una riga per passare dall'uno all'altro.")) + "</p>" +
        ordered("d.climate", "climate", T("Aggiungi un climatizzatore")) +
        (assumed ? '<p class="hf-warn"><i class="mdi mdi-information-outline"></i>' + esc(T("Quelli a infrarossi (SwitchBot, Broadlink…) non dicono a Home Assistant se sono accesi: la plancia mostra l’ultimo comando inviato. Se lo stesso climatizzatore ha anche un’integrazione vera (Panasonic, Daikin, LG…), scegli quella.")) + "</p>" : "");
    }
    function renderEnergy() {
      return one("d.power", "power", T("Potenza di tutta la casa"), T("in W, attiva la vista Energia")) +
        one("d.energy", "energy", T("Contatore di tutta la casa"), T("in kWh, per oggi, mese, anno e storico")) +
        multi("d.appliances", "power", T("Elettrodomestici"), T("il sensore di potenza di ognuno: presa smart o relè")) +
        '<p class="note-sm">' + esc(T("La tariffa (unica, a fasce F1, F2 e F3 o da un sensore) si imposta nella pagina Energia, toccando il prezzo.")) + "</p>";
    }
    function renderSecurity() {
      return one("d.alarm", "alarm", T("Centrale allarme"), T("i tasti seguono le modalità che la centrale sa fare: In casa, Notte, Fuori casa")) +
        multi("d.alarms", "alarm", T("Modalità telecamere e altre centrali"), T("es. Arlo, Blink: Fuori casa, In casa, Standby")) +
        multi("d.cameras", "cameras", T("Telecamere"), "") +
        '<p class="note-sm">' + esc(T("I rilevatori di fumo, gas e monossido si scelgono nella scheda Stanze, dentro la loro stanza.")) + "</p>" +
        '<p class="note-sm">' + esc(T("Faretto, sirena e batteria di ogni telecamera vengono trovati da soli tra le entità dello stesso dispositivo. Il tasto Foto salva l'immagine in Media › aurora_glass.")) + "</p>";
    }
    function renderWeather() {
      return one("d.weather", "weather", T("Meteo"), T("previsioni di oggi e domani e temperatura esterna in alto")) +
        one("d.weather_ai", "ai_text", T("Frase del meteo (AI)"), T("sensore, input_text o text con la frase da mostrare")) +
        '<div class="hf-group"><h4><i class="mdi mdi-weather-station"></i>' + esc(T("Stazione Meteo (es. Ecowitt, Netatmo)")) + " <small>" + esc(T("si apre toccando la temperatura in alto")) + '</small></h4></div>' +
        one("d.ws_temp_out", "temperature", T("Temperatura esterna"), T("se c'è, sostituisce quella del servizio meteo")) +
        one("d.ws_hum_out", "humidity", T("Umidità esterna"), "") +
        one("d.ws_temp_in", "temperature", T("Temperatura interna"), T("es. la console della stazione")) +
        one("d.ws_hum_in", "humidity", T("Umidità interna"), "") +
        one("d.ws_wind", "sensor_any", T("Sensore Vento"), T("velocità vento km/h")) +
        one("d.ws_gust", "sensor_any", T("Raffica"), T("raffica massima km/h")) +
        one("d.ws_rain", "sensor_any", T("Sensore Pioggia"), T("pioggia mm o mm/h")) +
        one("d.ws_uv", "sensor_any", T("Indice UV"), T("indice raggi ultravioletti")) +
        one("d.ws_press", "sensor_any", T("Pressione atmosferica"), T("pressione in hPa")) +
        one("d.ws_lightning_dist", "sensor_any", T("Distanza fulmini"), T("km dal temporale")) +
        one("d.ws_lightning_count", "sensor_any", T("Scariche fulmini"), T("numero colpi rilevati"));
    }
    function renderRobot() {
      var models = [["Roborock", "mdi-robot-vacuum"], ["Dreame", "mdi-robot-vacuum-variant"], ["Roomba", "mdi-robot-vacuum"], ["Ecovacs", "mdi-robot-vacuum"], ["Tagliaerba", "mdi-robot-mower"]];
      var curModel = D.devices.vacuum_model || "Roborock";
      var mHtml = '<div class="hf-group"><h4><i class="mdi mdi-robot-vacuum"></i>' + esc(T("Tipo / Modello di Robot")) + '</h4><div class="hf-chips">' +
        models.map(function (m) {
          var sel = m[0] === curModel;
          return '<button class="hf-chip' + (sel ? " on" : "") + '" type="button" data-a="vac-m" data-m="' + m[0] + '"><i class="mdi ' + m[1] + '"></i>' + m[0] + '</button>';
        }).join("") + '</div></div>';

      return '<p class="note-sm">' + esc(T("Aggiungi tutti i robot che hai: aspirapolvere, lavapavimenti e tagliaerba. Con più di uno nella plancia compare una riga per passare dall'uno all'altro.")) + "</p>" +
        multi("d.vacuums", "vacuum", T("Robot di casa"), T("es. vacuum.roborock_saros_10r")) + mHtml;
    }
    function renderGarden() {
      var h = '<p class="note-sm">' + esc(T("Ogni zona è un'elettrovalvola (interruttore o valvola di Home Assistant) con, se vuoi, uno o più sensori di umidità del terreno. Le zone senza elettrovalvola né sensore non compaiono. Il nome della zona è quello dell'elettrovalvola.")) + "</p>" +
        '<p class="note-sm">' + esc(T("Nella plancia ogni zona ha un cursore con la durata: Home Assistant chiude l'elettrovalvola da solo allo scadere, anche con la plancia chiusa.")) + "</p>";
      for (var i = 1; i <= 4; i++) {
        h += one("d.garden_z" + i + "_sw", "switch_any", T("Zona {n}: elettrovalvola", { n: i }), i === 1 ? T("es. irrigazione prato") : "") +
          multi("g" + i + ".moist", "moisture", T("Zona {n}: umidità terreno", { n: i }), i === 1 ? T("sensori in %, anche più di uno per zona") : "");
      }
      return h;
    }
    function renderInfra() {
      return '<p class="note-sm">' + esc(T("Monitoraggio hardware del server Home Assistant (Mini PC) e del gruppo di continuità (UPS tramite NUT).")) + "</p>" +
        '<div class="hf-group"><h4><i class="mdi mdi-server"></i>' + esc(T("Server Home Assistant (Mini PC)")) + '</h4></div>' +
        /* 3.8.3 · issue #2: i sensori di System Monitor nascono disattivati, quindi non compaiono in nessun elenco finché non si attivano */
        '<p class="note-sm">' + esc(T("I sensori di System Monitor (CPU, memoria, temperatura, disco) nascono disattivati: per sceglierli qui attivali prima in Impostazioni → Dispositivi e servizi → System Monitor → entità.")) + "</p>" +
        one("d.server_cpu", "sensor_any", T("Utilizzo CPU"), T("percentuale %")) +
        one("d.server_ram", "sensor_any", T("Memoria RAM"), T("percentuale %")) +
        one("d.server_temp", "sensor_any", T("Temperatura CPU"), T("gradi °C")) +
        one("d.server_disk", "sensor_any", T("Utilizzo Disco"), T("percentuale %")) +
        '<div class="hf-group"><h4><i class="mdi mdi-battery-charging"></i>' + esc(T("Gruppo di Continuità (UPS NUT)")) + '</h4></div>' +
        one("d.ups_battery", "sensor_any", T("Livello Batteria UPS"), T("percentuale %")) +
        one("d.ups_load", "sensor_any", T("Carico UPS"), T("percentuale % o W")) +
        one("d.ups_runtime", "sensor_any", T("Autonomia Residua"), T("minuti rimanenti")) +
        one("d.ups_status", "sensor_any", T("Stato Linea UPS"), T("Online / Su batteria")) +
        one("d.ups_voltage", "sensor_any", T("Tensione"), T("Volt V"));
    }
    function renderScenes() {
      var h = '<p class="note-sm">' + esc(T("Cosa accende ogni scena: tutte le altre luci della plancia si spengono. Puoi scegliere anche una scena o uno script di Home Assistant. Una scena vuota non compare.")) + "</p>";
      h += multi("s.morning", "scene", T("Buongiorno"), "") + multi("s.cinema", "scene", T("Cinema"), "") + multi("s.dinner", "scene", T("Cena"), "");
      if (D.devices.alarm) {
        h += '<div class="row"><span class="grow">' + esc(T("Buonanotte inserisce l'allarme notte")) + '</span><button class="toggle" type="button" data-a="tog" data-f="s.night_alarm" aria-pressed="' + D.scenes.night_alarm + '" aria-label="' + esc(T("Buonanotte inserisce l'allarme notte")) + '"></button></div>';
        h += '<div class="row"><span class="grow">' + esc(T("Esco di casa inserisce l'allarme fuori casa")) + '</span><button class="toggle" type="button" data-a="tog" data-f="s.away_alarm" aria-pressed="' + D.scenes.away_alarm + '" aria-label="' + esc(T("Esco di casa inserisce l'allarme fuori casa")) + '"></button></div>';
      }
      return h;
    }
    function render(keepScroll) {
      var y = body.scrollTop;
      tabsBox.innerHTML = "";
      TABS.forEach(function (t) {
        var b = el("button", "", '<i class="mdi ' + t[2] + '"></i>' + esc(t[1]), { type: "button", role: "tab", "aria-selected": t[0] === tab ? "true" : "false", "aria-pressed": t[0] === tab ? "true" : "false" });
        b.addEventListener("click", function () { tab = t[0]; render(); body.scrollTop = 0; });
        tabsBox.appendChild(b);
      });
      body.innerHTML = { rooms: renderRooms, climate: renderClimate, energy: renderEnergy, security: renderSecurity, weather: renderWeather, robot: renderRobot, garden: renderGarden, infra: renderInfra, scenes: renderScenes }[tab]();
      api.hydrate(body); api.hydrate(tabsBox);
      if (keepScroll) body.scrollTop = y;
      $("#hb-save").disabled = !dirty();
    }

    /* ------------------------------------------------------------------ azioni */
    function move(arr, i, d) { var j = i + d; if (j < 0 || j >= arr.length) return; var x = arr[i]; arr[i] = arr[j]; arr[j] = x; }
    body.addEventListener("click", function (e) {
      var b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
      var a = b.dataset.a, f = b.dataset.f, i = +b.dataset.i, ids;
      if (a === "vac-m") { D.devices.vacuum_model = b.dataset.m; render(true); return; }
      if (a === "room") { openRoom = openRoom === i ? -1 : i; render(true); if (openRoom === i) later0(function () { var r = $('.hr[data-i="' + i + '"]', body); if (r) r.scrollIntoView({ block: "nearest", behavior: "smooth" }); }); return; }
      e.stopPropagation();
      if (a === "rup" || a === "rdown") { move(D.rooms, i, a === "rup" ? -1 : 1); if (openRoom === i) openRoom = i + (a === "rup" ? -1 : 1); }
      else if (a === "rdel") {
        if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.classList.add("sure"); b.title = T("Tocca ancora per eliminare"); api.toast(T("Tocca ancora il cestino per eliminare «{n}»", { n: D.rooms[i].name }), "mdi-delete-alert", "var(--warn)"); setTimeout(function () { b.dataset.sure = ""; b.classList.remove("sure"); }, 3500); return; }
        D.rooms.splice(i, 1); openRoom = -1;
      }
      else if (a === "radd") {
        D.rooms.push(newRoom(null, T("Nuova stanza"), "salotto"));
        openRoom = D.rooms.length - 1; render(true);
        later0(function () { var inp = $('.hr.open .hf-in', body); if (inp) { inp.scrollIntoView({ block: "center", behavior: "smooth" }); inp.focus(); inp.select(); } });
        return;
      }
      else if (a === "img") D.rooms[i].image = b.dataset.v;
      else if (a === "rm") { ids = list(getF(f)).filter(function (x) { return x !== b.dataset.id; }); setF(f, ids); }
      else if (a === "up" || a === "down") { ids = list(getF(f)); move(ids, ids.indexOf(b.dataset.id), a === "up" ? -1 : 1); setF(f, ids); }
      else if (a === "clr") setF(f, null);
      else if (a === "tog") setF(f, !getF(f));
      else if (a === "add") { openPick(f, b.dataset.k, b.dataset.m === "1", b.dataset.l); return; }
      render(true);
    });
    body.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.dataset && e.target.dataset.a === "room") { e.preventDefault(); e.target.click(); } });
    body.addEventListener("input", function (e) {
      var t = e.target; if (!t.dataset || !t.dataset.f) return;
      setF(t.dataset.f, t.value);
      var head = t.closest(".hr"), b = head && $(".hr-t b", head); if (b) b.textContent = t.value || T("Senza nome");
      $("#hb-save").disabled = !dirty();
    });
    function later0(fn) { setTimeout(fn, 30); }

    /* ------------------------------------------------------------------ scelta delle entità */
    function openPick(f, kind, multiple, label) {
      var m = /^r(\d+)\./.exec(f), room = m ? D.rooms[+m[1]] : null, used = {};
      if (room && kind === "lights") D.rooms.forEach(function (r) { if (r !== room) r.lights.forEach(function (id) { used[id] = r.name; }); });
      P = { f: f, kind: kind, multiple: multiple, sel: multiple ? list(getF(f)) : [], area: room ? room.area_id : null, used: used, q: "" };
      $("#hk-title").textContent = label;
      $("#hk-sub").textContent = multiple ? T("Tocca per aggiungere o togliere, poi Fatto") : T("Tocca quello giusto");
      $("#hk-done").hidden = !multiple;
      var q = $("#hk-q"); q.value = "";
      pickBox.hidden = false; renderPick();
      setTimeout(function () { q.focus(); }, 60);
    }
    function closePick() { P = null; pickBox.hidden = true; }
    function renderPick() {
      var h = H(), K = KINDS[P.kind], q = P.q.toLowerCase(), rows = [];
      Object.keys((h && h.states) || {}).forEach(function (id) {
        var s = h.states[id], e = reg(id);
        if (!K.ok(id, s)) return;
        var chosen = P.sel.indexOf(id) > -1;
        /* niente entità nascoste o di configurazione (tranne quelle già scelte) */
        if (!chosen && e && (e.hidden || (e.entity_category && (/^(light|switch)\./.test(id) || (K.loose && untyped(id, s)))))) return;
        var a = areaOf(id), an = areaName(a), n = name(id);
        if (q && (n + " " + id + " " + an).toLowerCase().indexOf(q) < 0) return;
        rows.push({ id: id, n: n, an: an, near: !!(P.area && a === P.area), s: s, chosen: chosen, un: !!K.loose && untyped(id, s) });
      });
      rows.sort(function (x, y) { return (K.rank ? K.rank(y.id, y.s) - K.rank(x.id, x.s) : 0) || (y.near - x.near) || x.n.localeCompare(y.n); });
      var more = rows.length > 250; rows = rows.slice(0, 250);
      var cur = P.multiple ? null : getF(P.f), sep = false;
      $("#hk-list").innerHTML = rows.map(function (r) {
        var on = P.multiple ? r.chosen : r.id === cur, warn = P.kind === "lights" && looksAppliance(r.id), top = "";
        if (r.un && !sep) { sep = true; top = '<p class="hk-sep" role="presentation"><b>' + esc(T("Sensori senza tipo")) + "</b> " + esc(T("Non dicono a Home Assistant che cosa sono (capita con quelli fatti con ESP32). Se uno è il tuo, sceglilo lo stesso.")) + "</p>"; }
        return top + '<button class="hk-row' + (on ? " on" : "") + (na(r.s) ? " na" : "") + '" type="button" role="option" aria-selected="' + on + '" data-id="' + esc(r.id) + '">' +
          '<span class="hk-ck"><i class="mdi mdi-check"></i></span><span class="hk-t"><b>' + esc(r.n) + (warn ? ' <i class="mdi mdi-alert hk-w" title="' + esc(T("Sembra un elettrodomestico o una presa, non una luce")) + '"></i>' : "") + "</b><small>" + esc(r.id + (r.an ? " · " + r.an : "") + " · " + stateTxt(r.s)) + "</small></span>" +
          (P.used[r.id] ? '<em class="tag">' + esc(T("già in {n}", { n: P.used[r.id] })) + "</em>" : "") + "</button>";
      }).join("") + (more ? '<p class="hf-empty">' + esc(T("Ce ne sono altre: scrivi qualcosa per cercarle")) + "</p>" : "") + (!rows.length ? '<p class="hf-empty">' + esc(T("Nessuna entità trovata")) + "<br>" + esc(T("Se esiste ma non compare, potrebbe essere disattivata: attivala in Impostazioni → Dispositivi e servizi → Entità.")) + "</p>" : "");
      api.hydrate($("#hk-list"));
      $("#hk-count").textContent = P.multiple ? T(P.sel.length === 1 ? "{n} scelta" : "{n} scelte", { n: P.sel.length }) : "";
    }
    $("#hk-list").addEventListener("click", function (e) {
      var b = e.target.closest("[data-id]"); if (!b || !P) return;
      var id = b.dataset.id;
      if (!P.multiple) { setF(P.f, id); closePick(); render(true); return; }
      var i = P.sel.indexOf(id); if (i > -1) P.sel.splice(i, 1); else P.sel.push(id);
      var y = $("#hk-list").scrollTop; renderPick(); $("#hk-list").scrollTop = y;
    });
    $("#hk-q").addEventListener("input", function (e) { if (P) { P.q = e.target.value; renderPick(); } });
    $("#hk-done").addEventListener("click", function () { if (P) setF(P.f, P.sel.slice()); closePick(); render(true); });
    $("#hk-close").addEventListener("click", closePick);

    /* ------------------------------------------------------------------ apri, chiudi, salva */
    function show() { box.classList.add("open"); box.setAttribute("aria-hidden", "false"); setTimeout(function () { $("#hb-close").focus({ preventScroll: true }); }, 300); }
    function close() { closePick(); box.classList.remove("open"); box.setAttribute("aria-hidden", "true"); D = null; resetCancel(); }
    function resetCancel() { clearTimeout(confirmT); var c = $("#hb-cancel"); c.dataset.sure = ""; c.textContent = T("Annulla"); }
    function askClose() {
      if (!dirty()) { close(); return; }
      var c = $("#hb-cancel");
      if (c.dataset.sure === "1") { close(); return; }
      c.dataset.sure = "1"; c.textContent = T("Scarta le modifiche?");
      api.toast(T("Hai modifiche non salvate: tocca di nuovo per scartarle"), "mdi-alert-circle", "var(--warn)");
      clearTimeout(confirmT); confirmT = setTimeout(resetCancel, 4000);
    }
    /* gli elenchi vuoti degli altri sensori di umidità non si salvano: con un sensore solo la configurazione resta quella di prima */
    function tidy(d) {
      var o = {};
      Object.keys(d).forEach(function (k) { if (!/^garden_z\d_moist_more$/.test(k) || d[k].length) o[k] = d[k]; });
      return o;
    }
    function save() {
      var bad = D.rooms.map(function (r, i) { return r.name.trim() ? -1 : i; }).filter(function (i) { return i > -1; })[0];
      if (bad !== undefined) { tab = "rooms"; openRoom = bad; render(); api.toast(T("Dai un nome a ogni stanza"), "mdi-alert-circle", "var(--warn)"); return; }
      var btn = $("#hb-save"); btn.disabled = true;
      var payload = { type: "aurora_glass/config/save", entry_id: api.entryId, rooms: D.rooms.map(function (r) { return newRoom(r.area_id, r.name.trim(), r.image, r); }),
        devices: tidy(D.devices), scenes: D.scenes };
      H().callWS(payload).then(function () {
        close();
        api.toast(T("Salvato: la plancia si aggiorna su tutti i dispositivi"), "mdi-content-save-check", "var(--ok)");
        api.saved();
      }).catch(function (err) {
        btn.disabled = false;
        api.toast(T("Non salvato: {e}", { e: (err && err.message) || T("errore di Home Assistant") }), "mdi-alert-circle", "var(--warn)");
      });
    }
    $("#hb-save").addEventListener("click", save);
    $("#hb-cancel").addEventListener("click", askClose);
    $("#hb-close").addEventListener("click", askClose);
    box.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      if (P) closePick(); else askClose();
    });

    return {
      open: function (t, room) {
        var h = H();
        if (!h || !h.callWS) return;
        h.callWS({ type: "aurora_glass/config", entry_id: api.entryId }).then(function (r) {
          D = normalize(r); orig = JSON.stringify(D);
          tab = TABS.some(function (x) { return x[0] === t; }) ? t : "rooms";
          openRoom = typeof room === "number" ? room : -1;
          resetCancel(); closePick(); render(); body.scrollTop = 0; show();
        }).catch(function (err) {
          api.toast(T("Non riesco a leggere la configurazione: {e}", { e: (err && err.message) || T("errore di Home Assistant") }), "mdi-alert-circle", "var(--warn)");
        });
      },
      isOpen: function () { return box.classList.contains("open"); },
      close: close
    };
  };
})(window);


/* ---- tariffe.js ---- */
/* ============================================================================
   AURORA GLASS — tariffe a fasce orarie e prezzo da un sensore (3.10.0)
   Qui ci sono solo i conti, senza pagina e senza Home Assistant: si provano da soli con tools/check_tariffe.mjs.

   Una tariffa è scritta così (devices.tariff nell'integrazione, entities.energy.tariff nella scheda a mano):
     { f1: 0.29, f23: 0.26 }            due fasce
     { f1: 0.29, f2: 0.27, f3: 0.24 }   tre fasce
     { entity: "sensor.prezzo" }        il prezzo di adesso lo dice un sensore
   Senza tariffa la sezione Energia resta quella di sempre: kWh × prezzo unico.

   Fasce, uguali per tutti i contratti (ARERA, https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/fasce-orarie):
     F1   lunedì-venerdì 8-19
     F2   lunedì-venerdì 7-8 e 19-23, sabato 7-23
     F3   lunedì-sabato 23-7, domeniche e festivi tutto il giorno
     F23  F2 e F3 insieme
   ========================================================================== */
(function (g) {
  "use strict";

  /* Festivi che contano per le fasce: l'elenco dell'ARERA (testo integrato della vendita, tabella delle fasce orarie), più il
     lunedì di Pasqua. Il 4 ottobre, festa nazionale dal 2026, in quell'elenco non c'è: per le fasce è un giorno come gli altri. */
  var HOLIDAYS = ["1-1", "1-6", "4-25", "5-1", "6-2", "8-15", "11-1", "12-8", "12-25", "12-26"];
  var easterMon = {};
  function easterMonday(y) {
    if (easterMon[y]) return easterMon[y];
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), h = (19 * a + b - d - Math.floor((b - f + 1) / 3) + 15) % 30;
    var l = (32 + 2 * e + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    var x = new Date(y, Math.floor(n / 31) - 1, n % 31 + 2);   /* Pasqua + 1 */
    return (easterMon[y] = (x.getMonth() + 1) + "-" + x.getDate());
  }
  function holiday(d) { var k = (d.getMonth() + 1) + "-" + d.getDate(); return HOLIDAYS.indexOf(k) > -1 || easterMonday(d.getFullYear()) === k; }
  /* fascia di un momento (ora locale): 0 = F1, 1 = F2, 2 = F3 */
  function band(ts) {
    var d = new Date(ts), h = d.getHours(), w = d.getDay();
    if (h < 7 || h >= 23 || w === 0 || holiday(d)) return 2;
    return w < 6 && h >= 8 && h < 19 ? 0 : 1;
  }

  /* tariffa scritta nella configurazione → { bands: [{ id, p, c }], of } oppure { entity }; null se manca o è incompleta.
     of: per ogni fascia ARERA la voce della tariffa che la paga; c: colore (F23 usa quello di F3) */
  function from(x) {
    if (!x || typeof x !== "object") return null;
    if (x.entity) return { entity: String(x.entity) };
    var p = {}; ["f1", "f2", "f3", "f23"].forEach(function (k) { var v = parseFloat(x[k]); p[k] = v > 0 ? v : 0; });
    if (p.f1 && p.f2 && p.f3) return { bands: [{ id: "F1", p: p.f1, c: 1 }, { id: "F2", p: p.f2, c: 2 }, { id: "F3", p: p.f3, c: 3 }], of: [0, 1, 2] };
    if (p.f1 && p.f23) return { bands: [{ id: "F1", p: p.f1, c: 1 }, { id: "F23", p: p.f23, c: 3 }], of: [0, 1, 1] };
    return null;
  }
  /* voce della tariffa in un momento, e quando cambia (al massimo tra 5 giorni: ponti e festivi in fila) */
  function at(t, ts) { return t.of[band(ts)]; }
  function next(t, ts) {
    var i = at(t, ts), h = new Date(ts); h.setMinutes(0, 0, 0);
    for (var k = 1; k <= 120; k++) { var x = h.getTime() + k * 3600e3; if (at(t, x) !== i) return { i: at(t, x), at: x }; }
    return null;
  }

  /* unità di un sensore di prezzo: è un prezzo dell'energia? e per quanto va moltiplicato per averlo al kWh nella valuta intera? */
  function isPrice(u) { return /\/\s*[km]wh\s*$/i.test(String(u || "")); }
  function unit(u) {
    u = String(u || "");
    if (/\/\s*mwh\s*$/i.test(u)) return 0.001;
    if (/^\s*(ct|cts|cent|cents|c€|€c|eurocent|¢|c|p|øre|öre|ore)\s*\/\s*kwh\s*$/i.test(u)) return 0.01;
    return 1;
  }

  /* consumi di un periodo. k: kWh per fascia ARERA · c: costo delle ore di cui si conosce il prezzo · e: kWh senza prezzo registrato */
  function bucket() { return { k: [0, 0, 0], c: 0, e: 0 }; }
  function put(o, ts, kwh, p) { o.k[band(ts)] += kwh; if (typeof p === "number") o.c += kwh * p; else o.e += kwh; }
  function merge(o, x) { x.k.forEach(function (v, i) { o.k[i] += v; }); o.c += x.c; o.e += x.e; return o; }
  function total(o) { return o.k[0] + o.k[1] + o.k[2]; }
  /* kWh per voce della tariffa: [F1, F23] o [F1, F2, F3] */
  function split(t, o) { var r = t.bands.map(function () { return 0; }); o.k.forEach(function (v, i) { r[t.of[i]] += v; }); return r; }
  /* prezzo medio pagato in un periodo; now = prezzo di adesso (vale per le ore senza prezzo registrato). null = non si sa */
  function avg(t, o, now) {
    if (!o) return null;
    var tot = total(o);
    if (!(tot > 0)) return now;
    if (!t.entity) return split(t, o).reduce(function (s, v, i) { return s + v * t.bands[i].p; }, 0) / tot;
    return o.e > 0 && now === null ? null : (o.c + o.e * (now || 0)) / tot;
  }
  /* con il prezzo da un sensore: buona parte delle ore non ha un prezzo registrato, quindi il costo è una stima */
  function guessed(t, o) { return !!(t.entity && o && o.e > total(o) * 0.02); }

  function two(n) { return (n < 10 ? "0" : "") + n; }
  function monthKey(d) { return d.getFullYear() + "-" + two(d.getMonth() + 1); }
  function dayKey(d) { return monthKey(d) + "-" + two(d.getDate()); }
  /* ore del contatore ({ start: ms, change: kWh }) divise per giorno e per mese; prices: { ms: prezzo } */
  function tally(rows, since, prices) {
    var out = { days: {}, months: {} };
    rows.forEach(function (r) {
      if (r.start < since || !(r.change > 0)) return;
      var d = new Date(r.start), p = prices ? prices[r.start] : undefined;
      [[out.days, dayKey(d)], [out.months, monthKey(d)]].forEach(function (x) { put(x[0][x[1]] || (x[0][x[1]] = bucket()), r.start, r.change, p); });
    });
    return out;
  }
  /* da quando leggere le ore: gli ultimi 14 giorni e i mesi che servono (da gennaio, e il mese scorso) che non sono già da parte.
     I mesi finiti non cambiano più: si leggono una volta sola */
  function since(now, kept) {
    var y = now.getFullYear(), m = now.getMonth(), cur = new Date(y, m, 1), d = new Date(y, Math.min(0, m - 1), 1), d14 = new Date(y, m, now.getDate() - 13);
    while (d < cur && kept[monthKey(d)]) d = new Date(d.getFullYear(), d.getMonth() + 1, 1);
    return d < d14 ? d : d14;
  }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function pack(o) { return o.k.concat([o.c, o.e]).map(r3); }
  function unpack(a) { return { k: [+a[0] || 0, +a[1] || 0, +a[2] || 0], c: +a[3] || 0, e: +a[4] || 0 }; }

  g.AuroraTariffe = { band: band, holiday: holiday, from: from, at: at, next: next, isPrice: isPrice, unit: unit, bucket: bucket, put: put, merge: merge, total: total, split: split,
    avg: avg, guessed: guessed, monthKey: monthKey, dayKey: dayKey, tally: tally, since: since, pack: pack, unpack: unpack };
})(typeof window !== "undefined" ? window : globalThis);


/* ---- aurora-app.js ---- */
/* ============================================================================
   AURORA GLASS v3 — logica dell'interfaccia
   Una sola codebase per due usi:
   · anteprima (index.html): dati finti, tutto simulato
   · scheda di Home Assistant (ha/): dati veri delle entità, servizi veri
   ctx = { root, host, layer, scroll, assets, live, embedded, haIcons, config, call, moreInfo }
   ========================================================================== */
(function (g) {
  "use strict";
  /* 3.9.3 · i moduli di questa versione si prendono subito. Se nella pagina c'è anche una vecchia copia di Aurora
     (per esempio la risorsa /local/aurora-v3/aurora-v3.js), quando arriva sostituisce window.AMB, FX e AR: la scheda e
     i pacchetti finivano per disegnare mondi ed effetti con il motore vecchio (sul telefono il mondo sfarfallava). */
  var AMB = g.AMB, FX = g.FX, AR = g.AR, I18N = g.AuroraI18n, MODS = { AMB: AMB, FX: FX, AR: AR, AuroraI18n: I18N };
  /* 3.10.0 · lo stesso per i conti delle tariffe e per la finestra «Stanze e dispositivi»: quella di una copia vecchia
     non conosce le voci nuove e, salvando, le perderebbe */
  var TF = g.AuroraTariffe, HOMEED = g.AuroraHomeEditor;
  function ownMods() {
    var other = false;
    Object.keys(MODS).forEach(function (k) { if (MODS[k] && g[k] !== MODS[k]) { other = true; g[k] = MODS[k]; } });
    if (other && !ownMods.warned) {
      ownMods.warned = true;
      try { console.warn("Aurora Glass: nella pagina c'è anche una vecchia copia di Aurora (per esempio la risorsa /local/aurora-v3/aurora-v3.js) che sostituiva i moduli di questa versione. Toglila da Impostazioni → Plance → Risorse."); } catch (e) {}
    }
  }
  /* la vecchia scheda Aurora v3, se è già nella pagina: card-wrapper.js la rimette al suo posto, altrimenti la sua plancia non si apre */
  g.AuroraAppPrima = g.AuroraApp;
  g.AuroraApp = function (ctx) {
    ownMods();
    var ROOT = ctx.root, HOST = ctx.host, LAYER = ctx.layer || HOST, SCROLL = ctx.scroll || window;
    var LIVE = !!ctx.live, HA = !!ctx.haIcons, EMB = !!ctx.embedded, CFG = ctx.config || {};
    var VERSION = ctx.version || "999.0.0";   /* l'anteprima conta come l'ultima versione */
    /* lingua: "it" o "en" (config language, poi la lingua di Home Assistant); T() traduce le frasi italiane del codice */
    var T = I18N.make(ctx.lang || CFG.language), LOC = T.loc;
    var CUR = CFG.currency || "€", CUR_ICON = { "€": "mdi-currency-eur", "$": "mdi-currency-usd", "£": "mdi-currency-gbp", "CHF": "mdi-currency-fra" }[CUR] || "mdi-cash";
    var $ = function (s, r) { return (r || ROOT).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || ROOT).querySelectorAll(s)); };
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var timers = [], unbinds = [], running = false;
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function store(k, v) { try { if (v === undefined) return localStorage.getItem("aurora-v3-" + k); localStorage.setItem("aurora-v3-" + k, v); } catch (e) {} return null; }
    function every(fn, ms) { var id = setInterval(fn, ms); timers.push(id); return id; }
    function later(fn, ms) { var id = setTimeout(fn, ms); timers.push(id); return id; }
    function on(target, ev, fn, opt) { target.addEventListener(ev, fn, opt); unbinds.push(function () { target.removeEventListener(ev, fn, opt); }); }

    /* ------------------------------------------------------------------ icone (ha-icon dentro Home Assistant, webfont MDI nell'anteprima) */
    function hydrate(node) {
      if (!HA) return;
      $$("i.mdi", node || ROOT).forEach(function (i) {
        if (i.dataset.hy) return;
        var n = null; i.classList.forEach(function (c) { if (!n && /^mdi-/.test(c)) n = c.slice(4); });
        if (!n) return;
        i.dataset.hy = "1"; var hi = document.createElement("ha-icon"); hi.setAttribute("icon", "mdi:" + n); i.textContent = ""; i.appendChild(hi);
      });
    }
    /* 3.9.1 · icone e testi si toccano solo se cambiano: un'icona di Home Assistant reimpostata si svuota e si ridisegna
       (su telefono si vede lampeggiare), un testo riscritto uguale fa ridisegnare la sua zona */
    function setIco(node, name) {
      if (!node) return;
      name = name.replace(/^mdi-/, "");
      if (HA) { var h = $("ha-icon", node); if (!h) { node.classList.add("mdi"); node.innerHTML = "<ha-icon></ha-icon>"; node.dataset.hy = "1"; h = $("ha-icon", node); } if (h.getAttribute("icon") !== "mdi:" + name) h.setAttribute("icon", "mdi:" + name); }
      else { var cn = "mdi mdi-" + name + (node.classList.contains("bolt") ? " bolt" : ""); if (node.className !== cn) node.className = cn; }
    }
    function setText(node, s) { if (node && node.textContent !== s) node.textContent = s; }
    /* 3.9.1 · aggiorna un contenitore con l'HTML nuovo senza ricreare quello che c'è: se la forma è la stessa (stessi elementi
       nello stesso ordine) cambiano solo attributi e testi e le icone restano al loro posto. Prima innerHTML ricreava tutto a ogni
       valore nuovo (consumi, costo, KPI, stazione meteo) e su telefono le icone lampeggiavano mentre si ricaricavano.
       Restituisce "same" (niente da fare), "patched" (aggiornato al suo posto) o "replaced" (ricreato: i gestori vanno ricollegati). */
    function isIco(n) { return n.nodeType === 1 && n.tagName === "I" && n.classList.contains("mdi"); }
    function sameShape(a, b) {
      if (a.nodeType !== b.nodeType) return false;
      if (a.nodeType !== 1) return true;
      if (a.tagName !== b.tagName) return false;
      if (isIco(a)) return isIco(b);
      if (a.childNodes.length !== b.childNodes.length) return false;
      for (var i = 0; i < a.childNodes.length; i++) if (!sameShape(a.childNodes[i], b.childNodes[i])) return false;
      return true;
    }
    function patchNode(a, b) {
      if (a.nodeType !== 1) { if (a.data !== b.data) a.data = b.data; return; }
      if (isIco(a)) {
        if (a.className !== b.className) {
          a.className = b.className;
          var nm = null; b.classList.forEach(function (c) { if (!nm && /^mdi-/.test(c)) nm = c; });
          if (HA && nm) setIco(a, nm);
        }
        return;
      }
      var i, at;
      for (i = a.attributes.length - 1; i >= 0; i--) { at = a.attributes[i]; if (!b.hasAttribute(at.name)) a.removeAttribute(at.name); }
      for (i = 0; i < b.attributes.length; i++) { at = b.attributes[i]; if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value); }
      for (i = 0; i < a.childNodes.length; i++) patchNode(a.childNodes[i], b.childNodes[i]);
    }
    function patchHTML(box, html) {
      if (box.dataset.sig === html) return "same";
      box.dataset.sig = html;
      var tpl = document.createElement("template"); tpl.innerHTML = html;
      var nw = tpl.content.childNodes, cur = box.childNodes, ok = cur.length === nw.length && cur.length > 0;
      for (var i = 0; ok && i < cur.length; i++) ok = sameShape(cur[i], nw[i]);
      if (ok) { for (i = 0; i < cur.length; i++) patchNode(cur[i], nw[i]); return "patched"; }
      box.innerHTML = html; hydrate(box);
      return "replaced";
    }
    function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
    function el(tag, cls, html, attrs) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) { e.innerHTML = html; hydrate(e); } if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e; }
    var PEN = '<span class="edit-badge"><i class="mdi mdi-pencil"></i></span>';

    /* ------------------------------------------------------------------ immagini dei pulsanti */
    var BASE = ctx.assets || "assets/btn/", IMG = {};
    ["luce_salotto", "luce_ingresso", "luce_corridoio", "luce_cucina", "luce_balcone", "luce_camera", "luce_cameretta", "luce_bagno_piccolo", "luce_bagno_doccia", "luce_lavanderia", "luce_sgabuzzino",
     "scena_buongiorno", "scena_cinema", "scena_cena", "scena_notte", "scena_esco",
     "sensore_movimento", "sensore_porta", "sensore_finestra", "sensore_cancello", "sensore_fumo"].forEach(function (k) { IMG[k] = { kind: "pair", off: BASE + k + "_off.png", on: BASE + k + "_on.gif" }; });
    IMG.allarme_off = { kind: "single", src: BASE + "allarme_off.png" };
    ["allarme_notte", "allarme_fuori", "allarme_scattato"].forEach(function (k) { IMG[k] = { kind: "single", src: BASE + k + ".gif" }; });
    IMG.clima_off = { kind: "single", src: BASE + "clima_off.png" };
    ["cool", "heat", "dry", "fan", "auto"].forEach(function (k) { IMG["clima_" + k] = { kind: "single", src: BASE + "clima_" + k + ".gif" }; });
    var LIBGROUPS = [[T("Luci"), "luce_"], [T("Scene"), "scena_"], [T("Sensori"), "sensore_"], [T("Allarme"), "allarme_"], [T("Clima"), "clima_"]];
    var LIBNAMES = { luce_salotto: "Salotto", luce_ingresso: "Ingresso", luce_corridoio: "Corridoio", luce_cucina: "Cucina", luce_balcone: "Balcone", luce_camera: "Camera", luce_cameretta: "Cameretta", luce_bagno_piccolo: "Bagno 1", luce_bagno_doccia: "Doccia", luce_lavanderia: "Lavanderia", luce_sgabuzzino: "Sgabuzzino",
      scena_buongiorno: "Buongiorno", scena_cinema: "Cinema", scena_cena: "Cena", scena_notte: "Notte", scena_esco: "Esco", sensore_movimento: "Movimento", sensore_porta: "Porta", sensore_finestra: "Finestra", sensore_cancello: "Cancello", sensore_fumo: "Fumo", allarme_off: "Off", allarme_notte: "Notte", allarme_fuori: "Fuori", allarme_scattato: "Scattato", clima_off: "Spento", clima_cool: "Freddo", clima_heat: "Caldo", clima_dry: "Deumidifica", clima_fan: "Ventola", clima_auto: "Auto" };
    Object.keys(LIBNAMES).forEach(function (k) { LIBNAMES[k] = T(LIBNAMES[k]); });
    var OV = {};
    try { OV = JSON.parse(store("img") || "{}") || {}; } catch (e) { OV = {}; }
    function saveOV() { try { localStorage.setItem("aurora-v3-img", JSON.stringify(OV)); return true; } catch (e) { toast(T("Immagine troppo grande: non riesco a salvarla"), "mdi-alert-circle", "var(--warn)"); return false; } }
    function resolve(ov, base, onState) {
      var o = OV[ov] || null, b = IMG[base];
      if (!b) return "";
      if (b.kind === "single") return (o && o.src) || b.src;
      return (o && o[onState ? "on" : "off"]) || b[onState ? "on" : "off"];
    }
    function refreshImg(node) {
      var im = $("img", node);
      if (!im) return;
      var src = resolve(node.dataset.ov || node.dataset.img, node.dataset.img, node.dataset.on === "1");
      if (im.getAttribute("src") !== src) im.setAttribute("src", src);
    }
    function refreshAll() { $$("[data-img]").forEach(refreshImg); }

    /* ------------------------------------------------------------------ dati */
    /* Disposizione predefinita: 11 luci in 5 stanze, con i nomi di esempio. Se la config ha "rooms:"
       (la scrive la procedura guidata dell'integrazione, o a mano) stanze, luci e sensori vengono da lì. */
    var LIGHTS = {
      salotto: [T("Salotto"), "luce_salotto", "mdi-sofa"], ingresso: [T("Ingresso"), "luce_ingresso", "mdi-door"], corridoio: [T("Corridoio"), "luce_corridoio", "mdi-wall-sconce-flat"],
      cucina: [T("Cucina"), "luce_cucina", "mdi-chef-hat"], balcone: [T("Balcone"), "luce_balcone", "mdi-outdoor-lamp"], camera: [T("Camera"), "luce_camera", "mdi-bed-king"], cameretta: [T("Cameretta"), "luce_cameretta", "mdi-teddy-bear"],
      bagno_piccolo: [T("Bagno piccolo"), "luce_bagno_piccolo", "mdi-toilet"], bagno_doccia: [T("Bagno doccia"), "luce_bagno_doccia", "mdi-shower-head"], lavanderia: [T("Lavanderia"), "luce_lavanderia", "mdi-washing-machine"], sgabuzzino: [T("Sgabuzzino"), "luce_sgabuzzino", "mdi-package-variant-closed"]
    };
    var ROOMS = [
      { n: T("Zona giorno"), ic: "mdi-sofa", c: "#8B5CF6", w: 3, l: ["salotto", "ingresso", "corridoio"], s: ["salotto", "ingresso", "corridoio"], o: ["ingresso", "balcone_salotto"], cv: ["tapparella_salotto"] },
      { n: T("Cucina"), ic: "mdi-chef-hat", c: "#F59E0B", w: 3, l: ["cucina", "balcone"], s: ["cucina"], o: ["balcone_cucina"], sm: ["cucina"], cell: true },
      { n: T("Zona notte"), ic: "mdi-bed-king", c: "#3B82F6", w: 2, l: ["camera", "cameretta"], s: ["camera", "cameretta"], o: ["cameretta", "balcone_camera"], cv: ["tenda_camera"] },
      { n: T("Bagni"), ic: "mdi-shower-head", c: "#14B8A6", w: 2, l: ["bagno_piccolo", "bagno_doccia"], s: [], o: ["bagno"] },
      { n: T("Servizi"), ic: "mdi-washing-machine", c: "#22C55E", w: 2, l: ["lavanderia", "sgabuzzino"], s: ["lavanderia", "sgabuzzino"], o: ["lavanderia"] }
    ];
    ROOMS.forEach(function (r) { r.t = r.l.slice(); });
    var MOTION = [["salotto", T("Salotto")], ["ingresso", T("Ingresso")], ["cucina", T("Cucina")], ["corridoio", T("Corridoio")], ["cameretta", T("Cameretta")], ["lavanderia", T("Lavanderia")], ["sgabuzzino", T("Sgabuzzino")], ["camera", T("Camera")]];
    var OPENS = { ingresso: [T("Porta ingresso"), "sensore_porta", T("Aperta"), T("Chiusa")], balcone_salotto: [T("Balcone salotto"), "sensore_finestra", T("Aperto"), T("Chiuso")], balcone_cucina: [T("Balcone cucina"), "sensore_finestra", T("Aperto"), T("Chiuso")],
      cameretta: [T("Finestra cameretta"), "sensore_finestra", T("Aperta"), T("Chiusa")], balcone_camera: [T("Balcone camera"), "sensore_finestra", T("Aperto"), T("Chiuso")], bagno: [T("Finestra bagno"), "sensore_finestra", T("Aperta"), T("Chiusa")], lavanderia: [T("Finestra lavanderia"), "sensore_finestra", T("Aperta"), T("Chiusa")], cancello: [T("Serratura"), "sensore_cancello", T("Sbloccata"), T("Bloccata")] };
    /* 3.9.0 · tapparelle e tende: chiave → [nome, tipo (device_class o null)]; nell'anteprima due di esempio */
    var COVERS = { tapparella_salotto: [T("Tapparella salotto"), "shutter"], tenda_camera: [T("Tenda camera"), "curtain"] };
    /* 3.10.0 · rilevatori di fumo, gas e monossido: chiave → { n: nome, own: nome scritto nella config, type, room } */
    var SMOKES = { cucina: { n: T("Cucina"), own: false, type: "smoke", room: T("Cucina") } };
    var TLBL = {};
    Object.keys(LIGHTS).forEach(function (k) { TLBL[k] = LIGHTS[k][0]; });
    var OP = {}, OPNA = {}, motNa = 0;
    var SCENES = [
      { id: "morning", n: T("Buongiorno"), sub: T("Cucina, corridoio, bagno"), img: "scena_buongiorno", ic: "mdi-weather-sunset-up", s1: "#F59E0B", s2: "#F43F5E", lights: ["cucina", "corridoio", "bagno_piccolo"], alarm: null, msg: T("Buongiorno! Cucina, corridoio e bagno accesi.") },
      { id: "cinema", n: T("Cinema"), sub: T("Solo il salotto"), img: "scena_cinema", ic: "mdi-movie-open", s1: "#8B5CF6", s2: "#EC4899", lights: ["salotto"], alarm: null, msg: T("Scena Cinema: solo il salotto resta acceso.") },
      { id: "dinner", n: T("Cena"), sub: T("Cucina e salotto"), img: "scena_cena", ic: "mdi-silverware-fork-knife", s1: "#F97316", s2: "#FACC15", lights: ["cucina", "salotto"], alarm: null, msg: T("Scena Cena: cucina e salotto accesi.") },
      { id: "night", n: T("Buonanotte"), sub: T("Spegne tutto · allarme notte"), img: "scena_notte", ic: "mdi-weather-night", s1: "#6366F1", s2: "#22D3EE", lights: [], alarm: "armed_night", msg: T("Buonanotte! Luci spente, allarme in modalità notte.") },
      { id: "away", n: T("Esco di casa"), sub: T("Spegne tutto · allarme fuori"), img: "scena_esco", ic: "mdi-door-open", s1: "#10B981", s2: "#06B6D4", lights: [], alarm: "armed_away", msg: T("Casa chiusa: luci spente, allarme inserito.") }
    ];
    var ALARM = {
      disarmed:    { t: T("Disattivato"),         d: T("Casa libera. Scegli una modalità per armare l'allarme."),             s: "off",   short: T("Allarme off"),        art: "allarme_off" },
      armed_home:  { t: T("Armato · In casa"),    d: T("Porte e finestre sorvegliate mentre sei in casa."),                   s: "armed", short: T("Allarme in casa"),    art: "allarme_notte" },
      armed_night: { t: T("Armato · Notte"),      d: T("Porte e finestre sorvegliate. Il movimento interno viene ignorato."), s: "armed", short: T("Allarme notte"),      art: "allarme_notte" },
      armed_away:  { t: T("Armato · Fuori casa"), d: T("Tutta la casa è sorvegliata, compreso il movimento interno."),        s: "armed", short: T("Allarme fuori casa"), art: "allarme_fuori" },
      armed_vacation: { t: T("Armato · Vacanza"), d: T("Tutta la casa è sorvegliata finché sei via."),                         s: "armed", short: T("Allarme vacanza"),    art: "allarme_fuori" },
      armed_custom_bypass: { t: T("Armato · Personalizzato"), d: T("Armato con le zone escluse che hai scelto."),              s: "armed", short: T("Allarme personalizzato"), art: "allarme_notte" },
      arming:      { t: T("Si sta armando…"),     d: T("L'allarme si inserirà tra pochi secondi."),                            s: "armed", short: T("Allarme in inserimento"), art: "allarme_fuori" },
      triggered:   { t: T("ALLARME ATTIVO"),      d: T("L'allarme è scattato. Controlla le telecamere."),                      s: "alarm", short: T("ALLARME ATTIVO"),     art: "allarme_scattato" }
    };
    var state = { lights: { salotto: true, ingresso: false, corridoio: false, cucina: true, balcone: false, camera: false, cameretta: false, bagno_piccolo: false, bagno_doccia: false, lavanderia: false, sgabuzzino: false }, alarm: "disarmed", scene: null };

    /* entità di Home Assistant (modificabili con la config della scheda: entities: { ... }) */
    var ENT = {
      /* nomi di ESEMPIO: sostituiscili nella configurazione YAML della scheda (vedi la guida) */
      lights: { salotto: "light.salotto", ingresso: "light.ingresso", corridoio: "light.corridoio", cucina: "light.cucina", balcone: "light.balcone", camera: "light.camera", cameretta: "light.cameretta", bagno_piccolo: "light.bagno_piccolo", bagno_doccia: "light.bagno_doccia", lavanderia: "light.lavanderia", sgabuzzino: "light.sgabuzzino" },
      motion: { salotto: ["binary_sensor.salotto_movimento"], ingresso: ["binary_sensor.ingresso_movimento"], cucina: ["binary_sensor.cucina_movimento"], corridoio: ["binary_sensor.corridoio_movimento"],
        cameretta: ["binary_sensor.cameretta_movimento"], lavanderia: ["binary_sensor.lavanderia_movimento"], sgabuzzino: ["binary_sensor.sgabuzzino_movimento"], camera: ["binary_sensor.camera_movimento"] },
      opens: { ingresso: "binary_sensor.porta_ingresso", balcone_salotto: "binary_sensor.balcone_salotto", balcone_cucina: "binary_sensor.balcone_cucina", cameretta: "binary_sensor.finestra_cameretta", balcone_camera: "binary_sensor.balcone_camera", bagno: "binary_sensor.finestra_bagno", lavanderia: "binary_sensor.finestra_lavanderia", cancello: "lock.serratura_ingresso" },
      temps: {},   /* temperature per stanza (chiave = luce della stanza): temps: { salotto: [sensor.a, sensor.b] } */
      alarm: "alarm_control_panel.allarme", weather: "weather.forecast_home", power: "sensor.potenza_casa",
      energy: {
        power: "sensor.potenza_casa", voltage: "sensor.tensione_casa", energyTotal: "sensor.energia_totale_casa",
        today: "sensor.energia_oggi", yesterday: "sensor.energia_ieri", month: "sensor.energia_mese", lastMonth: "sensor.energia_mese_scorso", year: "sensor.energia_anno",
        costToday: "sensor.costo_oggi", costYesterday: "sensor.costo_ieri", costMonth: "sensor.costo_mese", costLastMonth: "sensor.costo_mese_scorso", costYear: "sensor.costo_anno",
        base: "sensor.consumo_di_fondo", avg3: "sensor.potenza_media_3_ore", limit: "input_number.soglia_potenza", limitDefault: 3000,
        price: "input_number.prezzo_energia", priceDefault: 0.30,   /* tariffa €/kWh: helper di HA (creato al primo salvataggio) e valore di esempio */
        liveRefresh: 0,   /* secondi: se > 0 chiede a Home Assistant di rileggere il contatore (utile per Shelly e simili) */
        appliances: []
      },
      climate: "climate.salotto",
      cameras: [],
      covers: { tapparella_salotto: "cover.tapparella_salotto", tenda_camera: "cover.tenda_camera" },
      smoke: { cucina: "binary_sensor.fumo_cucina" }
    };
    /* finestre illuminate dei mondi: ogni finestra (salotto, cucina, camera, cameretta, ingresso) segue una luce */
    var WINMAP = { salotto: "salotto", cucina: "cucina", camera: "camera", cameretta: "cameretta", ingresso: "ingresso" };
    var CUSTOM = Array.isArray(CFG.rooms) && CFG.rooms.length > 0;

    /* ---- stanze dalla configurazione ---- */
    var ROOM_COLORS = ["#8B5CF6", "#F59E0B", "#3B82F6", "#14B8A6", "#22C55E", "#EC4899", "#06B6D4", "#F97316", "#A78BFA", "#EAB308"];
    var IMG_ICON = { luce_salotto: "mdi-sofa", luce_ingresso: "mdi-door", luce_corridoio: "mdi-wall-sconce-flat", luce_cucina: "mdi-chef-hat", luce_balcone: "mdi-outdoor-lamp", luce_camera: "mdi-bed-king", luce_cameretta: "mdi-teddy-bear", luce_bagno_piccolo: "mdi-toilet", luce_bagno_doccia: "mdi-shower-head", luce_lavanderia: "mdi-washing-machine", luce_sgabuzzino: "mdi-package-variant-closed" };
    /* immagine scelta dal nome della stanza o della luce (italiano e inglese) */
    var IMG_GUESS = [
      [/cucin|kitchen|cottur|dining|pranzo/i, "luce_cucina"], [/cameret|bimb|child|kid|nursery|bambin|ragazz/i, "luce_cameretta"],
      [/camera|letto|bed|notte|sleep|master|ospit|guest/i, "luce_camera"], [/doccia|shower|vasca|bath/i, "luce_bagno_doccia"],
      [/bagno|wc|toilet|restroom|lavabo/i, "luce_bagno_piccolo"], [/corrido|hallway|scal|stair|disimpegn|landing|passag/i, "luce_corridoio"],
      [/ingress|entr|hall|porta|door|foyer/i, "luce_ingresso"], [/balcon|terrazz|terrace|patio|giardin|garden|portic|porch|outdoor|estern|yard|cortil/i, "luce_balcone"],
      [/lavander|laundry|lavatric|utility/i, "luce_lavanderia"], [/sgabuzz|ripost|storage|closet|cantin|cellar|garage|soffitt|attic|ufficio|office|studio|study/i, "luce_sgabuzzino"],
      [/salot|soggiorn|living|lounge|salon|tv|divan|sofa/i, "luce_salotto"]
    ];
    function guessImg(txt) { for (var i = 0; i < IMG_GUESS.length; i++) if (IMG_GUESS[i][0].test(txt || "")) return IMG_GUESS[i][1]; return null; }
    function libImg(x) { if (!x) return null; x = String(x); if (IMG[x]) return x; if (IMG["luce_" + x]) return "luce_" + x; return null; }
    function mdi(x) { return x ? String(x).replace(/^mdi:/, "mdi-") : null; }
    function arrIds(x) { return Array.isArray(x) ? x.filter(Boolean) : (x ? [x] : []); }
    function hsv0(id) { var h = ctx.hass; return h && h.states && h.states[id] ? h.states[id] : null; }
    /* «Abraham Abraham»: Home Assistant unisce nome del dispositivo e nome dell'entità anche quando sono uguali */
    function tidyName(n) { var w = String(n || "").trim().split(/\s+/), k = w.length / 2; return k >= 1 && k === Math.floor(k) && w.slice(0, k).join(" ").toLowerCase() === w.slice(k).join(" ").toLowerCase() ? w.slice(0, k).join(" ") : w.join(" "); }
    function niceName(id) { var s = hsv0(id) || (HASS && HASS.states ? HASS.states[id] : null); if (s && s.attributes && s.attributes.friendly_name) return tidyName(s.attributes.friendly_name); return id ? id.split(".").pop().replace(/_/g, " ").replace(/^./, function (c) { return c.toUpperCase(); }) : ""; }
    /* tipo di apertura: door (porta), window (finestra), gate (cancello), lock (serratura) */
    function openKind(x) {
      if (x.type) return x.type;
      if (/^lock\./.test(x.entity)) return "lock";
      var s = hsv0(x.entity), dc = s && s.attributes ? s.attributes.device_class : "";
      if (dc === "window") return "window";
      if (dc === "garage_door" || /cancell|gate/i.test(x.name || x.entity)) return "gate";
      if (/finestr|window|balcon|terrazz|lucernar|skylight/i.test((x.name || "") + " " + x.entity)) return "window";
      return "door";
    }
    var OPEN_KIND = {
      door: ["sensore_porta", "Aperta", "Chiusa"], window: ["sensore_finestra", "Aperta", "Chiusa"],
      gate: ["sensore_cancello", "Aperto", "Chiuso"], lock: ["sensore_cancello", "Sbloccata", "Bloccata"]
    };
    function roomsFromCfg() {
      LIGHTS = {}; ROOMS = []; MOTION = []; OPENS = {}; TLBL = {}; COVERS = {}; SMOKES = {};
      ENT.lights = {}; ENT.motion = {}; ENT.opens = {}; ENT.temps = {}; ENT.covers = {}; ENT.smoke = {}; state.lights = {};
      CFG.rooms.forEach(function (r, i) {
        if (!r) return;
        var name = r.name || T("Stanza") + " " + (i + 1), rk = "r" + i;
        var rImg = libImg(r.image) || guessImg(name) || "luce_salotto";
        var room = { n: name, ic: mdi(r.icon) || IMG_ICON[rImg] || "mdi-home", c: r.color || ROOM_COLORS[i % ROOM_COLORS.length], l: [], s: [], o: [], t: [], cv: [], sm: [] };
        arrIds(r.lights).forEach(function (x, j) {
          x = typeof x === "string" ? { entity: x } : x;
          if (!x || !x.entity) return;
          var k = rk + "l" + j, lname = x.name || niceName(x.entity) || name;
          var img = libImg(x.image) || guessImg(x.name || "") || rImg;
          LIGHTS[k] = [lname, img, mdi(x.icon) || IMG_ICON[img] || "mdi-lightbulb", "luce_" + k, !!(x.icon_only || CFG.button_style === "icon")];
          ENT.lights[k] = x.entity; room.l.push(k); state.lights[k] = false;
        });
        var mot = arrIds(r.motion).map(function (x) { return typeof x === "string" ? x : x && x.entity; }).filter(Boolean);
        if (mot.length) { ENT.motion[rk] = mot; MOTION.push([rk, name]); room.s.push(rk); }
        arrIds(r.openings).forEach(function (x, j) {
          x = typeof x === "string" ? { entity: x } : x;
          if (!x || !x.entity) return;
          var k = rk + "o" + j, kd = OPEN_KIND[openKind(x)] || OPEN_KIND.door;
          OPENS[k] = [x.name || niceName(x.entity), kd[0], T(kd[1]), T(kd[2])];
          ENT.opens[k] = x.entity; room.o.push(k);
        });
        /* tapparelle: covers: [cover.x] oppure [{ entity: cover.x, name: "Tenda", type: curtain }] */
        arrIds(r.covers).forEach(function (x, j) {
          x = typeof x === "string" ? { entity: x } : x;
          if (!x || !x.entity) return;
          var k = rk + "c" + j;
          COVERS[k] = [x.name || niceName(x.entity) || name, x.type || null];
          ENT.covers[k] = x.entity; room.cv.push(k);
        });
        /* rilevatori: smoke: [binary_sensor.x] oppure [{ entity: binary_sensor.x, name: "Caldaia", type: gas }] */
        arrIds(r.smoke).forEach(function (x, j) {
          x = typeof x === "string" ? { entity: x } : x;
          if (x && x.entity) addSmoke(rk + "f" + j, x, room);
        });
        var tmp = arrIds(r.temperature).map(function (x) { return typeof x === "string" ? x : x && x.entity; }).filter(Boolean);
        if (tmp.length) { ENT.temps[rk] = tmp; TLBL[rk] = name; room.t.push(rk); }
        room.w = room.l.length >= 3 ? 3 : 2;
        ROOMS.push(room);
      });
      /* finestre dei mondi: la prima luce di ogni stanza, nell'ordine salotto, cucina, camera, cameretta, ingresso */
      var firsts = ROOMS.map(function (r) { return r.l[0]; }).filter(Boolean), all = Object.keys(LIGHTS);
      ["salotto", "cucina", "camera", "cameretta", "ingresso"].forEach(function (slot, i) { WINMAP[slot] = firsts[i] || all[i] || null; });
    }
    function addSmoke(k, x, room) {
      SMOKES[k] = { n: x.name || niceName(x.entity) || room.n, own: !!x.name, type: x.type || null, room: room.n };
      ENT.smoke[k] = x.entity; room.sm.push(k);
    }
    /* scene: scenes: [{ id: morning, name, lights: [light.x, ...], alarm: armed_night, entity: scene.x, show: false }] */
    function scenesFromCfg() {
      var byEnt = {};
      Object.keys(ENT.lights).forEach(function (k) { byEnt[ENT.lights[k]] = k; });
      var list = Array.isArray(CFG.scenes) ? CFG.scenes : [];
      /* Aggiunge le scene personalizzate oltre a quelle predefinite */
      list.forEach(function (c) {
        if (!c || !c.id) return;
        var existing = SCENES.filter(function (x) { return x.id === c.id; })[0];
        if (!existing) {
          var newSc = {
            id: c.id,
            n: c.name || niceName(c.entity) || c.id,
            sub: c.sub || (c.entity ? niceName(c.entity) : T("Scena personalizzata")),
            img: c.image || "scena_cinema",
            ic: mdi(c.icon) || "mdi-palette",
            s1: c.color1 || "#8B5CF6",
            s2: c.color2 || "#EC4899",
            lights: [],
            alarm: c.alarm || null,
            msg: T("Scena {n} avviata.", { n: c.name || c.id })
          };
          if (c.entity) newSc.entity = c.entity;
          SCENES.push(newSc);
        }
      });
      SCENES.forEach(function (sc) {
        var c = list.filter(function (x) { return x && x.id === sc.id; })[0];
        if (CUSTOM) { sc.lights = []; if (!c && !sc.alarm) sc.hide = true; }
        if (CUSTOM && sc.alarm && !CFG.entities.alarm) { sc.alarm = null; sc.sub = T("Spegne tutte le luci"); sc.msg = T("Luci spente."); }
        if (!c) return;
        if (c.show === false) { sc.hide = true; return; }
        sc.hide = false;
        if (c.name) sc.n = c.name;
        if (c.icon) sc.ic = mdi(c.icon);
        if (c.color1) sc.s1 = c.color1;
        if (c.color2) sc.s2 = c.color2;
        if (c.alarm !== undefined) sc.alarm = c.alarm || null;
        if (!sc.alarm && (sc.id === "night" || sc.id === "away")) { sc.sub = T("Spegne tutte le luci"); sc.msg = T("Luci spente."); }
        if (c.entity) { sc.entity = c.entity; sc.lights = []; }
        if (c.lights) {
          sc.lights = arrIds(c.lights).map(function (x) { return LIGHTS[x] ? x : byEnt[x]; }).filter(Boolean);
          var names = sc.lights.map(function (k) { return LIGHTS[k][0]; });
          sc.sub = names.length ? names.slice(0, 3).join(", ") + (names.length > 3 ? " +" + (names.length - 3) : "") : T("Spegne tutte le luci");
          sc.msg = T("Scena {n}: luci impostate.", { n: sc.n });
        }
        if (c.entity && !c.lights) { sc.sub = c.sub || niceName(c.entity); sc.msg = T("Scena {n} avviata.", { n: sc.n }); }
        if (c.sub) sc.sub = c.sub;
      });
      SCENES = SCENES.filter(function (sc) { return !sc.hide; });
    }
    (function mergeCfg() {
      CFG.entities = CFG.entities || {};
      var e = CFG.entities;
      if (T.lang === "en") ENT.energy.price = "input_number.energy_price";
      /* con le stanze configurate niente nomi di esempio: si usa solo ciò che è scritto nella config */
      if (CUSTOM) {
        ENT.alarm = ENT.weather = ENT.power = ENT.climate = null;
        Object.keys(ENT.energy).forEach(function (k) { var v = ENT.energy[k]; if (typeof v === "string" && k !== "price" && k !== "limit") ENT.energy[k] = null; });
        roomsFromCfg();
      }
      else ["lights", "motion", "opens", "temps", "covers"].forEach(function (g2) { if (e[g2]) Object.keys(e[g2]).forEach(function (k) { ENT[g2][k] = e[g2][k]; }); });
      /* disposizione predefinita dentro Home Assistant: le tapparelle di esempio compaiono solo se la config le indica (entities.covers) */
      if (LIVE && !CUSTOM && !e.covers) { COVERS = {}; ENT.covers = {}; ROOMS.forEach(function (r) { r.cv = []; }); }
      /* lo stesso per i rilevatori di fumo: entities.smoke: { cucina: binary_sensor.x }, dove la chiave è una luce della stanza */
      if (!CUSTOM && (LIVE || e.smoke)) {
        SMOKES = {}; ENT.smoke = {}; ROOMS.forEach(function (r) { r.sm = []; });
        Object.keys(e.smoke || {}).forEach(function (k) {
          var x = typeof e.smoke[k] === "string" ? { entity: e.smoke[k] } : e.smoke[k];
          if (x && x.entity) addSmoke(k, x, ROOMS.filter(function (r) { return r.l.indexOf(k) > -1; })[0] || ROOMS[0]);
        });
      }
      ["alarm", "weather", "power", "climate", "cameras"].forEach(function (k) { if (e[k] !== undefined) ENT[k] = e[k]; });
      /* nuove funzionalità: robot, giardino, meteo avanzato, clima stile, server e ups */
      /* più robot (aspirapolvere, lavapavimenti, tagliaerba): robot: [vacuum.a, lawn_mower.b]; quello mostrato si sceglie con la riga sopra la scheda */
      ENT.vacuums = arrIds(e.vacuums !== undefined ? e.vacuums : (e.vacuum || CFG.vacuum || null));
      var vcSel = store("robot_sel");
      ENT.vacuum = ENT.vacuums.indexOf(vcSel) > -1 ? vcSel : (ENT.vacuums[0] || null);
      ENT.garden = e.garden || CFG.garden || null;
      ENT.weather_station = e.weather_station || CFG.weather_station || null;
      ENT.weather_ai = e.weather_ai || CFG.weather_ai || CFG.ai_forecast || null;
      /* 3.8.2 · altre centrali (modalità delle telecamere Arlo, Blink…): alarms: [alarm_control_panel.arlo_base] */
      ENT.alarms = arrIds(e.alarms || CFG.alarms || null).filter(function (id) { return id !== ENT.alarm; });
      /* 3.8.2 · batterie dei dispositivi: trovate da sole; batteries: false le nasconde */
      ENT.batteries = e.batteries !== undefined ? e.batteries : (CFG.batteries !== undefined ? CFG.batteries : true);
      ENT.climate_style = e.climate_style || CFG.climate_style || "ac";
      ENT.server = e.server || CFG.server || null;
      ENT.ups = e.ups || CFG.ups || null;
      /* più climatizzatori: climates: [climate.a, climate.b]; quello mostrato si sceglie con la riga sopra i comandi */
      ENT.climates = arrIds(e.climates !== undefined ? e.climates : ENT.climate);
      var clSel = store("clima");
      ENT.climate = ENT.climates.indexOf(clSel) > -1 ? clSel : (ENT.climates[0] || null);
      if (e.energy) Object.keys(e.energy).forEach(function (k) { ENT.energy[k] = e.energy[k]; });
      /* luci oltre alle 11 standard: extraLights: [{ k: "strip_led", n: "Strip LED", id: "light.strip_led", room: "Cucina", ic: "mdi-led-strip-variant" }] */
      if (!CUSTOM) (e.extraLights || []).forEach(function (x) {
        if (!x || !x.k || !x.id || LIGHTS[x.k]) return;
        var room = ROOMS.filter(function (r) { return r.n === x.room || r.n === T(x.room); })[0] || ROOMS[0];
        LIGHTS[x.k] = [x.n || x.k, x.img || LIGHTS[room.l[0]][1], x.ic || "mdi-lightbulb", "luce_" + x.k, !!x.icon_only];
        ENT.lights[x.k] = x.id; room.l.push(x.k); state.lights[x.k] = false;
      });
      if (CFG.windows) Object.keys(CFG.windows).forEach(function (slot) { var v = CFG.windows[slot]; WINMAP[slot] = LIGHTS[v] ? v : Object.keys(ENT.lights).filter(function (k) { return ENT.lights[k] === v; })[0] || null; });
      scenesFromCfg();
      Object.keys(OPENS).forEach(function (k) { OP[k] = false; });
    })();
    var HASS = null;
    function sv(id) { return HASS && id && HASS.states[id] ? HASS.states[id] : null; }
    function availId(ids) { ids = Array.isArray(ids) ? ids : [ids]; for (var i = 0; i < ids.length; i++) { var s = sv(ids[i]); if (s && s.state !== "unavailable" && s.state !== "unknown") return ids[i]; } return ids[0]; }
    function isUnavail(s) { return !s || s.state === "unavailable" || s.state === "unknown"; }
    /* luminosità di una luce accesa e regolabile, da 1 a 100 come nella finestra di Home Assistant; null per relè e luci solo on/off */
    function lightPct(k) {
      var s = LIVE ? sv(ENT.lights[k]) : null, b = s && s.state === "on" && s.attributes ? s.attributes.brightness : null;
      return typeof b === "number" && isFinite(b) ? Math.min(100, Math.max(1, Math.round(b * 100 / 255))) : null;
    }
    function call(domain, service, data) {
      if (!ctx.call) return Promise.resolve();
      try { return Promise.resolve(ctx.call(domain, service, data)).catch(function (e) { toast(T("Non riuscito: {e}", { e: (e && e.message) || T("errore di Home Assistant") }), "mdi-alert-circle", "var(--warn)"); }); }
      catch (e) { toast(T("Non riuscito: {e}", { e: e.message }), "mdi-alert-circle", "var(--warn)"); return Promise.resolve(); }
    }
    function moreInfo(id) { if (!id) return; if (ctx.moreInfo) ctx.moreInfo(id); }

    /* ------------------------------------------------------------------ toast + scintille */
    var toastT;
    function toast(msg, icon, color) {
      var t = $("#toast");
      $("#toast-text").textContent = msg;
      var i = $("i", t); setIco(i, icon || "mdi-check-circle"); i.style.color = color || "var(--ok)";
      t.classList.add("show"); clearTimeout(toastT);
      toastT = setTimeout(function () { t.classList.remove("show"); }, 2600);
    }
    function burst(x, y, c1, c2) {
      if (reduce) return;
      var off = EMB ? LAYER.getBoundingClientRect() : { left: 0, top: 0 };
      for (var k = 0; k < 16; k++) {
        var s = el("span", "spark"); s.style.left = (x - off.left) + "px"; s.style.top = (y - off.top) + "px"; s.style.background = k % 2 ? c1 : c2; LAYER.appendChild(s);
        var a = Math.random() * Math.PI * 2, d = 36 + Math.random() * 64;
        var an = s.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 }, { transform: "translate(calc(-50% + " + Math.cos(a) * d + "px), calc(-50% + " + Math.sin(a) * d + "px)) scale(0)", opacity: 0 }], { duration: 600 + Math.random() * 300, easing: "cubic-bezier(.16,1,.3,1)" });
        an.onfinish = (function (n) { return function () { n.remove(); }; })(s);
      }
    }

    /* ------------------------------------------------------------------ costruzione interfaccia */
    function buildScenes() {
      var box = $("#scenes");
      SCENES.forEach(function (sc) {
        var b = el("button", "scene", '<img class="s-img" alt="" draggable="false"><span class="s-ico"><i class="mdi ' + esc(sc.ic) + '"></i></span><span><b>' + esc(sc.n) + "</b><small>" + esc(sc.sub) + "</small></span>" + PEN, { type: "button", "data-scene": sc.id, "data-img": sc.img, "data-label": T("Scena {n}", { n: sc.n }), "data-on": "0" });
        b.style.setProperty("--s1", sc.s1); b.style.setProperty("--s2", sc.s2);
        b.addEventListener("mouseenter", function () { b.dataset.on = "1"; refreshImg(b); });
        b.addEventListener("mouseleave", function () { b.dataset.on = state.scene === sc.id ? "1" : "0"; refreshImg(b); });
        b.addEventListener("click", function () { runScene(sc, b); });
        box.appendChild(b);
      });
    }
    function motionLabel(k) { return MOTION.filter(function (m) { return m[0] === k; })[0][1]; }
    function hasMotion(k) { return !LIVE || (ENT.motion[k] && ENT.motion[k].length); }
    function sensChip(k) {
      var label = motionLabel(k);
      return '<span class="sens" data-sensor="' + k + '" data-img="sensore_movimento" data-ov="mov_' + k + '" data-label="' + esc(T("Movimento {n}", { n: label })) + '" data-on="0"><span class="s-ph"><img class="s-img" alt="" draggable="false"></span><i class="mdi mdi-motion-sensor"></i>' + esc(label) + PEN + "</span>";
    }
    /* movimento di una stanza: acceso se almeno un sensore disponibile vede movimento, offline solo se lo sono tutti */
    function roomMot(k) {
      var ids = arrIds(ENT.motion[k]), on = null, ok = [], last = null;
      ids.forEach(function (i) { var s = sv(i); if (isUnavail(s)) return; ok.push(i); if (s.state === "on" && !on) on = i; if (s.last_changed && (!last || new Date(s.last_changed) > last)) last = new Date(s.last_changed); });
      return { id: on || ok[0] || ids[0], on: !!on, na: ids.length > 0 && !ok.length, last: last };
    }
    function hasTemp(k) { return arrIds(ENT.temps[k]).length > 0; }
    function roomTemp(k) { var id = availId(arrIds(ENT.temps[k])), s = sv(id); if (isUnavail(s) || isNaN(parseFloat(s.state))) return { id: id, na: true }; return { id: id, v: parseFloat(s.state), na: false }; }
    function tSuffix(k) { if (!hasTemp(k)) return ""; var r = roomTemp(k); return r.na ? "" : " · " + fmt(r.v) + "°"; }
    function tempChip(k) { return '<span class="sens tsens" data-temp="' + k + '" data-lvl="ok"><span class="t-ph"><i class="mdi mdi-thermometer"></i></span>' + esc(TLBL[k] || k) + ' <b class="t-val">—</b></span>'; }
    function openChip(id) {
      if (LIVE && !ENT.opens[id]) return "";
      var o = OPENS[id];
      return '<span class="sens" data-op="' + id + '" data-img="' + o[1] + '" data-ov="op_' + id + '" data-label="' + esc(o[0]) + '" data-on="0"><span class="s-ph"><img class="s-img" alt="" draggable="false"></span><i class="mdi mdi-door-closed"></i>' + esc(o[0]) + PEN + "</span>";
    }
    /* ------------------------------------------------------------------ 3.10.0 · rilevatori di fumo, gas e monossido
       Una pastiglia nella stanza, un riquadro in Sicurezza e, quando uno scatta, un avviso rosso in cima a ogni pagina.
       «Ho visto» toglie l'avviso ma pastiglia e riquadro restano rossi finché il rilevatore non torna a riposo; se poi ne scatta
       un altro l'avviso ritorna. Chi non risponde è scritto com'è, mai «ok». */
    var SMK = {
      smoke: { ic: "mdi-smoke-detector-variant", icOn: "mdi-smoke-detector-variant-alert", n: T("Fumo"), ok: T("Nessun fumo"), on: T("Fumo rilevato"), help: T("Controlla subito. Se c'è un incendio, esci e chiama i soccorsi.") },
      gas: { ic: "mdi-gas-cylinder", icOn: "mdi-alert-octagon", n: T("Gas"), ok: T("Nessuna fuga di gas"), on: T("Gas rilevato"), help: T("Non accendere luci né fiamme: apri le finestre, esci e chiama i soccorsi.") },
      co: { ic: "mdi-molecule-co", icOn: "mdi-molecule-co", n: T("Monossido"), ok: T("Nessun monossido"), on: T("Monossido rilevato"), help: T("Esci subito all'aria aperta e chiama i soccorsi: il monossido non si vede e non ha odore.") }
    };
    var smSt = {}, smSeen = {};   /* chiave → "ok", "on", "lost" (era in allarme e non risponde più), "na" · avvisi già visti */
    function smokeKeys() { return Object.keys(SMOKES).filter(function (k) { return !LIVE || ENT.smoke[k]; }); }
    /* il tipo: scritto nella config, dalla classe dell'entità o, se manca, dal nome */
    function smokeType(k) {
      var o = SMOKES[k], t = String(o.type || "").toLowerCase(), s = sv(ENT.smoke[k]) || hsv0(ENT.smoke[k]), d = s && s.attributes ? s.attributes.device_class : "";
      if (!t) t = d || o.n + " " + ENT.smoke[k];
      if (/^(smoke|fumo)$/.test(t)) return "smoke";
      if (/monoss|monox|(^|[^a-z0-9])co([^a-z0-9]|$)/i.test(t)) return "co";
      return /(^|[^a-z])(gas|metano|gpl|lpg)([^a-z]|$)/i.test(t) ? "gas" : "smoke";
    }
    function smokeOn(k) { return smSt[k] === "on" || smSt[k] === "lost"; }
    /* nella stanza basta «Fumo»; con due rilevatori dello stesso tipo nella stessa stanza serve il nome */
    function smokeChipName(k, room) { var o = SMOKES[k], t = smokeType(k); return o.own || room.sm.filter(function (x) { return smokeType(x) === t; }).length > 1 ? o.n : SMK[t].n; }
    /* in Sicurezza e nell'avviso si legge prima la stanza */
    function smokeName(k) { var o = SMOKES[k]; return o.own || smokeKeys().filter(function (x) { return SMOKES[x].room === o.room; }).length > 1 ? o.n : o.room; }
    function smokeText(k, short) {
      var m = SMK[smokeType(k)], v = smSt[k];
      if (short && smokeOn(k)) return T("in allarme");
      if (v === "on") return m.on + "!";
      if (v === "lost") return m.on + ", " + T("poi non ha più risposto");
      return v === "na" ? T("Non disponibile") : short ? T("ok") : m.ok;
    }
    function smokeChip(k, room) {
      if (LIVE && !ENT.smoke[k]) return "";
      var n = smokeChipName(k, room), m = SMK[smokeType(k)];
      return '<span class="sens smk" data-smoke="' + esc(k) + '" data-img="sensore_fumo" data-ov="sm_' + esc(k) + '" data-label="' + esc(m.n + " · " + smokeName(k)) + '" data-on="0"><span class="s-ph"><img class="s-img" alt="" draggable="false"></span><i class="mdi ' + m.ic + '"></i>' + esc(n) + ' <b class="sm-st">' + esc(T("ok")) + "</b>" + PEN + "</span>";
    }
    function onSmokeTap(k) { if (LIVE) { moreInfo(ENT.smoke[k]); return; } smSt[k] = smokeOn(k) ? "ok" : "on"; paintSmoke(); }
    function buildSmoke() {
      var box = $("#smoke-tiles"), ks = smokeKeys();
      ks.forEach(function (k) {
        var m = SMK[smokeType(k)], n = smokeName(k);
        var b = el("button", "smk-tile smk", '<span class="s-ph"><img class="s-img" alt="" draggable="false"></span><span class="st-ico"><i class="mdi ' + m.ic + '"></i></span><span class="st-txt"><span class="st-name">' + esc(n) + '</span><span class="st-state">' + esc(m.ok) + "</span></span>" + PEN, { type: "button", "data-smoke": k, "data-img": "sensore_fumo", "data-ov": "sm_" + k, "data-label": m.n + " · " + n, "data-on": "0" });
        b.addEventListener("click", function () { onSmokeTap(k); });
        box.appendChild(b);
      });
      $("#smoke-panel").hidden = !ks.length;
      $$(".sens.smk").forEach(function (c) { c.addEventListener("click", function () { onSmokeTap(c.dataset.smoke); }); c.style.cursor = "pointer"; });
      $("#smoke-open").addEventListener("click", function () { closePop(); closeDrawer(); show("sic"); later(function () { $("#smoke-panel").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }, 80); });
      $("#smoke-ack").addEventListener("click", function () {
        smokeKeys().filter(smokeOn).forEach(function (k) {
          smSeen[k] = true;
          if (!LIVE) later(function () { if (smSeen[k]) { smSt[k] = "ok"; paintSmoke(); } }, 6000);   /* nell'anteprima la prova finisce da sola */
        });
        paintSmoke();
      });
      paintSmoke();
    }
    function smokeFresh() { return smokeKeys().filter(function (k) { return smokeOn(k) && !smSeen[k]; }); }
    function smokeTitle(ks) {
      var t = ks.map(smokeType).filter(function (x, i, a) { return a.indexOf(x) === i; });
      return t.length === 1 ? SMK[t[0]].on : T("Allarme fumo e gas");
    }
    function paintSmoke() {
      var ks = smokeKeys(), on = ks.filter(smokeOn), na = ks.filter(function (k) { return smSt[k] === "na"; });
      ks.forEach(function (k) {
        var act = smokeOn(k), m = SMK[smokeType(k)];
        if (!act) delete smSeen[k];
        $$('[data-smoke="' + CSS.escape(k) + '"]').forEach(function (n) {
          n.classList.toggle("smk-on", act); n.classList.toggle("smk-seen", act && !!smSeen[k]); n.classList.toggle("na", smSt[k] === "na");
          n.dataset.on = act ? "1" : "0"; refreshImg(n);
          setIco(n.querySelector(".st-ico i, :scope > i"), act ? m.icOn : m.ic);
          setText($(".st-state", n), smokeText(k)); setText($(".sm-st", n), smokeText(k, true));
        });
      });
      setText($("#smoke-sub"), on.length ? smokeTitle(on) + ": " + on.map(smokeName).join(", ")
        : ks.length && na.length === ks.length ? T(ks.length === 1 ? "Il rilevatore non risponde: controllalo" : "Nessun rilevatore risponde: controllali")
        : T("Nessun allarme") + (na.length ? " · " + T(na.length === 1 ? "{n} rilevatore non risponde" : "{n} rilevatori non rispondono", { n: na.length }) : ""));
      $("#smoke-sub").classList.toggle("bad", !!(on.length || na.length));
      var fresh = smokeFresh(), box = $("#smoke-alert");
      if (fresh.length) {
        var t = fresh.map(smokeType), same = t.every(function (x) { return x === t[0]; });
        setText($("#smoke-title"), smokeTitle(fresh) + ": " + fresh.map(smokeName).join(", "));
        setText($("#smoke-help"), same ? SMK[t[0]].help : T("Controlla subito. In caso di pericolo esci e chiama i soccorsi."));
      }
      box.hidden = !fresh.length;
      alarmTone(); heroMotion();
    }
    function syncSmoke() {
      smokeKeys().forEach(function (k) {
        var s = sv(ENT.smoke[k]), v = s ? s.state : "";
        /* chi ha dato l'allarme e poi non risponde più resta in allarme: lo chiude solo uno «spento» vero */
        smSt[k] = v === "on" ? "on" : v === "off" ? "ok" : smokeOn(k) ? "lost" : "na";
      });
      paintSmoke();
    }
    /* la plancia diventa rossa se è scattata la centrale o se un rilevatore è in allarme e nessuno ha premuto «Ho visto» */
    function alarmTone() { var t = smokeFresh().length ? "alarm" : (ALARM[state.alarm] || ALARM.disarmed).s; if (HOST.dataset.alarm !== t) HOST.dataset.alarm = t; }
    /* la pastiglia del movimento nella testata: con un rilevatore in allarme non può dire «Casa tranquilla» */
    var heroMot = "";
    function heroMotion(txt) {
      if (txt !== undefined) heroMot = txt;
      var on = smokeKeys().filter(smokeOn);
      setText($("#hero-motion"), on.length ? smokeTitle(on) + ": " + on.map(smokeName).join(", ") : heroMot || T("Casa tranquilla"));
      setIco($("#hero-motion-ico"), on.length ? "mdi-smoke-detector-variant-alert" : "mdi-motion-sensor");
      $("#hero-motion").parentNode.classList.toggle("bad", on.length > 0);
    }

    /* ------------------------------------------------------------------ 3.9.0 · tapparelle e tende
       Una riga per tapparella dentro la sua stanza: icona, nome, stato («Aperta · 60%»), tasti su / stop / giù secondo
       quello che sa fare (supported_features: 1 apri, 2 chiudi, 8 ferma) e una barretta con la posizione se la conosce.
       Il nome apre la finestra di Home Assistant, dove si sceglie la posizione esatta. */
    var CV_ICON = { shutter: ["mdi-window-shutter-open", "mdi-window-shutter"], blind: ["mdi-blinds-open", "mdi-blinds"], curtain: ["mdi-curtains", "mdi-curtains-closed"],
      shade: ["mdi-roller-shade", "mdi-roller-shade-closed"], awning: ["mdi-awning-outline", "mdi-awning-outline"], garage: ["mdi-garage-open", "mdi-garage"], gate: ["mdi-gate-open", "mdi-gate"],
      window: ["mdi-window-open", "mdi-window-closed"], door: ["mdi-door-open", "mdi-door-closed"], damper: ["mdi-window-shutter-open", "mdi-window-shutter"] };
    var CVD = { tapparella_salotto: 60, tenda_camera: 0 }, CVM = {}, cvTimer = {};   /* anteprima: posizione e movimento simulati */
    function cvKind(k) {
      var c = COVERS[k] || ["", null], s = LIVE ? sv(ENT.covers[k]) : null, dc = (s && s.attributes && s.attributes.device_class) || c[1] || "";
      if (CV_ICON[dc]) return dc;
      var txt = (c[0] + " " + (ENT.covers[k] || "")).toLowerCase();
      if (/tend|curtain|drape/.test(txt)) return /sole|awning|pergol/.test(txt) ? "awning" : "curtain";
      if (/garage|basculant/.test(txt)) return "garage";
      if (/cancell|gate/.test(txt)) return "gate";
      if (/venezian|blind|frangisol|lamell/.test(txt)) return "blind";
      return "shutter";
    }
    /* il garage e il cancello sono maschili: «Aperto»; tapparelle e tende «Aperta» */
    function cvMasc(k) { var kd = cvKind(k); return kd === "garage" || kd === "gate"; }
    function cvState(k) {
      if (!LIVE) { var p = CVD[k] || 0; return { na: false, pos: p, posKnown: true, open: p > 0, moving: CVM[k] || null, feat: 15 }; }
      var s = sv(ENT.covers[k]);
      if (isUnavail(s)) return { na: true };
      var a = s.attributes || {}, pos = typeof a.current_position === "number" ? Math.round(a.current_position) : null;
      /* un gruppo con tende senza posizione è «aperto» con posizione 0: quella posizione non vale, si mostra solo lo stato */
      if (pos !== null && ((s.state === "open" && pos === 0) || (s.state === "closed" && pos > 0))) pos = null;
      return { na: false, pos: pos, posKnown: pos !== null, open: s.state === "open" || s.state === "opening" || (s.state !== "closed" && pos !== null && pos > 0),
        moving: s.state === "opening" ? "up" : s.state === "closing" ? "down" : null, feat: a.supported_features || 0 };
    }
    function cvText(k, st) {
      if (st.na) return T("Non disponibile");
      var m = cvMasc(k);
      if (st.moving === "up") return T("Si apre…");
      if (st.moving === "down") return T("Si chiude…");
      if (!st.open) return T(m ? "Chiuso" : "Chiusa");
      if (st.posKnown && st.pos < 100) return T(m ? "Aperto · {p}%" : "Aperta · {p}%", { p: st.pos });
      return T(m ? "Aperto" : "Aperta");
    }
    function coverRow(k) {
      var c = COVERS[k];
      if (!c || (LIVE && !ENT.covers[k])) return "";
      return '<div class="cv-row" data-cover="' + k + '">' +
        '<button class="cv-main" type="button" aria-label="' + esc(T("Posizione di {n}", { n: c[0] })) + '"><span class="cv-ic"><i class="mdi mdi-window-shutter"></i></span>' +
        '<span class="cv-txt"><b>' + esc(c[0]) + '</b><small class="cv-st">' + esc(T("Chiusa")) + "</small></span></button>" +
        '<span class="cv-btns">' +
          '<button class="cv-b" type="button" data-a="open" aria-label="' + esc(T("Apri {n}", { n: c[0] })) + '" title="' + esc(T("Apri")) + '"><i class="mdi mdi-arrow-up"></i></button>' +
          '<button class="cv-b" type="button" data-a="stop" aria-label="' + esc(T("Ferma {n}", { n: c[0] })) + '" title="' + esc(T("Ferma")) + '"><i class="mdi mdi-stop"></i></button>' +
          '<button class="cv-b" type="button" data-a="close" aria-label="' + esc(T("Chiudi {n}", { n: c[0] })) + '" title="' + esc(T("Chiudi")) + '"><i class="mdi mdi-arrow-down"></i></button>' +
        '</span><span class="cv-bar" aria-hidden="true"><i></i></span></div>';
    }
    function demoCover(k, a) {
      clearInterval(cvTimer[k]); CVM[k] = null;
      if (a !== "stop") {
        CVM[k] = a === "open" ? "up" : "down";
        cvTimer[k] = every(function () {
          CVD[k] = Math.max(0, Math.min(100, (CVD[k] || 0) + (a === "open" ? 10 : -10)));
          if (CVD[k] === 0 || CVD[k] === 100) { clearInterval(cvTimer[k]); CVM[k] = null; }
          syncCovers();
        }, 220);
      }
      syncCovers();
    }
    function coverCmd(k, a) {
      if (!LIVE) { demoCover(k, a); return; }
      var name = COVERS[k][0];
      if (cvState(k).na) { toast(T("{n}: dispositivo non disponibile", { n: name }), "mdi-alert-circle", "var(--warn)"); return; }
      call("cover", a === "open" ? "open_cover" : a === "close" ? "close_cover" : "stop_cover", { entity_id: ENT.covers[k] });
    }
    function syncCovers() {
      if (LIVE && !HASS) return;
      $$(".cv-row").forEach(function (row) {
        var k = row.dataset.cover, st = cvState(k), ic = CV_ICON[cvKind(k)] || CV_ICON.shutter;
        row.classList.toggle("na", !!st.na); row.classList.toggle("is-open", !!st.open); row.dataset.moving = st.moving || "";
        setIco($(".cv-ic i", row), st.open ? ic[0] : ic[1]);
        $(".cv-st", row).textContent = cvText(k, st);
        var bar = $(".cv-bar", row);
        bar.hidden = !!st.na || !st.posKnown;
        if (st.posKnown) $("i", bar).style.width = st.pos + "%";
        var f = st.feat || 0, ob = $('[data-a="open"]', row), sb = $('[data-a="stop"]', row), cb = $('[data-a="close"]', row);
        /* tasti secondo quello che sa fare; se non risponde restano visibili ma spenti */
        ob.hidden = !st.na && !(f & 1); cb.hidden = !st.na && !(f & 2); sb.hidden = !st.na && !(f & 8);
        [ob, sb, cb].forEach(function (b) { b.disabled = !!st.na; });
        ob.classList.toggle("on", st.moving === "up"); cb.classList.toggle("on", st.moving === "down");
      });
    }
    function longPress(node, fn) {
      var t = 0, fired = false;
      node.addEventListener("pointerdown", function () { fired = false; clearTimeout(t); t = setTimeout(function () { fired = true; fn(); }, 550); });
      ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { node.addEventListener(ev, function () { clearTimeout(t); }); });
      node.addEventListener("click", function (e) { if (fired) { e.stopImmediatePropagation(); e.preventDefault(); fired = false; } }, true);
    }
    function buildRooms() {
      var box = $("#rooms");
      /* stanze dalla config: righe che si riempiono da sole, ogni stanza larga in proporzione alle sue luci */
      if (CUSTOM) box.classList.add("auto");
      ROOMS.forEach(function (r) {
        var card = el("article", "card room w" + r.w); card.style.setProperty("--room", r.c);
        if (CUSTOM) card.style.setProperty("--n", Math.min(3, Math.max(2, r.l.length)));
        var orbs = "";
        r.l.forEach(function (k) {
          var L = LIGHTS[k];
          var isIcon = L[4] || (CFG.button_style === "icon") || (S.btn === "icon");
          orbs += '<button class="orb' + (isIcon ? " icon-only" : "") + '" type="button" data-light="' + esc(k) + '" data-img="' + esc(L[1]) + '"' + (L[3] ? ' data-ov="' + esc(L[3]) + '"' : "") + ' data-label="' + esc(T("Luce {n}", { n: L[0].toLowerCase() })) + '" data-on="0" aria-pressed="false">' +
            '<img class="o-img" alt="" draggable="false"><span class="o-shade"></span><span class="o-lvl" aria-hidden="true"></span><span class="sw"></span><span class="o-ico"><i class="mdi ' + esc(L[2]) + '"></i></span>' +
            '<span class="o-col" role="button" tabindex="0" hidden title="' + esc(T("Colori ed effetti")) + '" aria-label="' + esc(T("Colori ed effetti di {n}", { n: L[0] })) + '"><i class="mdi mdi-palette"></i></span>' +
            '<span class="o-txt"><span class="o-name">' + esc(L[0]) + '</span><span class="o-state">' + T("Spenta") + '</span></span>' + PEN + "</button>";
        });
        var chips = r.s.filter(hasMotion).map(sensChip).join("") + (r.t || []).filter(hasTemp).map(tempChip).join("") + r.o.map(openChip).join("") + (r.sm || []).map(function (k) { return smokeChip(k, r); }).join("");
        var body = orbs;
        if (r.cell) body += '<div class="sens-cell sensors">' + chips + "</div>"; else if (chips) body += '<div class="sensors strip">' + chips + "</div>";
        var covers = (r.cv || []).map(coverRow).join("");
        if (covers) body += '<div class="covers">' + covers + "</div>";
        if (!r.l.length) card.classList.add("nolights");
        card.innerHTML = '<div class="room-head"><span class="r-ico"><i class="mdi ' + esc(r.ic) + '"></i></span><h3>' + esc(r.n) + '</h3><span class="count">0/' + r.l.length + '</span></div><div class="bar"><i></i></div><div class="room-body">' + body + "</div>";
        hydrate(card);
        box.appendChild(card);
      });
      $$(".orb").forEach(function (o) {
        o.addEventListener("click", function () {
          var k = o.dataset.light;
          if (LIVE) {
            var s = sv(ENT.lights[k]);
            if (isUnavail(s)) { toast(T("{n}: dispositivo non disponibile", { n: LIGHTS[k][0] }), "mdi-alert-circle", "var(--warn)"); return; }
            var want = !state.lights[k];
            call("homeassistant", "toggle", { entity_id: ENT.lights[k] });
            later(function () {
              var s2 = sv(ENT.lights[k]);
              if (isUnavail(s2)) toast(T("{n}: non risponde, non so se il comando è arrivato", { n: LIGHTS[k][0] }), "mdi-alert-circle", "var(--warn)");
              else if ((s2.state === "on") !== want) toast(T("{n}: il comando non ha avuto effetto", { n: LIGHTS[k][0] }), "mdi-alert-circle", "var(--warn)");
              syncLights(); render();
            }, 3000);
          }
          state.lights[k] = !state.lights[k]; state.scene = null;
          o.classList.remove("pop"); void o.offsetWidth; o.classList.add("pop");
          if (state.lights[k]) { var rc = o.getBoundingClientRect(); burst(rc.left + 34, rc.top + 34, getComputedStyle(o).getPropertyValue("--room") || "#fff", "#fff"); }
          render();
        });
        o.addEventListener("animationend", function (e) { if (e.animationName === "pop") o.classList.remove("pop"); });
        var oc = $(".o-col", o);
        if (oc) {
          oc.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); openColor(o.dataset.light); });
          oc.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); e.preventDefault(); openColor(o.dataset.light); } });
        }
        if (LIVE) longPress(o, function () { moreInfo(ENT.lights[o.dataset.light]); });
      });
      $$("[data-op]").forEach(function (c) { c.addEventListener("click", function () { onOpenTap(c.dataset.op); }); c.style.cursor = "pointer"; });
      $$(".sens[data-sensor]").forEach(function (c) { if (LIVE) { c.addEventListener("click", function () { moreInfo(roomMot(c.dataset.sensor).id); }); c.style.cursor = "pointer"; } });
      $$(".tsens").forEach(function (c) { if (LIVE) { c.addEventListener("click", function () { moreInfo(roomTemp(c.dataset.temp).id); }); c.style.cursor = "pointer"; } });
      $$(".cv-row").forEach(function (row) {
        var k = row.dataset.cover;
        $$(".cv-b", row).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); coverCmd(k, b.dataset.a); }); });
        $(".cv-main", row).addEventListener("click", function () { if (LIVE) moreInfo(ENT.covers[k]); });
      });
      syncCovers();
    }
    /* ------------------------------------------------------------------ colori ed effetti delle luci RGB */
    var LC = { k: null, demo: {} };
    var PALETTE = ["#FF3B30", "#FF7A1A", "#FFC300", "#B8E04A", "#34C759", "#2DD4BF", "#22D3EE", "#3B82F6", "#6366F1", "#A855F7", "#EC4899", "#FB7185"];
    var WHITES = [[2700, T("Calda"), "#FFD39B"], [4000, T("Naturale"), "#FFF1DC"], [6000, T("Fredda"), "#DCEBFF"]];
    var DEMO_RGB = { salotto: 1, camera: 1, cameretta: 1 };
    var FX_OFF = /^(off|none|nessuno|no effect|solid)$/i;
    /* il valore che la luce usa per «nessun effetto» (Off, None…), se ce l'ha */
    function fxOffValue(s) { var l = s && Array.isArray(s.attributes.effect_list) ? s.attributes.effect_list : []; for (var i = 0; i < l.length; i++) if (FX_OFF.test(l[i] || "")) return l[i]; return null; }
    function lightCaps(k) {
      if (!LIVE) return DEMO_RGB[k] ? { color: true, temp: true, bri: true, fx: ["Arcobaleno", "Respiro", "Candela", "Festa"] } : null;
      var id = ENT.lights[k], s = sv(id);
      if (!s || !/^light\./.test(id) || isUnavail(s)) return null;
      var m = s.attributes.supported_color_modes || [], fx = Array.isArray(s.attributes.effect_list) ? s.attributes.effect_list.filter(function (x) { return x !== null && x !== "" && !FX_OFF.test(x); }) : [];
      var color = m.some(function (x) { return ["hs", "rgb", "rgbw", "rgbww", "xy"].indexOf(x) > -1; }), temp = m.indexOf("color_temp") > -1;
      if (!color && !fx.length) return null;
      return { color: color, temp: temp, bri: m.some(function (x) { return x !== "onoff"; }), fx: fx };
    }
    function hexRgb(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
    function rgbHex(c) { return "#" + c.map(function (v) { return pad2h(Math.max(0, Math.min(255, Math.round(v)))); }).join(""); }
    function pad2h(v) { var h = v.toString(16); return h.length < 2 ? "0" + h : h; }
    function lightRgb(k) {
      if (!LIVE) return LC.demo[k] || null;
      var s = sv(ENT.lights[k]);
      return s && s.state === "on" && Array.isArray(s.attributes.rgb_color) ? rgbHex(s.attributes.rgb_color) : null;
    }
    function lcSend(data, demoMsg) {
      var k = LC.k; if (!k) return;
      if (!LIVE) { state.lights[k] = true; if (data.rgb) LC.demo[k] = data.rgb; render(); refreshColorBox(); toast(demoMsg, "mdi-palette", data.rgb || "var(--ok)"); return; }
      var d = { entity_id: ENT.lights[k] };
      if (data.rgb) d.rgb_color = hexRgb(data.rgb);
      if (data.kelvin) d.color_temp_kelvin = data.kelvin;
      if (data.bri) d.brightness_pct = data.bri;
      if (data.effect) d.effect = data.effect;
      call("light", "turn_on", d);
      state.lights[k] = true; render();
    }
    function refreshColorBox() {
      var k = LC.k, box = $("#colorbox"); if (!k || !box.classList.contains("open")) return;
      var cap = lightCaps(k);
      if (!cap) { closeColor(); return; }
      var s = LIVE ? sv(ENT.lights[k]) : null, a = s ? s.attributes : {}, on = !!state.lights[k], cur = lightRgb(k);
      $("#lc-title").textContent = LIGHTS[k][0];
      var pct = LIVE ? lightPct(k) : (on ? 80 : null);
      $("#lc-sub").textContent = !on ? T("Spenta: scegli un colore per accenderla") : pct === null ? T("Accesa") : T("Accesa · {p}%", { p: pct });
      $("#lc-colors-sec").hidden = !cap.color;
      $$("#lc-colors button").forEach(function (b) { b.setAttribute("aria-pressed", cur && b.dataset.c.toLowerCase() === cur.toLowerCase() ? "true" : "false"); });
      $("#lc-temps-sec").hidden = !cap.temp;
      var kel = a.color_mode === "color_temp" ? a.color_temp_kelvin : null;
      $$("#lc-temps button").forEach(function (b) { b.setAttribute("aria-pressed", kel && Math.abs(kel - +b.dataset.k) < 400 ? "true" : "false"); });
      $("#lc-bri-sec").hidden = !cap.bri;
      var br = $("#lc-bri"); if (document.activeElement !== br && pct !== null) { br.value = pct; setRange(br); }
      $("#lc-bri-val").textContent = pct === null ? "—" : pct + "%";
      $("#lc-fx-sec").hidden = !cap.fx.length;
      var fxNow = LIVE ? a.effect : LC.demoFx, off = LIVE ? fxOffValue(s) : null;
      var fxHtml = (off ? '<button type="button" data-fx="' + esc(off) + '" aria-pressed="' + (!fxNow || FX_OFF.test(fxNow) ? "true" : "false") + '">' + esc(T("Nessuno")) + "</button>" : "") +
        cap.fx.slice(0, 80).map(function (f) { return '<button type="button" data-fx="' + esc(f) + '" aria-pressed="' + (f === fxNow ? "true" : "false") + '">' + esc(f) + "</button>"; }).join("");
      var fxBox = $("#lc-fx"); if (fxBox.dataset.sig !== fxHtml) { fxBox.dataset.sig = fxHtml; fxBox.innerHTML = fxHtml; }
      $("#lc-more").hidden = !LIVE;
    }
    function openColor(k) {
      LC.k = k; var box = $("#colorbox");
      box.classList.add("open"); box.setAttribute("aria-hidden", "false");
      refreshColorBox();
      later(function () { $("#lc-done").focus({ preventScroll: true }); }, 250);
    }
    function closeColor() { var box = $("#colorbox"); box.classList.remove("open"); box.setAttribute("aria-hidden", "true"); LC.k = null; }
    function buildColorBox() {
      var box = $("#colorbox"); if (!box) return;
      $("#lc-colors").innerHTML = PALETTE.map(function (c) { return '<button type="button" data-c="' + c + '" style="--c:' + c + '" aria-label="' + c + '"></button>'; }).join("");
      $("#lc-temps").innerHTML = WHITES.map(function (w) { return '<button type="button" data-k="' + w[0] + '" style="--c:' + w[2] + '">' + esc(w[1]) + "</button>"; }).join("");
      $("#lc-colors").addEventListener("click", function (e) { var b = e.target.closest("[data-c]"); if (b) lcSend({ rgb: b.dataset.c }, T("Colore impostato")); });
      $("#lc-custom").addEventListener("change", function (e) { lcSend({ rgb: e.target.value }, T("Colore impostato")); });
      $("#lc-temps").addEventListener("click", function (e) {
        var b = e.target.closest("[data-k]"); if (!b) return;
        var s = LIVE ? sv(ENT.lights[LC.k]) : null, k = +b.dataset.k;
        if (s) { var lo = s.attributes.min_color_temp_kelvin, hi = s.attributes.max_color_temp_kelvin; if (lo) k = Math.max(lo, k); if (hi) k = Math.min(hi, k); }
        if (!LIVE) LC.demo[LC.k] = b.style.getPropertyValue("--c");
        lcSend({ kelvin: k }, T("Bianco {n}", { n: b.textContent.toLowerCase() }));
      });
      var br = $("#lc-bri");
      br.addEventListener("input", function () { setRange(br); $("#lc-bri-val").textContent = br.value + "%"; });
      br.addEventListener("change", function () { lcSend({ bri: +br.value }, T("Luminosità {p}%", { p: br.value })); });
      $("#lc-fx").addEventListener("click", function (e) { var b = e.target.closest("[data-fx]"); if (!b) return; if (!LIVE) LC.demoFx = b.dataset.fx; lcSend({ effect: b.dataset.fx }, T("Effetto: {n}", { n: b.dataset.fx })); });
      $("#lc-more").addEventListener("click", function () { var k = LC.k; closeColor(); if (k) moreInfo(ENT.lights[k]); });
      $("#lc-done").addEventListener("click", closeColor);
      $("#lc-close").addEventListener("click", closeColor);
      box.addEventListener("click", function (e) { if (e.target === box) closeColor(); });
      box.addEventListener("keydown", function (e) { if (e.key === "Escape") closeColor(); });
      setRange(br);
    }

    function buildSecurity() {
      var mt = $("#motion-tiles");
      MOTION.filter(function (m) { return hasMotion(m[0]); }).forEach(function (m) {
        var b = el("button", "stile", '<img class="st-img" alt="" draggable="false"><i class="mdi mdi-motion-sensor st-ico"></i><span class="st-txt"><span class="st-name">' + esc(m[1]) + '</span><span class="st-state">' + T("Nessun movimento") + '</span></span>' + PEN, { type: "button", "data-sensor": m[0], "data-img": "sensore_movimento", "data-ov": "mov_" + m[0], "data-label": T("Movimento {n}", { n: m[1] }), "data-on": "0" });
        b.addEventListener("click", function () { if (LIVE) moreInfo(roomMot(m[0]).id); else motion(m[0]); });
        mt.appendChild(b);
      });
      var ot = $("#open-tiles");
      Object.keys(OPENS).filter(function (id) { return !LIVE || ENT.opens[id]; }).forEach(function (id) {
        var o = OPENS[id];
        var b = el("button", "stile", '<img class="st-img" alt="" draggable="false"><i class="mdi mdi-door-closed st-ico"></i><span class="st-txt"><span class="st-name">' + esc(o[0]) + '</span><span class="st-state">' + esc(o[3]) + "</span></span>" + PEN, { type: "button", "data-op": id, "data-img": o[1], "data-ov": "op_" + id, "data-label": o[0], "data-on": "0" });
        b.addEventListener("click", function () { onOpenTap(id); });
        ot.appendChild(b);
      });
      /* senza sensori il riquadro non serve */
      if (LIVE && !mt.children.length) mt.closest(".panel").hidden = true;
      if (LIVE && !ot.children.length) ot.closest(".panel").hidden = true;
      var g2 = mt.closest(".grid2"); if (g2 && LIVE && !mt.children.length && !ot.children.length) g2.hidden = true;
      buildSmoke();
    }

    /* ------------------------------------------------------------------ render */
    function render() {
      var total = 0, nUn = 0;
      $$(".orb").forEach(function (o) {
        var on = !!state.lights[o.dataset.light];
        if (on) total++;
        o.setAttribute("aria-pressed", on ? "true" : "false"); o.dataset.on = on ? "1" : "0";
        var na = LIVE && isUnavail(sv(ENT.lights[o.dataset.light]));
        if (na) nUn++;
        o.classList.toggle("na", na);
        var pct = on && !na ? lightPct(o.dataset.light) : null;
        $(".o-state", o).textContent = na ? T("Non disponibile") : !on ? T("Spenta") : pct === null ? T("Accesa") : T("Accesa · {p}%", { p: pct });
        o.classList.toggle("lvl", pct !== null);
        if (pct !== null) o.style.setProperty("--lvl", pct + "%");
        var oc = $(".o-col", o), cap = na ? null : lightCaps(o.dataset.light), rgb = on ? lightRgb(o.dataset.light) : null;
        if (oc) { oc.hidden = !cap; if (rgb) oc.style.setProperty("--lc", rgb); else oc.style.removeProperty("--lc"); }
        refreshImg(o);
      });
      $$(".room").forEach(function (r) {
        var orbs = $$(".orb", r), n = orbs.filter(function (o) { return state.lights[o.dataset.light]; }).length;
        $(".count", r).textContent = n + "/" + orbs.length;
        $(".bar i", r).style.width = (orbs.length ? n / orbs.length * 100 : 0) + "%";
      });
      $$(".wglow").forEach(function (w) { w.classList.toggle("on", !!state.lights[WINMAP[w.dataset.k]]); });
      var a = ALARM[state.alarm] || ALARM.disarmed;
      var lt = total ? T(total === 1 ? "{n} luce accesa" : "{n} luci accese", { n: total }) : (LIVE ? T("Nessuna luce accesa") : T("Tutte le luci spente"));
      if (LIVE && nUn) lt += " · " + T(nUn === 1 ? "{n} non risponde" : "{n} non rispondono", { n: nUn });
      $("#status-text").textContent = lt + (!LIVE || sv(ENT.alarm) ? " · " + a.short : "");
      $$(".scene").forEach(function (b) { var act = b.dataset.scene === state.scene; b.classList.toggle("active", act); b.dataset.on = act ? "1" : "0"; refreshImg(b); });
      paintStatus();
      refreshColorBox();
    }

    /* ------------------------------------------------------------------ scene */
    function runScene(sc, b) {
      var onIds = [], offIds = [], skipped = 0;
      if (LIVE && sc.entity) {
        /* scena o script di Home Assistant */
        var dom = sc.entity.split(".")[0];
        call(dom === "script" ? "script" : dom === "automation" ? "automation" : "scene", dom === "automation" ? "trigger" : "turn_on", { entity_id: sc.entity });
        if (sc.alarm) armAlarm(sc.alarm, true);
        state.scene = sc.id;
        toast(T("Scena {n} avviata.", { n: sc.n }), sc.ic, sc.s1);
        var r0 = $(".s-img", b).getBoundingClientRect(); burst(r0.left + r0.width / 2, r0.top + r0.height / 2, sc.s1, sc.s2);
        render(); return;
      }
      if (LIVE) {
        Object.keys(ENT.lights).forEach(function (k) { var s = sv(ENT.lights[k]); if (isUnavail(s)) { skipped++; return; } (sc.lights.indexOf(k) > -1 ? onIds : offIds).push(ENT.lights[k]); });
        if (onIds.length) call("homeassistant", "turn_on", { entity_id: onIds });
        if (offIds.length) call("homeassistant", "turn_off", { entity_id: offIds });
        if (sc.alarm) armAlarm(sc.alarm, true);
      } else if (sc.alarm) setAlarm(sc.alarm, true);
      Object.keys(state.lights).forEach(function (k) { state.lights[k] = sc.lights.indexOf(k) > -1; });
      state.scene = sc.id;
      var r = $(".s-img", b).getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, sc.s1, sc.s2);
      if (!LIVE) toast(sc.msg, sc.ic, sc.s1);
      else { toast(T("Scena {n}: invio i comandi…", { n: sc.n }), sc.ic, sc.s1); later(function () { sceneReport(sc, onIds, offIds, skipped); }, 3200); }
      render();
    }
    /* il messaggio finale descrive lo stato letto da Home Assistant, non quello che speravamo */
    function sceneReport(sc, onIds, offIds, skipped) {
      var bad = 0, na = skipped, parts = [];
      syncLights();
      onIds.forEach(function (id) { var s = sv(id); if (isUnavail(s)) na++; else if (s.state !== "on") bad++; });
      offIds.forEach(function (id) { var s = sv(id); if (isUnavail(s)) na++; else if (s.state === "on") bad++; });
      parts.push(bad ? T(bad === 1 ? "{n} luce non ha risposto" : "{n} luci non hanno risposto", { n: bad }) : T("luci come previsto"));
      if (na) parts.push(T(na === 1 ? "{n} non raggiungibile" : "{n} non raggiungibili", { n: na }));
      if (sc.alarm) { var al = sv(ENT.alarm); parts.push($("#codebox").classList.contains("open") ? T("allarme: serve il codice") : (al ? ALARM[mapAlarm(al.state)].short.toLowerCase() : T("allarme non trovato"))); }
      if (bad && state.scene === sc.id) state.scene = null;
      render();
      toast(T("Scena {n}", { n: sc.n }) + ": " + parts.join(" · "), sc.ic, (bad || na) ? "var(--warn)" : sc.s1);
    }

    /* ------------------------------------------------------------------ allarme */
    function movePill() {
      var pill = $("#seg-pill"), btn = $('#seg button[aria-pressed="true"]');
      if (!pill) return;
      if (!btn || !btn.offsetWidth) { pill.style.opacity = btn ? 1 : 0; return; }
      pill.style.opacity = 1; pill.style.width = btn.offsetWidth + "px"; pill.style.transform = "translateX(" + (btn.offsetLeft - 5) + "px)";
    }
    function setAlarm(key, silent) {
      state.alarm = key;
      var a = ALARM[key] || ALARM.disarmed;
      alarmTone();
      $("#alarm").dataset.state = a.s;
      $("#alarm-title").textContent = a.t; $("#alarm-desc").textContent = a.d;
      var pressed = segKey(key);
      $$("#seg button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.mode === pressed ? "true" : "false"); });
      $("#alert").hidden = key !== "triggered";
      $("#shield").dataset.img = a.art; refreshImg($("#shield"));
      movePill();
      if (!silent) { render(); toast(a.t, key === "disarmed" ? "mdi-shield-off" : "mdi-shield-check", key === "disarmed" ? "var(--ok)" : "var(--warn)"); }
    }
    var codeCb = null;
    function askCode(title, cb) {
      $("#code-sub").textContent = title; $("#code-in").value = ""; codeCb = cb;
      $("#codebox").classList.add("open"); $("#codebox").setAttribute("aria-hidden", "false");
      later(function () { $("#code-in").focus(); }, 200);
    }
    function closeCode() { $("#codebox").classList.remove("open"); $("#codebox").setAttribute("aria-hidden", "true"); codeCb = null; }
    /* modalità che una centrale sa fare (supported_features: 1 in casa, 2 fuori casa, 4 notte, 32 vacanza) */
    var MODE_LBL = { disarmed: T("Disattiva"), armed_home: T("In casa"), armed_night: T("Notte"), armed_away: T("Fuori casa"), armed_vacation: T("Vacanza") };
    function alarmModes(s) {
      var feat = s && s.attributes ? s.attributes.supported_features || 0 : 0, m = ["disarmed"];
      if (!feat) return m.concat(["armed_night", "armed_away"]);
      if (feat & 1) m.push("armed_home");
      if (feat & 4) m.push("armed_night");
      if (feat & 2) m.push("armed_away");
      if (m.length === 1) m.push("armed_away");
      return m;
    }
    /* il tasto da evidenziare per uno stato (una centrale senza «notte» arma «in casa» e viceversa) */
    function segKey(key) {
      var has = function (m) { return !!$('#seg button[data-mode="' + m + '"]'); };
      if (has(key)) return key;
      var alt = { arming: ["armed_away"], armed_vacation: ["armed_away"], armed_custom_bypass: ["armed_home", "armed_night"], armed_home: ["armed_night"], armed_night: ["armed_home"] }[key] || [];
      for (var i = 0; i < alt.length; i++) if (has(alt[i])) return alt[i];
      return key;
    }
    var segSig = "";
    function buildSeg() {
      if (!LIVE) return;
      var s = sv(ENT.alarm); if (!s) return;
      var modes = alarmModes(s), sig = modes.join(",");
      if (sig === segSig) return;
      segSig = sig;
      $$("#seg button").forEach(function (b) { b.remove(); });
      modes.forEach(function (m) {
        var b = el("button", "", esc(MODE_LBL[m]), { type: "button", "data-mode": m, "aria-pressed": "false" });
        b.addEventListener("click", function () { armAlarm(m); });
        $("#seg").appendChild(b);
      });
      setAlarm(state.alarm, true);
    }
    /* servizio per una modalità: la «notte» su una centrale senza notte diventa «in casa» (e viceversa) */
    function armService(s, mode) {
      var feat = s.attributes.supported_features || 0;
      if (mode === "disarmed") return ["alarm_disarm", "disarmed"];
      if (mode === "armed_away") return ["alarm_arm_away", "armed_away"];
      if (mode === "armed_vacation") return ["alarm_arm_vacation", "armed_vacation"];
      if (mode === "armed_home") return (feat & 1) || !(feat & 4) ? ["alarm_arm_home", "armed_home"] : ["alarm_arm_night", "armed_night"];
      return (feat & 4) ? ["alarm_arm_night", "armed_night"] : ["alarm_arm_home", "armed_home"];
    }
    function armAlarm(mode, fromScene, entity) {
      var id = entity || ENT.alarm, s = sv(id);
      if (!s) { toast(T("Centrale allarme non trovata"), "mdi-alert-circle", "var(--warn)"); return; }
      var sm = armService(s, mode), svc = sm[0], target = sm[1];
      var needCode = mode === "disarmed" ? !!s.attributes.code_format : !!s.attributes.code_format && s.attributes.code_arm_required !== false;
      var label = (ALARM[target] || ALARM.disarmed).t;
      var run = function (code) {
        var d = { entity_id: id }; if (code) d.code = code; call("alarm_control_panel", svc, d);
        if (!fromScene) later(function () {
          var a2 = sv(id), k2 = a2 ? mapAlarm(a2.state) : null;
          if (k2 && (k2 === target || (target !== "disarmed" && (k2 === "arming" || k2 === "triggered")))) toast((a2.attributes.friendly_name && entity ? a2.attributes.friendly_name + ": " : "") + ALARM[k2].t, k2 === "disarmed" ? "mdi-shield-off" : "mdi-shield-check", k2 === "disarmed" ? "var(--ok)" : "var(--warn)");
          else toast(T("Allarme: la centrale non ha eseguito il comando (codice errato o non disponibile)"), "mdi-alert-circle", "var(--warn)");
          if (entity) renderAlarmsX();
        }, 3500);
      };
      if (needCode) askCode((s.attributes.friendly_name || T("Allarme")) + " · " + label, run); else run();
      if (!fromScene) toast(needCode ? T("Serve il codice per: {m}", { m: label }) : T("Invio: {m}…", { m: label }), "mdi-shield-sync", "var(--warn)");
    }
    function mapAlarm(st) {
      if (st === "triggered") return "triggered";
      if (st === "arming" || st === "pending" || st === "disarming") return "arming";
      if (ALARM[st]) return st;
      if (st && st.indexOf("armed") === 0) return "armed_home";
      return "disarmed";
    }

    /* ---- altre centrali: modalità delle telecamere (Arlo: Fuori casa, In casa, Standby) o una seconda centrale ---- */
    var axSig = "";
    function renderAlarmsX() {
      var box = $("#alarms-x"), list = $("#ax-list");
      if (!box || !list) return;
      var ids = LIVE ? ENT.alarms.filter(function (id) { return sv(id); }) : ["demo.arlo"];
      box.hidden = !ids.length;
      if (!ids.length) return;
      var html = ids.map(function (id) {
        var s = LIVE ? sv(id) : { state: S.demoArlo || "armed_away", attributes: { friendly_name: "Arlo · " + T("Telecamere giardino"), supported_features: 3 } };
        var na = isUnavail(s), key = na ? null : mapAlarm(s.state), A = key ? ALARM[key] : null;
        var standby = /arlo|blink/i.test(id + " " + (s.attributes.friendly_name || ""));
        var stTxt = na ? T("Non disponibile") : key === "disarmed" && standby ? T("Standby") : A.t;
        var modes = alarmModes(s).map(function (m) {
          var lbl = m === "disarmed" && standby ? T("Standby") : MODE_LBL[m];
          var on = key && (key === m || (key === "arming" && m === "armed_away"));
          return '<button type="button" data-ax="' + esc(id) + '" data-mode="' + m + '" aria-pressed="' + (on ? "true" : "false") + '"' + (na ? " disabled" : "") + ">" + esc(lbl) + "</button>";
        }).join("");
        return '<div class="ax-row" data-s="' + (na ? "na" : A.s) + '"><span class="ax-ico"><i class="mdi ' + (na ? "mdi-shield-off-outline" : key === "disarmed" ? "mdi-shield-off" : key === "triggered" ? "mdi-alarm-light" : "mdi-shield-check") + '"></i></span>' +
          '<span class="ax-t" role="button" tabindex="0" data-axi="' + esc(id) + '"><b>' + esc(s.attributes.friendly_name || niceName(id)) + "</b><small>" + esc(stTxt) + "</small></span>" +
          '<span class="ax-modes" role="group" aria-label="' + esc(T("Modalità")) + '">' + modes + "</span></div>";
      }).join("");
      if (html === axSig) return;
      axSig = html; list.innerHTML = html; hydrate(list);
    }
    function buildAlarmsX() {
      var list = $("#ax-list"); if (!list) return;
      list.addEventListener("click", function (e) {
        var b = e.target.closest("[data-ax]");
        if (b && !b.disabled) {
          if (LIVE) armAlarm(b.dataset.mode, false, b.dataset.ax);
          else { S.demoArlo = b.dataset.mode; renderAlarmsX(); toast("Arlo: " + (b.dataset.mode === "disarmed" ? T("Standby") : ALARM[b.dataset.mode].t), "mdi-cctv", "var(--ok)"); }
          return;
        }
        var t = e.target.closest("[data-axi]"); if (t && LIVE) moreInfo(t.dataset.axi);
      });
      renderAlarmsX();
    }

    /* ------------------------------------------------------------------ sensori */
    var lastMotion = null, lastAt = 0;
    var motState = {};   /* stanza → { on, na, last }: serve alla finestra del movimento */
    function setMotionUI(key, act, na) {
      var prev = motState[key] || {};
      motState[key] = { on: !!act, na: !!na, last: act ? new Date() : prev.last };
      if (!!prev.on !== !!act || !!prev.na !== !!na) later(paintStatus, 0);
      $$('[data-sensor="' + key + '"]').forEach(function (n) {
        n.classList.toggle("active", !!act); n.classList.toggle("na", !!na); n.dataset.on = act ? "1" : "0"; refreshImg(n);
        var st = $(".st-state", n); if (st) st.textContent = (na ? T("Non disponibile") : (act ? T("Movimento!") : T("Nessun movimento"))) + tSuffix(key);
      });
    }
    function motion(key) {   // solo anteprima
      var label = motionLabel(key);
      setMotionUI(key, true, false);
      heroMotion(T("Movimento: {n}", { n: label }));
      lastMotion = label; lastAt = Date.now();
      later(function () { setMotionUI(key, false, false); heroMotion(""); }, 3200);
    }
    function motionLoop() { if (!running) return; motion(MOTION[Math.floor(Math.random() * MOTION.length)][0]); later(motionLoop, 5200 + Math.random() * 3800); }
    function setOpenUI(id, open, na) {
      var o = OPENS[id]; OP[id] = open; OPNA[id] = !!na;
      $$('[data-op="' + id + '"]').forEach(function (n) {
        n.classList.toggle("open", open); n.classList.toggle("na", !!na); n.dataset.on = open ? "1" : "0"; refreshImg(n);
        var st = $(".st-state", n); if (st) st.textContent = na ? T("Non disponibile") : (open ? o[2] : o[3]);
      });
      var n = Object.keys(OP).filter(function (k) { return OP[k] && (!LIVE || ENT.opens[k]); }).length;
      var nn = Object.keys(OPNA).filter(function (k) { return OPNA[k] && (!LIVE || ENT.opens[k]); }).length, off = nn ? T(nn === 1 ? "{n} sensore offline" : "{n} sensori offline", { n: nn }) : "";
      $("#open-sub").textContent = n === 0 ? (nn ? T("Nessuna aperta") + " · " + off : T("Tutto chiuso")) : T(n === 1 ? "{n} apertura attiva" : "{n} aperture attive", { n: n }) + (nn ? " · " + off : "");
    }
    function onOpenTap(id) { if (LIVE) moreInfo(ENT.opens[id]); else setOpenUI(id, !OP[id], false); }
    function lastMotionText() {
      if (!lastMotion) return;
      var s = Math.round((Date.now() - lastAt) / 1000), t = s < 4 ? T("adesso") : s < 60 ? T("{n} s fa", { n: s }) : s < 3600 ? T("{n} min fa", { n: Math.round(s / 60) }) : T("{n} h fa", { n: Math.round(s / 3600) });
      $("#last-motion").textContent = T("Ultimo movimento: {n}", { n: lastMotion }) + " · " + t + (motNa ? " · " + T(motNa === 1 ? "{n} sensore offline" : "{n} sensori offline", { n: motNa }) : "");
    }

    /* ------------------------------------------------------------------ barra in alto: luci accese e movimento
       Un tocco su "N luci accese" apre l'elenco delle luci accese (tocca per spegnerle);
       un tocco su "Movimento" apre le stanze con i sensori, quelle con movimento in cima. */
    var stOpen = null, stBtn = null, stPop = $("#st-pop");
    function lightRoom(k) { for (var i = 0; i < ROOMS.length; i++) if (ROOMS[i].l.indexOf(k) > -1) return ROOMS[i].n; return ""; }
    function litKeys() { return Object.keys(state.lights).filter(function (k) { return state.lights[k] && LIGHTS[k] && (!LIVE || ENT.lights[k]); }); }
    function motRooms() { return MOTION.filter(function (m) { return hasMotion(m[0]); }); }
    function motInfo(k) { if (LIVE) return roomMot(k); var m = motState[k] || {}; return { on: !!m.on, na: false, last: m.last || null, id: null }; }
    function ago(d) {
      if (!d) return T("mai");
      var sec = Math.round((Date.now() - d) / 1000);
      return sec < 4 ? T("adesso") : sec < 60 ? T("{n} s fa", { n: sec }) : sec < 3600 ? T("{n} min fa", { n: Math.round(sec / 60) }) : sec < 86400 ? T("{n} h fa", { n: Math.round(sec / 3600) }) : T("{n} g fa", { n: Math.round(sec / 86400) });
    }
    function paintStatus() {
      var lit = litKeys().length, rooms = motRooms(), act = rooms.filter(function (m) { return motInfo(m[0]).on; });
      $("#st-lcount").textContent = lit;
      var mb = $("#st-motion");
      mb.hidden = !rooms.length;
      mb.classList.toggle("st-on", act.length > 0);
      $("#st-mcount").textContent = act.length;
      $("#st-motion-text").textContent = !act.length ? T("Nessun movimento") : act.length === 1 ? T("Movimento: {n}", { n: act[0][1] }) : T("Movimento in {n} stanze", { n: act.length });
      mb.setAttribute("aria-label", $("#st-motion-text").textContent);
      $("#status").setAttribute("aria-label", $("#status-text").textContent);
      if (stOpen) renderPop(false);
    }
    function stItem(i, cls, inner) { var b = el("button", "st-item" + (cls ? " " + cls : ""), inner, { type: "button" }); b.style.setProperty("--i", i); return b; }
    var stSig = "";
    /* first: entrata animata; poi si ridisegna solo se cambia qualcosa, senza animazione */
    function renderPop(first) {
      var list = $("#st-list"), foot = $("#st-foot");
      var sig = stOpen + "|" + (stOpen === "lights" ? litKeys().map(function (k) { return k + ":" + (lightPct(k) || ""); }).join(",") + "|" + state.alarm : motRooms().map(function (m) { var mi = motInfo(m[0]); return m[0] + (mi.on ? 1 : 0) + (mi.na ? 1 : 0) + ago(mi.last); }).join(","));
      if (!first && sig === stSig) return;
      stSig = sig;
      list.classList.toggle("st-still", !first);
      list.innerHTML = ""; foot.innerHTML = "";
      if (stOpen === "lights") {
        var keys = litKeys();
        $("#st-pop-title").textContent = T("Luci accese");
        $("#st-pop-sub").textContent = keys.length ? T("Tocca una luce per spegnerla") : "";
        keys.forEach(function (k, i) {
          var L = LIGHTS[k], src = resolve(L[3] || L[1], L[1], true), pc = lightPct(k), sub = [lightRoom(k), pc === null ? "" : pc + "%"].filter(Boolean).join(" · ");
          var b = stItem(i, "", '<img class="st-thumb" alt="" draggable="false" src="' + esc(src) + '"><span class="st-txt"><b>' + esc(L[0]) + "</b><small>" + esc(sub) + '</small></span><span class="st-act" aria-hidden="true"><i class="mdi mdi-power"></i></span>');
          b.setAttribute("aria-label", T("Spegni {n}", { n: L[0] }));
          b.addEventListener("click", function () { lightOff(k, b); });
          list.appendChild(b);
        });
        if (!keys.length) list.appendChild(el("div", "st-empty", '<i class="mdi mdi-lightbulb-off-outline"></i>' + esc(T("Tutte le luci sono spente"))));
        if (keys.length > 1) { var all = el("button", "btn", '<i class="mdi mdi-lightbulb-off-outline"></i>' + esc(T("Spegni tutte")), { type: "button" }); all.addEventListener("click", function () { $("#dock-off").click(); }); foot.appendChild(all); }
        if (!LIVE || sv(ENT.alarm)) {
          var a = ALARM[state.alarm] || ALARM.disarmed, ab = el("button", "btn ghost", '<i class="mdi mdi-shield-home"></i>' + esc(T("Allarme: {s}", { s: a.t })), { type: "button" });
          ab.addEventListener("click", function () { closePop(); show("sic"); }); foot.appendChild(ab);
        }
      } else {
        var rooms = motRooms().map(function (m) { var mi = motInfo(m[0]); return { k: m[0], n: m[1], on: mi.on, na: mi.na, last: mi.last, id: mi.id }; });
        rooms.sort(function (x, y) { return (y.on - x.on) || ((y.last ? +y.last : 0) - (x.last ? +x.last : 0)); });
        var on = rooms.filter(function (r) { return r.on; }).length;
        $("#st-pop-title").textContent = T("Sensori di movimento");
        $("#st-pop-sub").textContent = !on ? T("Nessun movimento adesso") : on === 1 ? T("Movimento in {n} stanza", { n: 1 }) : T("Movimento in {n} stanze", { n: on });
        rooms.forEach(function (r, i) {
          var txt = r.na ? T("Non disponibile") : r.on ? T("Movimento adesso") : r.last ? T("Ultimo movimento {t}", { t: ago(r.last) }) : T("Nessun movimento registrato");
          var b = stItem(i, r.on ? "on" : r.na ? "na" : "", '<span class="st-mdot" aria-hidden="true"></span><span class="st-txt"><b>' + esc(r.n) + "</b><small>" + esc(txt) + "</small></span>" + (LIVE ? '<i class="mdi mdi-chevron-right st-go" aria-hidden="true"></i>' : ""));
          b.addEventListener("click", function () { if (LIVE && r.id) moreInfo(r.id); });
          list.appendChild(b);
        });
        var sb = el("button", "btn ghost", '<i class="mdi mdi-shield-home"></i>' + esc(T("Apri Sicurezza")), { type: "button" });
        sb.addEventListener("click", function () { closePop(); show("sic"); }); foot.appendChild(sb);
      }
      hydrate(stPop);
    }
    function lightOff(k, b) {
      b.classList.add("going");
      if (LIVE && ENT.lights[k]) call("homeassistant", "turn_off", { entity_id: ENT.lights[k] });
      state.lights[k] = false; state.scene = null;
      toast(T("{n}: spenta", { n: LIGHTS[k][0] }), "mdi-lightbulb-off-outline", "var(--acc-text)");
      later(render, 300);
    }
    function placePop() {
      if (!stBtn || window.matchMedia("(max-width: 720px)").matches) { stPop.style.left = ""; return; }
      var tb = $(".topbar").getBoundingClientRect(), r = stBtn.getBoundingClientRect(), w = stPop.offsetWidth;      stPop.style.left = Math.max(12, Math.min(r.left - tb.left + r.width / 2 - w / 2, tb.width - w - 12)) + "px";
    }
    function openPop(kind, btn) {
      if (stOpen === kind) { closePop(); return; }
      stOpen = kind; stBtn = btn;
      $$(".status-row .status").forEach(function (x) { x.setAttribute("aria-expanded", x === btn ? "true" : "false"); });
      stPop.hidden = false; stPop.style.animation = "none"; void stPop.offsetWidth; stPop.style.animation = "";
      renderPop(true); placePop();
    }
    function closePop() {
      if (!stOpen) return;
      stOpen = null; stPop.hidden = true;
      $$(".status-row .status").forEach(function (x) { x.setAttribute("aria-expanded", "false"); });
      if (stBtn) stBtn.focus({ preventScroll: true });
    }
    $("#status").addEventListener("click", function () { openPop("lights", this); });
    $("#st-motion").addEventListener("click", function () { openPop("motion", this); });
    $("#st-pop-close").addEventListener("click", closePop);
    on(document, "pointerdown", function (e) {
      if (!stOpen) return;
      var path = e.composedPath ? e.composedPath() : [e.target];
      if (path.indexOf(stPop) < 0 && !path.some(function (n) { return n.classList && n.classList.contains("status"); })) closePop();
    });
    on(document, "keydown", function (e) { if (e.key === "Escape" && stOpen) closePop(); });

    /* ------------------------------------------------------------------ viste + dock */
    function scrollTop0() { var o = { top: 0, behavior: reduce ? "auto" : "smooth" }; if (SCROLL === window) window.scrollTo(o); else SCROLL.scrollTo(o); }
    var VIEWS = { home: "#view-home", sic: "#view-sic", en: "#view-en" };
    function show(which) {
      Object.keys(VIEWS).forEach(function (k) { var v = $(VIEWS[k]); if (k === which) { v.hidden = false; v.classList.remove("enter"); void v.offsetWidth; v.classList.add("enter"); } else v.hidden = true; });
      $$(".dock [data-view]").forEach(function (b) { if (b.dataset.view === which) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
      scrollTop0();
      if (LIVE) { if (which === "sic") camsEnter(); else camsStopAll(); }
      if (which === "en") enEnter();
      if (PK) PK.shown(which);
      requestAnimationFrame(function () { movePill(); if (which === "home") { fxHero.resize(); artSize(); } });
    }
    $$(".dock [data-view]").forEach(function (b) { b.addEventListener("click", function () { show(b.dataset.view); }); });
    $("#dock-scenes").addEventListener("click", function () { show("home"); later(function () { $("#scenes").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }, 60); });
    $("#dock-off").addEventListener("click", function (e) {
      var r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 10, "#A5B4FC", "#67E8F9");
      Object.keys(state.lights).forEach(function (k) { state.lights[k] = false; }); state.scene = null;
      if (!LIVE) { toast(T("Tutte le luci spente"), "mdi-lightbulb-off-outline", "var(--acc-text)"); render(); return; }
      /* il comando va a TUTTE le luci configurate, senza fidarsi dello stato letto: ogni tanto un dispositivo risulta "non disponibile" o con lo stato in ritardo */
      var ids = Object.keys(ENT.lights).map(function (k) { return ENT.lights[k]; }).filter(function (id) { return !!sv(id); });
      if (!ids.length) { toast(T("Nessuna luce trovata: controlla le entità nella configurazione"), "mdi-alert-circle", "var(--warn)"); render(); return; }
      call("homeassistant", "turn_off", { entity_id: ids });
      toast(T("Spengo {n} luci…", { n: ids.length }), "mdi-lightbulb-off-outline", "var(--acc-text)");
      later(function () {
        var rest = ids.filter(function (id) { var s = sv(id); return s && (s.state === "on" || isUnavail(s)); });
        if (!rest.length) { syncLights(); render(); toast(T("Tutte le luci spente"), "mdi-lightbulb-off-outline", "var(--ok)"); return; }
        call("homeassistant", "turn_off", { entity_id: rest });   /* secondo tentativo per chi non ha risposto */
        later(function () {
          syncLights(); render();
          var on = ids.filter(function (id) { var s = sv(id); return s && s.state === "on"; }).length, na = ids.filter(function (id) { return isUnavail(sv(id)); }).length;
          if (on) toast(T(on === 1 ? "{n} luce è ancora accesa" : "{n} luci sono ancora accese", { n: on }) + (na ? " · " + T(na === 1 ? "{n} non raggiungibile" : "{n} non raggiungibili", { n: na }) : ""), "mdi-alert-circle", "var(--warn)");
          else if (na) toast(T(na === 1 ? "{n} luce non risponde: non so se sia spenta" : "{n} luci non rispondono: non so se siano spente", { n: na }), "mdi-alert-circle", "var(--warn)");
          else toast(T("Tutte le luci spente"), "mdi-lightbulb-off-outline", "var(--ok)");
        }, 3500);
      }, 3000);
      render();
    });
    /* i tasti dell'anteprima; dentro Home Assistant buildSeg() li rifà in base alla centrale */
    $$("#seg button").forEach(function (b) { b.addEventListener("click", function () { if (LIVE) armAlarm(b.dataset.mode); else setAlarm(b.dataset.mode); }); });
    $("#sim-alarm").addEventListener("click", function () { show("sic"); setAlarm("triggered", true); render(); toast(T("Allarme attivo!"), "mdi-alarm-light", "var(--danger)"); });
    $("#sim-smoke").addEventListener("click", function () { var k = smokeKeys()[0]; if (!k) return; delete smSeen[k]; smSt[k] = "on"; paintSmoke(); });
    $("#alert-off").addEventListener("click", function () { if (LIVE) armAlarm("disarmed"); else setAlarm("disarmed"); });
    $("#code-cancel").addEventListener("click", closeCode);
    $("#code-ok").addEventListener("click", function () { var c = $("#code-in").value, cb = codeCb; closeCode(); if (cb && c) cb(c); });
    $("#code-in").addEventListener("keydown", function (e) { if (e.key === "Enter") $("#code-ok").click(); });

    /* ------------------------------------------------------------------ mondo + ora del giorno */
    var S = { world: store("world") || "casetta", fx: store("fx") || "none", fxPage: store("fxpage") === "1", cycle: false, btn: CFG.button_style || store("btn") || "img" };
    /* un mondo di un pacchetto arriva dopo l'avvio: lo ricordo e lo rimetto quando il pacchetto lo registra */
    var worldWanted = AMB.W[S.world] ? null : S.world;
    if (!AMB.W[S.world]) S.world = "casetta";
    if (S.fx !== "none" && S.fx !== "auto" && !FX.E[S.fx]) S.fx = "none";
    var drawerOpen = false;
    var clockLive = true, hour = 21, artFront = $("#art-a"), artBack = $("#art-b"), artKey = "", artTok = 0;
    var userName = "Alex";

    function snap(h) { var q = clockLive ? 4 : 2; return Math.round(h * q) / q; }
    function setArt(force) {
      var h = snap(hour), key = S.world + "|" + h;
      if (key === artKey && !force) return;
      artKey = key;
      var tok = ++artTok, back = artBack;
      back.onload = function () {
        if (tok !== artTok) return;
        back.classList.add("show"); artFront.classList.remove("show");
        var old = artFront; artBack = artFront; artFront = back;
        if (ART.on) { ART.fade = { from: old, to: back, t0: performance.now() }; artKick(); }
        /* 3.9.1 · finita la dissolvenza (1,1 s) l'immagine vecchia si svuota: i mondi sono SVG animati e quella nascosta
           continuava ad animarsi dietro all'altra (due mondi ridisegnati a ogni fotogramma, pesante sui telefoni) */
        later(function () { if (tok === artTok && old === artBack && !old.classList.contains("show")) old.removeAttribute("src"); }, 1500);
      };
      back.src = AMB.dataURL(S.world, h);
      if (drawerOpen) refreshWorldThumbs();
    }
    /* 3.9.3 · sui telefoni il mondo si disegna in un canvas, al massimo ~30 volte al secondo.
       Come immagine, l'SVG animato (decine di animazioni e sfocature) va ridisegnato dal telefono a ogni fotogramma,
       a pezzi: sui telefoni Android l'immagine del mondo sfarfallava. Il canvas si aggiorna tutto in una volta.
       Le immagini restano la sorgente (1 px, trasparenti, ma disegnate: così l'animazione dell'SVG non va in pausa). */
    var ART = { on: false, cv: $("#art-cv"), ctx: null, raf: 0, last: 0, fade: null, seen: true, mq: window.matchMedia ? window.matchMedia("(max-width: 720px)") : null };
    function artReady(img) { return !!(img && img.getAttribute("src") && img.complete && img.naturalWidth > 0); }
    function artSize() {
      if (!ART.on || !ART.cv) return;
      var r = ART.cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
      if (r.width && (ART.cv.width !== w || ART.cv.height !== h)) { ART.cv.width = w; ART.cv.height = h; artDraw(performance.now()); }
    }
    function artDraw(ts) {
      if (!ART.cv) return;
      var g2 = ART.ctx || (ART.ctx = ART.cv.getContext("2d")), w = ART.cv.width, h = ART.cv.height, f = ART.fade;
      try {
        g2.clearRect(0, 0, w, h);
        if (f) {
          var t = Math.min(1, (ts - f.t0) / 1100);
          if (t < 1 && artReady(f.from)) { g2.globalAlpha = 1 - t; g2.drawImage(f.from, 0, 0, w, h); }
          if (artReady(f.to)) { g2.globalAlpha = t; g2.drawImage(f.to, 0, 0, w, h); }
          g2.globalAlpha = 1;
          if (t >= 1) ART.fade = null;
        } else if (artReady(artFront)) g2.drawImage(artFront, 0, 0, w, h);
      } catch (e) { g2.globalAlpha = 1; }
    }
    function artLoop(ts) {
      ART.raf = 0;
      if (!ART.on || !running || !ART.seen || document.hidden) return;
      if (ts - ART.last >= 32) { ART.last = ts; artDraw(ts); }
      ART.raf = requestAnimationFrame(artLoop);
    }
    function artKick() { if (!ART.raf && ART.on && running && ART.seen && !document.hidden) ART.raf = requestAnimationFrame(artLoop); }
    function artStop() { if (ART.raf) { cancelAnimationFrame(ART.raf); ART.raf = 0; } }
    function artMode() {
      var on = !!(ART.cv && ART.mq && ART.mq.matches);
      if (on === ART.on) { if (on) artSize(); return; }
      ART.on = on; $("#hero-art").classList.toggle("cv", on);
      if (on) { artSize(); artDraw(performance.now()); artKick(); } else artStop();
    }
    if (ART.mq) { var artMqFn = function () { artMode(); }; if (ART.mq.addEventListener) ART.mq.addEventListener("change", artMqFn); else if (ART.mq.addListener) ART.mq.addListener(artMqFn); unbinds.push(function () { if (ART.mq.removeEventListener) ART.mq.removeEventListener("change", artMqFn); else if (ART.mq.removeListener) ART.mq.removeListener(artMqFn); }); }
    if (window.IntersectionObserver && ART.cv) {
      var artIo = new IntersectionObserver(function (es) { ART.seen = es[es.length - 1].isIntersecting; if (ART.seen) artKick(); else artStop(); });
      artIo.observe($("#hero-art")); unbinds.push(function () { artIo.disconnect(); });
    }
    on(document, "visibilitychange", function () { if (!document.hidden) artKick(); });
    function buildWindows() {
      var layer = $("#win-layer"); layer.innerHTML = "";
      (AMB.W[S.world].windows || []).forEach(function (w) {
        if (!WINMAP[w.k]) return;
        var d = el("div", "wglow" + (state.lights[WINMAP[w.k]] ? " on" : ""), "", { "data-k": w.k });
        d.style.left = (w.x / 640 * 100) + "%"; d.style.top = (w.y / 260 * 100) + "%"; d.style.width = (w.w / 640 * 100) + "%"; d.style.height = (w.h / 260 * 100) + "%";
        layer.appendChild(d);
      });
    }
    function applyWorld() {
      $("#hero-tag-text").textContent = T(AMB.W[S.world].name);
      buildWindows(); setArt(true); store("world", S.world);
      $$(".wcard").forEach(function (c) { c.classList.toggle("sel", c.dataset.world === S.world); });
    }
    function setWorld(id, quiet) { S.world = id; applyWorld(); if (!quiet) toast(T("Mondo: {n}", { n: T(AMB.W[id].name) }), AMB.W[id].icon, "var(--acc-text)"); }
    function applyHour(h) {
      hour = h;
      var K = AMB.palette(h);
      ["b1", "b2", "b3", "a1", "a2"].forEach(function (k) { HOST.style.setProperty("--" + k, K[k]); });
      HOST.style.setProperty("--win", K.win);
      var hh = Math.floor(h) % 24, mm = Math.round((h - Math.floor(h)) * 60);
      if (mm === 60) { mm = 0; hh = (hh + 1) % 24; }
      /* 3.9.1 · prima l'orologio grande (testo con sfumatura e ombra) veniva ricreato ogni secondo; ora cambiano solo le cifre */
      setText($("#clock-h"), pad(hh)); setText($("#clock-m"), pad(mm));
      setText($("#phase-out"), pad(hh) + ":" + pad(mm));
      if (+$("#phase-range").value !== h) $("#phase-range").value = h;
      setIco($("#phase-icon"), K.dy < .12 ? "mdi-weather-night" : K.dy > .8 ? "mdi-weather-sunny" : (h < 12 ? "mdi-weather-sunset-up" : "mdi-weather-sunset-down"));
      var gr = (h >= 22 || h < 5) ? T("Buonanotte") : h < 12 ? T("Buongiorno") : h < 18 ? T("Buon pomeriggio") : T("Buonasera");
      setText($("#greet"), gr + ", " + userName);
      setArt();
    }
    function tickClock() { if (!clockLive) return; var d = new Date(); applyHour(d.getHours() + d.getMinutes() / 60); }
    function tickDate() { var n = new Date(), t = n.toLocaleDateString(LOC, { weekday: "long", day: "numeric", month: "long" }).replace(",", ""); $("#date-text").textContent = t.charAt(0).toUpperCase() + t.slice(1); }
    $("#phase-range").addEventListener("input", function (e) { clockLive = false; applyHour(parseFloat(e.target.value)); });
    $("#phase-real").addEventListener("click", function () { clockLive = true; tickClock(); toast(T("Ora reale ripristinata"), "mdi-clock-outline", "var(--acc-text)"); });

    /* ------------------------------------------------------------------ effetti */
    var fxHero = new FX.Fx($("#fx-hero"), { k: 1, alpha: 1, onFlash: flash });
    var fxPage = new FX.Fx($("#fx-page"), { k: .55, alpha: .6, onFlash: flash });
    function flash(a) { HOST.style.setProperty("--flash", a.toFixed(3)); }
    /* «Meteo reale»: l'effetto segue la condizione dell'entità meteo scelta nella procedura guidata */
    var WEATHER_FX = { rainy: "pioggia", pouring: "pioggia", hail: "pioggia", "lightning-rainy": "temporale", lightning: "temporale",
      snowy: "neve", "snowy-rainy": "neve", fog: "nebbia" };
    var fxShown = null;
    function weatherFx() { var w = LIVE ? sv(ENT.weather) : null; var k = w && WEATHER_FX[w.state]; return k && FX.E[k] ? k : "none"; }
    function shownFx() { return S.fx === "auto" ? weatherFx() : S.fx; }
    function paintFx(force) {
      var k = shownFx(), key = k + "|" + S.fxPage;
      if (key === fxShown && !force) return;
      fxShown = key; fxHero.set(k); fxPage.set(S.fxPage ? k : "none");
    }
    function applyFx() {
      paintFx(true);
      store("fx", S.fx); store("fxpage", S.fxPage ? "1" : "0");
      $$(".fxchip").forEach(function (c) { c.classList.toggle("sel", c.dataset.fx === S.fx); });
      $("#fx-page-toggle").setAttribute("aria-pressed", S.fxPage ? "true" : "false");
    }

    /* ------------------------------------------------------------------ tema + stile pulsanti */
    function setTheme(t) { HOST.dataset.theme = t; setIco($("#theme-ico"), t === "dark" ? "mdi-weather-night" : "mdi-white-balance-sunny"); store("theme", t); }
    $("#theme-btn").addEventListener("click", function () { setTheme(HOST.dataset.theme === "dark" ? "light" : "dark"); });
    function setBtn(v) { S.btn = v; HOST.dataset.btn = v; store("btn", v); $$("#btn-style button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === v ? "true" : "false"); }); }

    /* ------------------------------------------------------------------ pannello Stile */
    function buildDrawer() {
      Object.keys(AMB.W).forEach(worldCard);
      var fg = $("#fxgrid");
      var none = el("button", "fxchip", '<i class="mdi mdi-cancel"></i>' + T("Nessuno"), { type: "button", "data-fx": "none" });
      none.addEventListener("click", function () { S.fx = "none"; applyFx(); });
      fg.appendChild(none);
      var auto = el("button", "fxchip", '<i class="mdi mdi-weather-partly-snowy-rainy"></i>' + T("Meteo reale"), { type: "button", "data-fx": "auto", title: T("Pioggia, neve, temporale e nebbia seguono il meteo di Home Assistant") });
      auto.addEventListener("click", function () {
        S.fx = "auto"; applyFx();
        toast(LIVE && sv(ENT.weather) ? T("Gli effetti seguono il meteo reale") : T("Scegli un'entità meteo per seguire il meteo reale"), "mdi-weather-partly-snowy-rainy", "var(--acc-text)");
      });
      fg.appendChild(auto);
      Object.keys(FX.E).forEach(function (id) {
        var e = FX.E[id], c = el("button", "fxchip", '<i class="mdi ' + e.icon + '"></i>' + T(e.name), { type: "button", "data-fx": id });
        c.addEventListener("click", function () { S.fx = id; applyFx(); });
        fg.appendChild(c);
      });
    }
    function worldCard(id) {
      var w = $("#worlds");
      if (!w || $('.wcard[data-world="' + id + '"]', w)) return;
      var d = AMB.W[id], b = el("button", "wcard", '<img alt="" draggable="false"><span><i class="mdi ' + d.icon + '"></i>' + T(d.name) + "</span>", { type: "button", "data-world": id, title: T(d.desc) });
      b.addEventListener("click", function () { setWorld(id); });
      w.appendChild(b);
      if (drawerOpen) $("img", b).src = AMB.dataURL(id, snap(hour));
      /* «10 paesaggi animati…»: il numero segue i mondi aggiunti dai pacchetti */
      var sm = w.parentNode && w.parentNode.querySelector("h3 small");
      if (sm) sm.textContent = sm.textContent.replace(/^\d+/, String(Object.keys(AMB.W).length));
    }
    function refreshWorldThumbs() { $$(".wcard").forEach(function (c) { $("img", c).src = AMB.dataURL(c.dataset.world, snap(hour)); }); }
    function openDrawer() { drawerOpen = true; refreshWorldThumbs(); $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false"); $("#scrim").classList.add("open"); later(function () { $("#dr-close").focus({ preventScroll: true }); }, 350); }
    function closeDrawer() { drawerOpen = false; $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden", "true"); $("#scrim").classList.remove("open"); }
    ["style-btn", "hint-style", "dock-style", "hero-tag"].forEach(function (id) { $("#" + id).addEventListener("click", openDrawer); });
    $("#dr-close").addEventListener("click", closeDrawer); $("#scrim").addEventListener("click", closeDrawer);
    $("#fx-page-toggle").addEventListener("click", function () { S.fxPage = !S.fxPage; applyFx(); });
    var cycleT = 0;
    $("#cycle-toggle").addEventListener("click", function () {
      S.cycle = !S.cycle; this.setAttribute("aria-pressed", S.cycle ? "true" : "false"); clearInterval(cycleT);
      if (S.cycle) { cycleT = setInterval(function () { var ids = Object.keys(AMB.W), i = ids.indexOf(S.world); setWorld(ids[(i + 1) % ids.length], true); }, 30000); timers.push(cycleT); toast(T("Il mondo cambierà ogni 30 secondi"), "mdi-shuffle-variant", "var(--acc-text)"); }
    });
    $$("#btn-style button").forEach(function (b) { b.addEventListener("click", function () { setBtn(b.dataset.v); }); });

    function setClimaStyle(v) {
      S.climaStyle = v; store("clima_style", v);
      $$("#clima-style button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === v ? "true" : "false"); });
      var box = $("#clima"); if (box) { box.dataset.style = v; renderClima(); }
    }
    $$("#clima-style button").forEach(function (b) { b.addEventListener("click", function () { setClimaStyle(b.dataset.v); toast(T("Stile clima: {s}", { s: b.dataset.v === "thermostat" ? T("Cronotermostato") : "Split AC" }), "mdi-thermostat", "var(--ok)"); }); });

    function setRobotModel(m) {
      S.robotModel = m; store("robot_model", m);
      $$("#robot-style button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === m.toLowerCase() ? "true" : "false"); });
      var vacName = $("#vac-name"), vacIco = $("#vac-icon-wrap i") || $(".vac-ico i");
      var modelNames = { roborock: "Roborock Saros 10R", dreame: "Dreame X40 Pro", roomba: "iRobot Roomba Combo", mower: "Robot Tagliaerba" };
      var modelIcons = { roborock: "mdi-robot-vacuum", dreame: "mdi-robot-vacuum-variant", roomba: "mdi-robot-vacuum", mower: "mdi-robot-mower" };
      var k = m.toLowerCase();
      if (vacName && !LIVE) vacName.textContent = modelNames[k] || m;
      if (vacIco && modelIcons[k]) setIco(vacIco, modelIcons[k]);
      var modTag = $("#vac-model"); if (modTag) modTag.textContent = LIVE ? "" : (modelNames[k] || m).split(" ")[0];
    }
    $$("#robot-style button").forEach(function (b) { b.addEventListener("click", function () { setRobotModel(b.dataset.v); toast(T("Modello robot impostato: {m}", { m: b.textContent }), "mdi-robot-vacuum", "var(--ok)"); }); });
    $("#reset-all").addEventListener("click", function () { try { Object.keys(localStorage).filter(function (k) { return k.indexOf("aurora-v3-") === 0; }).forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {} location.reload(); });

    /* ------------------------------------------------------------------ modalità modifica + editor */
    function setEdit(onOff) { if (onOff) HOST.dataset.edit = "1"; else delete HOST.dataset.edit; $("#edit-banner").hidden = !onOff; }
    $("#edit-start").addEventListener("click", function () { closeDrawer(); setEdit(true); show("home"); });
    $("#hint-edit").addEventListener("click", function () { setEdit(true); });
    $("#edit-done").addEventListener("click", function () { setEdit(false); });
    on(ROOT, "click", function (e) {
      if (HOST.dataset.edit !== "1" || e.target.closest("#editor") || e.target.closest("#edit-banner") || e.target.closest("#drawer") || e.target.closest(".topbar") || e.target.closest(".dock")) return;
      var t = e.target.closest("[data-img]");
      if (!t) return;
      e.preventDefault(); e.stopPropagation(); openEditor(t);
    }, true);

    var edBase = "", edOv = "", edTab = 0;
    function openEditor(node) {
      edBase = node.dataset.img; edOv = node.dataset.ov || edBase;
      var b = IMG[edBase]; edTab = 0;
      LIBGROUPS.forEach(function (g2, i) { if (edBase.indexOf(g2[1]) === 0) edTab = i; });
      $("#ed-title").textContent = node.dataset.label || T("Modifica immagine");
      $("#ed-sub").textContent = b.kind === "pair" ? T("Un'immagine da spento (PNG) e una da acceso (meglio una GIF animata)") : T("L'immagine mostrata per questo stato");
      renderEditor();
      $("#editor").classList.add("open"); $("#editor").setAttribute("aria-hidden", "false");
    }
    function closeEditor() { $("#editor").classList.remove("open"); $("#editor").setAttribute("aria-hidden", "true"); }
    function slotHTML(label, slot) {
      return '<div class="slot"><h4>' + label + '</h4><label class="drop" data-slot="' + slot + '"><img alt="" src="' + esc(resolve(edOv, edBase, slot === "on")) + '"><span class="hintt">' + T("Clic o trascina un file") + '</span><input type="file" accept="image/*"></label></div>';
    }
    function renderEditor() {
      var b = IMG[edBase], slots = $("#ed-slots");
      if (b.kind === "pair") { slots.className = "slots"; slots.innerHTML = slotHTML(T("Spento"), "off") + slotHTML(T("Acceso"), "on"); }
      else { slots.className = "slots one"; slots.innerHTML = '<div class="slot"><h4>' + T("Immagine") + '</h4><label class="drop" data-slot="src"><img alt="" src="' + esc(resolve(edOv, edBase, true)) + '"><span class="hintt">' + T("Clic o trascina un file") + '</span><input type="file" accept="image/*"></label></div>'; }
      $$(".drop", slots).forEach(function (d) {
        var slot = d.dataset.slot;
        $("input", d).addEventListener("change", function (e) { if (e.target.files[0]) readFile(e.target.files[0], slot); });
        d.addEventListener("dragover", function (e) { e.preventDefault(); d.classList.add("over"); });
        d.addEventListener("dragleave", function () { d.classList.remove("over"); });
        d.addEventListener("drop", function (e) { e.preventDefault(); d.classList.remove("over"); if (e.dataTransfer.files[0]) readFile(e.dataTransfer.files[0], slot); });
      });
      var tabs = $("#lib-tabs"); tabs.innerHTML = "";
      LIBGROUPS.forEach(function (g2, i) { var t = el("button", "", g2[0], { type: "button", "aria-pressed": i === edTab ? "true" : "false" }); t.addEventListener("click", function () { edTab = i; renderEditor(); }); tabs.appendChild(t); });
      var lib = $("#lib"); lib.innerHTML = "";
      Object.keys(IMG).filter(function (k) { return k.indexOf(LIBGROUPS[edTab][1]) === 0; }).forEach(function (k) {
        var it = IMG[k], c = el("button", "", '<img alt="" src="' + esc(it.kind === "pair" ? it.off : it.src) + '"><span>' + esc(LIBNAMES[k]) + "</span>", { type: "button", title: LIBNAMES[k] });
        if (it.kind === "pair") { c.addEventListener("mouseenter", function () { $("img", c).src = it.on; }); c.addEventListener("mouseleave", function () { $("img", c).src = it.off; }); }
        c.addEventListener("click", function () { applyLib(k); });
        lib.appendChild(c);
      });
    }
    function readFile(file, slot) {
      if (!/^image\//.test(file.type)) { toast(T("Scegli un file immagine (PNG, JPG, GIF, WebP)"), "mdi-alert-circle", "var(--warn)"); return; }
      if (file.size > 3 * 1024 * 1024) { toast(T("File troppo pesante (massimo 3 MB)"), "mdi-alert-circle", "var(--warn)"); return; }
      var fr = new FileReader();
      fr.onload = function () {
        var prev = OV[edOv] ? JSON.parse(JSON.stringify(OV[edOv])) : null;
        OV[edOv] = OV[edOv] || {}; OV[edOv][slot] = fr.result;
        if (!saveOV()) { if (prev) OV[edOv] = prev; else delete OV[edOv]; return; }
        refreshAll(); renderEditor(); toast(T("Immagine aggiornata"), "mdi-image-check", "var(--ok)");
      };
      fr.readAsDataURL(file);
    }
    function applyLib(k) {
      var it = IMG[k], b = IMG[edBase];
      if (b.kind === "pair") OV[edOv] = { off: it.off || it.src, on: it.on || it.src }; else OV[edOv] = { src: it.on || it.src };
      saveOV(); refreshAll(); renderEditor(); toast(T("Immagine «{n}» applicata", { n: LIBNAMES[k] }), "mdi-image-check", "var(--ok)");
    }
    $("#ed-reset").addEventListener("click", function () { delete OV[edOv]; saveOV(); refreshAll(); renderEditor(); toast(T("Immagine originale ripristinata"), "mdi-restore", "var(--acc-text)"); });

    $("#ed-done").addEventListener("click", closeEditor); $("#ed-close").addEventListener("click", closeEditor);
    $("#editor").addEventListener("click", function (e) { if (e.target === this) closeEditor(); });
    on(document, "keydown", function (e) { if (e.key === "Escape") { if ($("#codebox").classList.contains("open")) closeCode(); else if ($("#editor").classList.contains("open")) closeEditor(); else if (drawerOpen) closeDrawer(); else if (HOST.dataset.edit === "1") setEdit(false); } });

    /* ------------------------------------------------------------------ stanze e dispositivi (vedi stanze-dispositivi.js)
       Solo dentro Home Assistant, con la pagina creata dall'integrazione (entry_id) e un utente amministratore. */
    var HE = null;
    function homeEditable() { return LIVE && !!CFG.entry_id && !!HOMEED && !!(HASS && HASS.user && HASS.user.is_admin); }
    function openHome(tab) {
      if (!homeEditable()) return;
      closeDrawer(); closePop();
      if (!HE) HE = HOMEED({
        $: $, $$: $$, el: el, esc: esc, hydrate: hydrate, T: T, toast: toast, entryId: CFG.entry_id, hass: function () { return HASS; },
        images: Object.keys(IMG).filter(function (k) { return k.indexOf("luce_") === 0; }).map(function (k) { return k.slice(5); }),
        imageSrc: function (k) { return (IMG["luce_" + k] || IMG.luce_salotto).off; },
        imageName: function (k) { return LIBNAMES["luce_" + k] || k; },
        appName: appName,
        /* dopo il salvataggio Home Assistant registra di nuovo la pagina e la scheda riparte con le scelte nuove
           (il messaggio «salvato» lo mostra lei); se dopo qualche secondo è ancora questa, si ricarica la pagina */
        saved: function () { if (!running) return; store("saved", String(Date.now())); later(function () { location.reload(); }, 4000); }
      });
      HE.open(tab);
    }
    $$("[data-home]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); openHome(b.dataset.home); }); });

    /* ------------------------------------------------------------------ Home Assistant: sincronizzazione */
    var tracked = {};
    function trackedIds() {
      var ids = [ENT.alarm, ENT.weather, ENT.power, ENT.weather_ai].concat(ENT.climates, ENT.vacuums, ENT.alarms, batIds());
      ENT.vacuums.forEach(function (v) { var b = deviceBattery(v); if (b) ids.push(b); });
      Object.keys(ENT.lights).forEach(function (k) { ids.push(ENT.lights[k]); });
      Object.keys(ENT.motion).forEach(function (k) { (ENT.motion[k] || []).forEach(function (i) { ids.push(i); }); });
      Object.keys(ENT.opens).forEach(function (k) { ids.push(ENT.opens[k]); });
      Object.keys(ENT.temps).forEach(function (k) { arrIds(ENT.temps[k]).forEach(function (i) { ids.push(i); }); });
      Object.keys(ENT.covers || {}).forEach(function (k) { ids.push(ENT.covers[k]); });
      smokeKeys().forEach(function (k) { ids.push(ENT.smoke[k]); });
      (ENT.cameras || []).forEach(function (c) {
        if (c.cam) ids.push(c.cam);
        var x = camExtras(c);
        if (x.light) ids.push(x.light);
        if (x.siren) ids.push(x.siren);
        if (x.battery) ids.push(x.battery);
      });
      Object.keys(ENT.energy).forEach(function (k) { var v = ENT.energy[k]; if (typeof v === 'string' && v.indexOf('.') > 0) ids.push(v); });
      var tar = tariff(); if (tar && tar.entity) ids.push(tar.entity);
      ENT.energy.appliances.forEach(function (x) {
        ids.push(x.p);
        if (x.e) ids.push(x.e);
        if (x.month) ids.push(x.month);
        if (x.counter) ids.push(x.counter);
      });
      if (ENT.garden && Array.isArray(ENT.garden.zones)) {
        ENT.garden.zones.forEach(function (z) {
          if (z.switch) ids.push(z.switch);
          zoneMoists(z).forEach(function (m) { ids.push(m.entity); });
        });
      }
      if (ENT.weather_station) Object.keys(ENT.weather_station).forEach(function (k) { if (typeof ENT.weather_station[k] === "string") ids.push(ENT.weather_station[k]); });
      if (ENT.server) {
        ["cpu", "ram", "temp", "disk", "uptime"].forEach(function (k) { if (ENT.server[k]) ids.push(ENT.server[k]); });
      }
      if (ENT.ups) {
        ["battery", "load", "power", "runtime", "status", "voltage"].forEach(function (k) { if (ENT.ups[k]) ids.push(ENT.ups[k]); });
      }
      return ids.filter(Boolean);
    }
    function condIcon(c) { return { sunny: "mdi-weather-sunny", "clear-night": "mdi-weather-night", cloudy: "mdi-weather-cloudy", partlycloudy: "mdi-weather-partly-cloudy", rainy: "mdi-weather-rainy", pouring: "mdi-weather-pouring", snowy: "mdi-weather-snowy", "snowy-rainy": "mdi-weather-snowy-rainy", fog: "mdi-weather-fog", lightning: "mdi-weather-lightning", "lightning-rainy": "mdi-weather-lightning-rainy", windy: "mdi-weather-windy", hail: "mdi-weather-hail" }[c] || "mdi-weather-partly-cloudy"; }
    function fmt(n, d) { return Number(n).toLocaleString(LOC, { maximumFractionDigits: d === undefined ? 1 : d }); }
    function syncLights() { Object.keys(ENT.lights).forEach(function (k) { var s = sv(ENT.lights[k]); state.lights[k] = !!s && s.state === "on"; }); }
    function syncLive(first) {
      // luci
      syncLights();
      // scena evidenziata solo finché lo stato coincide
      if (state.scene) { var sc = SCENES.filter(function (x) { return x.id === state.scene; })[0]; if (sc && Object.keys(ENT.lights).some(function (k) { return !isUnavail(sv(ENT.lights[k])) && (sc.lights.indexOf(k) > -1) !== state.lights[k]; })) state.scene = null; }
      // allarme
      var a = sv(ENT.alarm);
      if (a) { buildSeg(); var key = mapAlarm(a.state); if (key !== state.alarm || first) setAlarm(key, true); var eb = $(".alarm-txt .eyebrow"); if (eb && a.attributes.friendly_name) eb.textContent = a.attributes.friendly_name; }
      // movimento
      var act = null, newest = null, mTot = 0, mNa = 0;
      MOTION.forEach(function (m) {
        var rm = roomMot(m[0]), na = rm.na, isOn = rm.on;
        setMotionUI(m[0], isOn, na);
        if (hasMotion(m[0])) { mTot++; if (na) mNa++; }
        if (isOn && !act) act = m[1];
        if (rm.last && (!newest || rm.last > newest.t)) newest = { t: rm.last, label: m[1] };
      });
      $$(".tsens").forEach(function (c) {
        var r = roomTemp(c.dataset.temp), v = $(".t-val", c);
        c.classList.toggle("na", r.na); c.dataset.lvl = r.na ? "ok" : (r.v < 18 ? "cold" : (r.v > 26 ? "warm" : "ok"));
        if (v) v.textContent = r.na ? T("n.d.") : fmt(r.v) + "°";
        c.title = r.na ? T("Sensore di temperatura non disponibile") : "";
      });
      motNa = mNa;
      syncCovers();
      heroMotion(act ? T("Movimento: {n}", { n: act }) : (mTot && mNa === mTot ? T("Sensori di movimento offline") : mNa ? T("Nessun movimento") + " · " + T(mNa === 1 ? "{n} sensore offline" : "{n} sensori offline", { n: mNa }) : ""));
      syncSmoke();
      if (newest) { lastMotion = newest.label; lastAt = newest.t.getTime(); lastMotionText(); } else $("#last-motion").textContent = mTot && mNa === mTot ? T("Nessun sensore di movimento risponde") : T("Nessun movimento recente");
      // aperture
      Object.keys(OPENS).forEach(function (id) {
        if (!ENT.opens[id]) return;
        var s = sv(ENT.opens[id]), na = isUnavail(s), open = !!s && (s.state === "on" || s.state === "open" || s.state === "unlocked" || s.state === "unlocking" || s.state === "jammed");
        setOpenUI(id, open, na);
      });
      // chip meteo e consumi
      /* temperatura esterna: quella della stazione meteo se c'è (misurata a casa), altrimenti quella del servizio meteo */
      var w = sv(ENT.weather), ct = $("#chip-temp"), wsT = wsEnt("temp_out") ? sv(wsEnt("temp_out")) : null;
      if (wsT && !isUnavail(wsT) && !isNaN(parseFloat(wsT.state))) { ct.hidden = false; $("#temp-val").textContent = fmt(parseFloat(wsT.state)) + " " + (wsT.attributes.unit_of_measurement || "°C"); setIco($("#temp-ico"), w ? condIcon(w.state) : "mdi-thermometer"); }
      else if (w && w.attributes.temperature !== undefined) { ct.hidden = false; $("#temp-val").textContent = fmt(w.attributes.temperature) + " " + (w.attributes.temperature_unit || "°C"); setIco($("#temp-ico"), condIcon(w.state)); } else ct.hidden = true;
      if (S.fx === "auto") paintFx();
      var p = sv(ENT.energy.power) || sv(ENT.power), cp = $("#chip-power");
      if (p && !isUnavail(p) && !isNaN(parseFloat(p.state))) { cp.hidden = false; var v = parseFloat(p.state), u = p.attributes.unit_of_measurement || "W"; if (u === "kW") v *= 1000; chipPower(v); } else cp.hidden = true;
      var nm = HASS && HASS.user && HASS.user.name ? HASS.user.name.split(" ")[0] : "";
      if (nm && nm !== userName) { userName = nm; tickClock(); if (!clockLive) applyHour(hour); }
      climaFromHass(); renderClima();
      syncVacuum();
      syncGarden();
      syncWeatherForecasts();
      syncInfra();
      renderAlarmsX();
      syncBatteries();
      var enBtn = $('.dock [data-view="en"]'); if (enBtn) enBtn.hidden = !(sv(ENT.energy.power) || sv(ENT.power));
      renderEnergy(); if (!$("#view-en").hidden) enLoad(false);
      camsStatus();
      render();
    }
    /* ---- entità dello stesso dispositivo (registro di Home Assistant): batteria del robot, faretto e sirena delle telecamere ---- */
    var DEV = { ref: null, by: {} };
    function devIndex() {
      var h = HASS; if (!h || !h.entities) return null;
      if (DEV.ref !== h.entities) {
        DEV.ref = h.entities; DEV.by = {};
        Object.keys(h.entities).forEach(function (id) { var e = h.entities[id]; if (e && e.device_id) (DEV.by[e.device_id] = DEV.by[e.device_id] || []).push(id); });
      }
      return DEV.by;
    }
    function regOf(id) { return HASS && HASS.entities ? HASS.entities[id] || null : null; }
    function siblings(id) { var idx = devIndex(), e = regOf(id); return idx && e && e.device_id ? (idx[e.device_id] || []).filter(function (x) { return x !== id; }) : []; }
    function isBattery(id) { var s = sv(id); return !!s && /^sensor\./.test(id) && s.attributes.device_class === "battery"; }
    function deviceBattery(id) { var sib = siblings(id); for (var i = 0; i < sib.length; i++) if (isBattery(sib[i])) return sib[i]; return null; }
    var CAM_LIGHT = /flood|spot|farett|faro|light|luce|lamp|illumin/i, CAM_SIREN = /siren|sirena|allarme|alarm/i;
    /* faretto, sirena e batteria di una telecamera: quelli scritti nella config, altrimenti cercati tra le entità dello stesso dispositivo */
    function camExtras(c) {
      devIndex();
      if (c._x && c._xref === DEV.ref) return c._x;
      var base = c.cam || c.live || c.img, sib = base && /^camera\./.test(base) ? siblings(base) : [];
      var x = { light: c.light || null, siren: c.siren || null, battery: c.battery || null }, anyLight = null;
      sib.forEach(function (id) {
        var dom = id.split(".")[0], e = regOf(id), nm = id + " " + niceName(id);
        if (!x.battery && isBattery(id)) x.battery = id;
        if (e && (e.hidden || e.entity_category)) return;   /* LED di stato, infrarossi e impostazioni stanno tra le entità di configurazione */
        if (dom === "light") { if (!x.light && CAM_LIGHT.test(nm) && !/infra|night|notte|status|stato|indicator/i.test(nm)) x.light = id; else if (!anyLight) anyLight = id; }
        else if (dom === "switch" && !x.light && /flood|spot|farett|faro/i.test(nm)) x.light = id;
        if (!x.siren && (dom === "siren" || (dom === "switch" && CAM_SIREN.test(nm)))) x.siren = id;
      });
      if (!x.light && anyLight && !/infra|night|notte|status|stato|indicator/i.test(anyLight + " " + niceName(anyLight))) x.light = anyLight;
      if (c.light === false) x.light = null;
      if (c.siren === false) x.siren = null;
      if (c.battery === false) x.battery = null;
      c._x = x; c._xref = DEV.ref;
      return x;
    }
    function batIcon(v, charging) {
      if (charging) return "mdi-battery-charging";
      if (v === null) return "mdi-battery-unknown";
      if (v <= 10) return "mdi-battery-alert-variant-outline";
      var r = Math.min(9, Math.max(1, Math.round(v / 10)));
      return r >= 10 || v >= 95 ? "mdi-battery" : "mdi-battery-" + r * 10;
    }

    /* ------------------------------------------------------------------ batterie dei dispositivi */
    var BAT = { at: 0, ref: null, ids: [], all: false };
    function batIds() {
      if (!LIVE || ENT.batteries === false || !HASS) return [];
      var now = Date.now();
      if (BAT.ref === HASS.entities && now - BAT.at < 60000) return BAT.ids;
      BAT.ref = HASS.entities; BAT.at = now;
      BAT.ids = Object.keys(HASS.states).filter(function (id) {
        var s = HASS.states[id], e = regOf(id);
        if (!s || s.attributes.device_class !== "battery" || (e && e.hidden)) return false;
        if (e && (e.platform === "mobile_app" || e.platform === "browser_mod")) return false;
        if (/^binary_sensor\./.test(id)) return true;
        if (!/^sensor\./.test(id)) return false;
        var u = s.attributes.unit_of_measurement;
        return !u || u === "%";
      });
      return BAT.ids;
    }
    function batName(id) {
      var e = regOf(id), d = e && e.device_id && HASS.devices ? HASS.devices[e.device_id] : null;
      var n = d && (d.name_by_user || d.name);
      return n || niceName(id).replace(/\s*[-·:]?\s*(livello (della )?batteria|batteria|battery( level)?|batt\.?)\s*$/i, "") || niceName(id);
    }
    function batArea(id) {
      var e = regOf(id), d = e && e.device_id && HASS.devices ? HASS.devices[e.device_id] : null, a = (e && e.area_id) || (d && d.area_id);
      return a && HASS.areas && HASS.areas[a] ? HASS.areas[a].name : "";
    }
    function batItems() {
      if (!LIVE) return [[T("Sensore porta ingresso"), T("Ingresso"), 8], [T("Telecamera giardino"), T("Esterno"), 17], [T("Sensore movimento"), T("Corridoio"), 36], [T("Serratura"), T("Ingresso"), 64], [T("Termometro camera"), T("Camera"), 88], [T("Telecomando"), T("Salotto"), 100]]
        .map(function (x, i) { return { id: "demo" + i, n: x[0], a: x[1], v: x[2], low: x[2] <= 20, bin: false }; });
      return batIds().map(function (id) {
        var s = sv(id), na = isUnavail(s), bin = /^binary_sensor\./.test(id), v = na || bin ? null : parseFloat(s.state);
        if (v !== null && isNaN(v)) v = null;
        return { id: id, n: batName(id), a: batArea(id), v: v, bin: bin, na: na, low: bin ? s.state === "on" : v !== null && v <= 20, charging: s && /charg/i.test(String(s.attributes.icon || "")) };
      }).sort(function (x, y) {
        var kx = x.na ? 1000 : x.bin ? (x.low ? -1 : 500) : x.v, ky = y.na ? 1000 : y.bin ? (y.low ? -1 : 500) : y.v;
        return (kx - ky) || x.n.localeCompare(y.n);
      });
    }
    /* 3.9.1 · i pulsanti delle batterie si aggiornano al loro posto (percentuale, colore, icona) e si spostano senza
       ricrearli: prima ogni percentuale cambiata rifaceva tutta la griglia, con le icone che lampeggiavano mentre si ricaricavano */
    function syncBatteries() {
      var wrap = $("#bat-wrap"), grid = $("#bat-grid"), more = $("#bat-more");
      if (!wrap || !grid) return;
      var items = batItems();
      wrap.hidden = !items.length;
      if (!items.length) return;
      var shown = BAT.all ? items : items.slice(0, 8), low = items.filter(function (x) { return x.low; }).length;
      var old = {};
      Array.prototype.forEach.call(grid.children, function (b) { if (b.dataset && b.dataset.bat) old[b.dataset.bat] = b; });
      shown.forEach(function (x, i) {
        var lvl = x.na ? "na" : x.low ? "low" : x.v !== null && x.v <= 40 ? "mid" : "ok";
        var val = x.na ? T("n.d.") : x.bin ? (x.low ? T("Scarica") : T("OK")) : x.v === null ? "—" : Math.round(x.v) + "%";
        var ico = x.bin ? (x.low ? "mdi-battery-alert" : "mdi-battery") : batIcon(x.v, x.charging);
        var b = old[x.id];
        if (b) delete old[x.id];
        else b = el("button", "bat", '<i></i><span class="bat-t"><b></b></span><span class="bat-v"></span>', { type: "button", "data-bat": x.id });
        if (b.dataset.lvl !== lvl) b.dataset.lvl = lvl;
        setIco($("i", b), ico);
        setText($(".bat-t b", b), x.n);
        var sm = $(".bat-t small", b);
        if (x.a) { if (!sm) { sm = document.createElement("small"); $(".bat-t", b).appendChild(sm); } setText(sm, x.a); }
        else if (sm) sm.remove();
        setText($(".bat-v", b), val);
        if (grid.children[i] !== b) grid.insertBefore(b, grid.children[i] || null);
      });
      Object.keys(old).forEach(function (k) { old[k].remove(); });
      setText($("#bat-sub"), low ? T(low === 1 ? "{n} da cambiare" : "{n} da cambiare o ricaricare", { n: low }) : T("{n} dispositivi, dalla più scarica", { n: items.length }));
      if (more) { more.hidden = items.length <= 8; setText($("span", more), BAT.all ? T("Mostra meno") : T("Mostra tutte ({n})", { n: items.length })); setIco($("i", more), BAT.all ? "mdi-chevron-up" : "mdi-chevron-down"); }
    }
    function buildBatteries() {
      var grid = $("#bat-grid"), more = $("#bat-more");
      if (!grid) return;
      grid.addEventListener("click", function (e) { var b = e.target.closest("[data-bat]"); if (b && LIVE) moreInfo(b.dataset.bat); });
      if (more) more.addEventListener("click", function () { BAT.all = !BAT.all; syncBatteries(); });
      syncBatteries();
    }

    /* ---- telecamere: anteprima (snapshot) aggiornata + diretta a tocco ---- */
    var camTiles = [];
    function camRefresh(t) {
      var s = sv(t.c.img), ep = s && s.attributes.entity_picture;
      if (!ep) { t.im.hidden = true; t.na.hidden = false; return; }
      t.last = Date.now();
      t.im.onload = function () { t.im.hidden = false; t.na.hidden = true; camMeta(t); };
      t.im.onerror = function () { t.im.hidden = true; t.na.hidden = false; camMeta(t); };
      t.im.src = ep + (ep.indexOf("?") > -1 ? "&" : "?") + "_t=" + Date.now();
    }
    function camWhen(iso) {
      var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso || "");
      if (!m) return "";
      var now = new Date(), same = now.getFullYear() == m[1] && (now.getMonth() + 1) == +m[2] && now.getDate() == +m[3];
      return (same ? T("oggi") + " " : m[3] + "/" + m[2] + " ") + m[4] + ":" + m[5];
    }
    function camOffline(t) { return !!t.c.cam && isUnavail(sv(t.c.cam)); }
    function camMeta(t) {
      var off = camOffline(t), ok = !t.im.hidden, d = new Date(), parts = [];
      if (t.c.kind === "motion") { var s = sv(t.c.img), w = s && camWhen(s.state); if (w) parts.push(T("Ultimo movimento {t}", { t: w })); }
      else if (ok) parts.push(T("Immagine caricata alle {t}", { t: pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()) }));
      t.meta.textContent = parts.join(" · ");
      if (t.off) t.off.hidden = !off;
      var msg = t.na.querySelector("span");
      var mh = off ? T("Telecamera offline") + "<br>" + T("HA non la raggiunge in questo momento") : T("Anteprima non disponibile") + "<br>" + T("tocca per aprire la telecamera");
      if (msg && msg.dataset.t !== mh) { msg.dataset.t = mh; msg.innerHTML = mh; }
      var x = t.x || {};
      if (x.light && t.card) {
        var ls = sv(x.light), lb = $('[data-cam-act="light"]', t.card);
        if (lb) { lb.classList.toggle("active", !!ls && ls.state === "on"); lb.disabled = isUnavail(ls); }
      }
      if (x.siren && t.card) {
        var ss = sv(x.siren), sb = $('[data-cam-act="siren"]', t.card);
        if (sb) { sb.classList.toggle("active", !!ss && ss.state === "on"); sb.disabled = isUnavail(ss); }
      }
      var bc = t.card && $(".cam-bat", t.card);
      if (bc) {
        var bs = x.battery ? sv(x.battery) : null, bv = bs && !isUnavail(bs) ? parseFloat(bs.state) : NaN;
        bc.hidden = !x.battery;
        if (x.battery) { $("b", bc).textContent = isNaN(bv) ? "—" : Math.round(bv) + "%"; setIco($("i", bc), batIcon(isNaN(bv) ? null : bv)); bc.classList.toggle("low", !isNaN(bv) && bv <= 20); bc.title = T("Batteria {p}", { p: isNaN(bv) ? "—" : Math.round(bv) + "%" }); }
      }
    }
    /* foto: Home Assistant la salva nella cartella Media (aurora_glass); senza l'integrazione si scarica l'anteprima */
    function camSnapshot(t) {
      var id = t.c.cam || t.c.live || t.c.img;
      function download() {
        var src = t.im.getAttribute("src");
        if (!src) { toast(T("Nessuna immagine da salvare"), "mdi-alert-circle", "var(--warn)"); return; }
        var a = document.createElement("a"); a.href = src; a.download = String(id || "telecamera").replace(/^.*\./, "") + "_" + dayKey(new Date()) + ".jpg";
        document.body.appendChild(a); a.click(); a.remove();
        toast(T("Foto scaricata"), "mdi-camera", "var(--ok)");
      }
      if (!LIVE) { toast(T("Foto salvata in Media › aurora_glass"), "mdi-camera", "var(--ok)"); return; }
      if (!/^camera\./.test(id || "") || !HASS || !HASS.callWS || !CFG.entry_id) { download(); return; }
      toast(T("Scatto la foto…"), "mdi-camera", "var(--acc-text)");
      HASS.callWS({ type: "aurora_glass/snapshot", entity_id: id }).then(function (r) {
        toast(T("Foto salvata in Media › {f}", { f: (r && r.folder) || "aurora_glass" }), "mdi-camera", "var(--ok)");
      }).catch(function (e) {
        toast(T("Foto non salvata ({e}): la scarico dall'anteprima", { e: (e && e.message) || T("errore di Home Assistant") }), "mdi-alert-circle", "var(--warn)");
        download();
      });
    }
    function camsStatus() { camTiles.forEach(camMeta); }
    function camLive(t, onOff) {
      if (!t.c.live || !window.loadCardHelpers) return;
      clearTimeout(t.timer);
      if (onOff) {
        window.loadCardHelpers().then(function (h) {
          try { var e = h.createCardElement({ type: "picture-entity", entity: t.c.live, camera_view: "live", show_name: false, show_state: false }); e.hass = HASS; t.liveBox.innerHTML = ""; t.liveBox.appendChild(e); t.liveEl = e; }
          catch (err) { toast(T("Diretta non disponibile"), "mdi-alert-circle", "var(--warn)"); return; }
          t.liveBox.hidden = false; t.im.hidden = true; t.na.hidden = true; t.bLive.classList.add("on"); t.bLive.querySelector("span").textContent = T("Stop");
          t.timer = setTimeout(function () { camLive(t, false); }, 120000);
        });
      } else {
        if (t.liveEl) { t.liveBox.innerHTML = ""; t.liveEl = null; }
        t.liveBox.hidden = true; t.bLive.classList.remove("on"); t.bLive.querySelector("span").textContent = T("Diretta"); t.im.hidden = false; camRefresh(t);
      }
    }
    function camsStopAll() { camTiles.forEach(function (t) { if (t.liveEl) camLive(t, false); }); }
    function camsEnter() { camTiles.forEach(function (t) { if (!t.liveEl) camRefresh(t); }); }
    function camsTick() {
      if (!LIVE || !camTiles.length || $("#view-sic").hidden || document.hidden) return;
      camTiles.forEach(function (t) { if (!t.liveEl && t.c.poll && Date.now() - t.last > t.c.poll * 1000) camRefresh(t); });
    }
    function buildCams() {
      var box = $("#cams");
      if (!box) return;
      box.innerHTML = ""; camTiles = [];
      var list = (ENT.cameras || []).filter(function (c) { return sv(c.img) || sv(c.live) || sv(c.cam); });
      if (!list.length) { box.hidden = true; return; }
      list.forEach(function (c) {
        var x = LIVE ? camExtras(c) : { light: c.light, siren: c.siren, battery: c.battery };
        var canSnap = /^camera\./.test(c.cam || c.live || c.img || "");
        var actHtml = '<div class="cam-actions">' +
            (x.light ? '<button class="cam-act-btn light-btn" type="button" data-cam-act="light" title="' + esc(T("Faretto")) + '"><i class="mdi mdi-lightbulb-spot"></i><span>' + T("Faretto") + '</span></button>' : '') +
            (x.siren ? '<button class="cam-act-btn siren-btn" type="button" data-cam-act="siren" title="' + esc(T("Sirena")) + '"><i class="mdi mdi-bullhorn"></i><span>' + T("Sirena") + '</span></button>' : '') +
            (canSnap ? '<button class="cam-act-btn" type="button" data-cam-act="snap" title="' + esc(T("Salva una foto")) + '"><i class="mdi mdi-camera"></i><span>' + T("Foto") + '</span></button>' : '') +
          '</div>';
        if (!x.light && !x.siren && !canSnap) actHtml = "";
        var card = el("article", "card cam",
          '<div class="cam-head"><h4>' + esc(c.n || niceName(c.cam || c.img || c.live)) + '</h4><span class="cam-bat" hidden><i class="mdi mdi-battery"></i><b>—</b></span><span class="cam-off" hidden>Offline</span><span class="cam-meta"></span>' +
          '<button class="cbtn" type="button" data-a="refresh" title="' + T("Aggiorna anteprima") + '"><i class="mdi mdi-refresh"></i></button>' +
          (c.live ? '<button class="cbtn go" type="button" data-a="live"><i class="mdi mdi-play-circle"></i><span>' + T("Diretta") + '</span></button>' : "") +
          '<button class="cbtn" type="button" data-a="open" title="' + T("Apri") + '"><i class="mdi mdi-arrow-expand"></i></button></div>' +
          '<div class="feed-live"><img class="cam-img" alt="" draggable="false"><div class="live-box" hidden></div>' +
          '<div class="cam-na" hidden><i class="mdi mdi-video-off-outline"></i><span>' + T("Anteprima non disponibile") + "<br>" + T("tocca per aprire la telecamera") + '</span></div></div>' +
          actHtml);
        box.appendChild(card);
        hydrate(card);
        var t = { c: c, x: x, card: card, last: 0, im: $(".cam-img", card), na: $(".cam-na", card), liveBox: $(".live-box", card), meta: $(".cam-meta", card), off: $(".cam-off", card), bLive: $('[data-a="live"]', card), liveEl: null, timer: 0 };
        camTiles.push(t);
        $('[data-a="refresh"]', card).addEventListener("click", function () { camRefresh(t); });
        if (t.bLive) t.bLive.addEventListener("click", function () { camLive(t, !t.liveEl); });
        var target = c.live || c.cam || c.img;
        $('[data-a="open"]', card).addEventListener("click", function () { moreInfo(target); });
        t.na.addEventListener("click", function () { moreInfo(target); });
        t.im.addEventListener("click", function () { moreInfo(target); });
        var lb = $('[data-cam-act="light"]', card);
        if (lb) lb.addEventListener("click", function (e) {
          e.stopPropagation();
          if (LIVE) { var dom = x.light.split(".")[0]; call(dom === "switch" ? "switch" : "light", "toggle", { entity_id: x.light }); }
          else { lb.classList.toggle("active"); toast(lb.classList.contains("active") ? T("Faretto acceso") : T("Faretto spento"), "mdi-lightbulb-spot", "var(--ok)"); }
        });
        /* la sirena suona davvero: per accenderla serve un secondo tocco entro 3 secondi */
        var sb = $('[data-cam-act="siren"]', card), sirenT = 0;
        if (sb) sb.addEventListener("click", function (e) {
          e.stopPropagation();
          var isOn = LIVE ? (function () { var s2 = sv(x.siren); return !!s2 && s2.state === "on"; })() : sb.classList.contains("active");
          if (!isOn && sb.dataset.sure !== "1") {
            sb.dataset.sure = "1"; clearTimeout(sirenT); sirenT = setTimeout(function () { sb.dataset.sure = ""; }, 3000);
            toast(T("Tocca ancora Sirena per farla suonare"), "mdi-bullhorn", "var(--warn)"); return;
          }
          sb.dataset.sure = "";
          if (LIVE) { var dom = x.siren.split(".")[0]; call(dom === "switch" ? "switch" : "siren", isOn ? "turn_off" : "turn_on", { entity_id: x.siren }); }
          else sb.classList.toggle("active", !isOn);
        });
        var nb = $('[data-cam-act="snap"]', card);
        if (nb) nb.addEventListener("click", function (e) { e.stopPropagation(); camSnapshot(t); });
      });
      camsEnter();
    }

    /* ------------------------------------------------------------------ robot aspirapolvere */
    /* aspirapolvere: vacuum.start / pause / return_to_base; tagliaerba: lawn_mower.start_mowing / pause / dock */
    function robotCmd(what) {
      var mower = /^lawn_mower\./.test(ENT.vacuum || "");
      return mower ? ["lawn_mower", { start: "start_mowing", pause: "pause", dock: "dock" }[what]] : ["vacuum", { start: "start", pause: "pause", dock: "return_to_base" }[what]];
    }
    function buildVacuum() {
      var wrap = $("#vacuum-wrap");
      if (!wrap) return;
      var startBtn = $("#vac-act-play") || $("#vac-start-btn"),
          pauseBtn = $("#vac-act-pause") || $("#vac-pause-btn"),
          dockBtn = $("#vac-act-dock") || $("#vac-dock-btn");
      function act(what, demoState, demoToast, demoIcon, demoColor) {
        return function (e) {
          e.stopPropagation();
          if (LIVE && ENT.vacuum) { var c = robotCmd(what); call(c[0], c[1], { entity_id: ENT.vacuum }); }
          else {
            wrap.classList.toggle("is-cleaning", what === "start");
            var st = $("#vac-status") || $("#vac-state"); if (st) st.textContent = T(demoState);
            toast(T(demoToast), demoIcon, demoColor);
          }
        };
      }
      if (startBtn) startBtn.addEventListener("click", act("start", "In pulizia", "Robot: avvio pulizia", "mdi-robot-vacuum", "var(--ok)"));
      if (pauseBtn) pauseBtn.addEventListener("click", act("pause", "In pausa", "Robot: in pausa", "mdi-pause", "var(--warn)"));
      if (dockBtn) dockBtn.addEventListener("click", act("dock", "Alla base", "Robot: rientro alla base", "mdi-home-map-marker", "var(--acc-text)"));
      wrap.addEventListener("click", function () {
        if (LIVE && ENT.vacuum) moreInfo(ENT.vacuum);
        else toast("Roborock Saros 10R · " + T("Batteria") + " 95%", "mdi-robot-vacuum", "var(--ok)");
      });
      var pick = $("#vac-pick");
      if (pick) pick.addEventListener("click", function (e) {
        var b = e.target.closest("[data-vac]"); if (!b) return;
        ENT.vacuum = b.dataset.vac; store("robot_sel", ENT.vacuum); syncVacuum();
      });
      syncVacuum();
    }
    /* riga dei robot (solo se sono più di uno) */
    function renderRobotPick() {
      var row = $("#vac-pick");
      if (!row) return;
      var ids = ENT.vacuums.filter(function (id) { return !LIVE || sv(id); });
      row.hidden = ids.length < 2;
      if (row.hidden) return;
      var html = ids.map(function (id) {
        var s = sv(id), na = !s || isUnavail(s);
        return '<button class="cl-pk" type="button" role="tab" data-vac="' + esc(id) + '" aria-selected="' + (id === ENT.vacuum ? "true" : "false") + '" style="--cl:' + (na ? "#64748B" : "var(--ok)") + '">' +
          '<span class="cl-pk-dot" aria-hidden="true"></span><span class="cl-pk-t"><b>' + esc(niceName(id)) + "</b><small>" + esc(na ? T("Non disponibile") : robotState(s.state)) + "</small></span></button>";
      }).join("");
      if (row.dataset.sig !== html) { row.dataset.sig = html; row.innerHTML = html; }
    }
    function robotState(st) {
      return ({ docked: T("Alla base"), charging: T("In carica"), cleaning: T("In pulizia"), mowing: T("Taglia l'erba"), paused: T("In pausa"), idle: T("In attesa"), returning: T("Rientro alla base"), error: T("Errore") })[st] || st;
    }
    function syncVacuum() {
      var wrap = $("#vacuum-wrap");
      if (!wrap) return;
      if (LIVE && ENT.vacuums.length && !sv(ENT.vacuum)) {
        var alt = ENT.vacuums.filter(function (id) { return sv(id); })[0];
        if (alt) ENT.vacuum = alt;
      }
      if (LIVE && (!ENT.vacuum || !sv(ENT.vacuum))) {
        wrap.hidden = true;
        return;
      }
      wrap.hidden = false;
      renderRobotPick();
      var mowerNow = /^lawn_mower\./.test(ENT.vacuum || "");
      var playLbl = $("#vac-act-play span"); if (playLbl) playLbl.textContent = T(mowerNow ? "Taglia" : "Pulisci");
      var nameEl = $("#vac-name"),
          stateEl = $("#vac-status") || $("#vac-state"),
          batEl = $("#vac-batt-val") || $("#vac-bat"),
          batIco = $("#vac-batt-ico") || $("#vac-bat-icon");
      if (!LIVE) {
        if (nameEl) nameEl.textContent = "Roborock Saros 10R";
        if (stateEl && !wrap.classList.contains("is-cleaning")) stateEl.textContent = T("In carica");
        if (batEl) batEl.textContent = "95%";
        if (batIco) setIco(batIco, "mdi-battery-charging");
        return;
      }
      var s = sv(ENT.vacuum), st = s ? s.state : "docked", a = (s && s.attributes) || {};
      if (nameEl) nameEl.textContent = tidyName(a.friendly_name) || niceName(ENT.vacuum);
      var isCleaning = st === "cleaning" || st === "on" || st === "mowing";
      wrap.classList.toggle("is-cleaning", isCleaning);

      if (stateEl) stateEl.textContent = robotState(st);
      /* batteria: l'attributo battery_level (Home Assistant lo sta togliendo dai robot) o il sensore batteria dello stesso dispositivo */
      var bat = a.battery_level !== undefined && a.battery_level !== null ? a.battery_level : a.battery;
      if (bat === undefined || bat === null) { var bId = deviceBattery(ENT.vacuum), bs = bId ? sv(bId) : null; if (bs && !isUnavail(bs) && !isNaN(parseFloat(bs.state))) bat = Math.round(parseFloat(bs.state)); }
      var chip = $("#vac-batt-chip");
      if (chip) chip.hidden = bat === undefined || bat === null;
      if (batEl && bat !== undefined && bat !== null) {
        batEl.textContent = bat + "%";
        if (chip) chip.classList.toggle("low", bat <= 20 && st !== "charging");
        if (batIco) setIco(batIco, batIcon(+bat, st === "charging" || (st === "docked" && bat < 100)));
      }
    }

    /* ------------------------------------------------------------------ giardino e irrigazione */
    /* Ogni zona ha un cursore con la durata: «Irriga» apre l'elettrovalvola e Home Assistant la chiude da solo
       allo scadere (aurora_glass/irrigation/*: il timer vive nell'integrazione, anche a plancia chiusa e dopo un riavvio).
       Senza l'integrazione (scheda installata a mano) il timer lo tiene la pagina, che deve restare aperta. */
    /* closing: valvole che l'integrazione sta ancora chiudendo (non rispondevano o non risultavano chiuse: riprova da sola) */
    var IRR = { ends: {}, local: {}, closing: {}, listed: false, backend: null };
    function gardenZones() {
      var zones = (CFG.garden && CFG.garden.zones) || [];
      if (!LIVE && !zones.length) zones = [
        { name: T("Zona Prato"), switch: "demo_sw_prato", moisture: [{ entity: "demo_m_prato", name: T("Vicino casa"), demo: 48 }, { entity: "demo_m_prato2", name: T("In fondo"), demo: 34 }] },
        { name: T("Zona Siepe"), switch: "demo_sw_siepe", moisture: [{ entity: "demo_m_siepe", demo: 26 }] }
      ];
      return zones;
    }
    /* 3.10.0 · sensori di umidità della zona: uno (moisture: sensor.x) o più d'uno (moistures, come li scrive l'integrazione;
       a mano anche moisture: [sensor.a, { entity: sensor.b, name: "Vicino casa" }]) */
    function zoneMoists(z) {
      return arrIds(arrIds(z.moistures).length ? z.moistures : z.moisture).map(function (x) { return typeof x === "string" ? { entity: x } : x; }).filter(function (x) { return x.entity; });
    }
    /* con un sensore solo la riga è quella di sempre; con più d'uno un titolo e una riga per sensore, che apre il suo grafico */
    function moistHTML(z) {
      var ms = zoneMoists(z), lbl = '<span class="gm-lbl"><i class="mdi mdi-water-percent"></i> ' + T("Umidità terreno") + "</span>";
      if (!ms.length) return "";
      function bar(m) { return '<div class="gm-bar"><i style="width:' + esc(m.demo || 0) + '%"></i></div><span class="gm-val g-moist-txt">' + (m.demo ? esc(m.demo) + " %" : "--") + "</span>"; }
      if (ms.length === 1) return '<div class="g-footer"><div class="g-moisture">' + lbl + bar(ms[0]) + "</div></div>";
      return '<div class="g-footer more"><div class="g-moist-top">' + lbl + "</div>" + ms.map(function (m, i) {
        return '<button class="g-moisture" type="button" data-m="' + i + '"><span class="gm-name">' + esc(m.name || niceName(m.entity)) + "</span>" + bar(m) + "</button>";
      }).join("") + "</div>";
    }
    function zoneOn(z) { var s = z.switch ? sv(z.switch) : null; return !!s && (s.state === "on" || s.state === "open" || s.state === "opening"); }
    function zoneCall(id, onOff) {
      var dom = String(id).split(".")[0];
      if (dom === "valve") return call("valve", onOff ? "open_valve" : "close_valve", { entity_id: id });
      return call(dom === "input_boolean" ? "input_boolean" : "switch", onOff ? "turn_on" : "turn_off", { entity_id: id });
    }
    function zoneMinutes(id) { var v = parseInt(store("irr_" + id), 10); return v >= 1 && v <= 120 ? v : 10; }
    function hhmm(ms) { var d = new Date(ms); return pad(d.getHours()) + ":" + pad(d.getMinutes()); }
    function leftTxt(ms) { var s = Math.max(0, Math.round((ms - Date.now()) / 1000)), m = Math.floor(s / 60); return m >= 60 ? Math.floor(m / 60) + ":" + pad(m % 60) + ":" + pad(s % 60) : m + ":" + pad(s % 60); }
    function irrList() {
      if (!LIVE || IRR.listed || !HASS || !HASS.callWS) return;
      IRR.listed = true;
      HASS.callWS({ type: "aurora_glass/irrigation/list" }).then(function (r) {
        IRR.backend = true; IRR.ends = {}; IRR.closing = {};
        Object.keys((r && r.timers) || {}).forEach(function (id) { var t = Date.parse(r.timers[id]); if (!isNaN(t)) IRR.ends[id] = t; });
        ((r && r.closing) || []).forEach(function (id) { IRR.closing[id] = true; });
        syncGarden();
      }).catch(function () { IRR.backend = false; });
    }
    function irrStart(z, card) {
      var id = z.switch, min = zoneMinutes(id), end = Date.now() + min * 60000;
      if (!LIVE) { IRR.ends[id] = end; card.dataset.demo = "1"; syncGarden(); toast(T("Irrigazione avviata: si ferma alle {t}", { t: hhmm(end) }), "mdi-sprinkler", "var(--ok)"); return; }
      function local() {
        zoneCall(id, true);
        clearTimeout(IRR.local[id]);
        IRR.local[id] = setTimeout(function () { delete IRR.local[id]; delete IRR.ends[id]; zoneCall(id, false); }, min * 60000);
        timers.push(IRR.local[id]);
        IRR.ends[id] = end; syncGarden();
        toast(T("Irrigazione avviata: si ferma alle {t} se la plancia resta aperta", { t: hhmm(end) }), "mdi-sprinkler", "var(--warn)");
      }
      if (IRR.backend === false || !HASS.callWS) { local(); return; }
      HASS.callWS({ type: "aurora_glass/irrigation/start", entity_id: id, minutes: min }).then(function (r) {
        IRR.backend = true; IRR.ends[id] = Date.parse(r.end) || end; syncGarden();
        toast(T("Irrigazione avviata: si ferma da sola alle {t}", { t: hhmm(IRR.ends[id]) }), "mdi-sprinkler", "var(--ok)");
      }).catch(function (e) {
        /* integrazione assente o zona scritta solo nella config YAML della scheda: il timer lo tiene la pagina */
        if (e && (e.code === "unknown_command" || e.code === "not_a_zone")) { if (e.code === "unknown_command") IRR.backend = false; local(); return; }
        toast(T("Non riuscito: {e}", { e: (e && e.message) || T("errore di Home Assistant") }), "mdi-alert-circle", "var(--warn)");
      });
    }
    function irrStop(z) {
      var id = z.switch;
      if (!LIVE) { delete IRR.ends[id]; syncGarden(); toast(T("Irrigazione spenta"), "mdi-sprinkler", "var(--warn)"); return; }
      if (IRR.local[id]) { clearTimeout(IRR.local[id]); delete IRR.local[id]; }
      /* con l'integrazione la chiusura la segue Home Assistant: se la valvola non risponde riprova finché non risulta chiusa */
      if (IRR.backend !== false && HASS.callWS) {
        HASS.callWS({ type: "aurora_glass/irrigation/stop", entity_id: id }).then(function (r) {
          IRR.backend = true;
          if (r && r.closed === false) { IRR.closing[id] = true; syncGarden(); toast(T("Chiusura in corso: Home Assistant riprova finché la valvola non si chiude"), "mdi-timer-sand", "var(--warn)"); }
        }).catch(function (e) { if (e && e.code === "unknown_command") IRR.backend = false; zoneCall(id, false); });
      }
      else zoneCall(id, false);
      delete IRR.ends[id]; syncGarden();
    }
    function setRange(r) { r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min) * 100) + "%"); }
    function buildGarden() {
      var wrap = $("#garden-wrap"), grid = $("#garden-zones") || $("#garden-grid");
      if (!wrap || !grid) return;
      var zones = gardenZones();
      if (!zones.length) { wrap.hidden = true; return; }
      wrap.hidden = false;
      grid.innerHTML = zones.map(function (z, idx) {
        var id = z.switch || "", min = zoneMinutes(id);
        return '<div class="garden-card glass-card card" data-zone-idx="' + idx + '" data-active="false">' +
          '<div class="g-header">' +
            '<div class="g-ico"><i class="mdi mdi-sprinkler-variant"></i></div>' +
            '<div class="g-title">' +
              '<h4>' + esc(z.name || (LIVE && sv(z.switch) && sv(z.switch).attributes.friendly_name) || (T("Zona") + " " + (idx + 1))) + '</h4>' +
              '<span class="g-state g-status-txt">' + T("Spento") + '</span>' +
            '</div>' +
            (id ? '<button class="g-toggle-btn g-valve-btn" type="button" title="' + esc(T("Irriga")) + '" aria-label="' + esc(T("Irriga")) + '" aria-pressed="false"><i class="mdi mdi-sprinkler"></i></button>' : "") +
          '</div>' +
          '<div class="g-water-flow"><div class="flow-wave"></div></div>' +
          (id ? '<div class="g-timer"><div class="g-timer-top"><span><i class="mdi mdi-timer-outline"></i> ' + esc(T("Durata")) + '</span><b class="g-min">' + esc(T("{n} min", { n: min })) + '</b></div>' +
            '<input class="g-range" type="range" min="1" max="60" step="1" value="' + min + '" aria-label="' + esc(T("Durata dell'irrigazione in minuti")) + '"></div>' : "") +
          moistHTML(z) +
        '</div>';
      }).join("");
      hydrate(grid);
      $$(".g-range", grid).forEach(setRange);

      grid.addEventListener("input", function (e) {
        var r = e.target.closest(".g-range"); if (!r) return;
        var card = r.closest(".garden-card"), z = zones[+card.dataset.zoneIdx];
        store("irr_" + z.switch, r.value); setRange(r);
        $(".g-min", card).textContent = T("{n} min", { n: r.value });
      });
      grid.addEventListener("click", function (e) {
        var vb = e.target.closest(".g-valve-btn");
        var card = e.target.closest(".garden-card"); if (!card) return;
        var z = zones[+card.dataset.zoneIdx]; if (!z) return;
        if (vb) {
          e.stopPropagation();
          var on = LIVE ? zoneOn(z) : !!IRR.ends[z.switch];
          if (LIVE && isUnavail(sv(z.switch))) { toast(T("{n}: dispositivo non disponibile", { n: z.name || niceName(z.switch) }), "mdi-alert-circle", "var(--warn)"); return; }
          if (on) irrStop(z); else irrStart(z, card);
          return;
        }
        if (e.target.closest(".g-timer")) return;
        var ms = zoneMoists(z), mr = e.target.closest(".g-moisture[data-m]");
        if (LIVE) moreInfo(mr ? ms[+mr.dataset.m].entity : ms.length ? ms[0].entity : z.switch);
      });
      syncGarden();
    }
    function gardenTick() {
      $$(".garden-card").forEach(function (card) {
        var z = gardenZones()[+card.dataset.zoneIdx]; if (!z || !z.switch) return;
        var end = IRR.ends[z.switch], st = $(".g-status-txt", card);
        if (!end) return;
        if (end <= Date.now()) { delete IRR.ends[z.switch]; if (!LIVE) syncGarden(); return; }
        if (st) st.textContent = T("In irrigazione · {t}", { t: leftTxt(end) });
      });
    }
    function syncGarden() {
      var wrap = $("#garden-wrap"), grid = $("#garden-zones") || $("#garden-grid");
      if (!wrap || !grid) return;
      var zones = gardenZones();
      if (!zones.length) { wrap.hidden = true; return; }
      wrap.hidden = false;
      irrList();
      $$(".garden-card", grid).forEach(function (card) {
        var z = zones[+card.dataset.zoneIdx];
        if (!z) return;
        var na = LIVE && z.switch && isUnavail(sv(z.switch));
        var isOn = LIVE ? zoneOn(z) : !!IRR.ends[z.switch];
        /* il nome della zona è quello dell'elettrovalvola (la scheda nasce prima di ricevere gli stati) */
        var h4 = $(".g-title h4", card), zs = LIVE && !z.name && z.switch ? sv(z.switch) : null;
        if (h4 && zs && zs.attributes.friendly_name && h4.textContent !== zs.attributes.friendly_name) h4.textContent = zs.attributes.friendly_name;
        if (LIVE && !isOn && IRR.ends[z.switch]) { delete IRR.ends[z.switch]; if (IRR.local[z.switch]) { clearTimeout(IRR.local[z.switch]); delete IRR.local[z.switch]; } }
        if (LIVE && !isOn && !na && IRR.closing[z.switch]) delete IRR.closing[z.switch];
        card.classList.toggle("is-active", isOn);
        card.dataset.active = isOn ? "true" : "false";
        var vb = $(".g-valve-btn", card);
        if (vb) { vb.setAttribute("aria-pressed", isOn ? "true" : "false"); var lbl = isOn ? T("Ferma l'irrigazione") : T("Irriga"); vb.title = lbl; vb.setAttribute("aria-label", lbl); }
        var rg = $(".g-range", card); if (rg) rg.disabled = isOn;
        var stTxt = $(".g-status-txt", card), end = IRR.ends[z.switch];
        if (stTxt) stTxt.textContent = na ? (IRR.closing[z.switch] ? T("Non disponibile · da chiudere") : T("Non disponibile")) : !isOn ? T("Spento") : IRR.closing[z.switch] ? T("Chiusura in corso…") : end ? T("In irrigazione · {t}", { t: leftTxt(end) }) : T("In irrigazione");
        zoneMoists(z).forEach(function (m, i) {
          var row = $$(".g-moisture", card)[i]; if (!row) return;
          var moistTxt = $(".g-moist-txt", row), bar = $(".gm-bar i", row), mv = NaN, mn = $(".gm-name", row);
          if (mn && LIVE && !m.name) setText(mn, niceName(m.entity));
          if (!LIVE) mv = m.demo;
          else { var mSt = sv(m.entity); if (mSt && !isUnavail(mSt)) { mv = parseFloat(mSt.state); if (moistTxt) moistTxt.textContent = mSt.state + " " + (mSt.attributes.unit_of_measurement || "%"); } else if (moistTxt) moistTxt.textContent = "--"; }
          if (!LIVE && moistTxt) moistTxt.textContent = mv + " %";
          if (moistTxt) moistTxt.style.color = !isNaN(mv) && mv < 30 ? "var(--warn)" : "";
          if (bar) bar.style.width = (isNaN(mv) ? 0 : Math.max(0, Math.min(100, mv))) + "%";
        });
      });
    }

    /* ------------------------------------------------------------------ meteo: previsioni, frase AI e stazione meteo */
    /* Da Home Assistant 2024.3 le previsioni non sono più nell'attributo «forecast»: si chiedono con
       weather/subscribe_forecast (giornaliere, oppure due al giorno o orarie se il servizio meteo dà solo quelle).
       L'attributo resta come riserva per le versioni vecchie. */
    var FC = { entity: null, type: null, data: null, unsub: null, failed: false };
    function forecastSubscribe() {
      var h = HASS, id = ENT.weather, w = sv(id);
      if (!LIVE || !h || !h.connection || !h.connection.subscribeMessage || !w) return;
      var f = w.attributes.supported_features || 0, type = (f & 1) ? "daily" : (f & 4) ? "twice_daily" : (f & 2) ? "hourly" : null;
      if (!type || (FC.entity === id && FC.type === type)) return;
      if (FC.unsub) { try { FC.unsub(); } catch (e) {} FC.unsub = null; }
      FC.entity = id; FC.type = type; FC.data = null; FC.failed = false;
      h.connection.subscribeMessage(function (ev) { FC.data = (ev && ev.forecast) || []; syncWeatherForecasts(); },
        { type: "weather/subscribe_forecast", entity_id: id, forecast_type: type })
        .then(function (un) {
          /* scheda fermata nel frattempo: si chiude e al prossimo aggiornamento ci si abbona di nuovo */
          if (FC.entity !== id || !running) { try { un(); } catch (e) {} if (FC.entity === id) { FC.entity = null; FC.type = null; } return; }
          FC.unsub = un;
        })
        .catch(function () { FC.failed = true; syncWeatherForecasts(); });
    }
    function forecastUnsub() { if (FC.unsub) { try { FC.unsub(); } catch (e) {} } FC.unsub = null; FC.entity = null; FC.type = null; }
    function dayKey(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
    /* oggi e domani: massima, minima, condizione e probabilità di pioggia, anche partendo da previsioni orarie */
    function forecastDays(list) {
      var days = {}, order = [];
      (list || []).forEach(function (x) {
        if (!x || !x.datetime) return;
        var d = new Date(x.datetime); if (isNaN(d)) return;
        var k = dayKey(d), o = days[k];
        if (!o) { o = days[k] = { hi: null, lo: null, cond: null, pop: null, conds: {} }; order.push(k); }
        var t = parseFloat(x.temperature), lo = parseFloat(x.templow), p = parseFloat(x.precipitation_probability);
        if (!isNaN(t)) { o.hi = o.hi === null ? t : Math.max(o.hi, t); if (isNaN(lo)) o.lo = o.lo === null ? t : Math.min(o.lo, t); }
        if (!isNaN(lo)) o.lo = o.lo === null ? lo : Math.min(o.lo, lo);
        if (!isNaN(p)) o.pop = o.pop === null ? p : Math.max(o.pop, p);
        if (x.condition && x.is_daytime !== false) { o.conds[x.condition] = (o.conds[x.condition] || 0) + 1; }
      });
      order.forEach(function (k) { var o = days[k], best = 0; Object.keys(o.conds).forEach(function (c) { if (o.conds[c] > best) { best = o.conds[c]; o.cond = c; } }); });
      var now = new Date(), tom = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      var a = days[dayKey(now)], b = days[dayKey(tom)];
      /* servizi che partono da domani: il primo giorno disponibile fa da «oggi» solo se è proprio oggi */
      return { today: a || null, tomorrow: b || null };
    }
    function fcChip(which, d) {
      var chip = $("#w-fc-" + which); if (!chip) return false;
      chip.hidden = !d || d.hi === null;
      if (chip.hidden) return false;
      setIco($("#w-fc-" + which + "-ico"), condIcon(d.cond));
      $("#w-fc-" + which + "-max").textContent = fmt(d.hi, 0) + "°";
      $("#w-fc-" + which + "-min").textContent = d.lo === null ? "—" : fmt(d.lo, 0) + "°";
      var pop = $("#w-fc-" + which + "-pop");
      if (pop) { pop.hidden = d.pop === null || d.pop < 10; $("#w-fc-" + which + "-pop-val").textContent = Math.round(d.pop || 0) + "%"; }
      return true;
    }
    /* frase del meteo: lo stato di un sensore, di un input_text o di un text; se il testo è lungo
       (oltre 255 caratteri Home Assistant lo mette negli attributi) si legge l'attributo */
    var AI_ATTRS = ["text", "summary", "message", "description", "response", "content", "forecast", "riepilogo", "testo"];
    function aiText(s) {
      if (!s) return "";
      var st = isUnavail(s) ? "" : String(s.state || "").trim(), best = st;
      AI_ATTRS.forEach(function (k) { var v = s.attributes[k]; if (typeof v === "string" && v.trim().length > best.length) best = v.trim(); });
      return /^-?\d+([.,]\d+)?$/.test(best) ? "" : best;
    }
    /* stazione meteo: [chiave della config, nome, icona, decimali, sezione]; quelli non scelti non compaiono */
    var WS_FIELDS = [
      ["temp_out", T("Temperatura esterna"), "mdi-thermometer", 1, "out"], ["hum_out", T("Umidità esterna"), "mdi-water-percent", 0, "out"],
      ["wind", T("Vento"), "mdi-weather-windy", 1, "out"], ["gust", T("Raffica"), "mdi-weather-windy-variant", 1, "out"],
      ["rain", T("Pioggia"), "mdi-weather-pouring", 1, "out"], ["uv", T("Indice UV"), "mdi-white-balance-sunny", 1, "out"],
      ["pressure", T("Pressione"), "mdi-gauge", 0, "out"], ["lightning", T("Fulmini"), "mdi-lightning-bolt", 0, "out"],
      ["temp_in", T("Temperatura interna"), "mdi-home-thermometer-outline", 1, "in"], ["hum_in", T("Umidità interna"), "mdi-water-percent", 0, "in"]
    ];
    var WS_DEMO = { temp_out: [12.4, "°C"], hum_out: [78, "%"], wind: [18.5, "km/h"], gust: [31, "km/h"], rain: [4.2, "mm"], uv: [3.1, ""], pressure: [1014, "hPa"], temp_in: [21.3, "°C"], hum_in: [52, "%"] };
    function wsEnt(k) { var ws = ENT.weather_station || {}; if (k === "lightning") return ws.lightning_distance || ws.lightning_count || null; return ws[k] || null; }
    function hasStation() { return !LIVE || WS_FIELDS.some(function (f) { return !!wsEnt(f[0]); }); }
    function wsOpen() { var m = $("#wsbox"); renderStation(); m.classList.add("open"); m.setAttribute("aria-hidden", "false"); later(function () { $("#ws-close").focus({ preventScroll: true }); }, 250); }
    function wsClose() { var m = $("#wsbox"); m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); }
    function wsVal(id, dec) {
      var s = sv(id); if (isUnavail(s)) return null;
      var v = parseFloat(s.state), u = s.attributes.unit_of_measurement || "";
      return isNaN(v) ? { n: esc(s.state), u: esc(u) } : { n: fmt(v, dec), u: esc(u), v: v };
    }
    function renderStation() {
      var grid = $("#ws-grid"); if (!grid) return;
      var html = "", sec = null, ws = ENT.weather_station || {};
      WS_FIELDS.forEach(function (f) {
        var k = f[0], val = null, id = null, cls = "ws-card", extra = "";
        if (!LIVE) {
          if (k === "lightning") { val = { n: "12", u: "km" }; extra = '<small class="ws-x">' + esc(T("{n} colpi", { n: 4 })) + "</small>"; cls += " lightning-alert"; }
          else val = { n: fmt(WS_DEMO[k][0], f[3]), u: WS_DEMO[k][1] };
        } else {
          id = wsEnt(k); if (!id) return;
          if (k === "lightning") {
            var dist = ws.lightning_distance ? wsVal(ws.lightning_distance, 0) : null, cnt = ws.lightning_count ? wsVal(ws.lightning_count, 0) : null;
            val = dist || cnt;
            if (dist && cnt) extra = '<small class="ws-x">' + esc(T("{n} colpi", { n: cnt.n })) + "</small>";
            if (dist && dist.v !== undefined && dist.v < 25 && (!cnt || cnt.v > 0)) cls += " lightning-alert";
            if (!dist && cnt) val = { n: cnt.n, u: T("colpi") };
          } else val = wsVal(id, f[3]);
          if (!val) cls += " na";
        }
        if (f[4] !== sec) { sec = f[4]; html += '<p class="ws-sec">' + esc(sec === "out" ? T("All'esterno") : T("Dentro casa")) + "</p>"; }
        html += '<button type="button" class="' + cls + '"' + (id ? ' data-ws="' + esc(id) + '"' : "") + '><span class="ws-lbl"><i class="mdi ' + f[2] + '"></i>' + esc(f[1]) + "</span>" +
          '<span class="ws-val">' + (val ? esc(val.n) + (val.u ? "<small>" + esc(val.u) + "</small>" : "") : "—") + extra + "</span></button>";
      });
      patchHTML(grid, html);
      var sub = $("#ws-sub"); if (sub) sub.textContent = LIVE ? T("tocca un valore per lo storico") : T("dati di esempio");
    }
    function buildWeatherStation() {
      var ct = $("#chip-temp"), m = $("#wsbox");
      function openFromChip() { if (hasStation()) wsOpen(); else if (LIVE && ENT.weather) moreInfo(ENT.weather); }
      ct.addEventListener("click", openFromChip);
      ct.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openFromChip(); } });
      $("#ws-close").addEventListener("click", wsClose);
      m.addEventListener("click", function (e) { if (e.target === m) wsClose(); var c = e.target.closest("[data-ws]"); if (c && LIVE) moreInfo(c.dataset.ws); });
      m.addEventListener("keydown", function (e) { if (e.key === "Escape") wsClose(); });
      $$(".w-fc-chip").forEach(function (c) { c.addEventListener("click", function () { if (LIVE && ENT.weather) moreInfo(ENT.weather); }); });
      var ai = $("#w-ai-summary"); if (ai) ai.addEventListener("click", function () { if (LIVE && ENT.weather_ai) moreInfo(ENT.weather_ai); });
      syncWeatherForecasts();
    }
    function syncWeatherForecasts() {
      var hwBox = $("#hero-weather-box"), aiBox = $("#w-ai-summary"), aiTxt = $("#w-ai-text"), row = $("#w-forecast-row"), ct = $("#chip-temp");
      if (ct) { ct.dataset.ws = hasStation() ? "1" : ""; ct.title = hasStation() ? T("Apri i dati della stazione meteo") : T("Apri il meteo"); }
      if (!LIVE) {
        fcChip("today", { hi: 14, lo: 8, cond: "partlycloudy", pop: 20 });
        fcChip("tomorrow", { hi: 17, lo: 7, cond: "cloudy", pop: null });
        if (aiBox) { aiBox.hidden = false; aiTxt.textContent = T("Pomeriggio con nubi sparse e schiarite. Vento moderato e clima mite."); }
        if (hwBox) hwBox.hidden = false;
        return;
      }
      forecastSubscribe();
      var wSt = sv(ENT.weather), list = FC.data;
      if (!list && wSt && Array.isArray(wSt.attributes.forecast)) list = wSt.attributes.forecast;   /* Home Assistant prima del 2024.3 */
      var days = forecastDays(list), any = fcChip("today", days.today);
      any = fcChip("tomorrow", days.tomorrow) || any;
      if (row) row.hidden = !any;
      var txt = ENT.weather_ai ? aiText(sv(ENT.weather_ai)) : "";
      if (aiBox) { aiBox.hidden = !txt; if (txt) aiTxt.textContent = txt; }
      if (hwBox) hwBox.hidden = !any && !txt;
      if ($("#wsbox").classList.contains("open")) renderStation();
    }

    /* ------------------------------------------------------------------ infrastruttura: Server e UPS (NUT) */
    function syncInfra() {
      var wrap = $("#infra-wrap");
      if (!wrap) return;
      if (!LIVE) {
        wrap.hidden = false;
        var cpuEl = $("#srv-cpu"), ramEl = $("#srv-ram"), tempEl = $("#srv-temp"), diskEl = $("#srv-disk");
        if (cpuEl) { cpuEl.textContent = "18%"; var cb = $("#srv-cpu-bar"); if (cb) cb.style.width = "18%"; }
        if (ramEl) { ramEl.textContent = "42%"; var rb = $("#srv-ram-bar"); if (rb) rb.style.width = "42%"; }
        if (tempEl) { tempEl.textContent = "38.5°C"; var tb = $("#srv-temp-bar"); if (tb) tb.style.width = "38%"; }
        if (diskEl) diskEl.textContent = "35%";
        var batEl = $("#ups-batt-val") || $("#ups-bat"), fillEl = $("#ups-bar") || $("#ups-bat-fill");
        if (batEl) batEl.textContent = "100%";
        if (fillEl) fillEl.style.width = "100%";
        var loadEl = $("#ups-load"), runEl = $("#ups-runtime") || $("#ups-time"), stEl = $("#ups-status-txt") || $("#ups-status"), voltEl = $("#ups-volt");
        if (loadEl) loadEl.textContent = "24%";
        if (runEl) runEl.textContent = "45 min";
        if (stEl) { stEl.textContent = T("Rete Online"); stEl.style.color = ""; }
        if (voltEl) voltEl.textContent = "230 V";
        return;
      }
      var srv = ENT.server || {}, ups = ENT.ups || {};
      var hasSrv = srv.cpu || srv.ram || srv.temp || srv.disk;
      var hasUps = ups.battery || ups.load || ups.power || ups.runtime || ups.status || ups.voltage;
      if (!hasSrv && !hasUps) {
        wrap.hidden = true;
        return;
      }
      wrap.hidden = false;
      /* 3.8.3 · un sensore che non risponde mostra «—» (prima «unavailable%»); unità dalla sua entità (°F, MiB, secondi…) */
      function infraNum(id) { var s = id ? sv(id) : null; if (isUnavail(s)) return null; var v = parseFloat(s.state); return isNaN(v) ? null : v; }
      function infraUnit(id, def) { var s = id ? sv(id) : null; return (s && s.attributes && s.attributes.unit_of_measurement) || def; }
      function infraTxt(id, def) {
        var v = infraNum(id), u = infraUnit(id, def);
        if (v === null) return "—";
        return fmt(Math.round(v * 10) / 10) + (u === "%" || u.charAt(0) === "°" ? u : " " + u);
      }
      function infraBar(sel, id, scale) {
        var b = $(sel); if (!b) return;
        var v = infraNum(id), u = infraUnit(id, "%");
        if (v !== null && /°F/.test(u)) v = (v - 32) / 1.8;
        b.style.width = v === null || (u !== "%" && u.charAt(0) !== "°") ? "0%" : Math.min(100, Math.max(0, v * (scale || 1))) + "%";
      }
      var srvCard = $("#infra-server") || $("#srv-card");
      if (srvCard) {
        srvCard.hidden = !hasSrv;
        if (hasSrv) {
          var cpuEl = $("#srv-cpu"), ramEl = $("#srv-ram"), tempEl = $("#srv-temp"), diskEl = $("#srv-disk");
          if (cpuEl && srv.cpu) { cpuEl.textContent = infraTxt(srv.cpu, "%"); infraBar("#srv-cpu-bar", srv.cpu); }
          if (ramEl && srv.ram) { ramEl.textContent = infraTxt(srv.ram, "%"); infraBar("#srv-ram-bar", srv.ram); }
          if (tempEl && srv.temp) { tempEl.textContent = infraTxt(srv.temp, "°C"); infraBar("#srv-temp-bar", srv.temp, 1.2); }
          if (diskEl && srv.disk) diskEl.textContent = infraTxt(srv.disk, "%");
        }
      }
      var upsCard = $("#infra-ups") || $("#ups-card");
      if (upsCard) {
        upsCard.hidden = !hasUps;
        if (hasUps) {
          var batSt = ups.battery ? sv(ups.battery) : null;
          var loadSt = ups.load ? sv(ups.load) : null;
          var runSt = ups.runtime ? sv(ups.runtime) : null;
          var statSt = ups.status ? sv(ups.status) : null;
          var voltSt = ups.voltage ? sv(ups.voltage) : null;

          var batVal = batSt && !isUnavail(batSt) ? parseFloat(batSt.state) : NaN;
          var batEl2 = $("#ups-batt-val") || $("#ups-bat"), fillEl2 = $("#ups-bar") || $("#ups-bat-fill");
          if (batEl2) batEl2.textContent = !isNaN(batVal) ? (Math.round(batVal) + "%") : "—";
          if (fillEl2) fillEl2.style.width = isNaN(batVal) ? "0%" : Math.min(100, Math.max(0, batVal)) + "%";

          var loadEl2 = $("#ups-load"), runEl2 = $("#ups-runtime") || $("#ups-time"), stEl2 = $("#ups-status-txt") || $("#ups-status"), voltEl2 = $("#ups-volt");
          if (loadEl2 && loadSt) loadEl2.textContent = infraTxt(ups.load, "%");
          if (runEl2 && runSt) {
            /* NUT dà l'autonomia in secondi: si mostra in minuti */
            var rv = infraNum(ups.runtime), ru = infraUnit(ups.runtime, "min");
            runEl2.textContent = rv === null ? "—" : ru === "s" ? Math.round(rv / 60) + " min" : ru === "h" ? fmt(Math.round(rv * 10) / 10) + " h" : Math.round(rv) + " " + ru;
          }
          if (stEl2 && statSt) {
            var raw = isUnavail(statSt) ? "" : (statSt.state || "").toUpperCase();
            var stLabel = isUnavail(statSt) ? "—" : raw.indexOf("OL") > -1 ? T("Rete Online") : raw.indexOf("OB") > -1 ? T("Su Batteria!") : statSt.state;
            stEl2.textContent = stLabel;
            if (raw.indexOf("OB") > -1) stEl2.style.color = "var(--warn)";
            else stEl2.style.color = "";
          }
          if (voltEl2 && voltSt) voltEl2.textContent = infraTxt(ups.voltage, "V");
        }
      }
    }

    var startView = null;   /* pagina da riaprire dopo un salvataggio che fa rinascere la scheda */
    function setHass(h) {
      var firstTime = !HASS;
      HASS = h;
      if (!LIVE) return;
      var dirty = firstTime, ids = trackedIds();
      if (homeEditable() !== (HOST.dataset.homeedit === "1")) { if (homeEditable()) HOST.dataset.homeedit = "1"; else delete HOST.dataset.homeedit; }
      for (var i = 0; i < ids.length; i++) { var s = h.states[ids[i]]; if (tracked[ids[i]] !== s) { tracked[ids[i]] = s; dirty = true; } }
      if (dirty) syncLive(firstTime);
      if (firstTime && startView) { show(startView); startView = null; }
      if (firstTime) buildCams();
      for (var j = 0; j < camTiles.length; j++) if (camTiles[j].liveEl) camTiles[j].liveEl.hass = h;
      if (hassWait.length && h.callWS) { var w = hassWait; hassWait = []; w.forEach(function (ok) { ok(h); }); }
      if (PK) PK.hass(h);
    }

    /* ------------------------------------------------------------------ clima (Panasonic) */
    var CL_MODES = [["off", T("Spento"), "mdi-power"], ["heat_cool", T("Auto"), "mdi-thermostat-auto"], ["cool", T("Freddo"), "mdi-snowflake"], ["dry", T("Deumidifica"), "mdi-water-percent"], ["fan_only", T("Ventola"), "mdi-fan"], ["heat", T("Caldo"), "mdi-fire"]];
    var CL_COL = { off: "#64748B", cool: "#38BDF8", heat: "#FB923C", dry: "#2DD4BF", fan_only: "#A5B4FC", heat_cool: "#C084FC" };
    var CL_STATUS = { off: T("Spento"), cool: T("Raffrescamento"), heat: T("Riscaldamento"), dry: T("Deumidificazione"), fan_only: T("Solo ventola"), heat_cool: T("Automatico") };
    var CL_IT = { Auto: "Auto", Low: "Minima", LowMid: "Bassa", Mid: "Media", HighMid: "Alta", High: "Massima", Up: "Alto", UpMid: "Medio-alto", DownMid: "Medio-basso", Down: "Basso", Left: "Sinistra", LeftMid: "Centro-sx", RightMid: "Centro-dx", Right: "Destra", none: "Normale", quiet: "Silenzioso", powerful: "Potente", eco: "Eco", boost: "Boost", comfort: "Comfort", sleep: "Notte", away: "Assente" };
    /* in inglese i nomi delle modalità restano quelli dell'integrazione, solo resi leggibili (LowMid → Low-mid) */
    var CL_IT2 = { auto: "Auto", low: "Bassa", medium: "Media", middle: "Media", mid: "Media", high: "Alta", highest: "Massima", lowest: "Minima", quiet: "Silenzioso", silent: "Silenzioso", turbo: "Turbo", on: "Acceso", off: "Spento", vertical: "Verticale", horizontal: "Orizzontale", both: "Entrambe", swing: "Oscillante", home: "In casa", activity: "Attività" };
    function it(k) { if (T.lang !== "en" && !CL_IT[k] && CL_IT2[String(k).toLowerCase()]) return CL_IT2[String(k).toLowerCase()]; if (T.lang === "en") { var s = String(k).replace(/([a-z])([A-Z])/g, "$1-$2").replace(/_/g, " ").toLowerCase(); return k === "none" ? "Normal" : s.charAt(0).toUpperCase() + s.slice(1); } return CL_IT[k] || k; }
    var clima = { avail: true, name: T("Aria salone"), mode: "off", action: "off", cur: 23, tgt: 25, min: 16, max: 30, step: .5, modes: ["off", "heat_cool", "cool", "dry", "fan_only", "heat"],
      fan: "Auto", fans: ["Auto", "Low", "LowMid", "Mid", "HighMid", "High"], swing: "Up", swings: ["Auto", "Up", "UpMid", "Mid", "DownMid", "Down"], hswing: "Auto", hswings: ["Auto", "Left", "LeftMid", "Mid", "RightMid", "Right"], preset: "none", presets: ["none", "quiet", "powerful"] };
    var clTimer = 0;
    /* area di un'entità (sua o del suo dispositivo), dal registro che Home Assistant passa alla pagina */
    function areaOf(id) {
      var e = HASS && HASS.entities && HASS.entities[id];
      if (!e) return null;
      if (e.area_id) return e.area_id;
      var d = e.device_id && HASS.devices ? HASS.devices[e.device_id] : null;
      return d ? d.area_id || null : null;
    }
    /* stanza di un climatizzatore: stessa area, poi una parola del nome della stanza nel suo nome, poi il tipo di stanza */
    function climaRoom(id) {
      var rooms = CUSTOM ? CFG.rooms : [], area = areaOf(id), name = niceName(id).toLowerCase(), i;
      if (area) for (i = 0; i < rooms.length; i++) if (rooms[i] && rooms[i].area === area) return i;
      for (i = 0; i < rooms.length; i++) {
        var words = String((rooms[i] && rooms[i].name) || "").toLowerCase().split(/[^a-zà-ù0-9]+/).filter(function (w) { return w.length >= 4; });
        if (words.some(function (w) { return name.indexOf(w) > -1; })) return i;
      }
      var kind = guessImg(name), same = [];
      if (kind) for (i = 0; i < rooms.length; i++) if (rooms[i] && (libImg(rooms[i].image) || guessImg(rooms[i].name)) === kind) same.push(i);
      return same.length === 1 ? same[0] : -1;
    }
    /* temperatura di casa: quella del climatizzatore; se non la misura (i comandi a infrarossi), il sensore della sua stanza */
    function climaTemp(id, a) {
      var ct = parseFloat(a.current_temperature);
      if (!isNaN(ct)) return { v: ct, src: "" };
      var i = climaRoom(id);
      if (i < 0 || !hasTemp("r" + i)) return null;
      var r = roomTemp("r" + i);
      return r.na ? null : { v: r.v, src: TLBL["r" + i] || "" };
    }
    function climaFromHass() {
      var s = sv(ENT.climate);
      if (!s) { var alt = ENT.climates.filter(function (id) { return sv(id); })[0]; if (alt) { ENT.climate = alt; s = sv(alt); } }
      if (!s) { clima.avail = false; return; }
      var a = s.attributes;
      clima.avail = s.state !== "unavailable";
      clima.name = a.friendly_name || clima.name; clima.mode = (s.state === "unavailable" || s.state === "unknown") ? "off" : s.state; clima.action = a.hvac_action || "";
      clima.assumed = !!a.assumed_state;
      var ct = climaTemp(ENT.climate, a);
      clima.cur = ct ? ct.v : null; clima.curSrc = ct ? ct.src : "";
      if (a.temperature !== undefined && a.temperature !== null && !clTimer) clima.tgt = a.temperature;
      clima.min = a.min_temp || 16; clima.max = a.max_temp || 30; clima.step = a.target_temp_step || a.target_temperature_step || .5;
      clima.modes = a.hvac_modes || clima.modes;
      clima.fan = a.fan_mode; clima.fans = a.fan_modes || []; clima.swing = a.swing_mode; clima.swings = a.swing_modes || [];
      clima.hswing = a.swing_horizontal_mode; clima.hswings = a.swing_horizontal_modes || []; clima.preset = a.preset_mode; clima.presets = a.preset_modes || [];
    }
    function climaArt() {
      var m = clima.mode;
      if (m === "off") return "clima_off";
      if (m === "cool") return "clima_cool";
      if (m === "heat") return "clima_heat";
      if (m === "dry") return "clima_dry";
      if (m === "fan_only") return "clima_fan";
      return clima.action === "heating" ? "clima_heat" : clima.action === "cooling" ? "clima_cool" : "clima_auto";
    }
    function fillSel(id, list, cur) {
      var sel = $(id), w = sel.closest("label");
      if (!list || !list.length) { w.hidden = true; return; }
      w.hidden = false; var sig = list.join("|");
      if (sel.dataset.sig !== sig) { sel.innerHTML = list.map(function (k) { return '<option value="' + esc(k) + '">' + esc(it(k)) + "</option>"; }).join(""); sel.dataset.sig = sig; }
      sel.value = cur;
    }
    /* riga dei climatizzatori (solo se sono più di uno): nome e modalità di ognuno, tocca per comandarlo */
    function renderClimaPick() {
      var row = $("#cl-pick");
      if (!row) return;
      var ids = ENT.climates.filter(function (id) { return !LIVE || sv(id); });
      row.hidden = ids.length < 2;
      if (row.hidden) return;
      var html = ids.map(function (id) {
        var s = sv(id), mode = !s || isUnavail(s) ? "na" : s.state, lab = mode === "na" ? T("Non disponibile") : (CL_STATUS[mode] || mode);
        if (s && s.attributes.assumed_state && mode !== "na") lab = T("ultimo comando") + ": " + lab.toLowerCase();
        return '<button class="cl-pk" type="button" role="tab" data-cl="' + esc(id) + '" aria-selected="' + (id === ENT.climate ? "true" : "false") + '" style="--cl:' + (CL_COL[mode] || CL_COL.off) + '">' +
          '<span class="cl-pk-dot" aria-hidden="true"></span><span class="cl-pk-t"><b>' + esc(niceName(id)) + "</b><small>" + esc(lab) + "</small></span></button>";
      }).join("");
      if (row.dataset.sig !== html) { row.dataset.sig = html; row.innerHTML = html; }
    }
    function renderClima() {
      var wrap = $("#clima-wrap"), box = $("#clima");
      if (!wrap) return;
      if (LIVE && !sv(ENT.climate)) { wrap.hidden = true; return; }
      wrap.hidden = false;
      var m = clima.mode, col = CL_COL[m] || CL_COL.off, known = clima.cur !== null && clima.cur !== undefined;
      box.style.setProperty("--cl", col); box.dataset.mode = m; box.classList.toggle("na", !clima.avail);
      $("#cl-name").textContent = clima.name + (clima.assumed ? " · " + T("infrarossi") : "");
      $("#cl-sub").textContent = ENT.climates.length > 1 ? T("{n} climatizzatori", { n: ENT.climates.length }) : clima.name;
      renderClimaPick();
      /* a infrarossi Home Assistant sa solo quale comando ha mandato: lo diciamo, invece di dare per certo che sia acceso */
      var st = !clima.avail ? T("Non disponibile") : clima.assumed ? T("Ultimo comando: {m}", { m: CL_STATUS[m] || m }) : (CL_STATUS[m] || m);
      if (clima.avail && !clima.assumed && m !== "off" && clima.action === "idle") st += " · " + T("in pausa");
      $("#cl-status").textContent = st;
      var cc = $("#cl-cur");
      cc.hidden = !known;
      cc.textContent = !known ? "" : clima.curSrc ? T("{n}: {t} °C", { n: clima.curSrc, t: fmt(clima.cur) }) : T("In casa {t} °C", { t: fmt(clima.cur) });
      var hint = "";
      if (!clima.avail) hint = T("Il climatizzatore non risponde: controlla la sua integrazione in Home Assistant.");
      else if (clima.assumed) hint = T("Comandato a infrarossi: Home Assistant ricorda l'ultimo comando inviato, ma non sa se il climatizzatore è davvero acceso. Se lo spegni col telecomando, qui lo stato resta quello di prima.");
      else if (known && m === "cool" && clima.action !== "cooling" && clima.tgt >= clima.cur) hint = T("Acceso ma in pausa: in casa ci sono {c}° e hai impostato {t}°. Abbassa la temperatura per far partire il raffrescamento.", { c: fmt(clima.cur), t: fmt(clima.tgt) });
      else if (known && m === "heat" && clima.action !== "heating" && clima.tgt <= clima.cur) hint = T("Acceso ma in pausa: in casa ci sono {c}° e hai impostato {t}°. Alza la temperatura per far partire il riscaldamento.", { c: fmt(clima.cur), t: fmt(clima.tgt) });
      var hn = $("#cl-hint"); hn.textContent = hint; hn.hidden = !hint;
      $("#cl-tgt").textContent = Number(clima.tgt).toLocaleString(LOC, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      var isThermo = (S.climaStyle || CFG.climate_style) === "thermostat";
      box.dataset.style = isThermo ? "thermostat" : "split";
      var dial = $("#thermo-dial"), art = $("#cl-art"), artImg = $("#cl-art > img");
      if (isThermo) {
        if (artImg) artImg.hidden = true;
        if (dial) {
          dial.hidden = false;
          var valEl = $("#thermo-temp") || $("#th-cur-val");
          if (valEl) valEl.textContent = (known ? fmt(clima.cur) : fmt(clima.tgt || 21)) + "°";
          var flEl = $("#thermo-flame");
          if (flEl) {
            var actIco = (clima.action === "heating" || m === "heat") ? "mdi-fire" :
                         (clima.action === "cooling" || m === "cool") ? "mdi-snowflake" : "mdi-thermostat";
            flEl.className = "mdi " + actIco + " thermo-flame";
            flEl.style.color = (clima.action === "cooling" || m === "cool") ? "var(--cyan)" : "#FB923C";
          }
        }
      } else {
        if (dial) dial.hidden = true;
        if (artImg) artImg.hidden = false;
        if (art) { art.dataset.img = climaArt(); refreshImg(art); }
      }
      var mw = $("#cl-modes"), msig = clima.modes.join("|") + "#" + m;
      if (mw.dataset.sig !== msig) {
        mw.dataset.sig = msig; mw.innerHTML = "";
        CL_MODES.filter(function (x) { return clima.modes.indexOf(x[0]) > -1; }).forEach(function (x) {
          var b = el("button", "cchip", '<i class="mdi ' + x[2] + '"></i>' + x[1], { type: "button", "data-mode": x[0], "aria-pressed": x[0] === m ? "true" : "false" });
          b.style.setProperty("--cl", CL_COL[x[0]]); mw.appendChild(b);
        });
      }
      var fw = $("#cl-fans"), fsig = clima.fans.join("|") + "#" + clima.fan; $("#cl-fan-sec").hidden = !clima.fans.length;
      if (fw.dataset.sig !== fsig) {
        fw.dataset.sig = fsig; fw.innerHTML = "";
        clima.fans.forEach(function (k) { fw.appendChild(el("button", "cchip sm", esc(it(k)), { type: "button", "data-fan": k, "aria-pressed": k === clima.fan ? "true" : "false" })); });
      }
      fillSel("#cl-swing", clima.swings, clima.swing); fillSel("#cl-hswing", clima.hswings, clima.hswing); fillSel("#cl-preset", clima.presets, clima.preset);
      $("#cl-minus").disabled = $("#cl-plus").disabled = !clima.avail;
    }
    function climaCall(svc, data, local) {
      if (LIVE) { var d = { entity_id: ENT.climate }; Object.keys(data || {}).forEach(function (k) { d[k] = data[k]; }); call("climate", svc, d); }
      if (local) local();
      renderClima();
    }
    function climaToast(m, nt) {
      var lab = (CL_MODES.filter(function (x) { return x[0] === m; })[0] || [0, m])[1];
      if (!LIVE) { toast(T("Clima: {m}", { m: CL_STATUS[m] }) + (nt !== null ? " " + T("a {t}° (in casa {c}°)", { t: fmt(nt), c: fmt(clima.cur) }) : ""), "mdi-air-conditioner", CL_COL[m]); return; }
      toast(nt !== null ? T("Clima: comando «{m}» a {t}° inviato", { m: lab, t: fmt(nt) }) : T("Clima: comando «{m}» inviato", { m: lab }), "mdi-air-conditioner", CL_COL[m]);
    }
    function buildClima() {
      if (!$("#clima")) return;
      $("#cl-modes").addEventListener("click", function (e) {
        var b = e.target.closest("[data-mode]"); if (!b) return; var m = b.dataset.mode, wasOff = clima.mode === "off";
        if (LIVE && !clima.avail) { toast(T("Climatizzatore non raggiungibile: nessun comando inviato"), "mdi-alert-circle", "var(--warn)"); return; }
        climaCall(m === "off" ? "turn_off" : "set_hvac_mode", m === "off" ? {} : { hvac_mode: m }, function () { clima.mode = m; clima.action = m === "off" ? "off" : ""; });
        // accendendo in freddo/caldo, se la temperatura impostata non farebbe partire nulla, la porto 2° oltre quella di casa (se la conosco)
        var nt = null, st = clima.step || .5, known = clima.cur !== null && clima.cur !== undefined;
        if (known && wasOff && m === "cool" && clima.tgt >= clima.cur) nt = Math.max(clima.min, Math.floor((clima.cur - 2) / st) * st);
        if (known && wasOff && m === "heat" && clima.tgt <= clima.cur) nt = Math.min(clima.max, Math.ceil((clima.cur + 2) / st) * st);
        if (nt !== null && nt !== clima.tgt) {
          clima.tgt = nt;
          if (LIVE) setTimeout(function () { call("climate", "set_temperature", { entity_id: ENT.climate, temperature: nt }); }, 1200);
          climaToast(m, nt);
        } else climaToast(m, null);
        renderClima();
      });
      $("#cl-fans").addEventListener("click", function (e) { var b = e.target.closest("[data-fan]"); if (!b) return; var k = b.dataset.fan; climaCall("set_fan_mode", { fan_mode: k }, function () { clima.fan = k; }); });
      $("#cl-swing").addEventListener("change", function (e) { var k = e.target.value; climaCall("set_swing_mode", { swing_mode: k }, function () { clima.swing = k; }); });
      $("#cl-hswing").addEventListener("change", function (e) { var k = e.target.value; climaCall("set_swing_horizontal_mode", { swing_horizontal_mode: k }, function () { clima.hswing = k; }); });
      $("#cl-preset").addEventListener("change", function (e) { var k = e.target.value; climaCall("set_preset_mode", { preset_mode: k }, function () { clima.preset = k; }); });
      function step(dir) {
        var v = Math.round((clima.tgt + dir * clima.step) / clima.step) * clima.step;
        clima.tgt = Math.min(clima.max, Math.max(clima.min, v)); renderClima();
        clearTimeout(clTimer);
        clTimer = setTimeout(function () { clTimer = 0; if (LIVE) call("climate", "set_temperature", { entity_id: ENT.climate, temperature: clima.tgt }); }, 700);
        timers.push(clTimer);
      }
      $("#cl-minus").addEventListener("click", function () { step(-1); });
      $("#cl-plus").addEventListener("click", function () { step(1); });
      $("#cl-pick").addEventListener("click", function (e) {
        var b = e.target.closest("[data-cl]"); if (!b || b.dataset.cl === ENT.climate) return;
        /* una temperatura ancora da inviare va al climatizzatore di prima, non a quello nuovo */
        if (clTimer) { clearTimeout(clTimer); clTimer = 0; if (LIVE) call("climate", "set_temperature", { entity_id: ENT.climate, temperature: clima.tgt }); }
        ENT.climate = b.dataset.cl; store("clima", ENT.climate);
        climaFromHass(); renderClima();
      });
      renderClima();
    }

    /* ------------------------------------------------------------------ numeri che scorrono (consumo in tempo reale) */
    var TW = {}, lastP = null, deltaT = 0;
    function tweenW(node, unitNode, to) {
      if (!node) return;
      var key = node.id, st = TW[key] || (TW[key] = { v: to, raf: 0 });
      function paint(v) { var f = fmtW(v); if (unitNode) { node.textContent = f.n; unitNode.textContent = f.u; } else node.textContent = f.n + " " + f.u; }
      cancelAnimationFrame(st.raf);
      var from = st.v;
      if (reduce || from === to || document.hidden) { st.v = to; paint(to); return; }
      var t0 = performance.now(), dur = 1100;
      (function step(now) { var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = from + (to - from) * e; st.v = v; paint(v); if (k < 1) st.raf = requestAnimationFrame(step); else st.v = to; })(t0);
    }
    function showDelta(v) {
      if (lastP !== null && Math.abs(v - lastP) >= 3) {
        var d = $("#power-delta"), dv = v - lastP;
        if (d) { d.textContent = (dv > 0 ? "▲ +" : "▼ −") + Math.round(Math.abs(dv)); d.className = "pdelta " + (dv > 0 ? "up" : "dn"); clearTimeout(deltaT); deltaT = setTimeout(function () { d.className = "pdelta"; }, 5000); }
      }
      lastP = v;
    }
    function chipPower(v) { showDelta(v); tweenW($("#power-val"), null, v); }
    function enAge() {
      var n = $("#en-age"); if (!n) return;
      if (!LIVE) { n.textContent = "· " + T("in tempo reale"); return; }
      var s = sv(ENT.energy.power) || sv(ENT.power);
      if (!s || !s.last_updated) { n.textContent = ""; return; }
      var sec = Math.max(0, Math.round((Date.now() - new Date(s.last_updated).getTime()) / 1000));
      n.textContent = "· " + (sec < 2 ? T("aggiornata ora") : T("aggiornata {n} s fa", { n: sec }));
    }
    /* chiede a Home Assistant di rileggere il contatore ogni pochi secondi, finché guardi la dashboard */
    var lastPoll = 0;
    function livePoll() {
      var n = ENT.energy.liveRefresh;
      if (!LIVE || !n || n <= 0 || document.hidden || !HASS) return;
      var id = ENT.energy.power; if (!sv(id) || isUnavail(sv(id))) return;
      var now = Date.now(); if (now - lastPoll < Math.max(n, 2.5) * 1000) return;
      lastPoll = now; call("homeassistant", "update_entity", { entity_id: id });
    }

    /* ------------------------------------------------------------------ energia / consumi (Shelly EM) */
    var EN = { range: "24h", series: [], busy: false, last: 0, rangeKey: "", days: [], daysAt: 0, tipIdx: -1, dayUnit: "kwh", pEff: 0.3, pDrawn: 0 };
    function enNum(id) { var s = sv(id); if (!s || isUnavail(s)) return null; var v = parseFloat(s.state); return isNaN(v) ? null : v; }
    function fmtKwh(v) { return v === null ? "—" : Number(v).toLocaleString(LOC, { minimumFractionDigits: v >= 100 ? 0 : 1, maximumFractionDigits: v >= 100 ? 0 : 2 }); }
    function fmtEur(v) { return v === null ? "—" : Number(v).toLocaleString(LOC, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + CUR; }
    function fmtW(v) { return v >= 1000 ? { n: Number(v / 1000).toLocaleString(LOC, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), u: "kW" } : { n: Math.round(v).toLocaleString(LOC), u: "W" }; }
    var demoE = { p: 180, t0: Date.now() };
    function demoPower() { var m = (Date.now() - demoE.t0) / 1000; return Math.max(60, 190 + 90 * Math.sin(m / 9) + 60 * Math.sin(m / 3.1) + (Math.sin(m / 47) > .8 ? 1400 : 0)); }
    /* tariffa €/kWh: helper di Home Assistant (vale su tutti i dispositivi) → copia locale → valore di esempio */
    var PEND = null;
    function priceInfo() {
      var v = enNum(ENT.energy.price);
      if (PEND && (Date.now() > PEND.until || (v !== null && Math.abs(v - PEND.v) < 1e-6))) PEND = null;
      if (PEND) return { v: PEND.v, src: "ha" };
      if (v !== null && v > 0) return { v: v, src: "ha" };
      var l = parseFloat(store("price"));
      if (l > 0) return { v: l, src: "local" };
      return { v: 0, src: LIVE ? "none" : "demo" };
    }
    /* ------------------------------------------------------------------ 3.10.0 · tariffa a fasce o prezzo da un sensore
       I conti stanno in tariffe.js. Con la tariffa unica tariff() è null e ogni costo resta kWh × prezzo, come prima.
       La scelta vive nell'integrazione, quindi vale su tutti i dispositivi, oppure nella scheda scritta a mano (entities.energy.tariff);
       senza l'integrazione, o per chi non è amministratore, resta su questo dispositivo. */
    var TOU = { key: "", at: 0, busy: false, none: false, days: null, months: {}, prices: {} };
    function perK(p) { return fmtP(p) + " " + CUR + "/kWh"; }
    function demoPrice(ts) { return .19 + .07 * Math.sin(new Date(ts).getHours() / 3.8); }
    function tariff() {
      var t = TF.from(ENT.energy.tariff), src = "ha";
      if (!t) { src = "local"; try { t = TF.from(JSON.parse(store("tariff") || "null")); } catch (e) { t = null; } }
      if (!t) return null;
      t.src = src;
      if (t.entity) { var s = sv(t.entity), v = LIVE ? enNum(t.entity) : demoPrice(Date.now()); t.now = v === null ? null : v * TF.unit(s && s.attributes.unit_of_measurement); }
      else { t.i = TF.at(t, Date.now()); t.now = t.bands[t.i].p; }
      return t;
    }
    /* consumi ora per ora di un periodo già sommati; null = non ancora letti o assenti */
    function touP(p) {
      if (!TOU.days || TOU.none) return null;
      var n = new Date(), y = n.getFullYear(), m = n.getMonth(), o;
      if (p === "today") return TOU.days[TF.dayKey(n)] || TF.bucket();
      if (p === "yest") return TOU.days[TF.dayKey(new Date(y, m, n.getDate() - 1))] || null;
      if (p === "month") return TOU.months[TF.monthKey(n)] || TF.bucket();
      if (p === "lmonth") return TOU.months[TF.monthKey(new Date(y, m - 1, 1))] || null;
      o = TF.bucket(); Object.keys(TOU.months).forEach(function (k) { if (k.slice(0, 5) === y + "-") TF.merge(o, TOU.months[k]); });
      return o;
    }
    /* prezzo in un momento passato (fumetto del grafico) */
    function priceAt(ts) {
      var t = tariff(); if (!t) return EN.pEff;
      if (t.bands) return t.bands[TF.at(t, ts)].p;
      var h = TOU.prices[ts - ts % 3600e3]; return h === undefined ? t.now : h;
    }
    /* mesi finiti già sommati: non cambiano più, quindi si tengono sul dispositivo e si rileggono una volta alla settimana */
    function touKept(key) {
      var o = null; try { o = JSON.parse(store("tou") || "null"); } catch (e) {}
      return o && o.key === key && o.m && Date.now() - o.at < 6048e5 ? o : { key: key, at: Date.now(), m: {} };
    }
    /* legge da Home Assistant i consumi ora per ora (e il prezzo registrato in ogni ora, se arriva da un sensore) */
    function touLoad() {
      var t = tariff(); if (!t) return;
      if (!LIVE) { if (!TOU.days) { touDemo(); renderEnergy(); drawDays(); } return; }
      if (!HASS || !HASS.callWS || TOU.busy) return;
      var id = ENT.energy.energyTotal, key = id + "|" + (t.entity || "");
      if (!id || !sv(id)) { if (!TOU.none) { TOU.none = true; renderEnergy(); } return; }
      if (TOU.key === key && Date.now() - TOU.at < 300000) return;
      if (TOU.key !== key) { TOU.days = null; TOU.months = {}; TOU.prices = {}; }
      TOU.busy = true; TOU.key = key; TOU.at = Date.now();
      var now = new Date(), kept = touKept(key), from = TF.since(now, kept.m), cur = TF.monthKey(now), last = TF.monthKey(new Date(now.getFullYear(), now.getMonth() - 1, 1));
      /* un'ora in più prima dell'inizio: serve la lettura da cui partire se la prima va corretta (goodChanges) */
      HASS.callWS({ type: "recorder/statistics_during_period", start_time: new Date(from.getTime() - 3600e3).toISOString(), end_time: now.toISOString(), statistic_ids: t.entity ? [id, t.entity] : [id], period: "hour", types: ["change", "state", "mean"] }).then(function (r) {
        var prices = {}, ps = sv(t.entity), f = TF.unit(ps && ps.attributes.unit_of_measurement);
        if (t.entity) (r[t.entity] || []).forEach(function (x) { var v = x.mean !== null && x.mean !== undefined ? x.mean : x.state; if (v !== null && v !== undefined) prices[tms(x.start)] = v * f; });
        var rows = goodChanges(r[id]).map(function (x) { return { start: tms(x.start), change: x.change }; }), sums = TF.tally(rows, from.getTime(), prices), months = {};
        Object.keys(kept.m).forEach(function (k) { if (k.slice(0, 4) === cur.slice(0, 4) || k === last) months[k] = TF.unpack(kept.m[k]); else delete kept.m[k]; });
        /* mesi letti per intero; quelli finiti si tengono da parte anche se vuoti (il contatore non c'era ancora) */
        for (var d = new Date(from.getFullYear(), from.getMonth() + (from.getDate() > 1 ? 1 : 0), 1); d <= now; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) {
          var k = TF.monthKey(d); months[k] = sums.months[k] || TF.bucket();
          if (k !== cur && rows.length) kept.m[k] = TF.pack(months[k]);
        }
        if (rows.length) store("tou", JSON.stringify(kept));
        TOU.none = !rows.length; TOU.days = sums.days; TOU.months = months; TOU.prices = prices; TOU.busy = false;
        renderEnergy(); drawDays();
      }).catch(function () { TOU.busy = false; TOU.at = Date.now() - 240000; if (!TOU.days) TOU.none = true; renderEnergy(); });
    }
    /* anteprima: gli stessi consumi di esempio, divisi con un profilo di giornata verosimile */
    function touDemo() {
      var n = new Date(), y = n.getFullYear(), m = n.getMonth(), part = function (v) { return { k: [v * .33, v * .26, v * .41], c: v * .2, e: 0 }; };
      TOU.days = {}; TOU.months = {};
      EN.days.forEach(function (x) {
        var o = TOU.days[TF.dayKey(x.d)] = TF.bucket(), d0 = new Date(x.d.getFullYear(), x.d.getMonth(), x.d.getDate()).getTime();
        for (var h = 0; h < 24; h++) { var ts = d0 + h * 3600e3; TF.put(o, ts, x.v / 24 * (h > 18 && h < 23 ? 2 : h > 11 && h < 15 ? 1.4 : h < 7 ? .5 : .86), demoPrice(ts)); }
      });
      TOU.months[TF.monthKey(n)] = part(71.4); TOU.months[TF.monthKey(new Date(y, m - 1, 1))] = part(211.3); TOU.months[y + "-00"] = part(2043.9 - 71.4 - (m ? 211.3 : 0));
    }
    /* quando cambia la fascia la pagina si aggiorna da sola */
    function touTick() { var t = tariff(); if (t && t.bands && EN.band !== t.i) renderEnergy(); }
    /* con che cosa sono stati disegnati i costi dei giorni: se cambia, si ridisegnano */
    function enSig(t) { return t ? JSON.stringify([t.bands || [t.entity, t.now], TOU.at]) : EN.pEff; }
    function bandHrs(id) { return { F1: T("lun-ven 8-19"), F2: T("lun-ven 7-8 e 19-23, sabato 7-23"), F3: T("lun-sab 23-7, domenica e festivi"), F23: T("lun-ven 19-8, sabato, domenica e festivi") }[id]; }
    /* gli orari non si spezzano a fine riga */
    function hrsHTML(id) { return esc(bandHrs(id)).replace(/\S+-\S+/g, '<span class="nw">$&</span>'); }
    function untilTxt(ts) {
      var d = new Date(ts), n = new Date(), days = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5), h = { t: fmtHM(ts) };
      if (days > 1) h.d = d.toLocaleDateString(LOC, { weekday: "long" });
      return days < 1 ? T("Fino alle {t}", h) : days === 1 ? T("Fino a domani alle {t}", h) : T("Fino a {d} alle {t}", h);
    }
    function tarName(t) { return LIVE ? niceName(t.entity) : T("Prezzo dell'energia (esempio)"); }
    function paintTariff(pb, t) {
      var n = t.bands ? TF.next(t, Date.now()) : null;
      pb.classList.toggle("unset", t.now === null);
      setText($("#pb-main"), t.now === null ? T("Prezzo non disponibile") : t.bands ? T("Adesso {f}: {p}", { f: t.bands[t.i].id, p: perK(t.now) }) : T("Adesso {p}", { p: perK(t.now) }));
      setText($("#pb-sub"), t.entity ? (t.now === null ? T("{n} non risponde: aspetto il prossimo prezzo", { n: tarName(t) }) : T("Prezzo letto da {n}", { n: tarName(t) }))
        : n ? T("{u}, poi {f} a {p}", { u: untilTxt(n.at), f: t.bands[n.i].id, p: perK(t.bands[n.i].p) }) : "");
      setText($("#pb-cta"), T("Modifica"));
    }
    /* scheda «Consumi per fascia»: c'è solo con una tariffa a fasce */
    function renderBands(t) {
      var box = $("#en-bands"); if (!box) return;
      box.hidden = !(t && t.bands); if (box.hidden) return;
      var o = touP(EN.bandPer), ks = o ? TF.split(t, o) : null, tot = o ? TF.total(o) : 0;
      $$("#tb-per button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.p === EN.bandPer ? "true" : "false"); });
      $("#tb-note").hidden = !TOU.none; $("#tb-bar").hidden = TOU.none;
      patchHTML($("#tb-bar"), ks && tot > 0 ? t.bands.map(function (b, i) { return '<i style="--c:var(--tb' + b.c + ");flex-grow:" + (ks[i] / tot * 100).toFixed(2) + '" title="' + b.id + " · " + fmtKwh(ks[i]) + " kWh · " + Math.round(ks[i] / tot * 100) + '%"></i>'; }).join("") : "");
      patchHTML($("#tb-rows"), t.bands.map(function (b, i) {
        return '<div class="tb-row' + (i === t.i ? " now" : "") + '" style="--c:var(--tb' + b.c + ')"><span class="tb-n"><b>' + b.id + (i === t.i ? " <em>" + T("in corso") + "</em>" : "") + "</b><small>" + hrsHTML(b.id) + '</small></span><span class="tb-v"><b>' + (ks ? fmtKwh(ks[i]) : "—") + "<small>kWh</small></b><span>" +
          (ks ? esc(fmtEur(ks[i] * b.p)) + (tot > 0 ? " · " + Math.round(ks[i] / tot * 100) + "%" : "") : "—") + "</span></span></div>";
      }).join(""));
    }
    /* un giorno del grafico: costo, e la barra divisa per fascia (F1 in alto) */
    function dayCost(t, x) { if (!x.v) return 0; var a = TF.avg(t, TOU.days ? TOU.days[TF.dayKey(x.d)] : null, t.now); return a === null ? null : x.v * a; }
    function daySplit(t, x) { var o = TOU.days && TOU.days[TF.dayKey(x.d)]; return t && t.bands && o && TF.total(o) > 0 ? TF.split(t, o) : null; }

    /* kWh di oggi, ieri, mese e anno: dai sensori se ci sono, altrimenti dallo storico del contatore totale (energyTotal) */
    var KS = { at: 0, v: {} };
    function kpi(id, k) { var v = enNum(id); return v !== null ? v : (KS.v[k] !== undefined ? KS.v[k] : null); }
    /* consumi per periodo dalle statistiche (change). Se Home Assistant ha azzerato la somma del contatore
       (succede dopo certi errori o riparazioni del database) un periodo risulta negativo: lì vale la differenza
       tra le letture del contatore (state, a fine periodo). Un consumo non è mai negativo. */
    function goodChanges(rows) {
      var prev = null;
      return (rows || []).map(function (x) {
        var c = x.change, st = x.state, ok = st !== null && st !== undefined;
        if (c !== null && c !== undefined && c < 0) c = (prev !== null && ok && st >= prev) ? st - prev : 0;
        if (ok) prev = st;
        return { start: x.start, change: c };
      });
    }
    function kpiStats() {
      var id = ENT.energy.energyTotal, E = ENT.energy;
      if (!LIVE || !HASS || !id || !sv(id) || Date.now() - KS.at < 300000) return;
      if ([E.today, E.yesterday, E.month, E.lastMonth, E.year].every(function (x) { return enNum(x) !== null; })) return;
      KS.at = Date.now();
      var now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), y0 = new Date(d0.getTime() - 864e5);
      var m0 = new Date(now.getFullYear(), now.getMonth(), 1), lm0 = new Date(now.getFullYear(), now.getMonth() - 1, 1), yr0 = new Date(now.getFullYear(), 0, 1);
      var q = function (from, per) { return HASS.callWS({ type: "recorder/statistics_during_period", start_time: from.toISOString(), end_time: now.toISOString(), statistic_ids: [id], period: per, types: ["change", "state"] }).then(function (r) { return goodChanges(r[id]); }); };
      /* un periodo in più prima dell'inizio: serve la lettura da cui partire se il primo periodo va corretto */
      var lmPrev = new Date(now.getFullYear(), now.getMonth() - 2, 1), yrPrev = new Date(now.getFullYear() - 1, 11, 1);
      Promise.all([q(new Date(y0.getTime() - 3600e3), "hour"), q(lm0 < yr0 ? lmPrev : yrPrev, "month")]).then(function (r) {
        var sum = function (arr, a, b) { return arr.reduce(function (t, x) { var s = tms(x.start); return s >= a && s < b && x.change !== null && x.change !== undefined ? t + x.change : t; }, 0); };
        var far = now.getTime() + 864e5;
        KS.v = { today: sum(r[0], d0.getTime(), far), yest: sum(r[0], y0.getTime(), d0.getTime()), month: sum(r[1], m0.getTime(), far), lmonth: sum(r[1], lm0.getTime(), m0.getTime()), year: sum(r[1], yr0.getTime(), far) };
        renderEnergy();
      }).catch(function () { KS.v = {}; });
    }
    /* nome di un elettrodomestico dal suo sensore di potenza: «Lavatrice Potenza» → Lavatrice; se il nome è un codice
       («shelly1pm-E8DB84A07C8F Potenza») si usa l'entità (sensor.lavastoviglie_power → Lavastoviglie) */
    function appName(id) {
      var n = niceName(id).replace(/\s+(potenza|power( meter)?|consumo( attuale)?|consumption|watt|assorbimento)\s*$/i, "").trim();
      if (!n || /[0-9a-f]{8,}/i.test(n)) n = String(id).split(".").pop().replace(/_(power|potenza|power_meter|consumo|consumption|w)(_\d+)?$/i, "").replace(/_/g, " ");
      return n.charAt(0).toUpperCase() + n.slice(1);
    }
    var APP_ICONS = [[/lavatric|washing|washer/i, "mdi-washing-machine"], [/asciugatric|dryer/i, "mdi-tumble-dryer"], [/lavastovigl|dishwasher/i, "mdi-dishwasher"],
      [/frigo|fridge|freezer|congelat/i, "mdi-fridge"], [/microonde|microwave/i, "mdi-microwave"], [/forno|oven|stove|induzion|piastra/i, "mdi-stove"],
      [/bimby|thermomix|frullat|blender/i, "mdi-pot-mix"], [/friggitric|fryer/i, "mdi-pot-steam"], [/caff|coffee/i, "mdi-coffee-maker"], [/bollitor|kettle/i, "mdi-kettle"],
      [/sterilizz/i, "mdi-baby-bottle-outline"], [/(^|[^a-z])tv([^a-z]|$)|televis/i, "mdi-television"], [/(^|[^a-z])pc([^a-z]|$)|computer|server|monitor/i, "mdi-desktop-tower-monitor"],
      [/condizionat|climatizzat|clima|air.?condition/i, "mdi-air-conditioner"], [/boiler|scaldabagn/i, "mdi-water-boiler"], [/stufa|heater|termosif|radiator/i, "mdi-radiator"],
      [/deumid|dehumid/i, "mdi-air-humidifier"], [/caricator|charger|wallbox/i, "mdi-ev-station"], [/multipres|ciabatt|strip/i, "mdi-power-socket-eu"]];
    function appIcon(txt) { for (var i = 0; i < APP_ICONS.length; i++) if (APP_ICONS[i][0].test(txt || "")) return APP_ICONS[i][1]; return "mdi-power-plug"; }
    function enModel() {
      var E = ENT.energy, m, sc = {};
      if (!LIVE) {
        m = { power: demoPower(), volt: 229.8, base: 98, avg3: 204, limit: 3400, today: 3.4, yest: 10.3, month: 71.4, lmonth: 211.3, year: 2043.9, na: false,
          apps: [
            { n: T("Lavatrice"), w: 460, e: .42, month: 28.4, counter: 22, counterLimit: 30, ic: "mdi-washing-machine", c: "#38BDF8" },
            { n: T("Asciugatrice"), w: 0, e: .01, month: 12.1, counter: null, ic: "mdi-tumble-dryer", c: "#F472B6" },
            { n: T("Lavastoviglie"), w: 1080, e: .55, month: 34.6, counter: 30, counterLimit: 30, ic: "mdi-dishwasher", c: "#22D3EE" },
            { n: T("Forno"), w: 0, e: 0, month: 15.2, counter: null, ic: "mdi-stove", c: "#FB923C" },
            { n: T("Multipresa"), w: 12, e: .14, month: 8.5, counter: null, ic: "mdi-power-socket-eu", c: "#A78BFA" },
            { n: T("Frigorifero"), w: 74, e: .62, month: 21.0, counter: null, ic: "mdi-fridge", c: "#34D399" }
          ] };
      } else {
        var lim = enNum(E.limit) || E.limitDefault;
        m = { power: enNum(E.power) !== null ? enNum(E.power) : enNum(ENT.power), volt: enNum(E.voltage), base: enNum(E.base), avg3: enNum(E.avg3), limit: lim,
          today: kpi(E.today, "today"), yest: kpi(E.yesterday, "yest"), month: kpi(E.month, "month"), lmonth: kpi(E.lastMonth, "lmonth"), year: kpi(E.year, "year"),
          na: isUnavail(sv(E.power)),
          apps: E.appliances.map(function (x, i) {
            var s = sv(x.p), n = x.n || appName(x.p);
            var cnt = x.counter ? enNum(x.counter) : null;
            return {
              n: n,
              w: enNum(x.p),
              e: x.e ? enNum(x.e) : null,
              month: x.month ? enNum(x.month) : null,
              counter: cnt,
              counterLimit: x.counter_limit || x.counterLimit || 30,
              counterEntity: x.counter || null,
              ic: mdi(x.ic) || appIcon(n + " " + x.p),
              c: x.c || ROOM_COLORS[i % ROOM_COLORS.length],
              na: !s || isUnavail(s)
            };
          }) };
        sc = { today: enNum(E.costToday), yest: enNum(E.costYesterday), month: enNum(E.costMonth), lmonth: enNum(E.costLastMonth), year: enNum(E.costYear) };
      }
      /* tariffa a fasce o da un sensore: kWh del periodo × prezzo medio pagato nelle sue ore */
      var t = m.tar = tariff();
      if (t) {
        m.price = priceInfo(); m.implied = null; m.pEff = t.now; m.src = "tariffa"; m.est = {};
        [["today", "cToday"], ["yest", "cYest"], ["month", "cMonth"], ["lmonth", "cLmonth"], ["year", "cYear"]].forEach(function (x) {
          var o = touP(x[0]), a = TF.avg(t, o, t.now);
          m[x[1]] = m[x[0]] === null || a === null ? null : m[x[0]] * a; m.est[x[0]] = TF.guessed(t, o);
        });
        return m;
      }
      var pi = priceInfo(), implied = null;
      var hasSens = [sc.today, sc.yest, sc.month, sc.lmonth, sc.year].some(function (x) { return x !== undefined && x !== null; });
      if (pi.v <= 0) {
        if (sc.year !== undefined && sc.year !== null && m.year > 0) implied = sc.year / m.year;
        else if (sc.month !== undefined && sc.month !== null && m.month > 0) implied = sc.month / m.month;
      }
      m.price = pi; m.implied = implied;
      m.pEff = pi.v > 0 ? pi.v : (implied || E.priceDefault);
      m.src = pi.v > 0 ? pi.src : (hasSens ? "sensori" : "esempio");
      /* costo = kWh × tariffa; senza tariffa impostata si usano i sensori di costo che hai già, o un valore di esempio */
      function cost(kwh, sens) { if (pi.v > 0) return kwh === null ? null : kwh * pi.v; if (sens !== undefined && sens !== null) return sens; return kwh === null ? null : kwh * m.pEff; }
      m.cToday = cost(m.today, sc.today); m.cYest = cost(m.yest, sc.yest); m.cMonth = cost(m.month, sc.month); m.cLmonth = cost(m.lmonth, sc.lmonth); m.cYear = cost(m.year, sc.year);
      return m;
    }
    function enLevel(m) {
      var pct = m.power / m.limit;
      if (m.na) return ["low", T("Dato non disponibile"), 0];
      if (m.base && m.power <= m.base * 1.25) return ["low", T("Solo consumo di fondo"), pct];
      if (pct < .25) return ["low", T("Consumo basso"), pct];
      if (pct < .55) return ["mid", T("Consumo nella norma"), pct];
      if (pct < .8) return ["high", T("Consumo alto"), pct];
      return ["crit", T("Attenzione: vicino al limite"), pct];
    }
    var enAppsCur = [];   /* elettrodomestici dell'ultimo disegno: i gestori dei pulsanti aggiornati al loro posto leggono questi */
    function renderEnergy() {
      if (!$("#en-hero")) return;
      var m = enModel(), lv = enLevel(m), f = fmtW(m.power || 0);
      var hero = $("#en-hero"); hero.dataset.lvl = lv[0]; hero.classList.toggle("na", !!m.na);
      if (m.na) { $("#en-num").textContent = "—"; $("#en-unit").textContent = "W"; } else tweenW($("#en-num"), $("#en-unit"), m.power || 0);
      var dash = Math.max(0, Math.min(100, (m.power || 0) / m.limit * 100)).toFixed(1);
      $("#en-arc").setAttribute("stroke-dasharray", dash + " 100"); $("#en-glow").setAttribute("stroke-dasharray", dash + " 100");
      $("#en-title").textContent = lv[1];
      $("#en-sub").textContent = T("Misura generale della casa · limite di avviso {l}", { l: fmtW(m.limit).n + " " + fmtW(m.limit).u });
      var chips = "";
      EN.pEff = m.pEff; EN.band = m.tar && m.tar.bands ? m.tar.i : -1;
      if (m.power !== null && !m.na) chips += '<span class="echip cost" title="' + T("Tocca per cambiare la tariffa") + '"><i class="mdi ' + CUR_ICON + '"></i>' + T("Costa adesso") + ' <b>' + (m.pEff === null ? "—" : esc(fmtEur(m.power / 1000 * m.pEff)) + "/h") + "</b></span>";
      if (m.base !== null) chips += '<span class="echip"><i class="mdi mdi-sleep"></i>' + T("Fondo") + ' <b>' + Math.round(m.base) + " W</b></span>";
      if (m.avg3 !== null) chips += '<span class="echip"><i class="mdi mdi-chart-bell-curve"></i>' + T("Media 3 h") + ' <b>' + Math.round(m.avg3) + " W</b></span>";
      if (m.volt !== null) chips += '<span class="echip"><i class="mdi mdi-sine-wave"></i>' + T("Tensione") + ' <b>' + fmtKwh(m.volt).replace(/[,.]0$/, "") + " V</b></span>";
      patchHTML($("#en-chips"), chips);
      // tariffa
      var pb = $("#en-price"), P = m.price;
      if (pb && m.tar) paintTariff(pb, m.tar);
      else if (pb) {
        pb.classList.toggle("unset", P.v <= 0);
        $("#pb-main").textContent = P.v > 0 ? T("Tariffa {p}", { p: fmtP(P.v) + " " + CUR + "/kWh" }) : (m.src === "sensori" ? T("Tariffa non impostata") : T("Tariffa di esempio {p}", { p: fmtP(m.pEff) + " " + CUR + "/kWh" }));
        $("#pb-sub").textContent = P.src === "ha" ? T("Salvata in Home Assistant · ogni costo è kWh × tariffa") : P.src === "local" ? T("Salvata su questo dispositivo · ogni costo è kWh × tariffa")
          : m.src === "sensori" ? T("I costi arrivano dai tuoi sensori (≈ {p}). Imposta la tariffa della bolletta per i costi reali", { p: fmtP(m.pEff) + " " + CUR + "/kWh" }) : T("Imposta il prezzo della tua bolletta per vedere i costi reali");
        $("#pb-cta").textContent = P.v > 0 ? T("Modifica") : T("Imposta");
      }
      if (EN.pDrawn !== enSig(m.tar) && EN.days.length) drawDays();
      renderBands(m.tar);
      // KPI
      var dom = new Date(), dim = new Date(dom.getFullYear(), dom.getMonth() + 1, 0).getDate(), est = (m.month !== null && dom.getDate() > 0) ? m.month / dom.getDate() * dim : null;
      var kp = [
        ["mdi-calendar-today", T("Oggi"), m.today, m.cToday, "", "today"], ["mdi-calendar-arrow-left", T("Ieri"), m.yest, m.cYest, "", "yest"],
        ["mdi-calendar-month", T("Questo mese"), m.month, m.cMonth, est !== null ? T("Stima fine mese ≈ {n} kWh", { n: Math.round(est) }) + (m.cMonth !== null ? " · " + esc(fmtEur(m.cMonth / dom.getDate() * dim)) : "") : "", "month"],
        ["mdi-calendar-month-outline", T("Mese scorso"), m.lmonth, m.cLmonth, "", "lmonth"], ["mdi-calendar-star", T("Quest'anno"), m.year, m.cYear, "", "year"]];
      var kh = kp.map(function (k) { return '<article class="card kpi' + (k[2] === null ? " na" : "") + '"><span class="k-l"><i class="mdi ' + k[0] + '"></i>' + k[1] + '</span><span class="k-v">' + fmtKwh(k[2]) + "<small>kWh</small></span><span class=\"k-c\">" + (m.est && m.est[k[5]] && k[3] !== null ? "≈ " : "") + esc(fmtEur(k[3])) + '</span><span class="k-s">' + (k[4] || "&nbsp;") + "</span></article>"; }).join("");
      patchHTML($("#en-kpis"), kh);
      // elettrodomestici
      var apps = m.apps, sum = 0; apps.forEach(function (x) { if (x.w) sum += x.w; });
      enAppsCur = apps;
      var other = Math.max(0, (m.power || 0) - sum), tot = Math.max(m.power || 0, sum, 1);
      var segs = apps.filter(function (x) { return x.w > 3; }).map(function (x) { return [x.n, x.c, x.w]; });
      if (other > 3) segs.push([T("Altro (luci, standby…)"), "#64748B", other]);
      var sh = $("#en-share"), shHtml = segs.map(function (g2) { return '<i style="width:' + (g2[2] / tot * 100).toFixed(1) + "%;background:" + esc(g2[1]) + '"></i>'; }).join("");
      patchHTML(sh, shHtml);
      var lg = $("#en-share-legend");
      if (!lg) { lg = el("div", "share-legend"); lg.id = "en-share-legend"; sh.insertAdjacentElement("afterend", lg); }
      patchHTML(lg, segs.map(function (g2) { return '<span style="--c:' + esc(g2[1]) + '">' + esc(g2[0]) + " <b>" + Math.round(g2[2]) + " W</b></span>"; }).join("") || '<span style="--c:#34D399">' + T("Nessun elettrodomestico acceso") + '</span>');
      var ap = $("#en-apps"), ah = apps.map(function (x, i) {
        var run = x.w !== null && x.w >= 5;
        var monthHtml = x.month !== null && x.month !== undefined ? '<span class="a-m">' + T("{n} kWh questo mese", { n: fmtKwh(x.month) }) + '</span>' : '';
        var maintHtml = "";
        if (x.counter !== null && x.counter !== undefined && x.counterLimit) {
          var isWarn = x.counter >= x.counterLimit;
          maintHtml = '<span class="a-maint-badge' + (isWarn ? " warn" : "") + '" data-counter-app="' + i + '" title="' + T("Tocca per azzerare il contatore") + '"><i class="mdi ' + (isWarn ? "mdi-alert" : "mdi-spray-bottle") + '"></i>' + esc(isWarn ? T("Sanificazione consigliata") : T("Sanificazione: {c}/{l}", { c: x.counter, l: x.counterLimit })) + '</span>';
        }
        return '<button class="app' + (run ? " run" : "") + (x.na ? " na" : "") + '" type="button" data-app="' + i + '" style="--c:' + esc(x.c) + '">' +
          '<span class="a-ico"><i class="mdi ' + esc(x.ic) + '"></i></span>' +
          '<span class="a-name">' + esc(x.n) + '</span>' +
          '<span class="a-w">' + (x.na || x.w === null ? "—" : (x.w >= 1000 ? fmtW(x.w).n + " kW" : Math.round(x.w) + " W")) + '</span>' +
          '<span class="a-e">' + (x.e !== null ? T("{n} kWh oggi", { n: fmtKwh(x.e) }) : (x.na ? T("Non disponibile") : "&nbsp;")) + '</span>' +
          monthHtml + maintHtml +
        "</button>";
      }).join("");
      /* i gestori si collegano solo quando i pulsanti vengono ricreati; se sono solo aggiornati restano quelli di prima */
      if (patchHTML(ap, ah) === "replaced") {
        $$(".app", ap).forEach(function (b) {
          b.addEventListener("click", function (e) {
            var badge = e.target.closest(".a-maint-badge");
            if (badge) {
              e.stopPropagation();
              var idx = +b.dataset.app, appObj = enAppsCur[idx];
              if (appObj && appObj.counterEntity && LIVE) {
                call("counter", "reset", { entity_id: appObj.counterEntity });
                toast(T("Sanificazione") + ": " + T("ripristinato"), "mdi-check-circle", "var(--ok)");
              } else if (!LIVE && appObj && appObj.counter !== null) {
                appObj.counter = 0; renderEnergy();
                toast(T("Sanificazione") + ": " + T("ripristinato"), "mdi-check-circle", "var(--ok)");
              }
              return;
            }
            if (LIVE && ENT.energy.appliances[+b.dataset.app]) moreInfo(ENT.energy.appliances[+b.dataset.app].p);
          });
        });
      }
      syncInfra();
    }
    /* ---- tariffa: finestra per impostare il costo del kWh ---- */
    function fmtP(v) { return Number(v).toLocaleString(LOC, { minimumFractionDigits: 3, maximumFractionDigits: 3 }); }
    function prNum(sel) { var v = parseFloat(String($(sel).value).replace(",", ".")); return isNaN(v) ? null : v; }
    function prSet(v) { $("#pr-in").value = (Math.round(v * 1000) / 1000).toFixed(3); prMark(); }
    function prMark() { var v = prNum("#pr-in"); $$("#pr-pre button").forEach(function (b) { b.setAttribute("aria-pressed", v !== null && Math.abs(+b.dataset.v - v) < 0.0005 ? "true" : "false"); }); }
    function prCalcOut() {
      var b = prNum("#pr-bill"), k = prNum("#pr-kwh"), o = $("#pr-calc-out");
      if (b > 0 && k > 0) { var v = b / k; o.innerHTML = T("Costo reale:") + " <b>" + esc(perK(v)) + "</b>"; var u = el("button", "linkb", T("Usa questo"), { type: "button" }); u.addEventListener("click", function () { prSet(v); }); o.appendChild(u); } else o.textContent = "";
    }
    /* 3.10.0 · tipo di tariffa: "one" (unica), "f23" (due fasce), "f123" (tre fasce), "entity" (prezzo da un sensore).
       Con la tariffa unica la finestra è quella di sempre, più un pulsante per passare alle altre */
    var PR = { mode: "one", vals: {}, entity: null };
    /* tariffa decisa altrove: in Home Assistant da un amministratore, o scritta nella configurazione della scheda */
    function tariffLock() {
      var t = tariff();
      if (!t || t.src !== "ha" || tariffInHA()) return "";
      return CFG.entry_id ? T("La tariffa è salvata in Home Assistant: per cambiarla serve un utente amministratore.") : T("La tariffa è scritta nella configurazione della scheda: si cambia lì.");
    }
    function tariffInHA() { return LIVE && !!CFG.entry_id && !!(HASS && HASS.callWS && HASS.user && HASS.user.is_admin); }
    function prMode(mode) {
      PR.mode = mode;
      $("#pr-mode").hidden = !PR.more; $("#pr-more").hidden = PR.more;
      $$("#pr-mode button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.m === mode ? "true" : "false"); });
      $("#pr-one").hidden = mode !== "one"; $("#pr-entity").hidden = mode !== "entity"; $("#pr-bands").hidden = mode === "one" || mode === "entity";
      if (mode === "entity") prEntities(); else if (mode !== "one") prBands();
      $("#pr-where").textContent = tariffLock() || (mode === "one" ? PR.where : tariffInHA() ? T("Viene salvata in Home Assistant: vale su tutti i tuoi dispositivi.") : LIVE ? T("Resta salvata su questo dispositivo.") : T("Anteprima: la tariffa resta salvata solo in questo browser."));
    }
    function prKeys() { return PR.mode === "f23" ? ["f1", "f23"] : ["f1", "f2", "f3"]; }
    function prBands() {
      $("#pr-bands").innerHTML = prKeys().map(function (k) {
        var id = k.toUpperCase();
        return '<label class="pr-b" style="--c:var(--tb' + (k === "f23" ? 3 : k.charAt(1)) + ')"><span class="tb-n"><b>' + id + "</b><small>" + hrsHTML(id) + '</small></span><span class="pr-bi"><input type="number" inputmode="decimal" step="0.001" min="0" max="5" data-b="' + k + '" value="' + esc(PR.vals[k] || "") + '" placeholder="0" aria-label="' + esc(T("Prezzo di un kWh in {f}", { f: id })) + '"> ' + esc(CUR) + " / kWh</span></label>";
      }).join("") + '<p class="note-sm">' + esc(T("Scrivi quanto ti costa in tutto un kWh in ogni fascia: il prezzo dell'energia in bolletta più trasporto, oneri e imposte. Le ore delle fasce le fissa l'ARERA e sono uguali per tutti i contratti.")) + "</p>";
    }
    /* sensori che danno un prezzo al kWh (€/kWh, ct/kWh, €/MWh…); quello già scelto c'è sempre, anche se l'unità è un'altra */
    function priceEntities() {
      if (!LIVE) return [{ id: "sensor.prezzo_energia", n: tarName({}), v: demoPrice(Date.now()) }];
      var ids = Object.keys(HASS ? HASS.states : {}).filter(function (id) { return id === PR.entity || (/^(sensor|number|input_number)\./.test(id) && id !== ENT.energy.price && TF.isPrice(HASS.states[id].attributes.unit_of_measurement)); });
      return ids.map(function (id) { var v = enNum(id); return { id: id, n: niceName(id), v: v === null ? null : v * TF.unit(HASS.states[id].attributes.unit_of_measurement) }; }).sort(function (a, b) { return a.n.localeCompare(b.n); });
    }
    function prEntities() {
      var a = priceEntities();
      $("#pr-entity").innerHTML = '<p class="note-sm">' + esc(a.length ? T("Scegli il sensore che dice quanto costa un kWh adesso: i costi lo seguono ora per ora.") : T("Non trovo sensori con un prezzo al kWh. Servono in €/kWh, centesimi/kWh o €/MWh, come quelli delle integrazioni con i prezzi dell'energia.")) + "</p>" +
        (a.length ? '<div class="pr-ents">' + a.map(function (x) {
          return '<button class="pr-e" type="button" data-id="' + esc(x.id) + '" aria-pressed="' + (x.id === PR.entity) + '"><span><b>' + esc(x.n) + "</b><small>" + esc(x.id) + "</small></span><em>" + (x.v === null ? "—" : esc(perK(x.v))) + "</em></button>";
        }).join("") + '</div><p class="note-sm">' + esc(T("Per le ore passate vale il prezzo registrato da Home Assistant. Dove non c'è, il costo è una stima (≈) con il prezzo di adesso.")) + "</p>" : "");
    }
    function prFocus() {
      later(function () { var i = PR.mode === "one" ? $("#pr-in") : $("#pr-bands input"); if (i && PR.mode !== "entity") { i.focus(); i.select(); } }, 220);
    }
    /* salva la tariffa a fasce o da un sensore (t = null: si torna alla tariffa unica) */
    function tariffSend(t) {
      if (!tariffInHA()) { store("tariff", t ? JSON.stringify(t) : ""); return Promise.resolve(false); }
      return HASS.callWS({ type: "aurora_glass/tariff/save", entry_id: CFG.entry_id, tariff: t }).then(function () {
        /* Home Assistant registra di nuovo la pagina e la scheda rinasce: riapre questa pagina e lo dice (vedi savedTar) */
        store("tariff", ""); store("saved", String(Date.now())); store("saved_what", "tariff"); ENT.energy.tariff = t; return true;
      });
    }
    function saveTariff() {
      var t = {}, bad = false;
      if (PR.mode === "entity") {
        if (!PR.entity) { toast(T("Scegli il sensore del prezzo"), "mdi-alert-circle", "var(--warn)"); return; }
        t.entity = PR.entity;
      } else {
        prKeys().forEach(function (k) { var v = parseFloat(String(PR.vals[k] || "").replace(",", ".")); if (!(v >= 0.001 && v <= 5)) bad = true; t[k] = Math.round(v * 10000) / 10000; });
        if (bad) { toast(T("Scrivi un prezzo per ogni fascia, tra {a} e {b}", { a: fmtP(0.001), b: "5 " + CUR + "/kWh" }), "mdi-alert-circle", "var(--warn)"); return; }
      }
      $("#pr-ok").disabled = true;
      tariffSend(t).then(function (ha) { prDone(ha ? T("Tariffa salvata in Home Assistant") : T("Tariffa salvata su questo dispositivo")); touLoad(); })
        .catch(function (e) { $("#pr-ok").disabled = false; toast(T("Non riuscito: {e}", { e: (e && e.message) || T("errore di Home Assistant") }), "mdi-alert-circle", "var(--warn)"); });
    }
    function prSave() {
      var lock = tariffLock();
      if (lock) toast(lock, "mdi-alert-circle", "var(--warn)"); else if (PR.mode === "one") savePrice(); else saveTariff();
    }
    function openPrice() {
      var m = enModel(), cur = m.price.v > 0 ? m.price.v : (m.tar ? ENT.energy.priceDefault : m.pEff), box = $("#pricebox");
      prSet(cur);
      var pre = $("#pr-pre"); pre.innerHTML = "";
      [0.20, 0.25, 0.30, 0.35, 0.40, 0.45, 0.50].forEach(function (v) { var b = el("button", "", fmtP(v).slice(0, 4), { type: "button", "data-v": v }); b.addEventListener("click", function () { prSet(v); }); pre.appendChild(b); });
      prMark();
      var h = $("#pr-hint");
      if (m.implied > 0 && m.price.v <= 0) {
        h.hidden = false; h.innerHTML = T("I sensori che avevi già calcolano i costi a circa") + " <b>" + esc(perK(m.implied)) + "</b>.";
        var u = el("button", "linkb", T("Usa questo"), { type: "button" }); u.addEventListener("click", function () { prSet(m.implied); }); h.appendChild(u);
      } else h.hidden = true;
      $("#pr-bill").value = ""; $("#pr-kwh").value = ""; $("#pr-calc-out").textContent = ""; $("#pr-calc").open = false;
      PR.where = !LIVE ? T("Anteprima: la tariffa resta salvata solo in questo browser.")
        : sv(ENT.energy.price) ? T("Viene salvata in Home Assistant ({id}): vale su tutti i tuoi dispositivi.", { id: ENT.energy.price })
        : T("Al primo salvataggio creo in Home Assistant l'helper {id} (serve un utente amministratore); altrimenti resta su questo dispositivo.", { id: ENT.energy.price });
      var t = m.tar; PR.more = !!t; PR.vals = {}; PR.entity = t && t.entity || null;
      if (t && t.bands) t.bands.forEach(function (b) { PR.vals[b.id.toLowerCase()] = String(Math.round(b.p * 10000) / 10000); });
      prMode(!t ? "one" : t.entity ? "entity" : t.bands.length < 3 ? "f23" : "f123");
      box.classList.add("open"); box.setAttribute("aria-hidden", "false");
      prFocus();
    }
    function closePrice() { var box = $("#pricebox"); box.classList.remove("open"); box.setAttribute("aria-hidden", "true"); }
    function prDone(msg) { $("#pr-ok").disabled = false; closePrice(); toast(msg, "mdi-cash-check", "var(--ok)"); renderEnergy(); drawDays();
      /* dalle fasce (o dal sensore) si torna alla tariffa unica appena salvata */
      if (PR.mode === "one" && tariff()) tariffSend(null).then(function () { renderEnergy(); drawDays(); }).catch(function (e) { toast(T("Non riuscito: {e}", { e: (e && e.message) || T("errore di Home Assistant") }), "mdi-alert-circle", "var(--warn)"); });
    }
    function savePrice() {
      var v = prNum("#pr-in");
      if (v === null || v < 0.001 || v > 5) { toast(T("Inserisci un prezzo tra {a} e {b}", { a: fmtP(0.001), b: "5 " + CUR + "/kWh" }), "mdi-alert-circle", "var(--warn)"); return; }
      v = Math.round(v * 10000) / 10000;
      if (!LIVE) { store("price", String(v)); prDone(T("Tariffa salvata: {p}", { p: fmtP(v) + " " + CUR + "/kWh" })); return; }
      var id = ENT.energy.price, btn = $("#pr-ok"); btn.disabled = true;
      var local = function (why) { store("price", String(v)); prDone(T("Tariffa salvata su questo dispositivo") + (why ? " (" + why + ")" : "")); };
      var name = id.split(".")[1].replace(/_/g, " ").replace(/\bkwh\b/i, "kWh"); name = name.charAt(0).toUpperCase() + name.slice(1);
      var req = sv(id) ? Promise.resolve(ctx.call("input_number", "set_value", { entity_id: id, value: v }))
        : HASS.callWS({ type: "input_number/create", name: name, icon: "mdi:cash-multiple", min: 0, max: 5, step: 0.001, mode: "box", unit_of_measurement: CUR + "/kWh", initial: v });
      req.then(function () { PEND = { v: v, src: "ha", until: Date.now() + 8000 }; prDone(T("Tariffa salvata in Home Assistant: {p}", { p: fmtP(v) + " " + CUR + "/kWh" })); })
        .catch(function (e) { local(/unauthor|admin|permission/i.test((e && e.message) || (e && e.code) || "") ? T("serve un utente amministratore per salvarla in HA") : T("non sono riuscito a scriverla in HA")); });
    }
    function buildPrice() {
      var open = function () { openPrice(); };
      $("#en-price").addEventListener("click", open); $("#en-kpis").addEventListener("click", open);
      $("#en-chips").addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".echip.cost")) openPrice(); });
      $("#pr-close").addEventListener("click", closePrice); $("#pr-cancel").addEventListener("click", closePrice);
      $("#pricebox").addEventListener("click", function (e) { if (e.target === e.currentTarget) closePrice(); });
      $("#pr-ok").addEventListener("click", prSave);
      $("#pr-more").addEventListener("click", function () { PR.more = true; prMode("f123"); prFocus(); });
      $("#pr-mode").addEventListener("click", function (e) {
        var b = e.target.closest("[data-m]"); if (!b) return;
        /* da tre a due fasce (e viceversa) i prezzi già scritti fanno da punto di partenza */
        if (b.dataset.m === "f23" && !PR.vals.f23) PR.vals.f23 = PR.vals.f2 || PR.vals.f3; else if (b.dataset.m === "f123" && !PR.vals.f2 && !PR.vals.f3) PR.vals.f2 = PR.vals.f3 = PR.vals.f23;
        prMode(b.dataset.m); prFocus();
      });
      $("#pr-bands").addEventListener("input", function (e) { if (e.target.dataset.b) PR.vals[e.target.dataset.b] = e.target.value; });
      $("#pr-bands").addEventListener("keydown", function (e) { if (e.key === "Enter") prSave(); });
      $("#pr-entity").addEventListener("click", function (e) { var b = e.target.closest("[data-id]"); if (b) { PR.entity = b.dataset.id; $$("#pr-entity .pr-e").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); } });
      $("#pr-minus").addEventListener("click", function () { prSet(Math.max(0.001, (prNum("#pr-in") || 0) - 0.005)); });
      $("#pr-plus").addEventListener("click", function () { prSet(Math.min(5, (prNum("#pr-in") || 0) + 0.005)); });
      $("#pr-in").addEventListener("input", prMark);
      $("#pr-in").addEventListener("keydown", function (e) { if (e.key === "Enter") prSave(); });
      $("#pr-bill").addEventListener("input", prCalcOut); $("#pr-kwh").addEventListener("input", prCalcOut);
      $("#pricebox").addEventListener("keydown", function (e) { if (e.key === "Escape") closePrice(); });
    }
    /* ---- storico ---- */
    function bucketSeries(raw, t0, t1, n) {
      var out = [], span = (t1 - t0) / n, i, k;
      for (i = 0; i < n; i++) out.push({ t: t0 + i * span, sum: 0, w: 0, mx: 0 });
      for (k = 0; k < raw.length; k++) {
        var a = raw[k], v = parseFloat(a.v); if (isNaN(v)) continue;
        var s = Math.max(a.t, t0), e = Math.min(raw[k + 1] ? raw[k + 1].t : t1, t1); if (e <= s) continue;
        for (i = Math.max(0, Math.floor((s - t0) / span)); i < n && out[i].t < e; i++) { var bs = Math.max(s, out[i].t), be = Math.min(e, out[i].t + span); if (be > bs) { out[i].sum += v * (be - bs); out[i].w += be - bs; if (v > out[i].mx) out[i].mx = v; } }
      }
      return out.filter(function (b) { return b.w > 0; }).map(function (b) { return { t: b.t, v: b.sum / b.w, mx: b.mx }; });
    }
    function tms(x) { if (typeof x === "number") return x < 1e12 ? x * 1000 : x; return Date.parse(x); }
    function enFetch(range) {
      var now = Date.now();
      if (!LIVE) {
        var n = range === "3h" ? 60 : range === "24h" ? 96 : 84, step = range === "3h" ? 180e3 : range === "24h" ? 900e3 : 7200e3, a = [];
        for (var i = 0; i < n; i++) { var tt = now - (n - i) * step, hh = new Date(tt).getHours() + new Date(tt).getMinutes() / 60, v = 140 + 70 * Math.sin(i / 5) + (hh > 18 && hh < 22 ? 420 : 0) + (hh > 12 && hh < 14 ? 520 : 0) + 40 * Math.sin(i * 1.7) + (i % 29 === 0 ? 900 : 0); a.push({ t: tt, v: Math.max(70, v), mx: Math.max(70, v) * 1.2 }); }
        return Promise.resolve(a);
      }
      var id = ENT.energy.power;
      if (range === "3h") {
        var t0 = now - 3 * 3600e3;
        return HASS.callWS({ type: "history/history_during_period", start_time: new Date(t0).toISOString(), end_time: new Date(now).toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false }).then(function (r) {
          var arr = (r[id] || []).map(function (x) { return { t: tms(x.lu !== undefined ? x.lu : (x.last_updated || x.lc)), v: x.s !== undefined ? x.s : x.state }; }).filter(function (x) { return !isNaN(x.t); });
          return bucketSeries(arr, t0, now, 60);
        });
      }
      var per = range === "24h" ? "5minute" : "hour", st = now - (range === "24h" ? 24 : 168) * 3600e3;
      return HASS.callWS({ type: "recorder/statistics_during_period", start_time: new Date(st).toISOString(), end_time: new Date(now).toISOString(), statistic_ids: [id], period: per, types: ["mean", "max"] }).then(function (r) {
        var a = (r[id] || []).map(function (x) { return { t: tms(x.start), v: x.mean, mx: x.max }; }).filter(function (x) { return x.v !== null && x.v !== undefined; });
        if (range === "24h" && a.length > 120) { var g3 = Math.ceil(a.length / 96), o = []; for (var i = 0; i < a.length; i += g3) { var c = a.slice(i, i + g3), s = 0, mx = 0; c.forEach(function (z) { s += z.v; if ((z.mx || z.v) > mx) mx = z.mx || z.v; }); o.push({ t: c[0].t, v: s / c.length, mx: mx }); } a = o; }
        return a;
      });
    }
    function fmtHM(ts) { var d = new Date(ts); return pad(d.getHours()) + ":" + pad(d.getMinutes()); }
    function drawChart() {
      var svg = $("#en-svg"), data = EN.series, W = 600, H = 170, base = enNum(ENT.energy.base);
      $("#en-empty").hidden = !!data.length;
      if (!data.length) { svg.innerHTML = ""; patchHTML($("#en-axis"), ""); patchHTML($("#en-stats"), ""); return; }
      var maxV = 0, peak = data[0], sum = 0; data.forEach(function (d) { var m2 = d.mx || d.v; if (m2 > maxV) maxV = m2; if (d.v > peak.v) peak = d; sum += d.v; });
      var top = Math.max(100, Math.ceil(maxV * 1.12 / 100) * 100), t0 = data[0].t, t1 = data[data.length - 1].t, dt = Math.max(1, t1 - t0);
      var xs = function (t2) { return (t2 - t0) / dt * W; }, ys = function (v) { return H - 6 - (v / top) * (H - 14); };
      var pts = data.map(function (d) { return [xs(d.t), ys(d.v)]; });
      var line = pts.map(function (p2, i) { return (i ? "L" : "M") + p2[0].toFixed(1) + " " + p2[1].toFixed(1); }).join(" ");
      var area = line + " L" + pts[pts.length - 1][0].toFixed(1) + " " + H + " L" + pts[0][0].toFixed(1) + " " + H + " Z";
      var grid = [.25, .5, .75].map(function (g3) { return '<line class="grid" x1="0" x2="' + W + '" y1="' + ys(top * g3).toFixed(1) + '" y2="' + ys(top * g3).toFixed(1) + '"/>'; }).join("");
      var bl = base !== null && base < top ? '<line class="base" x1="0" x2="' + W + '" y1="' + ys(base).toFixed(1) + '" y2="' + ys(base).toFixed(1) + '"/>' : "";
      svg.innerHTML = '<defs><linearGradient id="enarea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--acc-text)" stop-opacity=".45"/><stop offset="1" stop-color="var(--acc-text)" stop-opacity="0"/></linearGradient></defs>' + grid + bl + '<path class="area" d="' + area + '"/><path class="line" d="' + line + '"/><line class="cursor" id="en-cur" x1="0" x2="0" y1="0" y2="' + H + '" style="display:none"/>';
      var ax = $("#en-axis"), lab = []; for (var k = 0; k < 5; k++) { var tt = t0 + dt * k / 4, d2 = new Date(tt); lab.push("<span>" + (EN.range === "7g" ? d2.toLocaleDateString(LOC, { weekday: "short" }).replace(".", "") + " " + pad(d2.getHours()) + "h" : fmtHM(tt)) + "</span>"); }
      patchHTML(ax, lab.join(""));
      var pk = fmtW(peak.v), av = Math.round(sum / data.length);
      patchHTML($("#en-stats"), '<span class="echip"><i class="mdi mdi-arrow-up-bold"></i>' + T("Picco") + ' <b>' + pk.n + " " + pk.u + '</b> ' + T("alle") + ' <b>' + fmtHM(peak.t) + '</b></span><span class="echip"><i class="mdi mdi-chart-line"></i>' + T("Media") + ' <b>' + av + ' W</b></span>' + (base !== null ? '<span class="echip"><i class="mdi mdi-minus"></i>' + T("Linea tratteggiata = consumo di fondo") + '</span>' : ""));
      EN.geo = { xs: xs, ys: ys, t0: t0, dt: dt, W: W, data: data };
    }
    function enLoad(force) {
      var key = EN.range;
      if (!force && EN.rangeKey === key && Date.now() - EN.last < 45000) return;
      if (EN.busy) return; EN.busy = true;
      enFetch(key).then(function (a) { EN.series = a; EN.rangeKey = key; EN.last = Date.now(); EN.busy = false; drawChart(); }).catch(function () { EN.busy = false; EN.series = []; drawChart(); });
    }
    function daysLoad() {
      if (Date.now() - EN.daysAt < 600000 && EN.days.length) return;
      EN.daysAt = Date.now();
      if (!LIVE) { var d0 = new Date(), a = []; for (var i = 13; i >= 0; i--) { var dd = new Date(d0 - i * 864e5); a.push({ d: dd, v: i === 0 ? 3.4 : 6 + 5 * Math.abs(Math.sin(i * 1.3)) + (i % 5 === 0 ? 3 : 0) }); } EN.days = a; drawDays(); return; }
      var st = new Date(); st.setDate(st.getDate() - 14); st.setHours(0, 0, 0, 0);
      var first = new Date(st.getTime()); first.setDate(first.getDate() + 1);   /* il giorno in più serve solo come lettura di partenza */
      HASS.callWS({ type: "recorder/statistics_during_period", start_time: st.toISOString(), end_time: new Date().toISOString(), statistic_ids: [ENT.energy.energyTotal], period: "day", types: ["change", "state"] }).then(function (r) {
        EN.days = goodChanges(r[ENT.energy.energyTotal]).map(function (x) { return { d: new Date(tms(x.start)), v: x.change }; }).filter(function (x) { return x.v !== null && x.v !== undefined && x.d >= first; }); drawDays();
      }).catch(function () { EN.days = []; drawDays(); });
    }
    function drawDays() {
      var box = $("#en-days"), a = EN.days, sum = $("#en-days-sum"); if (!box) return;
      var tar = tariff(), cost = function (x) { return tar ? dayCost(tar, x) : x.v * EN.pEff; };
      EN.pDrawn = enSig(tar);
      var eur = EN.dayUnit === "eur";
      $("#en-days-t").textContent = eur ? T("Costo giornaliero") : T("Consumo giornaliero");
      if (!a.length) { box.innerHTML = '<div class="en-empty" style="position:static;height:120px;display:grid">' + T("Storico non disponibile") + '</div>'; if (sum) patchHTML(sum, ""); return; }
      var vals = a.map(function (x) { return eur ? cost(x) : x.v; }), tc = 0;
      var mx = Math.max.apply(null, vals) || 1, today = new Date().toDateString(), wd = T.lang === "en" ? ["S", "M", "T", "W", "T", "F", "S"] : ["D", "L", "M", "M", "G", "V", "S"], tk = 0;
      a.forEach(function (x) { tk += x.v; var c = cost(x); tc = c === null || tc === null ? null : tc + c; });
      /* prezzo da un sensore senza storico: i costi di quei giorni sono una stima, e si vede */
      var gs = function (x) { return tar && TF.guessed(tar, TOU.days && TOU.days[TF.dayKey(x.d)]) ? "≈ " : ""; }, ga = a.some(gs) ? "≈ " : "";
      var td = !tar ? tk / a.length * EN.pEff : tc === null ? null : tc / a.length;
      if (!tar) tc = tk * EN.pEff;
      box.innerHTML = a.map(function (x, i) {
        var sp = daySplit(tar, x), segs = "", tip = "";
        /* le quote sono in centesimi: con flex-grow sotto 1 la barra di oggi, ancora corta, non si riempirebbe */
        if (sp) {
          var part = tar.bands.map(function (b, j) { return eur ? sp[j] * b.p : sp[j]; }), whole = part.reduce(function (s, v) { return s + v; }, 0);
          tar.bands.forEach(function (b, j) { if (sp[j] > 0) segs += '<i style="--c:var(--tb' + b.c + ");flex-grow:" + (part[j] / whole * 100).toFixed(2) + '"></i>'; tip += " · " + b.id + " " + fmtKwh(sp[j]); });
        }
        return '<div class="day' + (x.d.toDateString() === today ? " today" : "") + '" title="' + x.d.toLocaleDateString(LOC, { weekday: "long", day: "numeric", month: "long" }) + " · " + fmtKwh(x.v) + " kWh · " + gs(x) + esc(fmtEur(cost(x))) + tip + '"><span class="d-v">' + (eur && vals[i] === null ? "—" : eur ? Number(vals[i]).toLocaleString(LOC, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : fmtKwh(vals[i])) + '</span><span class="bar2' + (sp ? " tb" : "") + '" style="--h:' + Math.max(.03, vals[i] / mx).toFixed(4) + '">' + segs + '</span><span class="d-l">' + wd[x.d.getDay()] + x.d.getDate() + "</span></div>";
      }).join("");
      if (sum) patchHTML(sum, '<span class="echip"><i class="mdi mdi-sigma"></i>' + T("Totale") + ' <b>' + fmtKwh(tk) + ' kWh</b> · <b>' + (tc === null ? "" : ga) + esc(fmtEur(tc)) + '</b></span><span class="echip"><i class="mdi mdi-chart-line"></i>' + T("Media al giorno") + ' <b>' + fmtKwh(tk / a.length) + ' kWh</b> · <b>' + (td === null ? "" : ga) + esc(fmtEur(td)) + '</b></span>' + (!tar ? '<span class="echip"><i class="mdi mdi-information-outline"></i>' + T("Calcolato con {p}", { p: esc(perK(EN.pEff)) }) + '</span>'
        : tar.bands ? tar.bands.map(function (b) { return '<span class="echip tb-key" style="--c:var(--tb' + b.c + ')">' + b.id + " <b>" + esc(perK(b.p)) + "</b></span>"; }).join("") : ""));
    }
    function enEnter() { renderEnergy(); enLoad(true); daysLoad(); kpiStats(); touLoad(); }
    function buildEnergy() {
      if (!$("#en-hero")) return;
      $$("#en-range button").forEach(function (b) { b.addEventListener("click", function () { EN.range = b.dataset.r; $$("#en-range button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); enLoad(true); }); });
      var plot = $("#en-plot"), tip = $("#en-tip");
      function move(e) {
        if (!EN.geo) return; var r = plot.getBoundingClientRect(), x = Math.min(Math.max(e.clientX - r.left, 0), r.width), t2 = EN.geo.t0 + x / r.width * EN.geo.dt, best = null, bd = 1e18;
        EN.geo.data.forEach(function (d) { var dd = Math.abs(d.t - t2); if (dd < bd) { bd = dd; best = d; } });
        if (!best) return; var w = fmtW(best.v), cur = $("#en-cur"), px = EN.geo.xs(best.t);
        cur.style.display = ""; cur.setAttribute("x1", px); cur.setAttribute("x2", px);
        tip.hidden = false; tip.style.left = Math.min(Math.max(px / EN.geo.W * r.width, 40), r.width - 40) + "px"; var pAt = priceAt(best.t); tip.textContent = fmtHM(best.t) + " · " + w.n + " " + w.u + (pAt > 0 ? " · " + fmtEur(best.v / 1000 * pAt) + "/h" : "");
      }
      plot.addEventListener("pointermove", move); plot.addEventListener("pointerdown", move);
      plot.addEventListener("pointerleave", function () { tip.hidden = true; var c = $("#en-cur"); if (c) c.style.display = "none"; });
      $("#chip-power").addEventListener("click", function () { show("en"); });
      EN.dayUnit = store("dayunit") === "eur" ? "eur" : "kwh";
      $$("#en-dunit button").forEach(function (b) {
        b.setAttribute("aria-pressed", b.dataset.u === EN.dayUnit ? "true" : "false");
        b.addEventListener("click", function () { EN.dayUnit = b.dataset.u; store("dayunit", EN.dayUnit); $$("#en-dunit button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); drawDays(); });
      });
      EN.bandPer = /^(today|month|lmonth|year)$/.test(store("bandper") || "") ? store("bandper") : "month";
      $$("#tb-per button").forEach(function (b) { b.addEventListener("click", function () { EN.bandPer = b.dataset.p; store("bandper", EN.bandPer); renderEnergy(); }); });
      buildPrice();
      renderEnergy();
    }

    /* ------------------------------------------------------------------ ciclo di vita */
    var ro = null;
    function start() {
      if (running) return; running = true;
      every(function () { if (!LIVE) { chipPower(demoPower()); if (!$("#view-en").hidden) renderEnergy(); } else { livePoll(); if (!$("#view-en").hidden) { enLoad(false); kpiStats(); touLoad(); touTick(); } } enAge(); tickClock(); lastMotionText(); camsTick(); var d = new Date(), ts = pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()); $$("[data-stamp]").forEach(function (n) { n.textContent = ts; }); }, 1000);
      every(tickDate, 60000);
      every(gardenTick, 1000);
      every(function () { if (stOpen === "motion") renderPop(false); }, 5000);
      if (!LIVE) later(motionLoop, 1800);
      applyFx();
      artMode(); artKick();
      if (window.ResizeObserver) { var rzT; ro = new ResizeObserver(function () { clearTimeout(rzT); rzT = setTimeout(function () { fxHero.resize(); fxPage.resize(); movePill(); artMode(); }, 120); }); ro.observe($("#shell")); }
    }
    function stop() {
      running = false;
      timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = [];
      if (ro) { ro.disconnect(); ro = null; }
      fxHero.stop(); fxPage.stop(); artStop();
    }
    function destroy() { stop(); forecastUnsub(); if (PK) { PK.destroy(); PK = null; } unbinds.forEach(function (u) { u(); }); unbinds = []; }

    /* ------------------------------------------------------------------ pacchetti (vedi pacchetti.js) */
    var PK = null, hassWait = [];
    /* la scheda nasce prima di ricevere hass: i pacchetti aspettano il collegamento */
    function whenHass() {
      var h = HASS || ctx.hass;
      if (h && h.callWS) return Promise.resolve(h);
      return new Promise(function (ok) { hassWait.push(ok); });
    }
    function packApi(p) {
      ownMods();   /* i pacchetti leggono window.AR e window.AMB quando partono: devono trovare quelli di questa versione */
      var key = "aurora-v3-pack-" + p.id;
      return {
        id: p.id, glassVersion: VERSION, live: LIVE, embedded: EMB, lang: T.lang, T: T, reduceMotion: reduce,
        root: ROOT, host: HOST, layer: LAYER, scroll: SCROLL,
        $: $, $$: $$, el: el, esc: esc, hydrate: hydrate, on: on,
        /* coordinate dello strato dove vanno menu e finestre (dentro Home Assistant non è la pagina intera) */
        layerOffset: function () { return EMB ? LAYER.getBoundingClientRect() : { left: 0, top: 0 }; },
        assets: BASE,
        image: function (k, onState) { return resolve(k, k, onState !== false); },
        library: function () { return Object.keys(IMG).map(function (k) { var it = IMG[k]; return { key: k, src: it.kind === "single" ? it.src : it.on }; }); },
        rooms: function () {
          return ROOMS.map(function (r) {
            return { name: r.n, icon: r.ic, color: r.c, lights: r.l.map(function (k) { return { key: k, name: LIGHTS[k][0], entity: ENT.lights[k] || null, image: LIGHTS[k][1] }; }) };
          });
        },
        scenes: function () {
          return SCENES.map(function (sc) { return { id: sc.id, name: sc.n, sub: sc.sub, icon: sc.ic, s1: sc.s1, s2: sc.s2, image: sc.img, lights: (sc.lights || []).slice(), alarm: sc.alarm || null, entity: sc.entity || null }; });
        },
        state: state, hass: function () { return HASS; }, entity: sv, unavailable: isUnavail,
        call: call, moreInfo: moreInfo, toast: toast, burst: burst, render: render, show: show,
        runScene: function (id) { var sc = SCENES.filter(function (x) { return x.id === id; })[0]; if (sc) runScene(sc, $('[data-scene="' + id + '"]')); },
        /* accende o spegne una luce di Glass (chiave delle stanze): nell'anteprima cambia solo lo stato */
        setLight: function (k, onOff) {
          if (!(k in state.lights)) return;
          state.lights[k] = !!onOff; state.scene = null;
          if (LIVE && ENT.lights[k]) call("homeassistant", onOff ? "turn_on" : "turn_off", { entity_id: ENT.lights[k] });
          render();
        },
        /* una vista in più con il suo tasto nel dock; hideDock: id dei tasti di Glass da nascondere */
        addView: function (o) {
          var vid = "pk-" + o.id;
          if (VIEWS[vid]) return $("#view-" + vid);
          var sec = el("section", "enter", "", { id: "view-" + vid, "aria-label": o.label || o.id });
          sec.hidden = true; sec.style.cssText = "display:flex;flex-direction:column;gap:22px";
          $("#main").appendChild(sec);
          VIEWS[vid] = "#view-" + vid;
          var b = el("button", "", '<i class="mdi ' + (o.icon || "mdi-puzzle") + '"></i><span>' + esc(o.label || o.id) + "</span>", { type: "button", "data-view": vid });
          var sep = $(".dock .sep"); sep.parentNode.insertBefore(b, sep);
          hydrate(b);
          b.addEventListener("click", function () { show(vid); });
          (o.hideDock || []).forEach(function (id) { var d = $("#" + id); if (d) d.hidden = true; });
          return sec;
        },
        viewId: function (id) { return "pk-" + id; },
        /* 3.7.0 · un mondo in più nell'hero e nel pannello Stile: def come i mondi di Glass
           { name, icon, desc, windows: [{ k, x, y, w, h }], css, draw: function (K, h, B) { return "svg"; } } (640×260).
           Nome e descrizione arrivano già nella lingua giusta (api.lang). */
        addWorld: function (id, def) {
          if (!/^[a-z0-9_-]+$/.test(id) || !def || typeof def.draw !== "function") return false;
          AMB.W[id] = def;
          worldCard(id);
          if (worldWanted === id) { worldWanted = null; S.world = id; applyWorld(); }
          return true;
        },
        setWorld: function (id, quiet) { if (AMB.W[id]) setWorld(id, quiet); },
        world: function () { return S.world; },
        worlds: AMB,
        /* 3.7.0 · immagini in più nella libreria dei pulsanti (modalità modifica), con una scheda tutta loro.
           items: [{ key, name, off, on }] (pulsanti con acceso/spento) o [{ key, name, src }] (immagine unica) */
        addImages: function (label, prefix, items) {
          if (!/^[a-z0-9_]+_$/.test(prefix || "")) return false;
          if (!LIBGROUPS.some(function (g2) { return g2[1] === prefix; })) LIBGROUPS.push([label, prefix]);
          (items || []).forEach(function (it) {
            var k = prefix + it.key;
            IMG[k] = it.src ? { kind: "single", src: it.src } : { kind: "pair", off: it.off, on: it.on };
            LIBNAMES[k] = it.name || it.key;
          });
          return true;
        },
        /* 3.7.0 · i pulsanti con immagine della plancia e le immagini scelte per ognuno */
        buttons: function () {
          var seen = {};
          return Array.prototype.slice.call(ROOT.querySelectorAll("[data-img]")).map(function (n) {
            return { ov: n.dataset.ov || n.dataset.img, img: n.dataset.img, label: n.dataset.label || "", kind: IMG[n.dataset.img] ? IMG[n.dataset.img].kind : null, custom: OV[n.dataset.ov || n.dataset.img] || null };
          }).filter(function (b) { if (seen[b.ov]) return false; seen[b.ov] = 1; return true; });
        },
        /* v: { off, on } o { src }; null = torna all'immagine di Glass */
        setImage: function (ov, v) { if (v) OV[ov] = v; else delete OV[ov]; var ok = saveOV(); refreshAll(); return ok; },
        /* dati del pacchetto: in Home Assistant restano nell'integrazione (uguali su tutti i dispositivi).
           get() dà null se il pacchetto non ha mai salvato niente e fallisce se non riesce a leggere:
           così un errore non diventa mai "dati vuoti" da sovrascrivere */
        storage: {
          get: function () {
            if (LIVE) return whenHass().then(function (h) { return h.callWS({ type: "aurora_glass/pack_data", pack: p.id }); }).then(function (r) { return r ? r.data : null; });
            try { return Promise.resolve(JSON.parse(localStorage.getItem(key) || "null")); } catch (e) { return Promise.resolve(null); }
          },
          set: function (data) {
            if (LIVE) return whenHass().then(function (h) { return h.callWS({ type: "aurora_glass/pack_data/save", pack: p.id, data: data }); }).catch(function (e) { toast(T("Non riuscito: {e}", { e: (e && e.message) || T("errore di Home Assistant") }), "mdi-alert-circle", "var(--warn)"); });
            try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {}
            return Promise.resolve();
          }
        }
      };
    }

    /* ------------------------------------------------------------------ avvio */
    T.dom(ROOT);
    if (!LIVE) { var tv = $("#temp-val"); if (tv) tv.textContent = fmt(21.4) + " °C"; }   /* anteprima: numero nel formato della lingua */
    if (CUR !== "€") {
      setIco($(".pb-ico i"), CUR_ICON);
      var cw = document.createTreeWalker($("#pricebox"), NodeFilter.SHOW_TEXT, null), cn;
      while ((cn = cw.nextNode())) if (cn.nodeValue.indexOf("€") > -1) cn.nodeValue = cn.nodeValue.replace(/€/g, CUR);
      var be = $('#en-dunit [data-u="eur"]'); if (be) be.textContent = CUR;
    }
    if (LIVE) { HOST.setAttribute("data-live", "1"); var fnote = $("footer.note"); if (fnote) fnote.textContent = T("Aurora Glass · collegata a Home Assistant"); var rhint = $("#rooms-hint"); if (rhint) rhint.textContent = T("tocca per accendere, tieni premuto per la luminosità"); }
    if (EMB) HOST.setAttribute("data-embedded", "1");
    hydrate(ROOT);

    buildScenes(); buildRooms(); buildSecurity(); buildDrawer(); buildClima(); buildEnergy(); buildVacuum(); buildGarden(); buildWeatherStation(); buildColorBox(); buildAlarmsX(); buildBatteries(); refreshAll();
    var th = store("theme"); setTheme(th === "light" ? "light" : "dark");
    setBtn(S.btn === "icon" ? "icon" : S.btn === "compact" ? "compact" : "img");
    setClimaStyle(store("clima_style") || CFG.climate_style || "split");
    setRobotModel(String(CFG.vacuum_model || store("robot_model") || "roborock").toLowerCase().replace("tagliaerba", "mower"));
    tickDate(); tickClock(); applyWorld();
    render(); setAlarm("disarmed", true); render();
    start();
    later(function () { Object.keys(IMG).forEach(function (k) { var it = IMG[k]; [it.on, it.src].forEach(function (u) { if (u) { var i = new Image(); i.src = u; } }); }); }, 1200);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
    var savedAt = +store("saved") || 0, savedTar = store("saved_what") === "tariff";
    if (LIVE && savedAt) {
      store("saved", "0"); store("saved_what", "");
      if (Date.now() - savedAt < 20000) {
        if (savedTar) startView = "en";
        later(function () { toast(savedTar ? T("Tariffa salvata in Home Assistant") : T("Stanze e dispositivi salvati"), savedTar ? "mdi-cash-check" : "mdi-content-save-check", "var(--ok)"); }, 600);
      }
    }
    if (g.AuroraPacks) PK = g.AuroraPacks.attach({ version: VERSION, root: ROOT, embedded: EMB, makeApi: packApi, hass: function () { return HASS; } });

    return { clima: clima, state: state, S: S, setHass: setHass, start: start, stop: stop, destroy: destroy, setWorld: setWorld, applyHour: applyHour, openDrawer: openDrawer, setEdit: setEdit, fxHero: fxHero, setAlarm: setAlarm, show: show, openPrice: openPrice, ENT: ENT, runScene: function (id) { var sc = SCENES.filter(function (x) { return x.id === id; })[0]; runScene(sc, $('[data-scene="' + id + '"]')); } };
  };
})(window);


/* ---- scheda ---- */
/* ============================================================================
   AURORA GLASS v3 — scheda personalizzata per Home Assistant
   <aurora-v3-card> : una scheda a tutta pagina (usala in una vista "panel").
   <aurora-glass-panel> : la stessa scheda come pagina della barra laterale
                          (la registra l'integrazione Aurora Glass).
   Config facoltativa (YAML):
     type: custom:aurora-v3-card
     language: auto                       # auto (lingua di Home Assistant), it, en
     assets: /local/aurora-v3/btn/        # cartella delle immagini
     rooms: [...]                         # stanze con nome, luci e sensori (vedi scheda-esempio.yaml)
     entities:                            # allarme, meteo, clima, energia...
       alarm: alarm_control_panel.casa
   ========================================================================== */
(function () {
  var CSS = "\n/* ==========================================================================\n   AURORA GLASS v3 \u2014 \"Cielo vivo\"\n   I colori di tutta l'interfaccia vengono dalla palette dell'ora del giorno\n   (js/mondi-base.js). I token sono registrati con @property per scivolare.\n   ========================================================================== */\n\n\n\n\n\n\n\n:host {\n  --ease: cubic-bezier(.16, 1, .3, 1);\n  --spring: cubic-bezier(.34, 1.56, .64, 1);\n  --font-display: 'Sora', 'Manrope', system-ui, sans-serif;\n  --font-ui: 'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif;\n  --ok: #34D399; --warn: #FBBF24; --danger: #FB7185;\n  --tb1: #EA6A2A; --tb2: #7C6BF0; --tb3: #16A38A;   /* fasce orarie F1, F2, F3: distinguibili anche da chi confonde i colori */\n  --b1: #7C5CFF; --b2: #3B82F6; --b3: #22D3EE; --a1: #7C5CFF; --a2: #D946EF; --win: #FFD27A;\n  transition: --b1 1.6s ease, --b2 1.6s ease, --b3 1.6s ease, --a1 1.6s ease, --a2 1.6s ease, --win 1.6s ease;\n  color-scheme: dark;\n  --bg: #070A16;\n  --surface: rgba(255,255,255,.06);\n  --surface-2: rgba(255,255,255,.10);\n  --surface-solid: #12172D;\n  --border: rgba(255,255,255,.10);\n  --hi: rgba(255,255,255,.16);\n  --text: #F5F7FF; --dim: #A3AED0; --faint: #6B7599;\n  --acc-text: color-mix(in srgb, var(--b1) 55%, #fff);\n  --blob-o: .55;\n  --shadow: 0 24px 60px -26px rgba(0,0,0,.75);\n}\n:host([data-theme=\"light\"]) {\n  color-scheme: light;\n  --bg: #EDF0FA;\n  --surface: rgba(255,255,255,.68); --surface-2: rgba(20,25,60,.07); --surface-solid: #FFFFFF;\n  --border: rgba(20,25,60,.10); --hi: rgba(255,255,255,.95);\n  --text: #141838; --dim: #55608A; --faint: #8E97B8;\n  --acc-text: color-mix(in srgb, var(--a1) 85%, #000);\n  --blob-o: .38;\n  --shadow: 0 24px 50px -28px rgba(30,40,90,.38);\n  --ok: #059669; --warn: #B45309; --danger: #E11D48;\n  --tb1: #D9581A; --tb2: #6D5BE0; --tb3: #0F8F78;\n}\n:host([data-alarm=\"alarm\"]) { --b1: #F43F5E !important; --b2: #EF4444 !important; --b3: #FB923C !important; --a1: #E11D48 !important; --a2: #F97316 !important; }\n\n* { box-sizing: border-box; }\nhtml { scroll-behavior: smooth; }\nbody { margin: 0; min-height: 100vh; background: var(--bg); color: var(--text); font-family: var(--font-ui); font-size: 16px; line-height: 1.4; -webkit-font-smoothing: antialiased; overflow-x: hidden; }\nbutton { font: inherit; color: inherit; }\n.shell { position: relative; isolation: isolate; min-height: var(--shell-min, 100vh); color: var(--text); font-family: var(--font-ui); font-size: 16px; line-height: 1.4; -webkit-font-smoothing: antialiased; }\n.scroll { position: var(--sp, static); inset: 0; overflow: var(--so, visible); scroll-behavior: smooth; }\ni.mdi { font-style: normal; }\nimg { -webkit-user-drag: none; user-select: none; }\n[hidden] { display: none !important; }\n:focus-visible { outline: 2px solid var(--acc-text); outline-offset: 3px; border-radius: 12px; }\n\n/* ---------- sfondo vivo ---------- */\n.bg { position: var(--lp, fixed); inset: 0; z-index: -3; overflow: hidden; background: var(--bg); }\n.bg i { position: absolute; width: 74vmax; height: 74vmax; border-radius: 50%; opacity: var(--blob-o); will-change: transform; }\n.bg .o1 { left: -24vmax; top: -30vmax; background: radial-gradient(circle, var(--b1), transparent 64%); animation: drift1 30s ease-in-out infinite alternate; }\n.bg .o2 { right: -30vmax; top: 8vh; background: radial-gradient(circle, var(--b2), transparent 64%); animation: drift2 38s ease-in-out infinite alternate; }\n.bg .o3 { left: 12vw; bottom: -44vmax; background: radial-gradient(circle, var(--b3), transparent 64%); animation: drift3 44s ease-in-out infinite alternate; }\n@keyframes drift1 { to { transform: translate(14vw, 12vh) scale(1.15); } }\n@keyframes drift2 { to { transform: translate(-16vw, 14vh) scale(.9); } }\n@keyframes drift3 { to { transform: translate(18vw, -10vh) scale(1.2); } }\n.grain { position: var(--lp, fixed); inset: 0; z-index: -1; pointer-events: none; opacity: .08; mix-blend-mode: overlay; background-image: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\"); }\n.fx-page { position: var(--lp, fixed); inset: 0; width: 100%; height: 100%; z-index: -2; pointer-events: none; }\n:host([data-theme=\"light\"]) .fx-page { filter: drop-shadow(0 0 1.5px rgba(30,50,110,.55)); }\n.vignette { position: var(--lp, fixed); inset: 0; z-index: 40; pointer-events: none; background: rgba(214,228,255, calc(var(--flash, 0) * .28)); box-shadow: inset 0 0 0 0 transparent; }\n:host([data-alarm=\"alarm\"]) .vignette { animation: vig 1.1s ease-in-out infinite; }\n@keyframes vig { 0%, 100% { box-shadow: inset 0 0 120px 10px rgba(244,63,94,.0); } 50% { box-shadow: inset 0 0 160px 24px rgba(244,63,94,.38); } }\n\n/* ---------- barra superiore ---------- */\n.wrap { width: min(1240px, 100%); margin: 0 auto; padding: 0 clamp(14px, 3vw, 32px); }\n.topbar { position: sticky; top: 0; z-index: 30; background: color-mix(in srgb, var(--bg) 58%, transparent); backdrop-filter: blur(16px) saturate(1.5); -webkit-backdrop-filter: blur(16px) saturate(1.5); border-bottom: 1px solid var(--border); }\n.topbar .wrap { display: flex; align-items: center; gap: 12px; height: 66px; }\n.brand { display: flex; align-items: center; gap: 10px; font-family: var(--font-display); font-weight: 700; letter-spacing: -.02em; font-size: 1.05rem; white-space: nowrap; }\n.brand em { font-style: normal; font-weight: 500; color: var(--dim); }\n.logo { width: 28px; height: 28px; border-radius: 50%; background: conic-gradient(from 0deg, var(--b1), var(--b2), var(--b3), var(--b1)); -webkit-mask: radial-gradient(farthest-side, transparent 52%, #000 55%); mask: radial-gradient(farthest-side, transparent 52%, #000 55%); animation: spin 7s linear infinite; }\n@keyframes spin { to { transform: rotate(360deg); } }\n.status { margin: 0 auto; display: flex; align-items: center; gap: 10px; padding: 8px 16px; border-radius: 99px; background: var(--surface); border: 1px solid var(--border); font-size: .84rem; font-weight: 600; color: var(--dim); min-width: 0; }\n.status span#status-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n/* luci accese e movimento: due pulsanti che aprono una finestra con l'elenco */\n.status-row { margin: 0 auto; display: flex; align-items: center; gap: 8px; min-width: 0; }\n.status-row .status { margin: 0; cursor: pointer; font: inherit; font-size: .84rem; font-weight: 600; color: var(--dim); transition: color .2s, border-color .2s, background .2s, transform .35s var(--spring); }\n.status-row .status:hover { color: var(--text); border-color: var(--acc-text); transform: translateY(-1px); }\n.status-row .status[aria-expanded=\"true\"] { color: var(--text); border-color: var(--acc-text); background: var(--surface-2); }\n.status-row .status span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.status .st-ico { display: none; font-size: 1.1rem; color: var(--acc-text); }\n.status .st-chev { flex: none; font-size: 1rem; opacity: .6; transition: transform .3s var(--ease); }\n.status[aria-expanded=\"true\"] .st-chev { transform: rotate(180deg); }\n.status .st-count { display: none; min-width: 20px; height: 20px; padding: 0 6px; border-radius: 99px; place-items: center; font-size: .75rem; font-weight: 800; color: #fff; background: linear-gradient(135deg, var(--a1), var(--a2)); }\n.st-motion .st-ico { display: inline-flex; }\n.st-motion.st-on { border-color: color-mix(in srgb, var(--warn) 50%, var(--border)); color: var(--text); }\n.st-motion.st-on .st-ico { color: var(--warn); animation: wiggle 2.4s ease-in-out infinite; }\n.st-motion.st-on .st-count { background: var(--warn); color: #1b1300; }\n.st-pop { position: absolute; top: calc(100% + 8px); left: 12px; z-index: 45; width: min(380px, calc(100% - 24px)); max-height: min(70vh, 540px); overflow: auto; padding: 14px; border-radius: 24px; background: color-mix(in srgb, var(--surface-solid) 94%, transparent); border: 1px solid var(--border); box-shadow: var(--shadow), inset 0 1px 0 var(--hi); backdrop-filter: blur(18px) saturate(1.4); -webkit-backdrop-filter: blur(18px) saturate(1.4); animation: rise .35s var(--ease) both; }\n.st-pop-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin: 2px 2px 12px 4px; }\n.st-pop-head h3 { margin: 0; font-family: var(--font-display); font-size: 1rem; letter-spacing: -.01em; }\n.st-pop-head small { display: block; margin-top: 2px; color: var(--dim); font-size: .78rem; font-weight: 600; }\n.st-pop-head .icon-btn { width: 34px; height: 34px; font-size: 1rem; flex: none; }\n.st-list { display: grid; gap: 8px; }\n.st-item { display: flex; align-items: center; gap: 12px; width: 100%; padding: 8px 8px 8px 8px; border-radius: 18px; border: 1px solid var(--border); background: var(--surface); color: var(--text); font: inherit; text-align: left; cursor: pointer; transition: transform .35s var(--spring), border-color .2s, background .2s, opacity .3s ease; animation: rise .4s var(--ease) both; animation-delay: calc(var(--i, 0) * 45ms); }\n.st-item:hover { transform: translateX(3px); border-color: var(--acc-text); }\n.st-still .st-item { animation: none; }\n.st-item.going { opacity: 0; transform: translateX(28px) scale(.96); pointer-events: none; }\n.st-thumb { flex: none; width: 46px; height: 46px; border-radius: 14px; object-fit: cover; box-shadow: 0 8px 18px -10px rgba(0,0,0,.7); }\n.st-txt { min-width: 0; flex: 1; }\n.st-txt b { display: block; font-size: .9rem; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.st-txt small { display: block; margin-top: 1px; color: var(--dim); font-size: .76rem; font-weight: 600; }\n.st-act { flex: none; width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; font-size: 1.2rem; color: #fff; background: linear-gradient(135deg, var(--a1), var(--a2)); box-shadow: 0 8px 18px -8px var(--a1); transition: transform .3s var(--spring); }\n.st-item:hover .st-act { transform: scale(1.1) rotate(-12deg); }\n.st-mdot { flex: none; width: 12px; height: 12px; margin: 0 8px 0 6px; border-radius: 50%; background: var(--faint); }\n.st-item.on { border-color: color-mix(in srgb, var(--warn) 55%, var(--border)); background: color-mix(in srgb, var(--warn) 12%, var(--surface)); }\n.st-item.on .st-mdot { background: var(--warn); animation: st-ping 1.4s ease-out infinite; }\n@keyframes st-ping { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--warn) 65%, transparent); } 100% { box-shadow: 0 0 0 10px transparent; } }\n.st-item.na { opacity: .6; }\n.st-item .st-go { flex: none; color: var(--faint); font-size: 1.1rem; }\n.st-empty { display: grid; place-items: center; gap: 6px; padding: 18px 10px; text-align: center; color: var(--dim); font-size: .86rem; font-weight: 600; }\n.st-empty i { font-size: 1.8rem; color: var(--acc-text); }\n.st-foot { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }\n.st-foot:empty { display: none; }\n.st-foot .btn { flex: 1 1 auto; }\n.status .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--ok); flex: none; animation: ping2 2.4s ease-in-out infinite; }\n:host([data-alarm=\"armed\"]) .status .dot { background: var(--warn); }\n:host([data-alarm=\"alarm\"]) .status .dot { background: var(--danger); animation-duration: 1s; }\n@keyframes ping2 { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.35); opacity: .65; } 100% { transform: scale(1); opacity: 1; } }\n.top-actions { display: flex; align-items: center; gap: 10px; }\n\n.style-btn { position: relative; display: inline-flex; align-items: center; gap: 8px; padding: 0 16px; height: 40px; border: 0; border-radius: 99px; cursor: pointer; font-weight: 800; font-size: .86rem; color: #fff; background: linear-gradient(135deg, var(--a1), var(--a2)); box-shadow: 0 10px 24px -10px var(--a1); transition: transform .4s var(--spring); overflow: hidden; }\n.style-btn i { font-size: 1.15rem; animation: wiggle 3.2s ease-in-out infinite; }\n@keyframes wiggle { 0%, 80%, 100% { transform: rotate(0); } 86% { transform: rotate(-16deg) scale(1.15); } 93% { transform: rotate(14deg) scale(1.15); } }\n.style-btn::after { content: \"\"; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 38%, rgba(255,255,255,.35) 50%, transparent 62%); transform: translateX(-130%); animation: shine 4.5s ease-in-out infinite; }\n@keyframes shine { 0%, 55% { transform: translateX(-130%); } 80%, 100% { transform: translateX(130%); } }\n.style-btn:hover { transform: translateY(-2px) scale(1.04); }\n.style-btn:active { transform: scale(.95); }\n\n.phase { display: flex; align-items: center; gap: 10px; padding: 6px 12px 6px 10px; border-radius: 99px; background: var(--surface); border: 1px solid var(--border); font-size: .78rem; font-weight: 700; color: var(--dim); }\n.phase i { font-size: 1.15rem; color: var(--acc-text); }\n.phase output { min-width: 3.4em; text-align: right; font-variant-numeric: tabular-nums; color: var(--text); }\ninput.ph[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 6px; border-radius: 99px; outline-offset: 6px; background: linear-gradient(90deg, #1b1f4d, #e0678c 28%, #74bffb 45%, #74bffb 62%, #ea580c 78%, #1b1f4d); }\ninput.ph[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 3px solid var(--a1); box-shadow: 0 2px 8px rgba(0,0,0,.4); cursor: grab; transition: transform .2s var(--spring); }\ninput.ph[type=range]::-webkit-slider-thumb:hover { transform: scale(1.2); }\ninput.ph[type=range]::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 3px solid var(--a1); cursor: grab; }\n.icon-btn { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; font-size: 1.2rem; background: var(--surface); border: 1px solid var(--border); color: var(--dim); transition: transform .4s var(--spring), color .2s, border-color .2s; }\n.icon-btn:hover { color: var(--text); border-color: var(--acc-text); transform: rotate(18deg) scale(1.08); }\n.icon-btn:active { transform: scale(.9); }\n\n/* ---------- hints ---------- */\n.hints { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-top: 18px; }\n.hint { font-size: .76rem; font-weight: 600; color: var(--dim); padding: 6px 12px; border-radius: 99px; background: var(--surface); border: 1px solid var(--border); display: inline-flex; align-items: center; gap: 6px; }\n.hint i { color: var(--acc-text); }\n.hint.guide { color: var(--text); text-decoration: none; border-color: color-mix(in srgb, var(--acc-text) 55%, transparent); }\n.hint.guide:hover { background: color-mix(in srgb, var(--acc-text) 16%, var(--surface)); }\nfooter.note a { color: var(--acc-text); font-weight: 700; text-decoration: none; }\nbutton.hint { cursor: pointer; transition: transform .3s var(--spring), border-color .2s, color .2s; }\nbutton.hint:hover { color: var(--text); border-color: var(--acc-text); transform: translateY(-2px); }\nbutton.hint.danger:hover { border-color: var(--danger); }\nbutton.hint.danger i { color: var(--danger); }\n\n/* ---------- card ---------- */\nmain { display: flex; flex-direction: column; gap: 22px; padding: 18px 0 150px; }\n.card { position: relative; border-radius: 28px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow), inset 0 1px 0 var(--hi); backdrop-filter: blur(14px) saturate(1.3); -webkit-backdrop-filter: blur(14px) saturate(1.3); }\n@keyframes rise { from { opacity: 0; transform: translateY(18px) scale(.985); } to { opacity: 1; transform: none; } }\n.enter > * { animation: rise .7s var(--ease) both; animation-delay: calc(var(--i, 0) * 70ms); }\n.sec-title { display: flex; align-items: center; gap: 10px; margin: 0 0 12px 4px; font-family: var(--font-display); font-weight: 700; font-size: .98rem; letter-spacing: -.01em; }\n.sec-title small { font-family: var(--font-ui); font-weight: 600; color: var(--faint); font-size: .76rem; }\n.sec-title::before { content: \"\"; width: 4px; height: 16px; border-radius: 4px; background: linear-gradient(var(--a1), var(--a2)); }\n\n/* ---------- hero con il mondo animato ---------- */\n.hero { overflow: hidden; min-height: 290px; display: flex; }\n.hero-art { position: absolute; right: 0; bottom: 0; height: 100%; aspect-ratio: 640 / 260; z-index: 0;\n  -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,.7) 20%, #000 40%); mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,.7) 20%, #000 40%); }\n.hero-art img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; transition: opacity 1.1s ease; }\n.hero-art img.show { opacity: 1; }\n/* 3.9.3 \u00b7 sui telefoni (aurora-app.js, artMode) il mondo si vede nel canvas: le immagini restano solo come sorgente,\n   grandi 1 px e trasparenti. Non display:none n\u00e9 visibility:hidden: Chrome metterebbe in pausa le animazioni dell'SVG */\n.art-cv { position: absolute; inset: 0; width: 100%; height: 100%; display: none; }\n.hero-art.cv .art-cv { display: block; }\n.hero-art.cv img, .hero-art.cv img.show { inset: auto; left: 0; top: 0; width: 1px; height: 1px; opacity: 0; transition: none; pointer-events: none; }\n.wglow { position: absolute; border-radius: 2px; background: var(--win); box-shadow: 0 0 9px 2px var(--win); opacity: 0; transition: opacity .6s ease; pointer-events: none; }\n.wglow.on { opacity: 1; }\n.fx-hero { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none; }\n.hero-body { position: relative; z-index: 2; padding: clamp(22px, 3vw, 36px); display: flex; flex-direction: column; justify-content: center; gap: 4px; }\n.hero-tag { position: absolute; z-index: 3; right: 16px; top: 14px; display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 99px; font-size: .74rem; font-weight: 700; color: #fff; background: rgba(8,10,30,.45); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,.18); cursor: pointer; transition: transform .35s var(--spring), background .2s; }\n.hero-tag:hover { transform: translateY(-2px); background: rgba(8,10,30,.62); }\n.eyebrow { margin: 0; font-size: .74rem; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--faint); }\n.greet { margin: 2px 0 0; font-family: var(--font-display); font-weight: 600; font-size: clamp(1.1rem, 2.2vw, 1.5rem); letter-spacing: -.02em; }\n.clock { font-family: var(--font-display); font-weight: 800; line-height: 1; letter-spacing: -.05em; font-variant-numeric: tabular-nums; font-size: clamp(3.6rem, 9vw, 6.6rem); margin: 4px 0 8px; background: linear-gradient(110deg, var(--text) 10%, var(--acc-text) 55%, var(--a2) 100%); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; filter: drop-shadow(0 6px 24px color-mix(in srgb, var(--a1) 35%, transparent)); }\n/* 3.9.1 \u00b7 i due punti restano fermi: il lampeggio non si vedeva in Chrome (il testo con la sfumatura ignora l'opacit\u00e0 dei figli)\n   e teneva un'animazione sempre accesa dentro l'orologio con l'ombra. Le cifre cambiano una volta al minuto (aurora-app.js) */\n.clock .colon { display: inline; }\n.hero-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }\n.chip { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px 8px 10px; border-radius: 99px; font-size: .82rem; font-weight: 600; color: var(--dim); background: color-mix(in srgb, var(--bg) 45%, transparent); border: 1px solid var(--border); backdrop-filter: blur(8px); }\n.chip i { font-size: 1.1rem; color: var(--acc-text); }\n.chip b { color: var(--text); font-weight: 700; }\n.chip.bad { color: #fff; background: #BE123C; border-color: #FDA4AF; }\n.chip.bad i { color: #fff; }\n.chip i.bolt { animation: zap 2.6s ease-in-out infinite; }\n@keyframes zap { 0%, 100% { transform: scale(1); } 8% { transform: scale(1.3) rotate(-8deg); } 16% { transform: scale(1); } }\n\n/* ---------- scene rapide (immagini o icone) ---------- */\n.scenes { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 12px; padding: 4px 2px 10px; scrollbar-width: thin; -webkit-overflow-scrolling: touch; }\n.scenes::-webkit-scrollbar { height: 6px; }\n.scenes::-webkit-scrollbar-track { background: transparent; }\n.scenes::-webkit-scrollbar-thumb { background: var(--surface-2); border-radius: 99px; }\n.scene { --s1: #fff; --s2: #fff; position: relative; overflow: hidden; display: flex; align-items: center; gap: 14px; min-height: 92px; min-width: clamp(210px, 20vw, 260px); flex: 0 0 auto; scroll-snap-align: start; padding: 12px 16px 12px 12px; border-radius: 24px; background: var(--surface); border: 1px solid var(--border); color: var(--text); text-align: left; cursor: pointer; box-shadow: inset 0 1px 0 var(--hi); transition: transform .45s var(--spring), border-color .25s, box-shadow .4s, background .4s; -webkit-tap-highlight-color: transparent; }\n.scene::after { content: \"\"; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(105deg, transparent 38%, rgba(255,255,255,.2) 50%, transparent 62%); transform: translateX(-130%); transition: transform .9s var(--ease); }\n.scene:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--s1) 60%, transparent); box-shadow: 0 20px 44px -20px var(--s1), inset 0 1px 0 var(--hi); }\n.scene:hover::after { transform: translateX(130%); }\n.scene:active { transform: scale(.95); transition-duration: .12s; }\n.scene .s-img { flex: none; width: 68px; height: 68px; border-radius: 20px; object-fit: cover; box-shadow: 0 10px 22px -8px var(--s1); transition: transform .6s var(--spring); }\n.scene .s-ico { display: none; flex: none; width: 48px; height: 48px; border-radius: 16px; place-items: center; font-size: 1.55rem; color: #fff; background: linear-gradient(135deg, var(--s1), var(--s2)); box-shadow: 0 10px 22px -8px var(--s1); }\n.scene:hover .s-img { transform: scale(1.08) rotate(-3deg); }\n.scene b { display: block; font-family: var(--font-display); font-size: .95rem; font-weight: 700; letter-spacing: -.01em; }\n.scene small { display: block; color: var(--dim); font-size: .74rem; font-weight: 500; margin-top: 2px; }\n.scene.active { background: linear-gradient(135deg, color-mix(in srgb, var(--s1) 34%, transparent), color-mix(in srgb, var(--s2) 24%, transparent)); border-color: color-mix(in srgb, var(--s1) 70%, transparent); box-shadow: 0 18px 40px -22px var(--s1), inset 0 1px 0 var(--hi); }\n.spark { position: var(--lp, fixed); width: 7px; height: 7px; border-radius: 50%; pointer-events: none; z-index: 70; }\n\n/* ---------- stanze e luci (immagini) ---------- */\n.rooms { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 14px; }\n.room { --room: #8B5CF6; padding: 18px; display: flex; flex-direction: column; gap: 14px; overflow: hidden; }\n.room.w3 { grid-column: span 3; } .room.w2 { grid-column: span 2; }\n.room-head { display: flex; align-items: center; gap: 12px; position: relative; }\n.r-ico { width: 38px; height: 38px; border-radius: 13px; display: grid; place-items: center; font-size: 1.3rem; color: #fff; background: linear-gradient(135deg, var(--room), color-mix(in srgb, var(--room) 55%, #000)); box-shadow: 0 8px 18px -8px var(--room); }\n.room-head h3 { margin: 0; font-family: var(--font-display); font-size: 1rem; font-weight: 700; letter-spacing: -.01em; }\n.room-head .count { margin-left: auto; font-size: .76rem; font-weight: 800; padding: 4px 10px; border-radius: 99px; background: color-mix(in srgb, var(--room) 18%, transparent); color: color-mix(in srgb, var(--room) 75%, var(--text)); font-variant-numeric: tabular-nums; }\n.bar { height: 4px; border-radius: 4px; background: var(--surface-2); overflow: hidden; margin-top: -4px; }\n.bar i { display: block; height: 100%; width: 0; border-radius: 4px; background: linear-gradient(90deg, var(--room), color-mix(in srgb, var(--room) 60%, #fff)); transition: width .7s var(--ease); }\n.room-body { display: grid; gap: 10px; align-content: start; }\n.w3 .room-body { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n.w2 .room-body { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n\n.orb { position: relative; overflow: hidden; aspect-ratio: 1 / 1; padding: 0; border-radius: 22px; text-align: left; cursor: pointer; background: var(--surface); border: 1px solid var(--border); color: #fff; transition: transform .45s var(--spring), border-color .45s, box-shadow .45s; -webkit-tap-highlight-color: transparent; }\n.orb .o-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .7s var(--ease); }\n.orb:hover { transform: translateY(-3px); border-color: color-mix(in srgb, var(--room) 60%, var(--border)); }\n.orb:hover .o-img { transform: scale(1.06); }\n.orb:active { transform: scale(.94); transition-duration: .1s; }\n.orb.pop { animation: pop .55s var(--spring); }\n@keyframes pop { 0% { transform: scale(1); } 35% { transform: scale(.92); } 70% { transform: scale(1.05); } 100% { transform: scale(1); } }\n.o-shade { position: absolute; inset: auto 0 0 0; height: 56%; background: linear-gradient(to top, rgba(4,6,18,.86), transparent); pointer-events: none; }\n/* livello di luminosit\u00e0: barretta in fondo al pulsante, solo per le luci regolabili accese */\n.orb .o-lvl { position: absolute; left: 0; bottom: 0; height: 4px; width: var(--lvl, 0%); background: linear-gradient(90deg, var(--room), color-mix(in srgb, var(--room) 55%, #fff)); box-shadow: 0 0 10px var(--room); opacity: 0; transition: width .5s var(--ease), opacity .3s; z-index: 3; pointer-events: none; }\n.orb.lvl .o-lvl { opacity: 1; }\n.o-ico { display: none; position: relative; width: 46px; height: 46px; border-radius: 15px; place-items: center; font-size: 1.6rem; background: var(--surface-2); color: var(--dim); transition: background .4s, color .4s; }\n.o-txt { position: absolute; left: 14px; right: 14px; bottom: 12px; display: flex; flex-direction: column; z-index: 2; }\n.o-name { font-weight: 800; font-size: .95rem; text-shadow: 0 1px 6px rgba(0,0,0,.5); }\n.o-state { font-size: .76rem; color: rgba(255,255,255,.72); margin-top: 1px; }\n.orb .sw { position: absolute; top: 12px; right: 12px; width: 40px; height: 24px; border-radius: 99px; background: rgba(8,10,30,.55); border: 1px solid rgba(255,255,255,.22); backdrop-filter: blur(6px); transition: background .35s; z-index: 2; }\n.orb .sw::after { content: \"\"; position: absolute; top: 2px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.35); transition: transform .5s var(--spring); }\n.orb[aria-pressed=\"true\"] { border-color: color-mix(in srgb, var(--room) 80%, transparent); box-shadow: 0 0 0 2px color-mix(in srgb, var(--room) 50%, transparent), 0 20px 40px -18px var(--room); }\n.orb[aria-pressed=\"true\"] .o-state { color: #fff; font-weight: 800; }\n.orb[aria-pressed=\"true\"] .sw { background: var(--room); border-color: transparent; }\n.orb[aria-pressed=\"true\"] .sw::after { transform: translateX(16px); }\n\n.sensors { display: flex; flex-wrap: wrap; gap: 6px; }\n.tsens .t-ph { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; flex: none; color: #fff; font-size: 1rem; background: color-mix(in srgb, #22C55E 40%, #0b1020); }\n.tsens[data-lvl=\"cold\"] .t-ph { background: color-mix(in srgb, #38BDF8 50%, #0b1020); }\n.tsens[data-lvl=\"warm\"] .t-ph { background: color-mix(in srgb, #F97316 55%, #0b1020); }\n.tsens .t-ph i { display: inline-block; margin: 0; font-size: 1rem; }\n.tsens b { color: var(--text); font-weight: 800; font-variant-numeric: tabular-nums; }\n.room.nolights .count, .room.nolights .bar { display: none; }\n/* 3.9.0 \u00b7 tapparelle e tende: una riga per tapparella con nome, stato, tasti su / stop / gi\u00f9 e la posizione in basso */\n.covers { grid-column: 1 / -1; display: grid; gap: 6px; }\n.cv-row { position: relative; display: flex; align-items: center; gap: 8px; padding: 6px; border-radius: 16px; background: var(--surface-2); border: 1px solid transparent; overflow: hidden; transition: border-color .3s; }\n.cv-row.is-open { border-color: color-mix(in srgb, var(--room) 45%, transparent); }\n.cv-main { flex: 1 1 auto; min-width: 0; display: flex; align-items: center; gap: 10px; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }\n.cv-ic { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; flex: none; color: #fff; font-size: 1.05rem; background: color-mix(in srgb, var(--room) 45%, #0b1020); }\n.cv-ic i { margin: 0; }\n.cv-txt { display: grid; min-width: 0; line-height: 1.25; }\n.cv-txt b { font-size: .8rem; font-weight: 800; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.cv-txt small { font-size: .75rem; font-weight: 600; color: var(--dim); font-variant-numeric: tabular-nums; }\n.cv-row.na .cv-txt small { color: var(--warn); }\n.cv-btns { display: flex; gap: 4px; flex: none; }\n.cv-b { width: 36px; height: 36px; border-radius: 12px; display: grid; place-items: center; padding: 0; border: 1px solid transparent; background: var(--surface-2); color: var(--text); font-size: 1.05rem; cursor: pointer; transition: background .2s, color .2s; }\n.cv-b:hover:not(:disabled) { background: color-mix(in srgb, var(--room) 35%, transparent); }\n.cv-b.on { background: var(--room); color: #fff; }\n.cv-b:disabled { opacity: .4; cursor: default; }\n.cv-b i { margin: 0; }\n.cv-b[hidden], .cv-bar[hidden] { display: none; }\n.cv-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: color-mix(in srgb, var(--room) 15%, transparent); }\n.cv-bar i { display: block; height: 100%; width: 0; background: var(--room); transition: width .3s; }\n@media (prefers-reduced-motion: no-preference) {\n  .cv-row[data-moving=\"up\"] .cv-ic, .cv-row[data-moving=\"down\"] .cv-ic { animation: cvMove 1.2s ease-in-out infinite; }\n}\n@keyframes cvMove { 50% { opacity: .55; } }\n.rooms.auto { display: flex; flex-wrap: wrap; }\n.rooms.auto .room { flex: var(--n, 2) 1 calc(var(--n, 2) * 170px); min-width: min(100%, 290px); }\n.rooms.auto .room-body { grid-template-columns: repeat(var(--n, 2), minmax(0, 1fr)); }\n.rooms.auto .sensors.strip { grid-column: 1 / -1; }\n.rooms { grid-auto-flow: row dense; }\n.w3 .sensors.strip, .w2 .sensors.strip { grid-column: 1 / -1; }\n.sens { display: inline-flex; align-items: center; gap: 8px; padding: 4px 12px 4px 4px; border-radius: 99px; font-size: .74rem; font-weight: 700; color: var(--dim); background: var(--surface-2); border: 1px solid transparent; transition: background .3s, color .3s, border-color .3s, transform .35s var(--spring); position: relative; }\n.sens .s-ph { position: relative; width: 32px; height: 32px; border-radius: 50%; overflow: hidden; flex: none; background: #0b1020; }\n.sens .s-ph img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform: scale(1.75); }\n.sens > i { display: none; font-size: .95rem; margin-left: 6px; }\n.sens.active { color: var(--ok); background: color-mix(in srgb, var(--ok) 15%, transparent); border-color: color-mix(in srgb, var(--ok) 45%, transparent); transform: scale(1.05); }\n.sens-cell { display: flex; flex-direction: column; gap: 8px; justify-content: center; }\n\n/* ---------- sicurezza ---------- */\n.alert { display: flex; align-items: center; gap: 14px; padding: 14px 18px; border-radius: 22px; color: #fff; font-weight: 700; background: linear-gradient(100deg, #E11D48, #F97316); box-shadow: 0 16px 40px -14px #E11D48; animation: rise .5s var(--spring) both; }\n.alert i { font-size: 1.6rem; animation: shake .7s ease-in-out infinite; }\n@keyframes shake { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-12deg); } 75% { transform: rotate(12deg); } }\n.alert span { flex: 1; }\n.alert button { border: 0; border-radius: 14px; padding: 10px 16px; font-weight: 800; cursor: pointer; background: #fff; color: #BE123C; transition: transform .3s var(--spring); }\n.alert button:hover { transform: scale(1.06); }\n.alarm { --al: var(--ok); display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: clamp(18px, 3vw, 34px); padding: clamp(20px, 3vw, 30px); overflow: hidden; transition: border-color .6s; }\n.alarm[data-state=\"armed\"] { --al: var(--warn); }\n.alarm[data-state=\"alarm\"] { --al: var(--danger); border-color: color-mix(in srgb, var(--danger) 70%, transparent); }\n.alarm::before { content: \"\"; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(90% 140% at 0% 50%, color-mix(in srgb, var(--al) 26%, transparent), transparent 62%); transition: background .6s; }\n.shield { position: relative; width: 132px; height: 132px; border-radius: 30px; overflow: hidden; box-shadow: 0 18px 40px -14px var(--al); cursor: default; }\n.shield img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.alarm-txt { position: relative; min-width: 0; }\n.alarm-txt .eyebrow { color: var(--dim); }\n.alarm-txt h2 { margin: 4px 0 6px; font-family: var(--font-display); font-weight: 800; font-size: clamp(1.5rem, 3.4vw, 2.3rem); letter-spacing: -.03em; }\n.alarm-txt p.d { margin: 0; color: var(--dim); font-size: .92rem; max-width: 46ch; }\n.seg { position: relative; display: flex; padding: 5px; border-radius: 20px; background: color-mix(in srgb, var(--bg) 40%, transparent); border: 1px solid var(--border); }\n.seg-pill { position: absolute; top: 5px; bottom: 5px; left: 5px; width: 90px; border-radius: 15px; background: linear-gradient(135deg, var(--al), color-mix(in srgb, var(--al) 55%, #000)); box-shadow: 0 8px 20px -8px var(--al); transition: transform .55s var(--spring), width .55s var(--spring), opacity .3s, background .5s; }\n.seg button { position: relative; z-index: 1; border: 0; background: transparent; padding: 14px 20px; border-radius: 15px; font-weight: 700; font-size: .88rem; color: var(--dim); cursor: pointer; transition: color .25s; white-space: nowrap; }\n.seg button[aria-pressed=\"true\"] { color: #fff; }\n.seg button:not([aria-pressed=\"true\"]):hover { color: var(--text); }\n.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }\n.grid2:has(> .panel[hidden]) { grid-template-columns: 1fr; }\n.panel { padding: 20px; }\n.panel h3 { margin: 0 0 4px; font-family: var(--font-display); font-size: 1rem; font-weight: 700; display: flex; align-items: center; gap: 8px; }\n.panel .sub { margin: 0 0 14px; color: var(--dim); font-size: .82rem; }\n.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 10px; }\n.stile { position: relative; overflow: hidden; display: flex; flex-direction: column; border: 1px solid var(--border); border-radius: 20px; padding: 0; background: var(--surface-2); color: var(--text); cursor: pointer; text-align: left; transition: transform .4s var(--spring), border-color .3s, box-shadow .3s; }\n.stile .st-img { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block; }\n.stile .st-ico { display: none; margin: 10px 0 0 10px; font-size: 1.5rem; color: var(--dim); }\n.stile .st-txt { padding: 8px 10px 10px; display: flex; flex-direction: column; }\n.stile .st-name { font-weight: 800; font-size: .8rem; }\n.stile .st-state { font-size: .7rem; color: var(--dim); font-weight: 600; }\n.stile:hover { transform: translateY(-3px); }\n.stile.active, .stile.open { border-color: color-mix(in srgb, var(--ok) 60%, transparent); box-shadow: 0 14px 30px -16px var(--ok); }\n.stile.active .st-state { color: var(--ok); }\n.stile.open { border-color: color-mix(in srgb, var(--warn) 65%, transparent); box-shadow: 0 14px 30px -16px var(--warn); }\n.stile.open .st-state { color: var(--warn); }\n/* ---------- 3.10.0 \u00b7 rilevatori di fumo, gas e monossido ---------- */\n/* l'avviso sta fuori dalle viste e sopra a finestre e salvaschermo: un allarme deve vedersi in ogni pagina */\n.smoke-alert { position: sticky; top: 66px; z-index: 110; pointer-events: none; }\n.smoke-alert .wrap { padding-top: 10px; }\n.smoke-alert .in { pointer-events: auto; display: flex; align-items: center; gap: 12px; padding: 12px 14px 12px 16px; border-radius: 22px; color: #fff; background: linear-gradient(100deg, #9F1239, #E11D48); border: 2px solid #fff; box-shadow: 0 18px 44px -12px #E11D48; animation: rise .5s var(--spring) both; }\n.sa-main { flex: 1; min-width: 0; display: flex; align-items: center; gap: 14px; padding: 0; border: 0; background: transparent; color: inherit; text-align: left; cursor: pointer; }\n.sa-main i { flex: none; font-size: 2.2rem; animation: shake .7s ease-in-out infinite; }\n.sa-main span { min-width: 0; }\n.sa-main b { display: block; font-size: 1.05rem; font-weight: 800; line-height: 1.25; overflow-wrap: anywhere; }\n.sa-main small { display: block; margin-top: 2px; font-size: .82rem; font-weight: 600; line-height: 1.35; }\n.sa-ack { flex: none; border: 0; border-radius: 14px; padding: 12px 16px; font-weight: 800; white-space: nowrap; cursor: pointer; background: #fff; color: #9F1239; }\n.smoke-panel .sub.bad { color: var(--warn); font-weight: 700; }\n.smk-tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 10px; }\n.smk-tile { position: relative; display: flex; align-items: center; gap: 12px; min-width: 0; padding: 8px 14px 8px 8px; border-radius: 20px; border: 1px solid var(--border); background: var(--surface-2); color: var(--text); text-align: left; cursor: pointer; transition: transform .4s var(--spring), background .3s, border-color .3s; }\n.smk-tile:hover { transform: translateY(-2px); }\n.smk-tile .s-ph { flex: none; width: 64px; height: 64px; border-radius: 15px; overflow: hidden; background: #0b1020; }\n.smk-tile .s-ph img { display: block; width: 100%; height: 100%; object-fit: cover; }\n.smk-tile .st-ico { display: none; width: 44px; height: 44px; place-items: center; font-size: 1.6rem; color: var(--dim); }\n.smk-tile .st-txt { min-width: 0; }\n.smk-tile .st-name { display: block; font-weight: 800; font-size: .9rem; overflow-wrap: anywhere; }\n.smk-tile .st-state { display: block; font-size: .78rem; font-weight: 600; color: var(--dim); }\n.sens .sm-st { color: var(--text); font-weight: 800; }\n.smk.na { opacity: 1; border-color: color-mix(in srgb, var(--warn) 50%, transparent); }\n.smk.na .s-ph { filter: grayscale(1); }\n.smk.na .st-state, .smk.na .sm-st { color: var(--warn); }\n.smk.smk-on { color: #fff; background: #BE123C; border-color: #FDA4AF; animation: smkPulse 1.1s ease-in-out infinite; }\n.smk.smk-on.smk-seen { animation: none; }\n.smk.smk-on .st-state, .smk.smk-on .sm-st, .smk.smk-on .st-ico { color: #fff; }\n@keyframes smkPulse { 50% { box-shadow: 0 0 0 6px rgba(225,29,72,.38); } }\n.cams { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }\n.cam { min-width: 0; }\n.cam { padding: 14px; display: flex; flex-direction: column; gap: 10px; }\n.cam h4 { margin: 2px 4px 0; font-family: var(--font-display); font-size: .92rem; font-weight: 700; }\n.feed { position: relative; overflow: hidden; border-radius: 20px; aspect-ratio: 16 / 8.5; background: repeating-linear-gradient(0deg, rgba(255,255,255,.04) 0 1px, transparent 1px 4px), radial-gradient(120% 90% at 30% 20%, color-mix(in srgb, var(--b1) 60%, #10142e), transparent 70%), linear-gradient(135deg, #141a3a, color-mix(in srgb, var(--b3) 40%, #0b0f24)); }\n.feed::before { content: \"\"; position: absolute; inset: -20% -60%; background: linear-gradient(115deg, transparent 42%, rgba(255,255,255,.14) 50%, transparent 58%); animation: sweep 6s ease-in-out infinite; }\n@keyframes sweep { 0%, 100% { transform: translateX(-40%); } 50% { transform: translateX(40%); } }\n.live { position: absolute; top: 12px; left: 12px; display: flex; align-items: center; gap: 7px; padding: 4px 10px; border-radius: 99px; background: rgba(0,0,0,.4); color: #fff; font-size: .66rem; font-weight: 800; letter-spacing: .08em; }\n.live::before { content: \"\"; width: 7px; height: 7px; border-radius: 50%; background: #FF4D6A; animation: ping2 1.4s ease-in-out infinite; }\n.stamp { position: absolute; right: 12px; bottom: 10px; color: rgba(255,255,255,.8); font-size: .7rem; font-weight: 700; font-variant-numeric: tabular-nums; text-shadow: 0 1px 4px rgba(0,0,0,.6); }\n\n/* ---------- telecamere: faretto e sirena ---------- */\n.cam-actions { display: flex; align-items: center; gap: 8px; margin-top: 6px; }\n.cam-act-btn { flex: 1; min-width: 0; display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 12px; border-radius: 14px; font-size: .78rem; font-weight: 700; border: 1px solid var(--border); background: var(--surface-2); color: var(--dim); cursor: pointer; transition: all .25s var(--spring); }\n.cam-act-btn:hover { color: var(--text); border-color: var(--acc-text); transform: translateY(-1px); }\n.cam-act-btn.active { background: color-mix(in srgb, var(--warn) 22%, var(--surface-2)); border-color: var(--warn); color: var(--warn); }\n.cam-act-btn.siren-btn.active { background: color-mix(in srgb, var(--danger) 25%, var(--surface-2)); border-color: var(--danger); color: #fff; animation: shake .7s ease-in-out infinite; }\n\n/* ---------- modalit\u00e0 icone MDI (senza foto) ---------- */\n:host([data-btn=\"icon\"]) .scene .s-img, :host([data-btn=\"icon\"]) .orb .o-img, :host([data-btn=\"icon\"]) .o-shade,\n.orb.icon-only .o-img, .orb.icon-only .o-shade { display: none !important; }\n:host([data-btn=\"icon\"]) .scene .s-ico, :host([data-btn=\"icon\"]) .orb .o-ico,\n.orb.icon-only .o-ico { display: grid !important; }\n:host([data-btn=\"icon\"]) .orb, .orb.icon-only {\n  display: flex !important; flex-direction: column !important; justify-content: space-between !important;\n  padding: 16px !important; aspect-ratio: 1 / 1 !important;\n  background: radial-gradient(120% 120% at 50% 20%, color-mix(in srgb, var(--room) 14%, var(--surface)), var(--surface)) !important;\n}\n:host([data-btn=\"icon\"]) .orb .o-ico, .orb.icon-only .o-ico {\n  width: 52px; height: 52px; border-radius: 18px; font-size: 2rem;\n  background: var(--surface-2); color: var(--dim);\n  transition: all .4s var(--spring);\n}\n:host([data-btn=\"icon\"]) .orb[aria-pressed=\"true\"] .o-ico, .orb.icon-only[aria-pressed=\"true\"] .o-ico {\n  background: linear-gradient(135deg, var(--room), color-mix(in srgb, var(--room) 60%, #000));\n  color: #fff;\n  box-shadow: 0 0 24px -2px var(--room), 0 10px 20px -6px var(--room);\n  transform: scale(1.06);\n}\n:host([data-btn=\"icon\"]) .orb .o-txt, .orb.icon-only .o-txt { position: static !important; }\n:host([data-btn=\"icon\"]) .orb .o-name, .orb.icon-only .o-name { text-shadow: none !important; }\n:host([data-btn=\"icon\"]) .orb .o-state, .orb.icon-only .o-state { color: var(--dim) !important; }\n:host([data-btn=\"icon\"]) .orb[aria-pressed=\"true\"] .o-state, .orb.icon-only[aria-pressed=\"true\"] .o-state { color: color-mix(in srgb, var(--room) 70%, var(--text)) !important; }\n\n/* ---------- modalit\u00e0 compatta (solo icone) ---------- */\n:host([data-btn=\"compact\"]) .scene .s-img, :host([data-btn=\"compact\"]) .orb .o-img, :host([data-btn=\"compact\"]) .o-shade, :host([data-btn=\"compact\"]) .sens .s-ph, :host([data-btn=\"compact\"]) .stile .st-img { display: none; }\n:host([data-btn=\"compact\"]) .scene .s-ico, :host([data-btn=\"compact\"]) .o-ico, :host([data-btn=\"compact\"]) .stile .st-ico { display: grid; }\n:host([data-btn=\"compact\"]) .sens > i { display: inline-block; }\n:host([data-btn=\"compact\"]) .smk-tile .s-ph { display: none; }\n:host([data-btn=\"compact\"]) .smk-tile .st-ico { display: grid; }\n:host([data-btn=\"compact\"]) .sens { padding: 6px 12px; }\n:host([data-btn=\"compact\"]) .orb { aspect-ratio: auto; min-height: 112px; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; color: var(--text); }\n:host([data-btn=\"compact\"]) .o-txt { position: static; }\n:host([data-btn=\"compact\"]) .o-name { text-shadow: none; }\n:host([data-btn=\"compact\"]) .o-state { color: var(--dim); }\n:host([data-btn=\"compact\"]) .orb[aria-pressed=\"true\"] { background: linear-gradient(160deg, color-mix(in srgb, var(--room) 26%, transparent), color-mix(in srgb, var(--room) 6%, transparent)); }\n:host([data-btn=\"compact\"]) .orb[aria-pressed=\"true\"] .o-ico { background: var(--room); color: #fff; }\n:host([data-btn=\"compact\"]) .orb[aria-pressed=\"true\"] .o-state { color: color-mix(in srgb, var(--room) 70%, var(--text)); }\n\n/* ---------- dock ---------- */\n.dock { position: var(--lp, fixed); left: 50%; bottom: max(18px, env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 35; display: flex; align-items: flex-end; gap: 6px; padding: 8px; border-radius: 28px; background: color-mix(in srgb, var(--surface-solid) 62%, transparent); border: 1px solid var(--border); backdrop-filter: blur(22px) saturate(1.6); -webkit-backdrop-filter: blur(22px) saturate(1.6); box-shadow: 0 24px 60px -16px rgba(0,0,0,.6), inset 0 1px 0 var(--hi); }\n.dock button { position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; min-width: 70px; padding: 10px 10px 8px; border: 0; border-radius: 20px; background: transparent; color: var(--dim); cursor: pointer; transform-origin: bottom center; transition: transform .4s var(--spring), color .2s, background .3s; -webkit-tap-highlight-color: transparent; }\n.dock button i { font-size: 1.6rem; line-height: 1; }\n.dock button span { font-size: .68rem; font-weight: 700; letter-spacing: .02em; white-space: nowrap; }\n.dock button:hover { transform: translateY(-8px) scale(1.18); color: var(--text); }\n.dock button:hover + button, .dock button:has(+ button:hover) { transform: translateY(-3px) scale(1.07); }\n.dock button:active { transform: translateY(-2px) scale(.95); transition-duration: .1s; }\n.dock button[aria-current=\"page\"] { color: #fff; background: linear-gradient(135deg, var(--a1), var(--a2)); box-shadow: 0 10px 24px -8px var(--a1); }\n.dock .sep { width: 1px; align-self: stretch; margin: 8px 4px; background: var(--border); }\n.toast { position: var(--lp, fixed); left: 50%; bottom: 128px; z-index: 80; transform: translate(-50%, 24px) scale(.96); opacity: 0; pointer-events: none; display: flex; align-items: center; gap: 10px; padding: 12px 18px; border-radius: 99px; font-weight: 700; font-size: .88rem; background: var(--surface-solid); border: 1px solid var(--border); box-shadow: 0 18px 40px -12px rgba(0,0,0,.55); transition: transform .5s var(--spring), opacity .3s; max-width: calc(100vw - 28px); }\n.toast.show { transform: translate(-50%, 0) scale(1); opacity: 1; }\n.toast i { font-size: 1.25rem; color: var(--ok); }\nfooter.note { text-align: center; color: var(--faint); font-size: .78rem; padding: 6px 0 0; }\n\n/* ---------- pannello Stile ---------- */\n.scrim { position: var(--lp, fixed); inset: 0; z-index: 50; background: rgba(4,6,18,.5); backdrop-filter: blur(3px); opacity: 0; pointer-events: none; transition: opacity .4s ease; }\n.scrim.open { opacity: 1; pointer-events: auto; }\n.drawer { position: var(--lp, fixed); top: 0; right: 0; bottom: 0; z-index: 55; width: min(430px, 100vw); display: flex; flex-direction: column; background: color-mix(in srgb, var(--surface-solid) 86%, transparent); backdrop-filter: blur(26px) saturate(1.5); -webkit-backdrop-filter: blur(26px) saturate(1.5); border-left: 1px solid var(--border); box-shadow: -30px 0 80px -30px rgba(0,0,0,.6); transform: translateX(104%); transition: transform .6s var(--ease); }\n.drawer.open { transform: none; }\n.dr-head { display: flex; align-items: center; gap: 12px; padding: 18px 20px 12px; }\n.dr-head h2 { margin: 0; font-family: var(--font-display); font-size: 1.15rem; font-weight: 800; letter-spacing: -.02em; flex: 1; }\n.dr-body { flex: 1; overflow-y: auto; padding: 4px 20px 26px; display: flex; flex-direction: column; gap: 22px; }\n.dr-sec h3 { margin: 0 0 10px; font-family: var(--font-display); font-size: .85rem; letter-spacing: .02em; display: flex; align-items: center; gap: 8px; }\n.dr-sec h3 small { font-family: var(--font-ui); font-weight: 600; color: var(--faint); }\n.worlds { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n.wcard { position: relative; overflow: hidden; padding: 0; border: 2px solid transparent; border-radius: 18px; background: var(--surface-2); cursor: pointer; text-align: left; transition: transform .4s var(--spring), border-color .3s, box-shadow .3s; }\n.wcard img { display: block; width: 100%; aspect-ratio: 640 / 260; object-fit: cover; }\n.wcard span { position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 10px 8px; font-weight: 800; font-size: .8rem; color: #fff; background: linear-gradient(to top, rgba(4,6,18,.8), transparent); display: flex; align-items: center; gap: 6px; }\n.wcard:hover { transform: translateY(-3px) scale(1.02); }\n.wcard.sel { border-color: var(--acc-text); box-shadow: 0 12px 30px -12px var(--a1); }\n.wcard.sel::after { content: \"\\2713\"; font-weight: 900; position: absolute; top: 8px; right: 8px; width: 24px; height: 24px; display: grid; place-items: center; border-radius: 50%; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; font-size: 1rem; }\n.fxgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.fxchip { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 6px 10px; border: 1px solid var(--border); border-radius: 16px; background: var(--surface-2); color: var(--dim); font-size: .72rem; font-weight: 700; cursor: pointer; text-align: center; transition: transform .35s var(--spring), border-color .25s, background .25s, color .25s; }\n.fxchip i { font-size: 1.5rem; }\n.fxchip:hover { transform: translateY(-2px); color: var(--text); }\n.fxchip.sel { color: #fff; background: linear-gradient(135deg, var(--a1), var(--a2)); border-color: transparent; box-shadow: 0 10px 22px -10px var(--a1); }\n.row { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 16px; background: var(--surface-2); font-size: .84rem; font-weight: 700; }\n.row small { display: block; font-weight: 500; color: var(--dim); font-size: .72rem; }\n.row .grow { flex: 1; }\n.toggle { position: relative; width: 44px; height: 26px; border-radius: 99px; border: 0; background: rgba(120,130,170,.35); cursor: pointer; flex: none; transition: background .3s; }\n.toggle::after { content: \"\"; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.35); transition: transform .45s var(--spring); }\n.toggle[aria-pressed=\"true\"] { background: linear-gradient(135deg, var(--a1), var(--a2)); }\n.toggle[aria-pressed=\"true\"]::after { transform: translateX(18px); }\n.segm { display: flex; padding: 4px; border-radius: 14px; background: var(--surface-2); gap: 2px; }\n.segm button { flex: 1; border: 0; background: transparent; padding: 9px 10px; border-radius: 11px; font-weight: 700; font-size: .8rem; color: var(--dim); cursor: pointer; transition: background .3s, color .3s; }\n.segm button[aria-pressed=\"true\"] { color: #fff; background: linear-gradient(135deg, var(--a1), var(--a2)); }\n.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; border-radius: 14px; padding: 12px 16px; font-weight: 800; font-size: .86rem; cursor: pointer; color: #fff; background: linear-gradient(135deg, var(--a1), var(--a2)); transition: transform .35s var(--spring); }\n.btn:hover { transform: translateY(-2px); } .btn:active { transform: scale(.96); }\n.btn.ghost { color: var(--text); background: var(--surface-2); border: 1px solid var(--border); }\n.btn.wide { width: 100%; }\n\n/* ---------- modalit\u00e0 modifica + editor immagini ---------- */\n.edit-banner { position: sticky; top: 66px; z-index: 29; }\n.edit-banner .wrap { padding-top: 10px; }\n.edit-banner .in { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 18px; font-weight: 700; font-size: .86rem; color: #fff; background: linear-gradient(100deg, var(--a1), var(--a2)); box-shadow: 0 14px 30px -14px var(--a1); animation: rise .5s var(--spring) both; }\n.edit-banner .in i { font-size: 1.3rem; }\n.edit-banner .in span { flex: 1; }\n.edit-banner .in button { border: 0; border-radius: 12px; padding: 8px 14px; font-weight: 800; cursor: pointer; background: #fff; color: #1b1740; }\n.edit-badge { display: none; position: absolute; top: 8px; left: 8px; width: 28px; height: 28px; border-radius: 50%; place-items: center; font-size: .95rem; color: #fff; z-index: 6; background: linear-gradient(135deg, var(--a1), var(--a2)); box-shadow: 0 6px 14px -4px var(--a1); animation: pulse-b 1.6s ease-in-out infinite; pointer-events: none; }\n@keyframes pulse-b { 50% { transform: scale(1.14); } }\n:host([data-edit=\"1\"]) [data-img] { outline: 2px dashed color-mix(in srgb, var(--acc-text) 80%, transparent); outline-offset: 2px; cursor: copy !important; }\n:host([data-edit=\"1\"]) .edit-badge { display: grid; }\n:host([data-edit=\"1\"]) .sens .edit-badge { top: -6px; left: -6px; width: 20px; height: 20px; font-size: .7rem; }\n:host([data-edit=\"1\"]) .shield { cursor: copy; }\n.modal { position: var(--lp, fixed); inset: 0; z-index: 90; display: grid; place-items: center; padding: 16px; background: rgba(4,6,18,.6); backdrop-filter: blur(6px); opacity: 0; pointer-events: none; transition: opacity .35s; }\n.modal.open { opacity: 1; pointer-events: auto; }\n.mcard { width: min(820px, 100%); max-height: calc(100vh - 32px); overflow: auto; border-radius: 28px; background: color-mix(in srgb, var(--surface-solid) 94%, transparent); border: 1px solid var(--border); box-shadow: 0 40px 100px -30px rgba(0,0,0,.7); padding: 22px; display: flex; flex-direction: column; gap: 18px; transform: translateY(24px) scale(.97); transition: transform .5s var(--spring); }\n.modal.open .mcard { transform: none; }\n.mhead { display: flex; align-items: center; gap: 12px; }\n.mhead h2 { margin: 0; font-family: var(--font-display); font-size: 1.1rem; font-weight: 800; flex: 1; letter-spacing: -.02em; }\n.mhead small { display: block; font-family: var(--font-ui); font-weight: 600; color: var(--dim); font-size: .78rem; margin-top: 2px; }\n.slots { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }\n.slots.one { grid-template-columns: minmax(0, 260px); justify-content: center; }\n.slot { display: flex; flex-direction: column; gap: 8px; }\n.slot h4 { margin: 0; font-size: .78rem; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); font-weight: 800; }\n.drop { position: relative; aspect-ratio: 1 / 1; max-height: 230px; width: 100%; border-radius: 22px; overflow: hidden; border: 2px dashed var(--border); background: var(--surface-2); display: grid; place-items: center; cursor: pointer; transition: border-color .25s, transform .3s var(--spring); }\n.drop:hover, .drop.over { border-color: var(--acc-text); transform: scale(1.02); }\n.drop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\n.drop .hintt { position: absolute; left: 0; right: 0; bottom: 0; padding: 22px 10px 10px; text-align: center; font-size: .74rem; font-weight: 700; color: #fff; background: linear-gradient(to top, rgba(4,6,18,.82), transparent); }\n.drop input { display: none; }\n.libtabs { display: flex; gap: 6px; flex-wrap: wrap; }\n.libtabs button { border: 1px solid var(--border); background: var(--surface-2); color: var(--dim); border-radius: 99px; padding: 6px 14px; font-weight: 700; font-size: .78rem; cursor: pointer; }\n.libtabs button[aria-pressed=\"true\"] { color: #fff; background: linear-gradient(135deg, var(--a1), var(--a2)); border-color: transparent; }\n.lib { display: grid; grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 8px; }\n.lib button { padding: 0; border: 2px solid transparent; border-radius: 16px; overflow: hidden; background: var(--surface-2); cursor: pointer; transition: transform .3s var(--spring), border-color .25s; position: relative; }\n.lib button:hover { transform: scale(1.06); border-color: var(--acc-text); }\n.lib img { display: block; width: 100%; aspect-ratio: 1 / 1; object-fit: cover; }\n.lib span { position: absolute; left: 0; right: 0; bottom: 0; padding: 12px 4px 4px; font-size: .62rem; font-weight: 800; color: #fff; text-align: center; background: linear-gradient(to top, rgba(4,6,18,.8), transparent); }\n.mfoot { display: flex; gap: 10px; justify-content: space-between; flex-wrap: wrap; }\n.note-sm { font-size: .76rem; color: var(--dim); margin: 0; }\n\n/* ---------- dati reali (Home Assistant) ---------- */\n:host([data-live]) [data-demo] { display: none !important; }\n.sens.na, .stile.na, .orb.na { opacity: .5; }\n.sens.na .s-ph, .stile.na .st-img { filter: grayscale(1); }\n.drow { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 16px; background: var(--surface-2); }\n.drow i { font-size: 1.3rem; color: var(--acc-text); }\n.drow output { min-width: 3.2em; text-align: right; font-weight: 800; font-variant-numeric: tabular-nums; font-size: .86rem; }\n.code-in { width: 100%; padding: 14px 16px; border-radius: 16px; border: 1px solid var(--border); background: var(--surface-2); color: var(--text); font: inherit; font-size: 1.4rem; letter-spacing: .4em; text-align: center; }\n.cam .feed-live { border-radius: 20px; overflow: hidden; background: #0b0f24; min-height: 120px; }\n.cam .feed-live > * { display: block; }\n.cam .feed-live ha-card { border-radius: 0; box-shadow: none; }\n.cam-na { display: grid; place-items: center; align-content: center; gap: 8px; aspect-ratio: 16 / 8.5; color: var(--dim); font-weight: 700; font-size: .82rem; text-align: center; cursor: pointer; background: linear-gradient(135deg, color-mix(in srgb, var(--b1) 22%, #0b0f24), #0b0f24); }\n.cam-na i { font-size: 2.2rem; color: var(--acc-text); }\n\n/* ---------- indicatore \"in tempo reale\" ---------- */\n.livedot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-left: 8px; vertical-align: middle; background: #34D399; box-shadow: 0 0 0 0 rgba(52,211,153,.7); animation: livep 1.8s ease-out infinite; flex: none; }\n.eyebrow .livedot { margin: 0 8px 0 0; }\n@keyframes livep { 0% { box-shadow: 0 0 0 0 rgba(52,211,153,.7); } 70%, 100% { box-shadow: 0 0 0 9px rgba(52,211,153,0); } }\n.pdelta { font-size: .68rem; font-weight: 800; margin-left: 2px; opacity: 0; transition: opacity .5s; font-variant-numeric: tabular-nums; }\n.pdelta.up { color: #FB923C; opacity: 1; } .pdelta.dn { color: #34D399; opacity: 1; }\n#power-val, #en-num { font-variant-numeric: tabular-nums; }\n#en-age { font-weight: 700; letter-spacing: 0; text-transform: none; color: var(--faint); }\n\n/* ---------- energia ---------- */\n.en-top { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 14px; }\n.en-hero { --lc: #34D399; display: flex; align-items: center; gap: 18px; padding: 22px; overflow: hidden; }\n.en-hero[data-lvl=\"mid\"] { --lc: #FBBF24; } .en-hero[data-lvl=\"high\"] { --lc: #FB923C; } .en-hero[data-lvl=\"crit\"] { --lc: #F43F5E; } .en-hero.na { opacity: .6; }\n.en-hero::before { content: \"\"; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(70% 120% at 0% 50%, color-mix(in srgb, var(--lc) 22%, transparent), transparent 62%); transition: background .8s; }\n.en-gauge { position: relative; flex: none; width: 210px; height: 190px; }\n.gsvg { width: 100%; height: 100%; display: block; overflow: visible; }\n.g-track { fill: none; stroke: var(--surface-2); stroke-width: 15; stroke-linecap: round; }\n.g-val { fill: none; stroke: url(#engrad); stroke-width: 15; stroke-linecap: round; transition: stroke-dasharray 1s var(--ease); }\n.g-glow { opacity: .55; }\n.g-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; padding-bottom: 6px; pointer-events: none; }\n.g-num { font-family: var(--font-display); font-weight: 800; font-size: 2.9rem; letter-spacing: -.05em; line-height: 1; font-variant-numeric: tabular-nums; }\n.g-unit { font-weight: 800; font-size: .95rem; color: var(--dim); margin-top: 2px; letter-spacing: .06em; }\n.en-side { position: relative; min-width: 0; display: flex; flex-direction: column; gap: 4px; }\n.en-side h3 { margin: 2px 0 2px; font-family: var(--font-display); font-weight: 800; font-size: clamp(1.25rem, 2.4vw, 1.7rem); letter-spacing: -.03em; color: var(--lc); }\n.en-side p.d { margin: 0; color: var(--dim); font-size: .88rem; }\n.en-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }\n.echip { display: inline-flex; align-items: center; gap: 6px; padding: 6px 11px; border-radius: 99px; font-size: .74rem; font-weight: 700; color: var(--dim); background: var(--surface-2); }\n.echip b { color: var(--text); font-weight: 800; font-variant-numeric: tabular-nums; }\n.echip i { font-size: 1rem; color: var(--acc-text); }\n.en-chart { padding: 18px 20px 16px; display: flex; flex-direction: column; gap: 8px; }\n.en-chart-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }\n.en-chart-head h3 { margin: 0; font-family: var(--font-display); font-size: 1rem; font-weight: 700; }\n.en-chart-head h3 small { font-family: var(--font-ui); font-weight: 600; color: var(--faint); font-size: .76rem; margin-left: 6px; }\n.rchips { display: inline-flex; padding: 3px; border-radius: 12px; background: var(--surface-2); gap: 2px; }\n.rchips button { border: 0; background: transparent; color: var(--dim); padding: 6px 12px; border-radius: 9px; font-weight: 700; font-size: .76rem; cursor: pointer; transition: background .25s, color .25s; }\n.rchips button[aria-pressed=\"true\"] { color: #fff; background: linear-gradient(135deg, var(--a1), var(--a2)); }\n.en-plot { position: relative; height: 170px; }\n.en-plot svg { width: 100%; height: 100%; display: block; overflow: visible; }\n.en-plot .area { fill: url(#enarea); } .en-plot .line { fill: none; stroke: var(--acc-text); stroke-width: 2.4; vector-effect: non-scaling-stroke; stroke-linejoin: round; }\n.en-plot .base { stroke: var(--faint); stroke-width: 1; stroke-dasharray: 4 5; vector-effect: non-scaling-stroke; opacity: .7; }\n.en-plot .grid { stroke: var(--border); stroke-width: 1; vector-effect: non-scaling-stroke; }\n.en-plot .cursor { stroke: var(--text); stroke-width: 1; opacity: .55; vector-effect: non-scaling-stroke; }\n.en-tip { position: absolute; top: 4px; transform: translateX(-50%); padding: 5px 9px; border-radius: 10px; font-size: .72rem; font-weight: 800; white-space: nowrap; pointer-events: none; background: var(--surface-solid); border: 1px solid var(--border); box-shadow: 0 8px 20px -8px rgba(0,0,0,.5); }\n.en-empty { position: absolute; inset: 0; display: grid; place-items: center; color: var(--faint); font-weight: 700; font-size: .84rem; }\n.en-axis { display: flex; justify-content: space-between; font-size: .68rem; color: var(--faint); font-weight: 700; font-variant-numeric: tabular-nums; }\n.en-stats { display: flex; flex-wrap: wrap; gap: 6px; }\n.kpis { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }\n.kpi { padding: 16px 16px 14px; display: flex; flex-direction: column; gap: 4px; position: relative; overflow: hidden; }\n.kpi .k-l { display: flex; align-items: center; gap: 7px; font-size: .72rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); }\n.kpi .k-l i { color: var(--acc-text); font-size: 1.05rem; }\n.kpi .k-v { font-family: var(--font-display); font-weight: 800; font-size: 1.7rem; letter-spacing: -.04em; font-variant-numeric: tabular-nums; line-height: 1.1; }\n.kpi .k-v small { font-family: var(--font-ui); font-size: .8rem; font-weight: 700; color: var(--dim); letter-spacing: 0; margin-left: 3px; }\n.kpi .k-c { font-weight: 800; font-size: .9rem; color: var(--acc-text); font-variant-numeric: tabular-nums; }\n.kpi .k-s { font-size: .72rem; color: var(--dim); font-weight: 600; }\n.kpi.na { opacity: .55; }\n.en-days { padding: 18px 20px 16px; }\n.days { display: grid; grid-template-columns: repeat(14, minmax(0, 1fr)); gap: 6px; align-items: end; height: 150px; margin-top: 10px; }\n/* la barra si misura sullo spazio che resta tolte le scritte: misurata su tutta la colonna, i giorni pi\u00f9 alti finivano tutti uguali */\n.day { --scritte: calc(1.8rem + 12px); display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 6px; height: 100%; min-width: 0; }\n.day .bar2 { flex: none; height: calc((100% - var(--scritte)) * var(--h)); width: 100%; max-width: 34px; min-height: 3px; border-radius: 8px 8px 4px 4px; background: linear-gradient(to top, var(--a1), var(--a2)); opacity: .8; transition: height .9s var(--ease); position: relative; }\n.day.today .bar2 { opacity: 1; box-shadow: 0 0 18px -2px var(--a1); }\n.day .d-v, .day .d-l { flex: none; line-height: .9rem; }\n.day .d-v { font-size: .66rem; font-weight: 800; font-variant-numeric: tabular-nums; color: var(--dim); }\n.day .d-l { font-size: .64rem; font-weight: 700; color: var(--faint); }\n.share { display: flex; height: 14px; border-radius: 99px; overflow: hidden; background: var(--surface-2); margin: 0 2px 8px; }\n.share i { display: block; height: 100%; transition: width .9s var(--ease); }\n.share-legend { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 0 2px 12px; font-size: .74rem; font-weight: 700; color: var(--dim); }\n.share-legend span::before { content: \"\"; display: inline-block; width: 9px; height: 9px; border-radius: 3px; background: var(--c); margin-right: 6px; }\n.apps { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }\n.app { --c: #8B5CF6; position: relative; display: flex; flex-direction: column; gap: 3px; padding: 14px; border-radius: 22px; background: var(--surface); border: 1px solid var(--border); box-shadow: inset 0 1px 0 var(--hi); transition: border-color .4s, box-shadow .4s, transform .4s var(--spring); cursor: pointer; text-align: left; color: var(--text); }\n.app:hover { transform: translateY(-3px); }\n.app .a-ico { position: relative; width: 48px; height: 48px; border-radius: 16px; display: grid; place-items: center; font-size: 1.6rem; color: var(--dim); background: var(--surface-2); margin-bottom: 6px; transition: background .4s, color .4s; }\n.app .a-name { font-weight: 800; font-size: .88rem; }\n.app .a-w { font-family: var(--font-display); font-weight: 800; font-size: 1.3rem; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }\n.app .a-e { font-size: .72rem; color: var(--dim); font-weight: 600; }\n\n/* ---------- tariffa (\u20ac/kWh) ---------- */\n.price-bar { display: flex; align-items: center; gap: 14px; padding: 14px 18px; width: 100%; text-align: left; color: var(--text); font: inherit; cursor: pointer; transition: transform .35s var(--spring), border-color .25s; }\n.price-bar:hover { transform: translateY(-2px); border-color: var(--acc-text); }\n.price-bar .pb-ico { width: 46px; height: 46px; border-radius: 15px; display: grid; place-items: center; font-size: 1.55rem; color: #fff; flex: none; background: linear-gradient(135deg, var(--a1), var(--a2)); }\n.price-bar.unset .pb-ico { background: linear-gradient(135deg, #F59E0B, #F43F5E); }\n.price-bar .pb-txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.price-bar .pb-txt b { font-family: var(--font-display); font-weight: 800; font-size: 1.04rem; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }\n.price-bar .pb-txt small { color: var(--dim); font-size: .76rem; font-weight: 600; line-height: 1.3; }\n.price-bar .pb-cta { display: inline-flex; align-items: center; gap: 6px; padding: 9px 15px; border-radius: 99px; font-weight: 800; font-size: .8rem; flex: none; background: var(--surface-2); color: var(--acc-text); }\n.kpis { cursor: pointer; }\n.echip.cost { cursor: pointer; }\n.pr-field { display: flex; align-items: center; gap: 8px; }\n.pr-field .icon-btn { flex: none; }\n.pr-box { flex: 1; min-width: 0; display: flex; align-items: baseline; justify-content: center; gap: 6px; padding: 10px 12px; border-radius: 18px; border: 1px solid var(--border); background: var(--surface-2); }\n.pr-box:focus-within { border-color: var(--acc-text); }\n.pr-box input { width: 4.6em; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--text); font-family: var(--font-display); font-weight: 800; font-size: 1.9rem; letter-spacing: -.04em; text-align: right; font-variant-numeric: tabular-nums; -moz-appearance: textfield; }\n.pr-box input::-webkit-outer-spin-button, .pr-box input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }\n.pr-box span { font-weight: 800; color: var(--dim); font-size: .8rem; white-space: nowrap; }\n.pr-pre { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }\n.pr-pre button, .linkb { border: 1px solid var(--border); background: var(--surface-2); color: var(--dim); border-radius: 99px; padding: 6px 13px; font: inherit; font-weight: 800; font-size: .78rem; cursor: pointer; font-variant-numeric: tabular-nums; transition: transform .3s var(--spring), color .2s, border-color .2s; }\n.pr-pre button:hover, .linkb:hover { color: var(--text); border-color: var(--acc-text); transform: translateY(-2px); }\n.pr-pre button[aria-pressed=\"true\"] { color: #fff; border-color: transparent; background: linear-gradient(135deg, var(--a1), var(--a2)); }\n.linkb { padding: 4px 11px; font-size: .74rem; margin-left: 6px; color: var(--acc-text); }\n.pr-hint { margin: 0; padding: 10px 14px; border-radius: 14px; font-size: .8rem; font-weight: 600; color: var(--dim); background: var(--surface-2); }\n.pr-hint b { color: var(--text); }\n.pr-calc { border-radius: 16px; background: var(--surface-2); padding: 12px 14px; }\n.pr-calc summary { cursor: pointer; font-weight: 800; font-size: .84rem; display: flex; align-items: center; gap: 8px; list-style: none; }\n.pr-calc summary::-webkit-details-marker { display: none; }\n.pr-calc summary i { color: var(--acc-text); font-size: 1.2rem; }\n.pr-calc-in { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; }\n.pr-calc-in label { display: flex; flex-direction: column; gap: 5px; font-size: .72rem; font-weight: 700; color: var(--dim); }\n.pr-calc-in label span { display: flex; align-items: center; gap: 6px; padding: 8px 10px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface); color: var(--dim); font-weight: 800; }\n.pr-calc-in input { width: 100%; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--text); font: inherit; font-weight: 800; font-size: 1rem; font-variant-numeric: tabular-nums; }\n.pr-calc-out { margin: 10px 0 4px; font-size: .86rem; font-weight: 700; color: var(--dim); min-height: 1.2em; }\n.pr-calc-out b { color: var(--text); font-size: 1rem; }\n/* ---- 3.10.0 \u00b7 tariffa a fasce o da un sensore ---- */\n.pr-one { display: contents; }\n.pr-more { align-self: center; justify-self: center; display: inline-flex; align-items: center; gap: 7px; margin: 0; padding: 8px 14px; font-size: .8rem; }\n.pr-mode { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }\n.pr-mode button, .pr-e { border: 1px solid var(--border); background: var(--surface-2); color: var(--text); border-radius: 16px; padding: 10px 14px; text-align: left; font: inherit; cursor: pointer; transition: border-color .25s; }\n.pr-mode button b, .pr-e b { display: block; font-weight: 800; font-size: .86rem; }\n.pr-mode button small, .pr-e small { display: block; color: var(--dim); font-weight: 600; font-size: .76rem; overflow-wrap: anywhere; }\n.pr-mode button:hover, .pr-e:hover { border-color: var(--acc-text); }\n.pr-mode button[aria-pressed=\"true\"], .pr-e[aria-pressed=\"true\"] { border-color: var(--acc-text); box-shadow: inset 0 0 0 1px var(--acc-text); }\n.pr-bands { display: grid; gap: 8px; }\n.pr-b { display: flex; align-items: center; gap: 12px; padding: 9px 14px; border-radius: 16px; border: 1px solid var(--border); background: var(--surface-2); }\n.pr-b:focus-within { border-color: var(--acc-text); }\n.pr-bi { flex: none; font-weight: 800; color: var(--dim); font-size: .78rem; white-space: nowrap; }\n.pr-bi input { width: 3.9em; min-width: 0; margin-right: 3px; border: 0; outline: 0; padding: 0; background: transparent; color: var(--text); font-family: var(--font-display); font-weight: 800; font-size: 1.3rem; letter-spacing: -.03em; text-align: right; font-variant-numeric: tabular-nums; -moz-appearance: textfield; }\n.pr-bi input::placeholder { color: var(--dim); opacity: .6; }\n.pr-bi input::-webkit-outer-spin-button, .pr-bi input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }\n.pr-ents { display: grid; gap: 8px; max-height: 300px; overflow: auto; }\n.pr-e { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; }\n.pr-e span { min-width: 0; } .pr-e em { flex: none; font-style: normal; font-weight: 800; font-size: .82rem; font-variant-numeric: tabular-nums; }\n.tb-n { position: relative; flex: 1; min-width: 0; padding-left: 15px; display: flex; flex-direction: column; gap: 1px; }\n.tb-n::before { content: \"\"; position: absolute; left: 0; top: 2px; bottom: 2px; width: 5px; border-radius: 99px; background: var(--c); }\n.tb-n b { font-weight: 800; font-size: 1rem; }\n.tb-n small { color: var(--dim); font-weight: 600; font-size: .76rem; line-height: 1.3; }\n.nw { white-space: nowrap; }\n.tb-n em { font-style: normal; font-weight: 800; font-size: .75rem; color: var(--acc-text); margin-left: 4px; }\n.tb-bar { display: flex; gap: 2px; height: 14px; border-radius: 99px; overflow: hidden; margin: 14px 0 12px; background: var(--surface-2); }\n.tb-bar i { display: block; flex: 0 1 0; min-width: 2px; background: var(--c); }\n.tb-rows { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px; }\n.tb-row { display: flex; align-items: center; gap: 12px; padding: 11px 14px; border-radius: 16px; border: 1px solid var(--border); background: var(--surface-2); }\n.tb-row.now { border-color: var(--acc-text); }\n.tb-v { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 1px; font-variant-numeric: tabular-nums; }\n.tb-v b { font-family: var(--font-display); font-weight: 800; font-size: 1.25rem; letter-spacing: -.03em; line-height: 1.15; }\n.tb-v b small { font-family: var(--font-ui); font-size: .78rem; font-weight: 700; color: var(--dim); letter-spacing: 0; margin-left: 3px; }\n.tb-v span { color: var(--dim); font-weight: 700; font-size: .8rem; }\n.day .bar2.tb { background: none; display: flex; flex-direction: column; gap: 2px; overflow: hidden; opacity: 1; box-shadow: none; }\n.bar2.tb i { display: block; flex: 0 1 0; background: var(--c); }\n.tb-key::before { content: \"\"; width: 9px; height: 9px; border-radius: 3px; background: var(--c); }\n.app.run { border-color: color-mix(in srgb, var(--c) 60%, transparent); box-shadow: 0 16px 34px -18px var(--c); }\n.app.run .a-ico { color: #fff; background: linear-gradient(135deg, var(--c), color-mix(in srgb, var(--c) 55%, #000)); animation: halo2 2.2s ease-out infinite; }\n@keyframes halo2 { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--c) 60%, transparent); } 70%, 100% { box-shadow: 0 0 0 12px transparent; } }\n.app.na { opacity: .5; }\n.app .a-m { font-size: .72rem; color: var(--dim); font-weight: 600; margin-top: 1px; }\n.app .a-maint-badge { margin-top: 6px; padding: 4px 8px; border-radius: 99px; font-size: .68rem; font-weight: 800; display: inline-flex; align-items: center; gap: 4px; background: var(--surface-2); color: var(--dim); border: 1px solid var(--border); transition: all .3s; }\n.app .a-maint-badge.warn { background: color-mix(in srgb, var(--warn) 20%, transparent); border-color: var(--warn); color: var(--warn); }\n.app.run .a-ico i { animation: spin 4s linear infinite; }\n\n/* ---------- meteo dinamico e AI forecast ---------- */\n.hero-weather-box { margin-top: 12px; display: flex; flex-direction: column; gap: 8px; width: 100%; }\n.w-forecast-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n.w-fc-chip { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 99px; background: rgba(0,0,0,.32); border: 1px solid rgba(255,255,255,.14); backdrop-filter: blur(8px); font-size: .8rem; font-weight: 700; color: #fff; }\n.w-fc-chip .w-tag { font-size: .7rem; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; opacity: .7; }\n.w-fc-chip i { font-size: 1.15rem; color: var(--acc-text); }\n.w-fc-chip .w-pop { color: #67E8F9; font-size: .74rem; font-weight: 800; display: inline-flex; align-items: center; gap: 2px; }\n.w-ai-summary { display: flex; align-items: flex-start; gap: 8px; padding: 8px 14px; border-radius: 16px; background: color-mix(in srgb, var(--b1) 18%, rgba(0,0,0,.4)); border: 1px solid color-mix(in srgb, var(--b1) 40%, transparent); backdrop-filter: blur(10px); font-size: .82rem; font-weight: 600; line-height: 1.35; color: var(--text); }\n.w-ai-summary i { font-size: 1.1rem; color: #FACC15; flex: none; margin-top: 1px; }\n\n.w-fc-chip { cursor: pointer; }\n.w-fc-chip small { font-size: .74rem; opacity: .8; }\n\n/* ---------- stazione meteo (Ecowitt / Netatmo / fulmini) ---------- */\n.ws-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(138px, 1fr)); gap: 10px; }\n.ws-card { display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border-radius: 16px; background: var(--surface-2); border: 1px solid var(--border); text-align: left; color: inherit; font: inherit; cursor: pointer; transition: border-color .25s, transform .3s var(--spring); }\n.ws-card:hover { border-color: var(--acc-text); transform: translateY(-2px); }\n.ws-card.na { opacity: .55; }\n.ws-card .ws-lbl { display: flex; align-items: center; gap: 6px; font-size: .74rem; font-weight: 700; color: var(--dim); }\n.ws-card .ws-lbl i { font-size: 1rem; color: var(--acc-text); }\n.ws-card .ws-val { font-family: var(--font-display); font-size: 1.3rem; font-weight: 800; color: var(--text); font-variant-numeric: tabular-nums; }\n.ws-card .ws-val small { font-size: .78rem; font-weight: 700; color: var(--dim); margin-left: 2px; }\n.ws-card .ws-val small.ws-x { display: block; margin: 2px 0 0; font-family: inherit; }\n.ws-card.lightning-alert { background: color-mix(in srgb, var(--danger) 16%, var(--surface-2)); border-color: var(--danger); }\n.ws-card.lightning-alert .ws-val { color: var(--danger); }\n.ws-sec { grid-column: 1 / -1; margin: 6px 2px -2px; font-size: .74rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--faint); }\n#chip-temp[data-ws=\"1\"]::after { content: \"\"; width: 6px; height: 6px; border-radius: 50%; background: var(--acc-text); margin-left: 2px; }\n\n/* ---------- robot aspirapolvere e tagliaerba ---------- */\n.vacuum-card { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; grid-template-areas: \"ico info act\"; align-items: center; gap: 14px clamp(14px, 2.5vw, 24px); padding: 18px 22px; overflow: hidden; position: relative; }\n.vac-icon-wrap { grid-area: ico; position: relative; width: 62px; height: 62px; flex: none; }\n.vac-ico { width: 100%; height: 100%; border-radius: 20px; display: grid; place-items: center; font-size: 2.2rem; color: #fff; background: linear-gradient(135deg, #6366F1, #3B82F6); box-shadow: 0 10px 24px -8px #6366F1; }\n.vac-pulse { display: none; }\n#vacuum-wrap.is-cleaning .vac-ico i { animation: vac-wobble 2.4s ease-in-out infinite; display: inline-grid; }\n#vacuum-wrap.is-cleaning .vac-pulse { display: block; position: absolute; inset: -4px; border-radius: 24px; border: 2px solid #6366F1; animation: st-ping 1.6s ease-out infinite; pointer-events: none; }\n@keyframes vac-wobble { 0%, 100% { transform: translateX(-3px) rotate(-6deg); } 50% { transform: translateX(3px) rotate(6deg); } }\n.vac-info { grid-area: info; min-width: 0; display: flex; flex-direction: column; gap: 4px; }\n.vac-top { display: flex; align-items: center; gap: 6px 10px; flex-wrap: wrap; min-width: 0; }\n.vac-top h3 { margin: 0; min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--font-display); font-size: 1.1rem; font-weight: 700; }\n.vac-badge { font-size: .76rem; font-weight: 800; padding: 3px 10px; border-radius: 99px; background: var(--surface-2); color: var(--dim); white-space: nowrap; }\n#vacuum-wrap.is-cleaning .vac-badge { background: color-mix(in srgb, var(--ok) 20%, transparent); color: var(--ok); }\n.vac-stats { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 2px; }\n.vchip { display: inline-flex; align-items: center; gap: 5px; font-size: .8rem; font-weight: 700; color: var(--dim); }\n.vchip b { color: var(--text); }\n.vchip.low, .vchip.low b { color: var(--danger); }\n.vac-actions { grid-area: act; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }\n.vbtn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 10px 16px; border-radius: 14px; border: 1px solid var(--border); background: var(--surface-2); color: var(--text); font-weight: 700; font-size: .84rem; cursor: pointer; transition: all .25s var(--spring); white-space: nowrap; }\n.vbtn:hover { transform: translateY(-2px); border-color: var(--acc-text); }\n.vbtn.play { background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; border: 0; box-shadow: 0 8px 18px -6px var(--a1); }\n/* schermi stretti: i comandi vanno sotto, su tutta la larghezza (prima il nome finiva sopra i pulsanti) */\n@media (max-width: 860px) {\n  .vacuum-card { grid-template-columns: auto minmax(0, 1fr); grid-template-areas: \"ico info\" \"act act\"; padding: 16px; }\n  .vac-actions { justify-content: stretch; }\n  .vac-actions .vbtn { flex: 1 1 0; min-width: 0; padding: 10px 8px; }\n}\n\n/* ---------- giardino & irrigazione ---------- */\n.garden-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }\n.garden-card { position: relative; overflow: hidden; padding: 18px; border-radius: 22px; display: flex; flex-direction: column; gap: 12px; }\n.g-header { display: flex; align-items: center; gap: 12px; }\n.g-ico { width: 44px; height: 44px; border-radius: 15px; display: grid; place-items: center; font-size: 1.5rem; color: #fff; background: linear-gradient(135deg, #10B981, #06B6D4); box-shadow: 0 8px 18px -8px #10B981; flex: none; }\n.g-title { flex: 1; min-width: 0; }\n.g-title h4 { margin: 0; font-family: var(--font-display); font-size: .98rem; font-weight: 700; }\n.g-state { font-size: .76rem; font-weight: 600; color: var(--dim); }\n.g-toggle-btn { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--border); background: var(--surface-2); color: var(--dim); display: grid; place-items: center; font-size: 1.25rem; cursor: pointer; transition: all .3s var(--spring); }\n.g-toggle-btn:hover { transform: scale(1.08); border-color: var(--acc-text); }\n.garden-card[data-active=\"true\"] .g-toggle-btn { background: #06B6D4; color: #fff; border-color: transparent; box-shadow: 0 0 16px #06B6D4; }\n.g-water-flow { position: relative; height: 18px; border-radius: 99px; overflow: hidden; background: rgba(6,182,212,.15); }\n.flow-wave { position: absolute; inset: 0; background: repeating-linear-gradient(90deg, #06B6D4 0 20px, #22D3EE 20px 40px); opacity: .7; animation: flowWave 2s linear infinite; }\n@keyframes flowWave { 0% { transform: translateX(0); } 100% { transform: translateX(-40px); } }\n.g-footer { display: flex; flex-direction: column; gap: 4px; }\n.g-moisture { display: flex; align-items: center; gap: 8px; font-size: .78rem; }\n.gm-lbl { color: var(--dim); display: flex; align-items: center; gap: 4px; }\n.gm-val { color: var(--text); font-variant-numeric: tabular-nums; }\n.gm-bar { flex: 1; height: 6px; border-radius: 99px; background: var(--surface-2); overflow: hidden; }\n/* 3.10.0 \u00b7 pi\u00f9 sensori nella stessa zona: nome e valore sopra, barra sotto */\n.g-footer.more { gap: 6px; }\n.g-moist-top { font-size: .78rem; }\nbutton.g-moisture { flex-wrap: wrap; justify-content: space-between; gap: 5px 10px; width: 100%; padding: 8px 10px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-2); text-align: left; cursor: pointer; }\nbutton.g-moisture .gm-name { flex: 1; min-width: 0; font-weight: 700; color: var(--text); overflow-wrap: anywhere; }\nbutton.g-moisture .gm-val { font-weight: 800; }\nbutton.g-moisture .gm-bar { order: 3; flex: 1 0 100%; background: var(--surface); }\n.gm-bar i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #F59E0B, #10B981, #06B6D4); transition: width .6s var(--ease); }\n.g-water-flow { opacity: .35; transition: opacity .4s; }\n.garden-card[data-active=\"true\"] .g-water-flow { opacity: 1; }\n.garden-card:not([data-active=\"true\"]) .flow-wave { animation-play-state: paused; }\n.g-timer { display: flex; flex-direction: column; gap: 6px; }\n.g-timer-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: .78rem; color: var(--dim); }\n.g-timer-top b { color: var(--text); font-variant-numeric: tabular-nums; }\n.g-left { font-variant-numeric: tabular-nums; }\n.g-range, .lc-range { -webkit-appearance: none; appearance: none; width: 100%; height: 28px; background: transparent; cursor: pointer; margin: 0; }\n.g-range::-webkit-slider-runnable-track, .lc-range::-webkit-slider-runnable-track { height: 8px; border-radius: 99px; background: linear-gradient(90deg, #10B981 var(--p, 30%), var(--surface-2) var(--p, 30%)); border: 1px solid var(--border); }\n.g-range::-moz-range-track, .lc-range::-moz-range-track { height: 8px; border-radius: 99px; background: linear-gradient(90deg, #10B981 var(--p, 30%), var(--surface-2) var(--p, 30%)); border: 1px solid var(--border); }\n.g-range::-webkit-slider-thumb, .lc-range::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; margin-top: -8px; border-radius: 50%; background: #fff; border: 0; box-shadow: 0 2px 8px rgba(0,0,0,.4); }\n.g-range::-moz-range-thumb, .lc-range::-moz-range-thumb { width: 22px; height: 22px; border-radius: 50%; background: #fff; border: 0; box-shadow: 0 2px 8px rgba(0,0,0,.4); }\n.g-range:disabled { opacity: .5; cursor: default; }\n.lc-range::-webkit-slider-runnable-track { background: linear-gradient(90deg, var(--a1) var(--p, 60%), var(--surface-2) var(--p, 60%)); }\n.lc-range::-moz-range-track { background: linear-gradient(90deg, var(--a1) var(--p, 60%), var(--surface-2) var(--p, 60%)); }\n\n/* ---------- batterie dei dispositivi ---------- */\n.bat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 210px), 1fr)); gap: 10px; }\n.bat { --bc: var(--ok); display: flex; align-items: center; gap: 10px; padding: 11px 14px; border-radius: 18px; border: 1px solid var(--border); background: var(--surface); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); color: var(--text); font: inherit; text-align: left; cursor: pointer; min-width: 0; transition: transform .3s var(--spring), border-color .25s; }\n.bat:hover { transform: translateY(-2px); border-color: color-mix(in srgb, var(--bc) 60%, var(--border)); }\n.bat[data-lvl=\"mid\"] { --bc: var(--warn); }\n.bat[data-lvl=\"low\"] { --bc: var(--danger); border-color: color-mix(in srgb, var(--danger) 55%, var(--border)); }\n.bat[data-lvl=\"na\"] { --bc: #64748B; opacity: .7; }\n.bat > i { font-size: 1.4rem; color: var(--bc); flex: none; }\n.bat-t { flex: 1; min-width: 0; display: flex; flex-direction: column; }\n.bat-t b { font-size: .84rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.bat-t small { font-size: .74rem; color: var(--dim); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.bat-v { font-family: var(--font-display); font-weight: 800; font-size: .95rem; color: var(--bc); font-variant-numeric: tabular-nums; }\n.bat-more { margin-top: 10px; width: 100%; }\n\n/* ---------- colori ed effetti delle luci RGB ---------- */\n.orb .o-col { position: absolute; right: 12px; top: 44px; z-index: 4; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-size: 1.05rem; color: #fff; background: rgba(8,10,30,.55); border: 1px solid rgba(255,255,255,.28); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); box-shadow: inset 0 0 0 3px var(--lc, transparent); cursor: pointer; transition: transform .3s var(--spring); }\n.orb .o-col:hover { transform: scale(1.1); }\n.orb .o-col:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }\n.lc-sec { display: flex; flex-direction: column; gap: 10px; }\n.lc-sec h5 { margin: 0; font-size: .78rem; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; color: var(--dim); display: flex; justify-content: space-between; }\n.lc-sec h5 b { color: var(--text); letter-spacing: 0; }\n.lc-sw { display: grid; grid-template-columns: repeat(auto-fill, minmax(42px, 1fr)); gap: 10px; }\n.lc-sw button { aspect-ratio: 1; border-radius: 50%; border: 2px solid rgba(255,255,255,.25); background: var(--c); cursor: pointer; box-shadow: 0 6px 16px -6px var(--c); transition: transform .3s var(--spring); }\n.lc-sw button:hover { transform: scale(1.1); }\n.lc-sw button[aria-pressed=\"true\"] { border-color: #fff; box-shadow: 0 0 0 3px color-mix(in srgb, var(--c) 60%, transparent), 0 6px 16px -6px var(--c); }\n.lc-white { grid-template-columns: repeat(auto-fill, minmax(70px, 1fr)); }\n.lc-white button { aspect-ratio: auto; border-radius: 14px; padding: 10px 6px; font: inherit; font-size: .76rem; font-weight: 800; color: #1E293B; }\n.lc-pick { display: inline-flex; align-items: center; gap: 10px; font-size: .82rem; font-weight: 700; color: var(--dim); cursor: pointer; }\n.lc-pick input { width: 42px; height: 32px; border: 0; padding: 0; background: none; cursor: pointer; }\n.lc-fx { display: flex; flex-wrap: wrap; gap: 8px; max-height: 190px; overflow: auto; }\n.lc-fx button { border: 1px solid var(--border); background: var(--surface-2); color: var(--text); border-radius: 99px; padding: 8px 14px; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }\n.lc-fx button[aria-pressed=\"true\"] { color: #fff; border-color: transparent; background: linear-gradient(135deg, var(--a1), var(--a2)); }\n\n/* ---------- altre centrali e modalit\u00e0 delle telecamere ---------- */\n.ax-list { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }\n.ax-row { --al: var(--ok); display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding: 10px 12px; border-radius: 18px; background: var(--surface-2); border: 1px solid var(--border); }\n.ax-row[data-s=\"armed\"] { --al: var(--warn); }\n.ax-row[data-s=\"alarm\"] { --al: var(--danger); border-color: var(--danger); }\n.ax-row[data-s=\"na\"] { --al: #64748B; }\n.ax-ico { width: 38px; height: 38px; border-radius: 13px; display: grid; place-items: center; font-size: 1.25rem; color: #fff; background: var(--al); flex: none; }\n.ax-t { flex: 1 1 140px; min-width: 0; display: flex; flex-direction: column; }\n.ax-t b { font-size: .88rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.ax-t small { font-size: .76rem; color: var(--dim); }\n.ax-modes { display: flex; gap: 6px; flex-wrap: wrap; }\n.ax-modes button { border: 1px solid var(--border); background: var(--surface); color: var(--dim); border-radius: 12px; padding: 8px 12px; font: inherit; font-size: .78rem; font-weight: 800; cursor: pointer; white-space: nowrap; }\n.ax-modes button[aria-pressed=\"true\"] { color: #fff; border-color: transparent; background: linear-gradient(135deg, var(--al), color-mix(in srgb, var(--al) 55%, #000)); }\n\n/* ---------- telecamere: batteria e foto ---------- */\n.cam-bat { display: inline-flex; align-items: center; gap: 3px; font-size: .76rem; font-weight: 800; color: var(--dim); white-space: nowrap; }\n.cam-bat.low { color: var(--danger); }\n.cam-bat i { font-size: 1rem; }\n\n/* ---------- server e gruppo di continuit\u00e0 (UPS NUT) ---------- */\n.infra-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 14px; margin-top: 10px; }\n.infra-card { padding: 18px; display: flex; flex-direction: column; gap: 12px; }\n.inf-head { display: flex; align-items: center; gap: 12px; }\n.inf-ico { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; font-size: 1.4rem; color: #fff; background: linear-gradient(135deg, #3B82F6, #1D4ED8); box-shadow: 0 8px 18px -8px #3B82F6; flex: none; }\n.inf-ico.ups-ico { background: linear-gradient(135deg, #10B981, #059669); box-shadow: 0 8px 18px -8px #10B981; }\n.inf-head h4 { margin: 0; font-family: var(--font-display); font-size: .98rem; font-weight: 700; }\n.inf-head small { color: var(--dim); font-size: .76rem; }\n.ups-batt-badge { margin-left: auto; font-family: var(--font-display); font-size: 1.1rem; font-weight: 800; color: var(--ok); }\n.inf-gauges { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.inf-g-item { display: flex; flex-direction: column; gap: 4px; }\n.ig-label { font-size: .7rem; font-weight: 700; color: var(--faint); }\n.ig-val { font-size: .92rem; font-weight: 800; }\n.ig-bar { height: 5px; border-radius: 99px; background: var(--surface-2); overflow: hidden; }\n.ig-bar i { display: block; height: 100%; border-radius: 99px; background: var(--acc-text); transition: width .6s ease; }\n.inf-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.ups-stat { display: flex; flex-direction: column; gap: 2px; }\n.us-lbl { font-size: .7rem; font-weight: 700; color: var(--faint); }\n.us-val { font-size: .95rem; font-weight: 800; color: var(--text); }\n.ups-bar-wrap { height: 6px; border-radius: 99px; background: var(--surface-2); overflow: hidden; margin-top: 4px; }\n.ups-bar { height: 100%; border-radius: 99px; background: linear-gradient(90deg, #10B981, #34D399); transition: width .6s ease; }\n\n/* ---------- clima: cronotermostato ---------- */\n.clima[data-style=\"thermostat\"] .cl-art { display: grid; place-items: center; background: radial-gradient(circle at 50% 40%, rgba(255,255,255,.08), rgba(0,0,0,.6)); }\n.thermo-dial { position: relative; width: 180px; height: 180px; border-radius: 50%; border: 4px solid var(--border); display: flex; flex-direction: column; align-items: center; justify-content: center; background: radial-gradient(circle, color-mix(in srgb, var(--cl) 22%, #12172D), #0A0D1A); box-shadow: 0 0 32px -6px var(--cl), inset 0 2px 8px rgba(255,255,255,.2); transition: all .5s var(--spring); }\n.thermo-flame { font-size: 2.2rem; color: #FB923C; filter: drop-shadow(0 0 8px #FB923C); }\n.thermo-temp { font-family: var(--font-display); font-size: 1.85rem; font-weight: 800; margin-top: 2px; }\n.thermo-label { font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--dim); }\n\n\n/* ---------- clima ---------- */\n.clima { --cl: #64748B; display: grid; grid-template-columns: auto 1fr; gap: clamp(16px, 3vw, 30px); padding: clamp(18px, 2.4vw, 26px); overflow: hidden; transition: border-color .5s; }\n.clima::before { content: \"\"; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(80% 140% at 0% 40%, color-mix(in srgb, var(--cl) 26%, transparent), transparent 62%); transition: background .6s; }\n.clima:not([data-mode=\"off\"]) { border-color: color-mix(in srgb, var(--cl) 45%, var(--border)); }\n.clima.na { opacity: .6; }\n.cl-art { position: relative; width: 230px; aspect-ratio: 1 / 1; border-radius: 28px; overflow: hidden; box-shadow: 0 22px 44px -18px var(--cl); align-self: start; }\n.cl-art img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.cl-main { position: relative; display: flex; flex-direction: column; gap: 16px; min-width: 0; }\n.cl-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; flex-wrap: wrap; }\n.cl-top h3 { margin: 4px 0 4px; font-family: var(--font-display); font-weight: 800; font-size: clamp(1.4rem, 3vw, 2rem); letter-spacing: -.03em; }\n.cl-top p.d { margin: 0; color: var(--dim); font-size: .9rem; }\n.tctl { display: flex; align-items: center; gap: 12px; padding: 8px; border-radius: 26px; background: color-mix(in srgb, var(--bg) 40%, transparent); border: 1px solid var(--border); }\n.tbig { font-family: var(--font-display); font-weight: 800; font-size: 2.6rem; letter-spacing: -.04em; line-height: 1; min-width: 4.4ch; text-align: center; font-variant-numeric: tabular-nums; }\n.tbig small { font-size: 1rem; font-weight: 700; color: var(--dim); margin-left: 2px; }\n.rbtn { width: 52px; height: 52px; border: 0; border-radius: 50%; display: grid; place-items: center; cursor: pointer; font-size: 1.6rem; color: #fff; background: linear-gradient(135deg, var(--cl), color-mix(in srgb, var(--cl) 55%, #000)); box-shadow: 0 10px 22px -10px var(--cl); transition: transform .35s var(--spring), opacity .25s; }\n.rbtn:hover { transform: scale(1.1); } .rbtn:active { transform: scale(.88); transition-duration: .08s; }\n.rbtn:disabled { opacity: .4; cursor: default; }\n.cl-sec h5 { margin: 0 0 8px; font-size: .72rem; letter-spacing: .12em; text-transform: uppercase; color: var(--faint); font-weight: 800; }\n.cchips { display: flex; flex-wrap: wrap; gap: 8px; }\n.cchip { --cl: #64748B; display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 14px; border: 1px solid var(--border); background: var(--surface-2); color: var(--dim); font-weight: 700; font-size: .82rem; cursor: pointer; transition: transform .35s var(--spring), background .3s, color .3s, box-shadow .3s; }\n.cchip.sm { padding: 8px 12px; font-size: .78rem; }\n.cchip:hover { transform: translateY(-2px); color: var(--text); }\n.cchip[aria-pressed=\"true\"] { color: #fff; border-color: transparent; background: linear-gradient(135deg, var(--cl), color-mix(in srgb, var(--cl) 55%, #000)); box-shadow: 0 10px 22px -10px var(--cl); }\n.clima[data-mode=\"off\"] .cchip.sm[aria-pressed=\"true\"] { background: var(--surface-2); color: var(--text); box-shadow: none; border-color: var(--border); }\n.cl-sel { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }\n.cl-sel label { display: flex; flex-direction: column; gap: 6px; font-size: .72rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--faint); }\n.cl-sel select { width: 100%; padding: 11px 12px; border-radius: 14px; border: 1px solid var(--border); background: var(--surface-2); color: var(--text); font: inherit; font-size: .84rem; font-weight: 700; letter-spacing: 0; text-transform: none; cursor: pointer; }\n.cl-sel select option { background: var(--surface-solid); color: var(--text); }\n.cam-head { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 8px; margin: 2px 2px 0; }\n.cam-head h4 { margin: 0; flex: 1 1 auto; min-width: 0; font-family: var(--font-display); font-size: .92rem; font-weight: 700; }\n.cl-hint { margin: 10px 0 0; padding: 9px 13px; border-radius: 14px; max-width: 48ch; font-size: .8rem; font-weight: 700; line-height: 1.35; color: var(--warn); background: color-mix(in srgb, var(--warn) 15%, transparent); border: 1px solid color-mix(in srgb, var(--warn) 35%, transparent); }\n/* pi\u00f9 climatizzatori: una riga per scegliere quale comandare */\n.cl-pick { display: flex; gap: 8px; overflow-x: auto; padding: 2px 2px 12px; scrollbar-width: none; }\n.cl-pick[hidden] { display: none; }\n.cl-pk { --cl: #64748B; flex: none; display: flex; align-items: center; gap: 10px; padding: 9px 16px 9px 12px; border-radius: 18px; border: 1px solid var(--border); background: var(--surface); color: var(--text); cursor: pointer; text-align: left; transition: border-color .25s, background .25s, transform .35s var(--spring); }\n.cl-pk:hover { transform: translateY(-1px); }\n.cl-pk[aria-selected=\"true\"] { border-color: color-mix(in srgb, var(--cl) 75%, transparent); background: color-mix(in srgb, var(--cl) 18%, var(--surface)); }\n.cl-pk-dot { width: 10px; height: 10px; border-radius: 50%; flex: none; background: var(--cl); box-shadow: 0 0 0 4px color-mix(in srgb, var(--cl) 22%, transparent); }\n.cl-pk-t b { display: block; font-size: .84rem; font-weight: 800; }\n.cl-pk-t small { display: block; font-size: .75rem; font-weight: 600; color: var(--dim); }\n/* \u00abModifica\u00bb accanto ai titoli: solo per gli amministratori dentro Home Assistant */\n.home-edit { display: none !important; }\n:host([data-homeedit=\"1\"]) .hint.home-edit, :host([data-homeedit=\"1\"]) .sec-edit { display: inline-flex !important; }\n:host([data-homeedit=\"1\"]) .dr-sec.home-edit { display: block !important; }\n.sec-edit { margin-left: auto; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 99px; border: 1px solid var(--border); background: var(--surface); color: var(--dim); font-family: var(--font-ui); font-size: .76rem; font-weight: 700; letter-spacing: 0; cursor: pointer; transition: color .2s, border-color .2s; }\n.sec-edit:hover { color: var(--text); border-color: var(--acc-text); }\n.sec-edit i { color: var(--acc-text); }\n.cam-off { font-size: .64rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #fff; background: #E11D48; padding: 3px 8px; border-radius: 99px; }\n.cam-meta { font-size: .68rem; color: var(--faint); font-weight: 700; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.cbtn { display: inline-flex; align-items: center; gap: 6px; border: 1px solid var(--border); background: var(--surface-2); color: var(--text); border-radius: 12px; padding: 7px 10px; font-weight: 800; font-size: .74rem; cursor: pointer; transition: transform .3s var(--spring), background .25s; }\n.cbtn:hover { transform: translateY(-2px); }\n.cbtn.go { color: #fff; border-color: transparent; background: linear-gradient(135deg, #F43F5E, #F97316); }\n.cbtn.go.on { background: linear-gradient(135deg, #64748B, #334155); }\n.feed-live { position: relative; }\n.cam-img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; cursor: pointer; }\n.live-box { background: #000; }\n\n/* ---------- responsive ---------- */\n@media (max-width: 1020px) {\n  .en-top { grid-template-columns: 1fr; }\n  .kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n  .clima { grid-template-columns: 1fr; }\n  .cl-art { width: min(260px, 100%); }\n  .cl-sel { grid-template-columns: 1fr 1fr; }\n  .scenes { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n  .rooms { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .room.w3, .room.w2 { grid-column: span 1; }\n  .room.w3 { grid-column: span 2; }\n  .alarm { grid-template-columns: auto 1fr; }\n  .alarm .seg { grid-column: 1 / -1; }\n}\n@media (max-width: 720px) {\n  .status-row { margin: 0 0 0 auto; gap: 6px; }\n  .status-row .status { padding: 7px 9px; gap: 6px; }\n  .status-row #status-text, .status-row #st-motion-text, .status .st-chev { display: none; }\n  .status .st-ico, .status .st-count { display: inline-grid; }\n  .st-pop { left: 12px !important; right: 12px; width: auto; }\n  .top-actions { margin-left: 0; }\n  .style-btn span { display: none; }\n  .style-btn { padding: 0 12px; }\n  .topbar .wrap { gap: 8px; }\n  .scenes { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .scene { flex-direction: column; align-items: flex-start; gap: 10px; }\n  .rooms { grid-template-columns: 1fr; }\n  .room.w3 { grid-column: span 1; }\n  .w3 .room-body, .rooms.auto .room-body { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .grid2 { grid-template-columns: 1fr; }\n  .cams { grid-template-columns: minmax(0, 1fr); }\n  .cam-meta { order: 10; flex-basis: 100%; }\n  .hero { min-height: 410px; }\n  .hero-art { height: auto; width: 100%; -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 42%); mask-image: linear-gradient(180deg, transparent 0%, #000 42%); }\n  .hero-body { padding-bottom: 190px; }\n  .hero-tag { top: auto; bottom: 12px; }\n  .dock { width: max-content; max-width: calc(100% - 16px); gap: 2px; padding: 6px; }\n  .dock button { min-width: 0; flex: 1 1 auto; padding: 9px 5px 7px; }\n  .dock button span { font-size: .6rem; }\n  .dock .sep { margin: 8px 1px; }\n  .seg { width: 100%; } .seg button { flex: 1; padding: 14px 6px; }\n  .brand em { display: none; }\n  .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .en-hero { flex-direction: column; align-items: flex-start; }\n  .days { gap: 3px; } .day { --scritte: calc(.9rem + 6px); } .day .d-v { display: none; }\n  .slots { grid-template-columns: 1fr 1fr; }\n  .shield { width: 104px; height: 104px; }\n}\n/* 3.9.1 \u00b7 telefoni: meno lavoro per la scheda video. Su schermi densi a 120 Hz le sfocature una dentro l'altra, la grana\n   in sovrimpressione e le macchie di colore sempre in moto obbligavano a rifare tutte le sfocature a ogni fotogramma.\n   Le schede restano di vetro; spariscono solo le sfocature doppie (elementi piccoli dentro una scheda gi\u00e0 sfocata, con uno\n   sfondo un po' pi\u00f9 pieno al loro posto), la grana e il moto lentissimo delle macchie (i colori seguono sempre l'ora). */\n@media (max-width: 720px) {\n  .orb .sw, .orb .o-col, .chip, .w-fc-chip, .hero-tag, .w-ai-summary { -webkit-backdrop-filter: none; backdrop-filter: none; }\n  .orb .sw, .orb .o-col { background: rgba(8,10,30,.7); }\n  .chip { background: color-mix(in srgb, var(--bg) 62%, transparent); }\n  .w-fc-chip { background: rgba(0,0,0,.45); }\n  .hero-tag { background: rgba(8,10,30,.6); }\n  .w-ai-summary { background: color-mix(in srgb, var(--b1) 18%, rgba(0,0,0,.55)); }\n  .grain { display: none; }\n  .bg .o1, .bg .o2, .bg .o3 { animation: none; }\n  .bg i { will-change: auto; }\n}\n/* ---- Stanze e dispositivi (stanze-dispositivi.js) ---- */\n.btn:disabled { opacity: .45; cursor: default; transform: none; }\n.mcard.hb { position: relative; width: min(940px, 100%); height: min(900px, calc(100vh - 32px)); height: min(900px, calc(100dvh - 32px)); max-height: none; overflow: hidden; gap: 14px; }\n.libtabs button i { margin-right: 6px; }\n.hb-body { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 12px; padding: 2px 6px 10px 2px; margin-right: -6px; scrollbar-width: thin; }\n.hb-ib { width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--border); background: var(--surface); color: var(--dim); display: grid; place-items: center; cursor: pointer; font-size: 1rem; flex: none; transition: color .2s, border-color .2s, background .2s; }\n.hb-ib:hover:not(:disabled) { color: var(--text); border-color: var(--acc-text); }\n.hb-ib:disabled { opacity: .35; cursor: default; }\n.hb-ib.del.sure { color: #fff; background: var(--danger); border-color: transparent; }\n.hr { border-radius: 20px; background: var(--surface-2); border: 1px solid var(--border); transition: border-color .3s; }\n.hr.open { border-color: color-mix(in srgb, var(--acc-text) 50%, var(--border)); }\n.hr.haswarn:not(.open) { border-color: color-mix(in srgb, var(--warn) 45%, var(--border)); }\n.hr-head { display: flex; align-items: center; gap: 12px; padding: 10px 12px; cursor: pointer; border-radius: 20px; }\n.hr-head:focus-visible { outline: 2px solid var(--acc-text); outline-offset: 2px; }\n.hr-img { width: 52px; height: 52px; border-radius: 14px; object-fit: cover; flex: none; }\n.hr-t { flex: 1; min-width: 0; }\n.hr-t b { display: block; font-family: var(--font-display); font-size: .95rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.hr-t small { display: block; color: var(--dim); font-size: .76rem; font-weight: 600; }\n.hr-t .w { color: var(--warn); font-weight: 800; }\n.hr-act { display: flex; gap: 4px; }\n.hr-chev { color: var(--faint); font-size: 1.2rem; transition: transform .3s var(--ease); }\n.hr.open .hr-chev { transform: rotate(180deg); }\n.hr-body { padding: 4px 14px 16px; display: flex; flex-direction: column; gap: 16px; }\n.hr-act2 { display: none; flex-wrap: wrap; gap: 6px; }\n.hf-add:disabled { opacity: .4; cursor: default; }\n.hf-add.sure { color: #fff; background: var(--danger); border-color: transparent; }\n.hf-lab { display: flex; flex-direction: column; gap: 6px; font-size: .78rem; font-weight: 800; color: var(--dim); }\n.hf-lab small { font-weight: 600; color: var(--faint); }\n.hf-in { padding: 11px 14px; border-radius: 14px; border: 1px solid var(--border); background: var(--surface); color: var(--text); font: inherit; font-size: .95rem; font-weight: 700; }\n.hf-in:focus { outline: 2px solid var(--acc-text); outline-offset: 1px; }\n.hf-imgs { display: grid; grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); gap: 8px; }\n.hf-imgs button { padding: 0; border: 2px solid transparent; border-radius: 14px; overflow: hidden; background: var(--surface); cursor: pointer; position: relative; transition: transform .3s var(--spring), border-color .2s; }\n.hf-imgs button:hover { transform: scale(1.04); }\n.hf-imgs button[aria-checked=\"true\"] { border-color: var(--acc-text); box-shadow: 0 0 0 3px color-mix(in srgb, var(--acc-text) 25%, transparent); }\n.hf-imgs img { display: block; width: 100%; aspect-ratio: 1 / 1; object-fit: cover; }\n.hf-imgs span { position: absolute; left: 0; right: 0; bottom: 0; padding: 12px 4px 4px; font-size: .75rem; font-weight: 800; color: #fff; text-align: center; background: linear-gradient(to top, rgba(4,6,18,.85), transparent); }\n.hf-group h4 { margin: 0 0 8px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: .84rem; font-weight: 800; }\n.hf-group h4 i { color: var(--acc-text); }\n.hf-group h4 small { font-weight: 600; color: var(--faint); font-size: .75rem; }\n.hf-chips { display: flex; flex-wrap: wrap; gap: 6px; }\n.hf-chip { display: inline-flex; align-items: center; gap: 8px; max-width: 100%; padding: 4px 4px 4px 12px; border-radius: 99px; background: var(--surface); border: 1px solid var(--border); font-size: .8rem; font-weight: 700; }\n.hf-cn { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.hf-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--faint); }\n.hf-chip.on .hf-dot { background: var(--ok); }\n.hf-chip.na { opacity: .65; }\n.hf-chip.na .hf-dot { background: var(--warn); }\n.hf-chip.warn { border-color: color-mix(in srgb, var(--warn) 60%, transparent); background: color-mix(in srgb, var(--warn) 12%, var(--surface)); }\n.hf-chip.warn > i { color: var(--warn); }\n.hf-x { width: 28px; height: 28px; border-radius: 50%; border: 0; background: var(--surface-2); color: var(--dim); display: grid; place-items: center; cursor: pointer; flex: none; transition: background .2s, color .2s; }\n.hf-x:hover { color: #fff; background: var(--danger); }\n.hf-add { display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 99px; border: 1px dashed color-mix(in srgb, var(--acc-text) 60%, transparent); background: transparent; color: var(--acc-text); font-weight: 800; font-size: .8rem; cursor: pointer; }\n.hf-add:hover { background: color-mix(in srgb, var(--acc-text) 12%, transparent); }\n.hf-add.ghost { border-style: solid; border-color: var(--border); color: var(--dim); }\n.hf-one { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n.hf-ent { flex: 1 1 220px; min-width: 0; padding: 10px 14px; border-radius: 14px; background: var(--surface); border: 1px solid var(--border); }\n.hf-ent b { display: block; font-size: .88rem; }\n.hf-ent small, .hf-rt small, .hk-t small { display: block; font-size: .75rem; color: var(--dim); overflow-wrap: anywhere; }\n.hf-ent.empty b { color: var(--dim); }\n.hf-ent.na { opacity: .65; }\n.hf-list { display: flex; flex-direction: column; gap: 8px; }\n.hf-row { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 18px; background: var(--surface-2); border: 1px solid var(--border); }\n.hf-ri { width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center; flex: none; background: var(--surface); color: var(--acc-text); font-size: 1.2rem; }\n.hf-rt { flex: 1; min-width: 0; }\n.hf-rt b { display: block; font-size: .9rem; }\n.hf-ra { display: flex; gap: 4px; }\n.tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 5px; }\n.tag { font-style: normal; font-size: .75rem; font-weight: 700; padding: 2px 8px; border-radius: 99px; background: var(--surface); color: var(--dim); border: 1px solid var(--border); white-space: nowrap; }\n.tag.warn { color: var(--warn); }\n.tag.acc { color: var(--acc-text); }\n.hf-wide { width: 100%; }\n.hf-warn { margin: 0; display: flex; gap: 8px; align-items: flex-start; padding: 10px 12px; border-radius: 14px; background: color-mix(in srgb, var(--warn) 12%, transparent); border: 1px solid color-mix(in srgb, var(--warn) 40%, transparent); font-size: .8rem; font-weight: 600; line-height: 1.45; }\n.hf-warn i { color: var(--warn); font-size: 1.1rem; }\n.hf-empty { margin: 0; padding: 14px; text-align: center; color: var(--dim); font-size: .8rem; }\n/* scelta delle entit\u00e0: si apre sopra alla finestra */\n.hk { position: absolute; inset: 0; z-index: 3; display: flex; flex-direction: column; gap: 12px; padding: 22px; border-radius: inherit; background: var(--surface-solid); animation: rise .3s var(--ease) both; }\n.hk[hidden] { display: none; }\n.hk-search { display: flex; align-items: center; gap: 8px; padding: 0 14px; border-radius: 14px; border: 1px solid var(--border); background: var(--surface-2); }\n.hk-search:focus-within { border-color: var(--acc-text); }\n.hk-search i { color: var(--dim); }\n.hk-search input { flex: 1; min-width: 0; border: 0; background: transparent; color: var(--text); font: inherit; font-size: .95rem; padding: 12px 0; outline: none; }\n.hk-list { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 4px; scrollbar-width: thin; }\n.hk-row { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 12px; border-radius: 14px; border: 1px solid transparent; background: transparent; color: var(--text); text-align: left; cursor: pointer; }\n.hk-row:hover { background: var(--surface-2); }\n.hk-sep { margin: 10px 0 4px; padding: 12px 12px 0; border-top: 1px solid var(--border); font-size: .8rem; line-height: 1.45; color: var(--dim); }\n.hk-sep b { color: var(--text); }\n.hk-row.on { background: color-mix(in srgb, var(--acc-text) 14%, transparent); border-color: color-mix(in srgb, var(--acc-text) 45%, transparent); }\n.hk-row.na { opacity: .7; }\n.hk-ck { width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--border); display: grid; place-items: center; flex: none; color: transparent; font-size: .9rem; }\n.hk-row.on .hk-ck { background: linear-gradient(135deg, var(--a1), var(--a2)); border-color: transparent; color: #fff; }\n.hk-t { flex: 1; min-width: 0; }\n.hk-t b { display: block; font-size: .88rem; }\n.hk-w { color: var(--warn); }\n@media (max-width: 560px) {\n  .mcard.hb, .hk { padding: 16px; }\n  .hr-head { gap: 10px; padding: 8px; }\n  .hr-img { width: 44px; height: 44px; }\n  .hr-act { display: none; }\n  .hr-act2 { display: flex; }\n  .hr-body { padding: 4px 10px 14px; }\n}\n@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; scroll-behavior: auto !important; }\n}\n";
  var HTML = "<div class=\"shell\" id=\"shell\">\n\n<div class=\"bg\" aria-hidden=\"true\"><i class=\"o1\"></i><i class=\"o2\"></i><i class=\"o3\"></i></div>\n<canvas class=\"fx-page\" id=\"fx-page\" aria-hidden=\"true\"></canvas>\n<div class=\"grain\" aria-hidden=\"true\"></div>\n<div class=\"vignette\" aria-hidden=\"true\"></div>\n\n<div class=\"scroll\" id=\"scroll\">\n<header class=\"topbar\">\n  <div class=\"wrap\">\n    <div class=\"brand\"><span class=\"logo\" aria-hidden=\"true\"></span>Aurora <em>Glass</em></div>\n    <div class=\"status-row\">\n      <button type=\"button\" class=\"status\" id=\"status\" aria-haspopup=\"dialog\" aria-expanded=\"false\" aria-controls=\"st-pop\"><span class=\"dot\"></span><i class=\"mdi mdi-lightbulb-on-outline st-ico\"></i><span id=\"status-text\" aria-live=\"polite\">\u2026</span><b class=\"st-count\" id=\"st-lcount\">0</b><i class=\"mdi mdi-chevron-down st-chev\"></i></button>\n      <button type=\"button\" class=\"status st-motion\" id=\"st-motion\" aria-haspopup=\"dialog\" aria-expanded=\"false\" aria-controls=\"st-pop\"><i class=\"mdi mdi-motion-sensor st-ico\"></i><span id=\"st-motion-text\">Nessun movimento</span><b class=\"st-count\" id=\"st-mcount\">0</b><i class=\"mdi mdi-chevron-down st-chev\"></i></button>\n    </div>\n    <div class=\"top-actions\">\n      <button class=\"style-btn\" id=\"style-btn\" type=\"button\" aria-haspopup=\"dialog\" aria-controls=\"drawer\"><i class=\"mdi mdi-palette-swatch-variant\"></i><span>Stile</span></button>\n      <button class=\"icon-btn\" id=\"theme-btn\" type=\"button\" aria-label=\"Cambia tema chiaro/scuro\"><i class=\"mdi mdi-weather-night\" id=\"theme-ico\"></i></button>\n    </div>\n  </div>\n  <div class=\"st-pop\" id=\"st-pop\" role=\"dialog\" aria-labelledby=\"st-pop-title\" hidden>\n    <div class=\"st-pop-head\"><div><h3 id=\"st-pop-title\"></h3><small id=\"st-pop-sub\"></small></div><button class=\"icon-btn\" id=\"st-pop-close\" type=\"button\" aria-label=\"Chiudi\"><i class=\"mdi mdi-close\"></i></button></div>\n    <div class=\"st-list\" id=\"st-list\"></div>\n    <div class=\"st-foot\" id=\"st-foot\"></div>\n  </div>\n</header>\n\n<div class=\"edit-banner\" id=\"edit-banner\" hidden>\n  <div class=\"wrap\"><div class=\"in\"><i class=\"mdi mdi-image-edit\"></i><span>Modalit\u00e0 modifica: tocca un pulsante per cambiargli immagine o GIF</span><button type=\"button\" id=\"edit-done\">Fine</button></div></div>\n</div>\n\n<div class=\"smoke-alert\" id=\"smoke-alert\" role=\"alert\" hidden>\n  <div class=\"wrap\"><div class=\"in\">\n    <button type=\"button\" class=\"sa-main\" id=\"smoke-open\"><i class=\"mdi mdi-smoke-detector-variant-alert\"></i><span><b id=\"smoke-title\"></b><small id=\"smoke-help\"></small></span></button>\n    <button type=\"button\" class=\"sa-ack\" id=\"smoke-ack\">Ho visto</button>\n  </div></div>\n</div>\n\n<div class=\"wrap\">\n  <div class=\"hints\">\n    <span class=\"hint\"><i class=\"mdi mdi-gesture-tap\"></i>Tocca scene e luci</span>\n    <button class=\"hint\" id=\"hint-style\" type=\"button\"><i class=\"mdi mdi-palette-swatch-variant\"></i>Cambia mondo, effetti e ora</button>\n    <button class=\"hint\" id=\"hint-edit\" type=\"button\"><i class=\"mdi mdi-image-edit\"></i>Modifica le immagini</button>\n    <button class=\"hint home-edit\" type=\"button\" data-home=\"rooms\"><i class=\"mdi mdi-home-edit-outline\"></i>Stanze e dispositivi</button>\n    <button class=\"hint danger\" id=\"sim-alarm\" type=\"button\" data-demo><i class=\"mdi mdi-bell-ring\"></i>Simula intrusione</button>\n    <button class=\"hint danger\" id=\"sim-smoke\" type=\"button\" data-demo><i class=\"mdi mdi-smoke-detector-variant-alert\"></i>Simula fumo</button>\n    <a class=\"hint guide\" href=\"/progetti/aurora-glass-v3?utm_source=demo&amp;utm_medium=referral&amp;utm_campaign=aurora-glass&amp;utm_content=hint\" data-demo><i class=\"mdi mdi-book-open-variant\"></i>Guida e installazione</a>\n  </div>\n\n  <main id=\"main\">\n    <!-- ===================== VISTA CASA ===================== -->\n    <section id=\"view-home\" class=\"enter\" aria-label=\"Casa\" style=\"display:flex;flex-direction:column;gap:22px\">\n      <article class=\"card hero\" id=\"hero\" style=\"--i:0\">\n        <div class=\"hero-art\" id=\"hero-art\" aria-hidden=\"true\">\n          <img id=\"art-a\" alt=\"\" draggable=\"false\"><img id=\"art-b\" alt=\"\" draggable=\"false\">\n          <canvas class=\"art-cv\" id=\"art-cv\" aria-hidden=\"true\"></canvas>\n          <div id=\"win-layer\"></div>\n        </div>\n        <canvas class=\"fx-hero\" id=\"fx-hero\" aria-hidden=\"true\"></canvas>\n        <button class=\"hero-tag\" id=\"hero-tag\" type=\"button\"><i class=\"mdi mdi-earth\"></i><span id=\"hero-tag-text\">Casetta</span><i class=\"mdi mdi-chevron-right\"></i></button>\n        <div class=\"hero-body\">\n          <p class=\"eyebrow\" id=\"date-text\">Luned\u00ec 12 ottobre</p>\n          <h1 class=\"greet\" id=\"greet\">Buonasera, Alex</h1>\n          <div class=\"clock\" id=\"clock\" aria-live=\"off\"><span id=\"clock-h\">21</span><span class=\"colon\">:</span><span id=\"clock-m\">00</span></div>\n          <div class=\"hero-chips\">\n            <span class=\"chip\" id=\"chip-temp\" role=\"button\" tabindex=\"0\" title=\"Apri dettagli stazione meteo\" style=\"cursor:pointer\"><i class=\"mdi mdi-weather-partly-cloudy\" id=\"temp-ico\"></i>Esterno <b id=\"temp-val\">21,4 \u00b0C</b></span>\n            <span class=\"chip\" id=\"chip-power\" role=\"button\" tabindex=\"0\" title=\"Apri i consumi\" style=\"cursor:pointer\"><i class=\"mdi mdi-flash bolt\"></i>Consumo <b id=\"power-val\">612 W</b><span class=\"pdelta\" id=\"power-delta\"></span><span class=\"livedot\" title=\"Aggiornamento in tempo reale\"></span></span>\n            <span class=\"chip\"><i class=\"mdi mdi-motion-sensor\" id=\"hero-motion-ico\"></i><span id=\"hero-motion\">Casa tranquilla</span></span>\n          </div>\n          <!-- Previsioni dinamiche e frase AI -->\n          <div class=\"hero-weather-box\" id=\"hero-weather-box\" hidden>\n            <div class=\"w-forecast-row\" id=\"w-forecast-row\">\n              <div class=\"w-fc-chip\" id=\"w-fc-today\">\n                <span class=\"w-tag\">Oggi</span>\n                <i class=\"mdi mdi-weather-partly-cloudy\" id=\"w-fc-today-ico\"></i>\n                <span class=\"w-temp\"><b id=\"w-fc-today-max\">--</b> / <small id=\"w-fc-today-min\">--</small></span>\n                <span class=\"w-pop\" id=\"w-fc-today-pop\" hidden><i class=\"mdi mdi-water-percent\"></i><span id=\"w-fc-today-pop-val\">--%</span></span>\n              </div>\n              <div class=\"w-fc-chip\" id=\"w-fc-tomorrow\">\n                <span class=\"w-tag\">Domani</span>\n                <i class=\"mdi mdi-weather-partly-cloudy\" id=\"w-fc-tomorrow-ico\"></i>\n                <span class=\"w-temp\"><b id=\"w-fc-tomorrow-max\">--</b> / <small id=\"w-fc-tomorrow-min\">--</small></span>\n                <span class=\"w-pop\" id=\"w-fc-tomorrow-pop\" hidden><i class=\"mdi mdi-water-percent\"></i><span id=\"w-fc-tomorrow-pop-val\">--%</span></span>\n              </div>\n            </div>\n            <div class=\"w-ai-summary\" id=\"w-ai-summary\" hidden>\n              <i class=\"mdi mdi-creation\"></i>\n              <span id=\"w-ai-text\">Previsione meteo del giorno\u2026</span>\n            </div>\n          </div>\n        </div>\n      </article>\n\n      <div style=\"--i:1\">\n        <h2 class=\"sec-title\">Scene rapide <small>un tocco, tutta la casa</small><button class=\"sec-edit home-edit\" type=\"button\" data-home=\"scenes\"><i class=\"mdi mdi-pencil\"></i>Modifica</button></h2>\n        <div class=\"scenes\" id=\"scenes\"></div>\n      </div>\n\n      <div style=\"--i:2\">\n        <h2 class=\"sec-title\">Luci e stanze <small id=\"rooms-hint\">tocca l'immagine per accendere</small><button class=\"sec-edit home-edit\" type=\"button\" data-home=\"rooms\"><i class=\"mdi mdi-pencil\"></i>Modifica</button></h2>\n        <div class=\"rooms\" id=\"rooms\"></div>\n      </div>\n\n      <!-- Robot Aspirapolvere (Roborock Saros) -->\n      <div style=\"--i:2.5\" id=\"vacuum-wrap\" hidden>\n        <h2 class=\"sec-title\">Robot <small id=\"vac-model\">Roborock</small></h2>\n        <div class=\"cl-pick\" id=\"vac-pick\" role=\"tablist\" aria-label=\"Robot\" hidden></div>\n        <article class=\"card vacuum-card\" id=\"vacuum-card\">\n          <div class=\"vac-icon-wrap\" id=\"vac-icon-wrap\">\n            <span class=\"vac-ico\"><i class=\"mdi mdi-robot-vacuum\"></i></span>\n            <span class=\"vac-pulse\"></span>\n          </div>\n          <div class=\"vac-info\">\n            <div class=\"vac-top\">\n              <h3 id=\"vac-name\">Roborock Saros</h3>\n              <span class=\"vac-badge\" id=\"vac-status\">In carica</span>\n            </div>\n            <div class=\"vac-stats\">\n              <span class=\"vchip\" id=\"vac-batt-chip\"><i class=\"mdi mdi-battery-charging-100\" id=\"vac-batt-ico\"></i><b id=\"vac-batt-val\">100%</b></span>\n              <span class=\"vchip\" id=\"vac-time-chip\" hidden><i class=\"mdi mdi-timer-outline\"></i><span id=\"vac-time-val\">--</span></span>\n            </div>\n          </div>\n          <div class=\"vac-actions\" role=\"group\" aria-label=\"Comandi robot\">\n            <button class=\"vbtn play\" id=\"vac-act-play\" type=\"button\" title=\"Avvia o riprendi pulizia\"><i class=\"mdi mdi-play\"></i><span>Pulisci</span></button>\n            <button class=\"vbtn\" id=\"vac-act-pause\" type=\"button\" title=\"Metti in pausa\"><i class=\"mdi mdi-pause\"></i><span>Pausa</span></button>\n            <button class=\"vbtn\" id=\"vac-act-dock\" type=\"button\" title=\"Torna alla base di ricarica\"><i class=\"mdi mdi-home-import-outline\"></i><span>Base</span></button>\n          </div>\n        </article>\n      </div>\n\n      <div style=\"--i:3\" id=\"clima-wrap\">\n        <h2 class=\"sec-title\">Clima <small id=\"cl-sub\">Aria salone</small><button class=\"sec-edit home-edit\" type=\"button\" data-home=\"climate\"><i class=\"mdi mdi-pencil\"></i>Modifica</button></h2>\n        <div class=\"cl-pick\" id=\"cl-pick\" role=\"tablist\" aria-label=\"Climatizzatori\" hidden></div>\n        <article class=\"card clima\" id=\"clima\" data-mode=\"off\">\n          <div class=\"cl-art\" id=\"cl-art\" data-img=\"clima_off\" data-label=\"Immagine del climatizzatore\">\n            <img alt=\"\" draggable=\"false\">\n            <div class=\"thermo-dial\" id=\"thermo-dial\" hidden>\n              <i class=\"mdi mdi-fire thermo-flame\" id=\"thermo-flame\"></i>\n              <span class=\"thermo-temp\" id=\"thermo-temp\">21,0\u00b0</span>\n              <span class=\"thermo-label\" id=\"thermo-lbl\">Termostato</span>\n            </div>\n            <span class=\"edit-badge\"><i class=\"mdi mdi-pencil\"></i></span>\n          </div>\n          <div class=\"cl-main\">\n            <div class=\"cl-top\">\n              <div>\n                <p class=\"eyebrow\" id=\"cl-name\">Aria salone</p>\n                <h3 id=\"cl-status\">Spento</h3>\n                <p class=\"d\" id=\"cl-cur\">In casa 23 \u00b0C</p>\n                <p class=\"cl-hint\" id=\"cl-hint\" hidden></p>\n              </div>\n              <div class=\"tctl\" role=\"group\" aria-label=\"Temperatura desiderata\">\n                <button class=\"rbtn\" id=\"cl-minus\" type=\"button\" aria-label=\"Abbassa\"><i class=\"mdi mdi-minus\"></i></button>\n                <div class=\"tbig\"><span id=\"cl-tgt\">25,0</span><small>\u00b0C</small></div>\n                <button class=\"rbtn\" id=\"cl-plus\" type=\"button\" aria-label=\"Alza\"><i class=\"mdi mdi-plus\"></i></button>\n              </div>\n            </div>\n            <div class=\"cl-sec\"><h5>Modalit\u00e0</h5><div class=\"cchips\" id=\"cl-modes\"></div></div>\n            <div class=\"cl-sec\" id=\"cl-fan-sec\"><h5>Ventola</h5><div class=\"cchips\" id=\"cl-fans\"></div></div>\n            <div class=\"cl-sel\">\n              <label>Alette verticali<select id=\"cl-swing\"></select></label>\n              <label>Alette orizzontali<select id=\"cl-hswing\"></select></label>\n              <label>Preset<select id=\"cl-preset\"></select></label>\n            </div>\n          </div>\n        </article>\n      </div>\n\n      <!-- Giardino & Irrigazione a Zone -->\n      <div style=\"--i:3.5\" id=\"garden-wrap\" hidden>\n        <h2 class=\"sec-title\">Giardino & Irrigazione <small id=\"garden-sub\">Zone smart</small></h2>\n        <div class=\"garden-grid\" id=\"garden-zones\"></div>\n      </div>\n\n      <!-- Batterie dei dispositivi (trovate da sole: sensori con classe \u00abbattery\u00bb) -->\n      <div style=\"--i:4\" id=\"bat-wrap\" hidden>\n        <h2 class=\"sec-title\">Batterie <small id=\"bat-sub\">dalla pi\u00f9 scarica</small></h2>\n        <div class=\"bat-grid\" id=\"bat-grid\"></div>\n        <button class=\"btn ghost bat-more\" id=\"bat-more\" type=\"button\" hidden><i class=\"mdi mdi-chevron-down\"></i><span>Mostra tutte</span></button>\n      </div>\n    </section>\n\n    <!-- ===================== VISTA SICUREZZA ===================== -->\n    <section id=\"view-sic\" class=\"enter\" aria-label=\"Sicurezza\" hidden style=\"display:flex;flex-direction:column;gap:14px\">\n      <div class=\"alert\" id=\"alert\" role=\"alert\" hidden>\n        <i class=\"mdi mdi-alarm-light\"></i><span>ALLARME \u2014 movimento rilevato in Ingresso</span><button type=\"button\" id=\"alert-off\">Disattiva</button>\n      </div>\n\n      <article class=\"card alarm\" id=\"alarm\" data-state=\"off\" style=\"--i:1\">\n        <div class=\"shield\" id=\"shield\" data-img=\"allarme_off\" data-label=\"Immagine dello stato allarme\"><img id=\"alarm-img\" alt=\"\" draggable=\"false\"><span class=\"edit-badge\"><i class=\"mdi mdi-pencil\"></i></span></div>\n        <div class=\"alarm-txt\">\n          <p class=\"eyebrow\">Centrale allarme</p>\n          <h2 id=\"alarm-title\">Disattivato</h2>\n          <p class=\"d\" id=\"alarm-desc\">Casa libera.</p>\n        </div>\n        <div class=\"seg\" id=\"seg\" role=\"group\" aria-label=\"Modalit\u00e0 allarme\">\n          <span class=\"seg-pill\" id=\"seg-pill\"></span>\n          <button type=\"button\" data-mode=\"disarmed\" aria-pressed=\"true\">Disattiva</button>\n          <button type=\"button\" data-mode=\"armed_night\" aria-pressed=\"false\">Notte</button>\n          <button type=\"button\" data-mode=\"armed_away\" aria-pressed=\"false\">Fuori casa</button>\n        </div>\n      </article>\n\n      <article class=\"card panel smoke-panel\" id=\"smoke-panel\" style=\"--i:1.5\" hidden>\n        <h3><i class=\"mdi mdi-smoke-detector-variant\" style=\"color:var(--acc-text)\"></i>Fumo e gas<button class=\"sec-edit home-edit\" type=\"button\" data-home=\"rooms\"><i class=\"mdi mdi-pencil\"></i>Modifica</button></h3>\n        <p class=\"sub\" id=\"smoke-sub\">Nessun allarme</p>\n        <div class=\"smk-tiles\" id=\"smoke-tiles\"></div>\n      </article>\n\n      <div class=\"grid2\" style=\"--i:2\">\n        <article class=\"card panel\">\n          <h3><i class=\"mdi mdi-motion-sensor\" style=\"color:var(--acc-text)\"></i>Movimento<button class=\"sec-edit home-edit\" type=\"button\" data-home=\"rooms\"><i class=\"mdi mdi-pencil\"></i>Modifica</button></h3>\n          <p class=\"sub\" id=\"last-motion\">Nessun movimento recente</p>\n          <div class=\"tiles\" id=\"motion-tiles\"></div>\n        </article>\n        <article class=\"card panel\">\n          <h3><i class=\"mdi mdi-door-closed-lock\" style=\"color:var(--acc-text)\"></i>Porte, finestre e cancello<button class=\"sec-edit home-edit\" type=\"button\" data-home=\"rooms\"><i class=\"mdi mdi-pencil\"></i>Modifica</button></h3>\n          <p class=\"sub\" id=\"open-sub\">Tutto chiuso</p>\n          <div class=\"tiles\" id=\"open-tiles\"></div>\n        </article>\n      </div>\n\n      <!-- altre centrali: modalit\u00e0 delle telecamere (Arlo, Blink, Ring\u2026) o una seconda centrale -->\n      <article class=\"card panel alarms-x\" id=\"alarms-x\" style=\"--i:2.5\" hidden>\n        <h3><i class=\"mdi mdi-cctv\" style=\"color:var(--acc-text)\"></i>Modalit\u00e0 telecamere e altre centrali<button class=\"sec-edit home-edit\" type=\"button\" data-home=\"security\"><i class=\"mdi mdi-pencil\"></i>Modifica</button></h3>\n        <div class=\"ax-list\" id=\"ax-list\"></div>\n      </article>\n\n      <div class=\"cams\" id=\"cams\" style=\"--i:3\">\n        <article class=\"card cam\"><h4>Ingresso</h4><div class=\"feed\"><span class=\"live\">LIVE</span><span class=\"stamp\" data-stamp>--:--:--</span></div></article>\n        <article class=\"card cam\"><h4>Giardino</h4><div class=\"feed\"><span class=\"live\">LIVE</span><span class=\"stamp\" data-stamp>--:--:--</span></div></article>\n      </div>\n    </section>\n\n    <!-- ===================== VISTA ENERGIA ===================== -->\n    <section id=\"view-en\" class=\"enter\" aria-label=\"Energia\" hidden style=\"display:flex;flex-direction:column;gap:14px\">\n      <div class=\"en-top\" style=\"--i:0\">\n        <article class=\"card en-hero\" id=\"en-hero\" data-lvl=\"low\">\n          <div class=\"en-gauge\">\n            <svg viewBox=\"0 0 220 200\" class=\"gsvg\" aria-hidden=\"true\">\n              <defs>\n                <linearGradient id=\"engrad\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#34D399\"/><stop offset=\".55\" stop-color=\"#FBBF24\"/><stop offset=\"1\" stop-color=\"#F43F5E\"/></linearGradient>\n                <filter id=\"engl\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feGaussianBlur stdDeviation=\"6\"/></filter>\n              </defs>\n              <path class=\"g-track\" d=\"M 46.4 153.6 A 80 80 0 1 1 173.6 153.6\" pathLength=\"100\"/>\n              <path class=\"g-val g-glow\" id=\"en-glow\" d=\"M 46.4 153.6 A 80 80 0 1 1 173.6 153.6\" pathLength=\"100\" stroke-dasharray=\"0 100\" filter=\"url(#engl)\"/>\n              <path class=\"g-val\" id=\"en-arc\" d=\"M 46.4 153.6 A 80 80 0 1 1 173.6 153.6\" pathLength=\"100\" stroke-dasharray=\"0 100\"/>\n            </svg>\n            <div class=\"g-center\"><span class=\"g-num\" id=\"en-num\">0</span><span class=\"g-unit\" id=\"en-unit\">W</span></div>\n          </div>\n          <div class=\"en-side\">\n            <p class=\"eyebrow\" id=\"en-eyebrow\"><span class=\"livedot\"></span>Potenza adesso <span id=\"en-age\"></span></p>\n            <h3 id=\"en-title\">Consumo basso</h3>\n            <p class=\"d\" id=\"en-sub\">Misura generale della casa</p>\n            <div class=\"en-chips\" id=\"en-chips\"></div>\n          </div>\n        </article>\n        <article class=\"card en-chart\">\n          <div class=\"en-chart-head\">\n            <h3>Andamento</h3>\n            <div class=\"rchips\" id=\"en-range\" role=\"group\" aria-label=\"Periodo\">\n              <button type=\"button\" data-r=\"3h\" aria-pressed=\"false\">3 ore</button><button type=\"button\" data-r=\"24h\" aria-pressed=\"true\">24 ore</button><button type=\"button\" data-r=\"7g\" aria-pressed=\"false\">7 giorni</button>\n            </div>\n          </div>\n          <div class=\"en-plot\" id=\"en-plot\"><svg viewBox=\"0 0 600 170\" preserveAspectRatio=\"none\" id=\"en-svg\" aria-hidden=\"true\"></svg><div class=\"en-tip\" id=\"en-tip\" hidden></div><div class=\"en-empty\" id=\"en-empty\" hidden>Storico non disponibile</div></div>\n          <div class=\"en-axis\" id=\"en-axis\"></div>\n          <div class=\"en-stats\" id=\"en-stats\"></div>\n        </article>\n      </div>\n      <button type=\"button\" class=\"card price-bar\" id=\"en-price\" style=\"--i:1\" aria-label=\"Imposta la tariffa dell'energia\">\n        <span class=\"pb-ico\"><i class=\"mdi mdi-currency-eur\"></i></span>\n        <span class=\"pb-txt\"><b id=\"pb-main\">Tariffa</b><small id=\"pb-sub\"></small></span>\n        <span class=\"pb-cta\"><i class=\"mdi mdi-pencil\"></i><span id=\"pb-cta\">Imposta</span></span>\n      </button>\n      <div class=\"kpis\" id=\"en-kpis\" style=\"--i:1\" title=\"Tocca per cambiare la tariffa\"></div>\n      <article class=\"card en-days en-bands\" id=\"en-bands\" style=\"--i:2\" hidden>\n        <div class=\"en-chart-head\"><h3>Consumi per fascia</h3>\n          <div class=\"rchips\" id=\"tb-per\" role=\"group\" aria-label=\"Periodo\"><button type=\"button\" data-p=\"today\">Oggi</button><button type=\"button\" data-p=\"month\">Mese</button><button type=\"button\" data-p=\"lmonth\">Mese scorso</button><button type=\"button\" data-p=\"year\">Anno</button></div></div>\n        <div class=\"tb-bar\" id=\"tb-bar\"></div>\n        <div class=\"tb-rows\" id=\"tb-rows\"></div>\n        <p class=\"note-sm\" id=\"tb-note\" hidden>Per dividere i consumi per fascia serve il contatore dei kWh della casa (Stanze e dispositivi \u2192 Energia): Home Assistant ne registra una lettura ogni ora.</p>\n      </article>\n      <article class=\"card en-days\" style=\"--i:2\">\n        <div class=\"en-chart-head\"><h3><span id=\"en-days-t\">Consumo giornaliero</span> <small>ultimi 14 giorni</small></h3>\n          <div class=\"rchips\" id=\"en-dunit\" role=\"group\" aria-label=\"Unit\u00e0\"><button type=\"button\" data-u=\"kwh\" aria-pressed=\"true\">kWh</button><button type=\"button\" data-u=\"eur\" aria-pressed=\"false\">\u20ac</button></div></div>\n        <div class=\"days\" id=\"en-days\"></div>\n        <div class=\"en-stats\" id=\"en-days-sum\" style=\"margin-top:12px\"></div>\n      </article>\n      <div style=\"--i:3\">\n        <h2 class=\"sec-title\">Elettrodomestici <small>consumo adesso e oggi</small><button class=\"sec-edit home-edit\" type=\"button\" data-home=\"energy\"><i class=\"mdi mdi-pencil\"></i>Modifica</button></h2>\n        <div class=\"share\" id=\"en-share\"></div>\n        <div class=\"apps\" id=\"en-apps\"></div>\n      </div>\n      <!-- Infrastruttura & Gruppo di Continuit\u00e0 (Server HA OS / UPS NUT) -->\n      <div style=\"--i:3.5\" id=\"infra-wrap\" hidden>\n        <h2 class=\"sec-title\">Infrastruttura & Gruppo di Continuit\u00e0 <small id=\"infra-sub\">Server \u00b7 UPS</small></h2>\n        <div class=\"infra-grid\">\n          <article class=\"card infra-card\" id=\"infra-server\">\n            <div class=\"inf-head\">\n              <span class=\"inf-ico\"><i class=\"mdi mdi-server\"></i></span>\n              <div>\n                <h4 id=\"srv-name\">Home Assistant OS</h4>\n                <small id=\"srv-uptime\">Uptime: --</small>\n              </div>\n            </div>\n            <div class=\"inf-gauges\">\n              <div class=\"inf-g-item\">\n                <span class=\"ig-label\">CPU</span>\n                <b class=\"ig-val\" id=\"srv-cpu\">-- %</b>\n                <div class=\"ig-bar\"><i id=\"srv-cpu-bar\" style=\"width:0%\"></i></div>\n              </div>\n              <div class=\"inf-g-item\">\n                <span class=\"ig-label\">RAM</span>\n                <b class=\"ig-val\" id=\"srv-ram\">-- %</b>\n                <div class=\"ig-bar\"><i id=\"srv-ram-bar\" style=\"width:0%\"></i></div>\n              </div>\n              <div class=\"inf-g-item\">\n                <span class=\"ig-label\">Temp</span>\n                <b class=\"ig-val\" id=\"srv-temp\">-- \u00b0C</b>\n                <div class=\"ig-bar\"><i id=\"srv-temp-bar\" style=\"width:0%\"></i></div>\n              </div>\n            </div>\n          </article>\n          <article class=\"card infra-card\" id=\"infra-ups\">\n            <div class=\"inf-head\">\n              <span class=\"inf-ico ups-ico\"><i class=\"mdi mdi-battery-charging\" id=\"ups-status-ico\"></i></span>\n              <div>\n                <h4 id=\"ups-name\">UPS NUT</h4>\n                <small id=\"ups-status-txt\">Alimentazione da rete</small>\n              </div>\n              <span class=\"ups-batt-badge\" id=\"ups-batt-val\">100%</span>\n            </div>\n            <div class=\"inf-stats\">\n              <div class=\"ups-stat\"><span class=\"us-lbl\">Autonomia</span><b class=\"us-val\" id=\"ups-runtime\">-- min</b></div>\n              <div class=\"ups-stat\"><span class=\"us-lbl\">Carico W</span><b class=\"us-val\" id=\"ups-load\">-- W</b></div>\n              <div class=\"ups-stat\"><span class=\"us-lbl\">Tensione</span><b class=\"us-val\" id=\"ups-volt\">-- V</b></div>\n            </div>\n            <div class=\"ups-bar-wrap\"><div class=\"ups-bar\" id=\"ups-bar\" style=\"width:100%\"></div></div>\n          </article>\n        </div>\n      </div>\n    </section>\n\n    <footer class=\"note\">Aurora Glass \u00b7 anteprima: non riflette dati reali di un impianto. <a href=\"/progetti/aurora-glass-v3?utm_source=demo&amp;utm_medium=referral&amp;utm_campaign=aurora-glass&amp;utm_content=footer\" data-demo>Guida completa e installazione</a></footer>\n  </main>\n</div>\n\n</div><!-- /scroll -->\n\n<nav class=\"dock\" aria-label=\"Navigazione\">\n  <button type=\"button\" data-view=\"home\" aria-current=\"page\"><i class=\"mdi mdi-home-variant\"></i><span>Casa</span></button>\n  <button type=\"button\" data-view=\"sic\"><i class=\"mdi mdi-shield-home\"></i><span>Sicurezza</span></button>\n  <button type=\"button\" data-view=\"en\"><i class=\"mdi mdi-lightning-bolt\"></i><span>Energia</span></button>\n  <span class=\"sep\" aria-hidden=\"true\"></span>\n  <button type=\"button\" id=\"dock-scenes\"><i class=\"mdi mdi-palette\"></i><span>Scene</span></button>\n  <button type=\"button\" id=\"dock-off\"><i class=\"mdi mdi-lightbulb-off-outline\"></i><span>Spegni tutto</span></button>\n  <button type=\"button\" id=\"dock-style\"><i class=\"mdi mdi-palette-swatch-variant\"></i><span>Stile</span></button>\n</nav>\n<div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\"><i class=\"mdi mdi-check-circle\"></i><span id=\"toast-text\"></span></div>\n\n<!-- ===================== PANNELLO STILE ===================== -->\n<div class=\"scrim\" id=\"scrim\"></div>\n<aside class=\"drawer\" id=\"drawer\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"dr-title\" aria-hidden=\"true\">\n  <div class=\"dr-head\"><h2 id=\"dr-title\">Personalizza lo stile</h2><button class=\"icon-btn\" id=\"dr-close\" type=\"button\" aria-label=\"Chiudi\"><i class=\"mdi mdi-close\"></i></button></div>\n  <div class=\"dr-body\">\n    <section class=\"dr-sec\"><h3><i class=\"mdi mdi-earth\"></i>Mondo <small>10 paesaggi animati, tutti con alba, giorno, tramonto e notte</small></h3><div class=\"worlds\" id=\"worlds\"></div></section>\n    <section class=\"dr-sec\"><h3><i class=\"mdi mdi-clock-outline\"></i>Ora del giorno <small>simula cielo e colori</small></h3>\n      <div class=\"drow\"><i class=\"mdi mdi-weather-sunset\" id=\"phase-icon\"></i><input class=\"ph\" type=\"range\" id=\"phase-range\" min=\"0\" max=\"24\" step=\"0.25\" value=\"21\" aria-label=\"Simula l'ora del giorno\"><output id=\"phase-out\">21:00</output></div>\n      <button class=\"btn ghost wide\" id=\"phase-real\" type=\"button\" style=\"margin-top:8px\"><i class=\"mdi mdi-clock-check-outline\"></i>Usa l'ora reale</button>\n    </section>\n    <section class=\"dr-sec\"><h3><i class=\"mdi mdi-weather-partly-rainy\"></i>Meteo ed effetti <small>si sovrappongono a qualsiasi mondo</small></h3>\n      <div class=\"fxgrid\" id=\"fxgrid\"></div>\n      <div class=\"row\" style=\"margin-top:10px\"><span class=\"grow\">Anche sullo sfondo della pagina<small>Particelle dietro a tutte le card</small></span><button class=\"toggle\" id=\"fx-page-toggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"Effetto su tutta la pagina\"></button></div>\n    </section>\n    <section class=\"dr-sec\"><h3><i class=\"mdi mdi-shuffle-variant\"></i>Sorpresa</h3>\n      <div class=\"row\"><span class=\"grow\">Cambia mondo ogni 30 secondi<small>Una playlist di paesaggi</small></span><button class=\"toggle\" id=\"cycle-toggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"Cambia mondo automaticamente\"></button></div>\n    </section>\n    <section class=\"dr-sec\"><h3><i class=\"mdi mdi-gesture-tap-button\"></i>Pulsanti</h3>\n      <div class=\"segm\" id=\"btn-style\"><button type=\"button\" data-v=\"img\" aria-pressed=\"true\">Immagini e GIF</button><button type=\"button\" data-v=\"icon\" aria-pressed=\"false\">Icone MDI</button><button type=\"button\" data-v=\"compact\" aria-pressed=\"false\">Compatti</button></div>\n      <button class=\"btn wide\" id=\"edit-start\" type=\"button\" style=\"margin-top:10px\"><i class=\"mdi mdi-image-edit\"></i>Modifica le immagini dei pulsanti</button>\n    </section>\n    <section class=\"dr-sec\"><h3><i class=\"mdi mdi-thermostat\"></i>Stile Clima & Riscaldamento</h3>\n      <div class=\"segm\" id=\"clima-style\"><button type=\"button\" data-v=\"split\" aria-pressed=\"true\">Split AC</button><button type=\"button\" data-v=\"thermostat\" aria-pressed=\"false\">Cronotermostato</button></div>\n    </section>\n    <section class=\"dr-sec\"><h3><i class=\"mdi mdi-robot-vacuum\"></i>Modello Robot</h3>\n      <div class=\"segm\" id=\"robot-style\"><button type=\"button\" data-v=\"roborock\" aria-pressed=\"true\">Roborock</button><button type=\"button\" data-v=\"dreame\" aria-pressed=\"false\">Dreame</button><button type=\"button\" data-v=\"roomba\" aria-pressed=\"false\">Roomba</button><button type=\"button\" data-v=\"mower\" aria-pressed=\"false\">Tagliaerba</button></div>\n    </section>\n    <section class=\"dr-sec home-edit\"><h3><i class=\"mdi mdi-home-edit-outline\"></i>Casa <small>stanze, luci, sensori, clima ed energia</small></h3>\n      <button class=\"btn wide\" type=\"button\" data-home=\"rooms\"><i class=\"mdi mdi-home-edit-outline\"></i>Stanze e dispositivi</button>\n    </section>\n    <section class=\"dr-sec\"><button class=\"btn ghost wide\" id=\"reset-all\" type=\"button\"><i class=\"mdi mdi-restore\"></i>Ripristina tutto</button></section>\n  </div>\n</aside>\n\n<!-- ===================== EDITOR IMMAGINI ===================== -->\n<div class=\"modal\" id=\"editor\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"ed-title\" aria-hidden=\"true\">\n  <div class=\"mcard\">\n    <div class=\"mhead\"><h2><span id=\"ed-title\">Modifica immagine</span><small id=\"ed-sub\"></small></h2><button class=\"icon-btn\" id=\"ed-close\" type=\"button\" aria-label=\"Chiudi\"><i class=\"mdi mdi-close\"></i></button></div>\n    <div class=\"slots\" id=\"ed-slots\"></div>\n    <div>\n      <div class=\"libtabs\" id=\"lib-tabs\" role=\"group\" aria-label=\"Libreria\"></div>\n      <div class=\"lib\" id=\"lib\" style=\"margin-top:10px\"></div>\n    </div>\n    <p class=\"note-sm\">Puoi anche trascinare un file (PNG, JPG, GIF animata, WebP) sopra un riquadro. Le immagini scelte restano salvate in questo browser.</p>\n    <div class=\"mfoot\"><button class=\"btn ghost\" id=\"ed-reset\" type=\"button\"><i class=\"mdi mdi-restore\"></i>Ripristina originale</button><button class=\"btn\" id=\"ed-done\" type=\"button\"><i class=\"mdi mdi-check\"></i>Fatto</button></div>\n  </div>\n</div>\n\n<div class=\"modal\" id=\"codebox\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"code-title\" aria-hidden=\"true\">\n  <div class=\"mcard\" style=\"width:min(360px,100%)\">\n    <div class=\"mhead\"><h2><span id=\"code-title\">Inserisci il codice</span><small id=\"code-sub\"></small></h2></div>\n    <input class=\"code-in\" id=\"code-in\" type=\"password\" inputmode=\"numeric\" autocomplete=\"off\" aria-label=\"Codice allarme\">\n    <div class=\"mfoot\"><button class=\"btn ghost\" id=\"code-cancel\" type=\"button\">Annulla</button><button class=\"btn\" id=\"code-ok\" type=\"button\">Conferma</button></div>\n  </div>\n</div>\n<!-- Stazione meteo (Ecowitt, Netatmo\u2026): temperatura e umidit\u00e0 fuori e dentro, vento, pioggia, UV, pressione, fulmini -->\n<div class=\"modal\" id=\"wsbox\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"ws-title\" aria-hidden=\"true\">\n  <div class=\"mcard\" style=\"width:min(560px,100%)\">\n    <div class=\"mhead\"><h2><span id=\"ws-title\">Stazione Meteo</span><small id=\"ws-sub\">tocca un valore per lo storico</small></h2><button class=\"icon-btn\" id=\"ws-close\" type=\"button\" aria-label=\"Chiudi\"><i class=\"mdi mdi-close\"></i></button></div>\n    <div class=\"ws-grid\" id=\"ws-grid\"></div>\n  </div>\n</div>\n<!-- Colori ed effetti di una luce RGB -->\n<div class=\"modal\" id=\"colorbox\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"lc-title\" aria-hidden=\"true\">\n  <div class=\"mcard\" style=\"width:min(460px,100%)\">\n    <div class=\"mhead\"><h2><span id=\"lc-title\">Colori ed effetti</span><small id=\"lc-sub\"></small></h2><button class=\"icon-btn\" id=\"lc-close\" type=\"button\" aria-label=\"Chiudi\"><i class=\"mdi mdi-close\"></i></button></div>\n    <div class=\"lc-sec\" id=\"lc-colors-sec\"><h5>Colore</h5><div class=\"lc-sw\" id=\"lc-colors\"></div><label class=\"lc-pick\"><input type=\"color\" id=\"lc-custom\" value=\"#ff8a3d\"><span>Scegli un altro colore</span></label></div>\n    <div class=\"lc-sec\" id=\"lc-temps-sec\"><h5>Bianco</h5><div class=\"lc-sw lc-white\" id=\"lc-temps\"></div></div>\n    <div class=\"lc-sec\" id=\"lc-bri-sec\"><h5>Luminosit\u00e0 <b id=\"lc-bri-val\">--</b></h5><input class=\"lc-range\" type=\"range\" id=\"lc-bri\" min=\"1\" max=\"100\" step=\"1\" value=\"60\" aria-label=\"Luminosit\u00e0\"></div>\n    <div class=\"lc-sec\" id=\"lc-fx-sec\"><h5>Effetti</h5><div class=\"lc-fx\" id=\"lc-fx\"></div></div>\n    <div class=\"mfoot\"><button class=\"btn ghost\" id=\"lc-more\" type=\"button\"><i class=\"mdi mdi-tune-variant\"></i>Altre impostazioni</button><button class=\"btn\" id=\"lc-done\" type=\"button\"><i class=\"mdi mdi-check\"></i>Fatto</button></div>\n  </div>\n</div>\n<div class=\"modal\" id=\"pricebox\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"pr-title\" aria-hidden=\"true\">\n  <div class=\"mcard\" style=\"width:min(440px,100%)\">\n    <div class=\"mhead\"><h2><span id=\"pr-title\">Costo dell'energia</span><small>Quanto paghi un kWh in bolletta</small></h2><button class=\"icon-btn\" id=\"pr-close\" type=\"button\" aria-label=\"Chiudi\"><i class=\"mdi mdi-close\"></i></button></div>\n    <div class=\"pr-mode\" id=\"pr-mode\" role=\"group\" aria-label=\"Tipo di tariffa\" hidden>\n      <button type=\"button\" data-m=\"one\"><b>Tariffa unica</b><small>un prezzo solo</small></button>\n      <button type=\"button\" data-m=\"f23\"><b>Due fasce</b><small>F1 e F23</small></button>\n      <button type=\"button\" data-m=\"f123\"><b>Tre fasce</b><small>F1, F2 e F3</small></button>\n      <button type=\"button\" data-m=\"entity\"><b>Da un sensore</b><small>prezzo variabile</small></button>\n    </div>\n    <div class=\"pr-one\" id=\"pr-one\">\n    <div class=\"pr-field\">\n      <button class=\"icon-btn\" id=\"pr-minus\" type=\"button\" aria-label=\"Diminuisci\"><i class=\"mdi mdi-minus\"></i></button>\n      <label class=\"pr-box\"><input id=\"pr-in\" type=\"number\" inputmode=\"decimal\" step=\"0.001\" min=\"0\" max=\"5\" aria-label=\"Prezzo in euro per kWh\"><span>\u20ac / kWh</span></label>\n      <button class=\"icon-btn\" id=\"pr-plus\" type=\"button\" aria-label=\"Aumenta\"><i class=\"mdi mdi-plus\"></i></button>\n    </div>\n    <div class=\"pr-pre\" id=\"pr-pre\"></div>\n    <p class=\"pr-hint\" id=\"pr-hint\" hidden></p>\n    <details class=\"pr-calc\" id=\"pr-calc\">\n      <summary><i class=\"mdi mdi-calculator-variant\"></i>Non lo so: calcolalo dalla bolletta</summary>\n      <div class=\"pr-calc-in\">\n        <label>Totale da pagare<span><input id=\"pr-bill\" type=\"number\" inputmode=\"decimal\" step=\"0.01\" min=\"0\" placeholder=\"es. 84,50\"> \u20ac</span></label>\n        <label>kWh consumati<span><input id=\"pr-kwh\" type=\"number\" inputmode=\"decimal\" step=\"1\" min=\"0\" placeholder=\"es. 210\"> kWh</span></label>\n      </div>\n      <p class=\"pr-calc-out\" id=\"pr-calc-out\"></p>\n      <p class=\"note-sm\">Dividere il totale per i kWh include anche quota fissa, trasporto e imposte: \u00e8 il costo reale di ogni kWh che consumi.</p>\n    </details>\n    </div>\n    <div class=\"pr-bands\" id=\"pr-bands\" hidden></div>\n    <div class=\"pr-bands\" id=\"pr-entity\" hidden></div>\n    <button class=\"linkb pr-more\" id=\"pr-more\" type=\"button\"><i class=\"mdi mdi-clock-outline\"></i>Ho una tariffa a fasce o variabile</button>\n    <p class=\"note-sm\" id=\"pr-where\"></p>\n    <div class=\"mfoot\"><button class=\"btn ghost\" id=\"pr-cancel\" type=\"button\">Annulla</button><button class=\"btn\" id=\"pr-ok\" type=\"button\"><i class=\"mdi mdi-check\"></i>Salva tariffa</button></div>\n  </div>\n</div>\n<!-- ===================== STANZE E DISPOSITIVI (solo amministratori, dentro Home Assistant) ===================== -->\n<div class=\"modal\" id=\"homebox\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"hb-title\" aria-hidden=\"true\">\n  <div class=\"mcard hb\">\n    <div class=\"mhead\"><h2><span id=\"hb-title\">Stanze e dispositivi</span><small>Cosa mostra la plancia: vale su tutti i tablet e i telefoni</small></h2><button class=\"icon-btn\" id=\"hb-close\" type=\"button\" aria-label=\"Chiudi\"><i class=\"mdi mdi-close\"></i></button></div>\n    <div class=\"libtabs\" id=\"hb-tabs\" role=\"tablist\" aria-label=\"Sezioni\"></div>\n    <div class=\"hb-body\" id=\"hb-body\"></div>\n    <div class=\"mfoot\"><button class=\"btn ghost\" id=\"hb-cancel\" type=\"button\">Annulla</button><button class=\"btn\" id=\"hb-save\" type=\"button\" disabled><i class=\"mdi mdi-content-save-outline\"></i>Salva</button></div>\n    <div class=\"hk\" id=\"hb-pick\" hidden>\n      <div class=\"mhead\"><h2><span id=\"hk-title\">Scegli</span><small id=\"hk-sub\"></small></h2><button class=\"icon-btn\" id=\"hk-close\" type=\"button\" aria-label=\"Chiudi\"><i class=\"mdi mdi-close\"></i></button></div>\n      <label class=\"hk-search\"><i class=\"mdi mdi-magnify\"></i><input id=\"hk-q\" type=\"search\" autocomplete=\"off\" placeholder=\"Cerca per nome, stanza o entit\u00e0\" aria-label=\"Cerca per nome, stanza o entit\u00e0\"></label>\n      <div class=\"hk-list\" id=\"hk-list\" role=\"listbox\" aria-labelledby=\"hk-title\"></div>\n      <div class=\"mfoot\"><span class=\"note-sm\" id=\"hk-count\"></span><button class=\"btn\" id=\"hk-done\" type=\"button\"><i class=\"mdi mdi-check\"></i>Fatto</button></div>\n    </div>\n  </div>\n</div>\n</div><!-- /shell -->";
  var PROPS = "@property --b1 { syntax: '<color>'; inherits: true; initial-value: #7C5CFF; }\n@property --b2 { syntax: '<color>'; inherits: true; initial-value: #3B82F6; }\n@property --b3 { syntax: '<color>'; inherits: true; initial-value: #22D3EE; }\n@property --a1 { syntax: '<color>'; inherits: true; initial-value: #7C5CFF; }\n@property --a2 { syntax: '<color>'; inherits: true; initial-value: #D946EF; }\n@property --win { syntax: '<color>'; inherits: true; initial-value: #FFD27A; }";
  var BUILD_ASSETS = "/aurora_glass/btn/";
  /* riferimento preso subito: se nella stessa pagina c'è anche la vecchia scheda Aurora v3 (risorsa /local/ o HACS),
     il suo window.AuroraApp non deve sostituire quello di questa versione */
  var App = window.AuroraApp;
  if (window.AuroraAppPrima) window.AuroraApp = window.AuroraAppPrima;
  /* nomi con la versione per la pagina della barra laterale: dopo un aggiornamento la versione nuova
     non trova mai i nomi già occupati da quella vecchia rimasta in memoria nel browser */
  var VER = "3.10.1".replace(/\./g, "-");
  var CARD_TAG = "aurora-glass-card-" + VER, PANEL_TAG = "aurora-glass-panel-" + VER;
  var OVERRIDES = [
    ":host { display: block; position: relative; --lp: absolute; --sp: absolute; --so: hidden auto; height: var(--aurora-height, calc(100vh - var(--header-height, 56px))); min-height: 520px; overflow: hidden; }",
    ".shell { height: 100%; min-height: 0; overflow: hidden; background: var(--bg); }",
    "i.mdi { display: inline-flex; align-items: center; justify-content: center; line-height: 1; vertical-align: middle; }",
    "i.mdi ha-icon { --mdc-icon-size: 1em; display: flex; width: 1em; height: 1em; }",
    ".scroll { scrollbar-width: thin; }",
    ":host([data-menu]) .topbar .wrap { padding-left: 60px; }",
    /* le finestre (immagini, tariffa, stanze e dispositivi) sotto il pulsante del menu di Home Assistant */
    ":host([data-menu]) .modal { padding-top: 64px; }",
    ":host([data-menu]) .mcard.hb { height: min(900px, calc(100dvh - 80px)); }"
  ].join("\n");

  // Le immagini stanno accanto al file: /hacsfiles/aurora-glass-v3/ (HACS), /aurora_glass/ (integrazione) o /local/aurora-v3/ (a mano).
  function defaultAssets() {
    if (BUILD_ASSETS) return BUILD_ASSETS;
    var s = document.querySelector('script[src*="aurora-v3.js"]');
    return s ? s.src.replace(/aurora-v3\.js.*$/, "btn/") : "/local/aurora-v3/btn/";
  }
  function boot() {
    if (document.getElementById("aurora-v3-global")) return;
    var st = document.createElement("style"); st.id = "aurora-v3-global"; st.textContent = PROPS; document.head.appendChild(st);
    var l = document.createElement("link"); l.id = "aurora-v3-fonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Sora:wght@500;600;700;800&display=swap";
    document.head.appendChild(l);
  }
  function haLang(h, cfg) {
    if (cfg.language && cfg.language !== "auto") return cfg.language;
    return (h && ((h.locale && h.locale.language) || h.language)) || "";
  }

  class AuroraV3Card extends HTMLElement {
    constructor() { super(); this._root = this.attachShadow({ mode: "open" }); this._app = null; this._hass = null; this._config = null; this._sig = ""; }
    setConfig(config) {
      config = config || {};
      var sig = JSON.stringify(config);
      if (sig === this._sig) return;
      this._config = config; this._sig = sig;
      if (this._app) this._unmount();
      if (this._hass) this._mount();
    }
    /* si monta quando ci sono sia la config sia hass: servono la lingua e i nomi delle entità */
    _mount() {
      boot();
      var style = document.createElement("style"); style.textContent = CSS + "\n" + OVERRIDES;
      var wrap = document.createElement("div"); wrap.innerHTML = HTML;
      this._root.appendChild(style);
      while (wrap.firstChild) this._root.appendChild(wrap.firstChild);
      var self = this, cfg = JSON.parse(this._sig || "{}");
      this._app = new App({
        root: this._root, host: this, layer: this._root.querySelector("#shell"), scroll: this._root.querySelector("#scroll"),
        assets: cfg.assets || defaultAssets(), live: true, embedded: true, haIcons: true, config: cfg, hass: this._hass, lang: haLang(this._hass, cfg), version: "3.10.1",
        call: function (domain, service, data) { return self._hass.callService(domain, service, data); },
        moreInfo: function (entityId) { self.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: entityId } })); }
      });
      this._app.setHass(this._hass);
      if (!this.isConnected) this._app.stop();
    }
    _unmount() {
      try { this._app.destroy(); } catch (e) {}
      this._app = null;
      while (this._root.firstChild) this._root.removeChild(this._root.firstChild);
    }
    set hass(h) { this._hass = h; if (this._app) this._app.setHass(h); else if (this._config) this._mount(); }
    get hass() { return this._hass; }
    getCardSize() { return 20; }
    getLayoutOptions() { return { grid_columns: 12, grid_rows: 12 }; }
    connectedCallback() { if (this._app) this._app.start(); }
    disconnectedCallback() { if (this._app) this._app.stop(); }
    static getStubConfig() { return {}; }
  }
  /* aurora-glass-card è il nome di questa versione (lo usa la pagina della barra laterale);
     aurora-v3-card resta per le plance già fatte, se la vecchia scheda non l'ha già registrato */
  if (!customElements.get(CARD_TAG)) customElements.define(CARD_TAG, AuroraV3Card);
  if (!customElements.get("aurora-glass-card")) customElements.define("aurora-glass-card", class extends AuroraV3Card {});
  if (!customElements.get("aurora-v3-card")) customElements.define("aurora-v3-card", class extends AuroraV3Card {});

  /* pagina della barra laterale: Home Assistant le passa hass, narrow e panel (panel.config.card = config della scheda) */
  class AuroraGlassPanel extends HTMLElement {
    constructor() { super(); this._card = null; this._hass = null; this._panel = null; this._narrow = false; }
    connectedCallback() {
      if (this._card) return;
      this.style.display = "block"; this.style.height = "100%";
      this._card = document.createElement(CARD_TAG);
      this._card.style.setProperty("--aurora-height", "100dvh");
      this.appendChild(this._card);
      this._menu = document.createElement("button");
      this._menu.type = "button"; this._menu.setAttribute("aria-label", "Menu");
      this._menu.innerHTML = '<ha-icon icon="mdi:menu"></ha-icon>';
      this._menu.style.cssText = "position:fixed;top:max(10px,env(safe-area-inset-top));left:10px;z-index:20;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(15,18,40,.55);color:#fff;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:none;align-items:center;justify-content:center;cursor:pointer;padding:0";
      var self = this;
      this._menu.addEventListener("click", function () { self.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true })); });
      this.appendChild(this._menu);
      this._apply();
    }
    set hass(h) { this._hass = h; if (this._card) this._card.hass = h; }
    get hass() { return this._hass; }
    set narrow(v) { this._narrow = !!v; this._apply(); }
    get narrow() { return this._narrow; }
    set panel(p) { this._panel = p; this._apply(); }
    get panel() { return this._panel; }
    set route(r) {}
    _apply() {
      if (!this._card) return;
      var cfg = (this._panel && this._panel.config && this._panel.config.card) || {};
      this._card.setConfig(cfg);
      if (this._hass) this._card.hass = this._hass;
      this._menu.style.display = this._narrow ? "flex" : "none";
      if (this._narrow) this._card.setAttribute("data-menu", "1"); else this._card.removeAttribute("data-menu");
    }
  }
  if (!customElements.get(PANEL_TAG)) customElements.define(PANEL_TAG, AuroraGlassPanel);
  /* 3.10.1 · tra l'aggiornamento e il riavvio il file sul disco è già questo, ma Home Assistant ha in memoria la versione di prima
     e chiede la pagina con quel nome: se nessuno risponde la plancia resta vuota. La versione chiesta si legge dall'indirizzo del file,
     che Home Assistant scrive nella sua pagina (pagina appena aperta), o dall'elenco delle pagine (file caricato dopo) */
  function alsoAs(tag) { if (/^aurora-glass-panel-\d+(-\d+)*$/.test(tag || "") && !customElements.get(tag)) customElements.define(tag, class extends AuroraGlassPanel {}); }
  (document.documentElement.innerHTML.match(/aurora-v3\.js\?v=\d+(\.\d+)*/g) || []).forEach(function (u) { alsoAs("aurora-glass-panel-" + u.split("?v=")[1].replace(/\./g, "-")); });
  var main = document.querySelector("home-assistant"), pages = (main && main.hass && main.hass.panels) || {};
  Object.keys(pages).forEach(function (k) { var c = pages[k] && pages[k].config; alsoAs(c && c._panel_custom && c._panel_custom.name); });
  window.AuroraGlassPanelTag = PANEL_TAG;

  window.customCards = window.customCards || [];
  window.customCards.push({ type: "aurora-glass-card", name: "Aurora Glass", description: "Animated dashboard: worlds, weather effects and buttons made of images and GIFs." });
  console.info("%c AURORA GLASS %c " + "3.10.1" + " ", "background:#7C5CFF;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px", "background:#1b1740;color:#fff;border-radius:0 4px 4px 0;padding:2px 6px");
})();
