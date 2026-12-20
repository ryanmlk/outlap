/* Out Lap reference helpers: window.OutLap. Plain script, no framework.
   Used by the previews; also the reference implementation of the formatting,
   team-colour and chart rules described in the brand book. */
(function () {
  var NS = window.OutLap = window.OutLap || {};

  /* ---------- Icons: 24px grid, 1.75 stroke, currentColor ---------- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    check: '<path d="M5 12.5 10 17 19 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
    'alert-triangle': '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4.5M12 17.5v.01"/>',
    'alert-circle': '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.01"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    stopwatch: '<circle cx="12" cy="13" r="8"/><path d="M12 13V9M10 2h4M19 6l-1.5 1.5"/>',
    tyre: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
    send: '<path d="M4 12 20 4l-5 16-3-7-8-1z"/>',
    'wifi-off': '<path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M19 13a10 10 0 0 0-2.3-1.6M2 9a15 15 0 0 1 4.3-2.6M22 9a15 15 0 0 0-11-3.9M12 20v.01"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    filter: '<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    pause: '<path d="M7 4v16M17 4v16"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14-4.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4.5l2-2.5M20 20v-5h-5"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
    'arrow-up': '<path d="M12 19V5M6 11l6-6 6 6"/>',
    'arrow-down': '<path d="M12 5v14M6 13l6 6 6-6"/>',
    'chart-line': '<path d="M4 4v16h16"/><path d="m7 15 4-5 3 3 5-6"/>',
    'image-off': '<path d="M2 2l20 20M21 15V5a2 2 0 0 0-2-2H9M3 7v12a2 2 0 0 0 2 2h12M3 16l5-5 4 4M14 10h.01"/>'
  };
  NS.iconNames = Object.keys(P);
  NS.icon = function (name, cls) {
    return '<svg class="ol-icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || '') + '</svg>';
  };
  NS.logo = function (size) {
    size = size || 22;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M6 23.5A11 11 0 1 1 22 26.6" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="6" cy="23.5" r="3.6" fill="currentColor"/></svg>';
  };

  /* ---------- Formatting (content rules) ---------- */
  var MINUS = '\u2212';
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  NS.fmt = {
    lap: function (ms) { if (ms == null) return '—'; var m = Math.floor(ms / 60000), s = (ms % 60000) / 1000; return m + ':' + pad(s.toFixed(3), 6); },
    sector: function (ms) { return ms == null ? '—' : (ms / 1000).toFixed(3); },
    delta: function (ms) { if (ms == null) return '—'; if (Math.abs(ms) < 0.5) return '\u00b10.000'; return (ms > 0 ? '+' : MINUS) + (Math.abs(ms) / 1000).toFixed(3); },
    gap: function (ms, laps) { if (laps) return '+' + laps + (laps === 1 ? ' LAP' : ' LAPS'); return ms == null ? '—' : '+' + (ms / 1000).toFixed(3); },
    lapCounter: function (n, total) { return 'LAP ' + n + ' / ' + total; },
    speed: function (v) { return Math.round(v) + ' km/h'; },
    temp: function (v) { return v.toFixed(0) + ' \u00b0C'; }
  };

  /* ---------- Colour maths ---------- */
  function hexRgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function rgbHex(c) { return '#' + c.map(function (v) { return pad(Math.max(0, Math.min(255, Math.round(v))).toString(16), 2); }).join(''); }
  function lum(h) { return hexRgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(a, b, t) { var A = hexRgb(a), B = hexRgb(b); return rgbHex(A.map(function (v, i) { return v + (B[i] - v) * t; })); }
  NS.color = { contrast: contrast, mix: mix };

  /* ---------- Team colour rule ----------
     1. Use the team colour from the data as-is when it has >= 3:1 against the chart surface.
     2. Otherwise step it toward the theme's ink (lighter on dark, darker on light) in 5% steps until it reaches 3:1.
        A white team colour on the light theme becomes a mid grey; a near-black one on dark becomes a mid grey.
     3. Placeholders (initials on the team colour) use the raw team colour as fill and pick the ink with
        the higher contrast; if neither reaches 4.5:1 the fill is stepped toward black until one does. */
  NS.team = {
    line: function (hex, surface, ink) {
      var c = hex, t = 0;
      while (contrast(c, surface) < 3 && t < 1) { t += 0.05; c = mix(hex, ink, t); }
      return c;
    },
    placeholder: function (hex) {
      var fill = hex, t = 0;
      function best(f) { var w = contrast('#ffffff', f), k = contrast('#0b0d10', f); return w >= k ? ['#ffffff', w] : ['#0b0d10', k]; }
      var b = best(fill);
      while (b[1] < 4.5 && t < 1) { t += 0.05; fill = mix(hex, '#000000', t); b = best(fill); }
      return { bg: fill, fg: b[0] };
    }
  };

  NS.css = function (name) { return getComputedStyle(document.documentElement).getPropertyValue('--' + name).trim(); };
  NS.reducedMotion = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /* ---------- Sample data (fictional teams and drivers; illustration only) ---------- */
  var teams = [
    ['Ferro', '#c8102e'], ['Volta', '#1e3a8a'], ['Halden', '#ffffff'], ['Aurum', '#e8b400'], ['Nordline', '#1b1b1b'],
    ['Corsa', '#ff7a00'], ['Kestrel', '#00a19b'], ['Marin', '#2563eb'], ['Tessera', '#7c3aed'], ['Pellar', '#6b7280']
  ];
  var codes = ['ALV', 'BRN', 'CAS', 'DOM', 'ELN', 'FAR', 'GIL', 'HAK', 'IVO', 'JAN', 'KOV', 'LAM', 'MOR', 'NAV', 'OKA', 'PAZ', 'QUI', 'ROS', 'SVE', 'TAN'];
  var firsts = ['Mateo', 'Luca', 'Noah', 'Elias', 'Sami', 'Theo', 'Pablo', 'Aki', 'Ivan', 'Jonas', 'Karl', 'Marco', 'Hugo', 'Diego', 'Kofi', 'Rafa', 'Owen', 'Enzo', 'Nils', 'Kenji'];
  var names = ['Alvarez', 'Bruno', 'Castell', 'Dominik', 'Elnar', 'Farrow', 'Gil', 'Hakala', 'Ivonne', 'Jansen', 'Kovac', 'Lamberti', 'Moreau', 'Navarro', 'Okafor', 'Paz', 'Quinn', 'Rossi', 'Svensson', 'Tanaka'];
  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  NS.sample = {
    teams: teams.map(function (t) { return { name: t[0], color: t[1] }; }),
    drivers: codes.map(function (c, i) { return { code: c, name: names[i], first: firsts[i], initials: firsts[i][0] + names[i][0], number: [4, 7, 11, 14, 16, 18, 21, 23, 27, 30, 31, 33, 41, 44, 55, 61, 63, 77, 81, 88][i], team: teams[Math.floor(i / 2)][0], color: teams[Math.floor(i / 2)][1], second: i % 2 === 1 }; }),
    rnd: function (s) { seed = s || 7; return rnd; },
    positions: function (laps) {
      seed = 11; var order = codes.slice(), out = {};
      codes.forEach(function (c) { out[c] = []; });
      for (var l = 1; l <= laps; l++) {
        for (var k = 0; k < 2; k++) { var i = Math.floor(rnd() * 19); if (rnd() < 0.35) { var t = order[i]; order[i] = order[i + 1]; order[i + 1] = t; } }
        order.forEach(function (c, p) { out[c].push(p + 1); });
      }
      return out;
    }
  };

  /* ---------- Minimal SVG chart builder (reference for the shared chart style) ---------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  NS.chart = function (o) {
    var W = o.width || 640, H = o.height || 240, m = o.margin || { t: 16, r: 44, b: 28, l: 44 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var x = function (v) { return m.l + (v - o.x[0]) / (o.x[1] - o.x[0]) * iw; };
    var y = function (v) { var t = (v - o.y[0]) / (o.y[1] - o.y[0]); return o.invertY ? m.t + t * ih : m.t + ih - t * ih; };
    var s = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.label || '') + '">';
    s += '<defs><pattern id="ol-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" class="band-vsc-bg"/><line x1="0" y1="0" x2="0" y2="6" class="hatch-line"/></pattern></defs>';
    (o.bands || []).forEach(function (b) {
      var x0 = x(b.from), x1 = x(b.to);
      s += '<rect class="band-' + b.kind + '" x="' + x0 + '" y="' + m.t + '" width="' + Math.max(2, x1 - x0) + '" height="' + ih + '"/>';
      s += '<text class="band-label lbl-' + b.kind + '" x="' + (x0 + 3) + '" y="' + (m.t + 10) + '">' + esc(b.label || b.kind.toUpperCase()) + '</text>';
    });
    s += '<g class="grid">';
    (o.yTicks || []).forEach(function (t) { s += '<line x1="' + m.l + '" x2="' + (m.l + iw) + '" y1="' + y(t) + '" y2="' + y(t) + '"/>'; });
    s += '</g><g class="axis"><line x1="' + m.l + '" x2="' + (m.l + iw) + '" y1="' + (m.t + ih) + '" y2="' + (m.t + ih) + '"/></g>';
    (o.yTicks || []).forEach(function (t) { s += '<g class="tick"><text x="' + (m.l - 6) + '" y="' + (y(t) + 4) + '" text-anchor="end">' + esc(o.yFmt ? o.yFmt(t) : t) + '</text></g>'; });
    (o.xTicks || []).forEach(function (t) { s += '<g class="tick"><text x="' + x(t) + '" y="' + (m.t + ih + 16) + '" text-anchor="middle">' + esc(o.xFmt ? o.xFmt(t) : t) + '</text></g>'; });
    if (o.xTitle) s += '<text class="axis-title" x="' + (m.l + iw) + '" y="' + (H - 2) + '" text-anchor="end">' + esc(o.xTitle) + '</text>';
    if (o.yTitle) s += '<text class="axis-title" x="' + m.l + '" y="' + (m.t - 4) + '">' + esc(o.yTitle) + '</text>';
    var series = (o.series || []).slice().sort(function (a, b) { return (a.z || 0) - (b.z || 0); });
    series.forEach(function (se) {
      var d = se.points.map(function (p, i) { return (i ? 'L' : 'M') + x(p[0]).toFixed(1) + ' ' + y(p[1]).toFixed(1); }).join('');
      if (se.step) d = se.points.map(function (p, i) { var px = x(p[0]).toFixed(1), py = y(p[1]).toFixed(1); return i ? 'H' + px + 'V' + py : 'M' + px + ' ' + py; }).join('');
      if (!se.muted) s += '<path class="halo" d="' + d + '"/>';
      s += '<path class="series' + (se.muted ? ' is-muted' : '') + (se.hi ? ' is-hi' : '') + '" d="' + d + '"' + (se.muted ? '' : ' style="stroke:' + se.color + '"') + (se.dash ? ' stroke-dasharray="' + se.dash + '"' : '') + ' data-key="' + esc(se.key || '') + '"/>';
      (se.markers || []).forEach(function (p) { s += '<circle cx="' + x(p[0]) + '" cy="' + y(p[1]) + '" r="4" fill="' + se.color + '" stroke="var(--chart-bg)" stroke-width="2"/>'; });
      if (se.endLabel) { var lp = se.points[se.points.length - 1]; s += '<text class="end-label" x="' + (x(lp[0]) + 6) + '" y="' + (y(lp[1]) + 4) + '">' + esc(se.endLabel) + '</text>'; }
    });
    (o.marks || []).forEach(function (mk) { s += '<path class="yellow-mark" d="M' + x(mk.at) + ' ' + (m.t + ih) + 'l-4 7h8z"><title>' + esc(mk.label) + '</title></path>'; });
    s += '<line class="crosshair" x1="0" x2="0" y1="' + m.t + '" y2="' + (m.t + ih) + '" visibility="hidden"/>';
    s += '</svg>';
    return { svg: s, x: x, y: y, m: m, iw: iw, ih: ih, invX: function (px) { return o.x[0] + (px - m.l) / iw * (o.x[1] - o.x[0]); } };
  };
  NS.legendSwatch = function (color, dash) {
    return '<svg width="22" height="10" aria-hidden="true"><line x1="1" y1="5" x2="21" y2="5" stroke="' + color + '" stroke-width="2.5" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/></svg>';
  };
})();
