/* G-SHOT · ilustraciones de los modos (volumen tipo plastilina, sin filtros para que vaya fino en el móvil) */
(function () {
  'use strict';
  var A = window.GA = {};
  var n = 0;
  function lg(id, x1, y1, x2, y2, stops) { return '<linearGradient id="' + id + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" gradientUnits="userSpaceOnUse">' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('') + '</linearGradient>'; }
  function rg(id, cx, cy, r, stops, fx, fy) { return '<radialGradient id="' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (fx != null ? ' fx="' + fx + '" fy="' + fy + '"' : '') + ' gradientUnits="userSpaceOnUse">' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('') + '</radialGradient>'; }
  function shadow(cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (ry || 5) + '" fill="#000" opacity=".28"/>'; }
  function wrap(defs, body) { var p = 'a' + (n++) + '_'; var s = '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>' + defs + '</defs>' + body + '</svg>'; return s.replace(/id="/g, 'id="' + p).replace(/url\(#/g, 'url(#' + p); }

  /* dado isométrico: caras con matriz y puntos dentro */
  var PIPS = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.27, .22], [.73, .22], [.27, .5], [.73, .5], [.27, .78], [.73, .78]] };
  function cube(x, y, s, c, pips, heart) {
    var h = s * 0.53, v = s * 1.13;
    var top = [x, y, x + s, y + h, x, y + 2 * h, x - s, y + h];
    function face(m, fill, val, pipc) {
      var out = '<path d="M0 0H1V1H0Z" transform="matrix(' + m.join(' ') + ')" fill="' + fill + '" stroke="' + fill + '" stroke-width=".06" stroke-linejoin="round"/>';
      (PIPS[val] || []).forEach(function (p) {
        if (heart) out += '<path transform="matrix(' + m.join(' ') + ') translate(' + p[0] + ' ' + p[1] + ') scale(.011)" d="M0 7C-10 0-7-9 0-4 7-9 10 0 0 7Z" fill="' + pipc + '"/>';
        else out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r=".1" transform="matrix(' + m.join(' ') + ')" fill="' + pipc + '"/>';
      });
      return out;
    }
    var mt = [s, h, -s, h, x, y], ml = [s, h, 0, v, x - s, y + h], mr = [s, -h, 0, v, x, y + 2 * h];
    return face(mt, c[0], pips[0], c[3]) + face(ml, c[1], pips[1], c[3]) + face(mr, c[2], pips[2], c[3]) +
      '<path d="M' + top[0] + ' ' + (top[1] + 1.5) + 'L' + (top[2] - 2) + ' ' + (top[3]) + '" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>';
  }

  var ART = {
    mezcla: function () {
      return wrap(lg('c1', 20, 20, 80, 100, [[0, '#ff6b8f'], [1, '#e11d48']]) + lg('c2', 30, 10, 90, 100, [[0, '#a78bfa'], [1, '#6d28d9']]) + lg('c3', 40, 20, 100, 100, [[0, '#5ee7d1'], [1, '#0d9488']]),
        shadow(60, 106, 40, 6) +
        '<g transform="rotate(-22 60 96)"><rect x="34" y="22" width="44" height="64" rx="9" fill="url(#c1)"/><rect x="38" y="26" width="36" height="56" rx="6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M56 44 47 57h7l-2 11 11-15h-7z" fill="#fff"/></g>' +
        '<g transform="rotate(0 60 96)"><rect x="38" y="16" width="44" height="64" rx="9" fill="url(#c2)"/><rect x="42" y="20" width="36" height="56" rx="6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M60 55s-11-6-11-13a5.6 5.6 0 0 1 11-2 5.6 5.6 0 0 1 11 2c0 7-11 13-11 13Z" fill="#fff"/></g>' +
        '<g transform="rotate(22 60 96)"><rect x="42" y="22" width="44" height="64" rx="9" fill="url(#c3)"/><rect x="46" y="26" width="36" height="56" rx="6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M60 41a6 6 0 1 1 8 5.5c-2 .9-3 2-3 4" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="65" cy="58" r="2.6" fill="#fff"/></g>' +
        '<path d="M96 14l2.6 7 7 2.6-7 2.6L96 33l-2.6-7-7-2.6 7-2.6z" fill="#ffe27a"/><circle cx="20" cy="28" r="3" fill="#fff" opacity=".8"/>');
    },
    previa: function () {
      return wrap(lg('g', 0, 30, 0, 95, [[0, '#ffffff', .95], [1, '#d7e6ff', .75]]) + lg('l', 0, 55, 0, 92, [[0, '#ffd34d'], [1, '#ff8a00']]),
        shadow(60, 104, 40, 6) +
        '<g transform="rotate(-15 42 70)"><path d="M22 32h38l-6 60H28z" fill="url(#g)"/><path d="M25.5 56h31l-3.6 33H29z" fill="url(#l)"/><ellipse cx="41" cy="56" rx="15.5" ry="3" fill="#ffe38a"/><path d="M22 32h38" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M29 38l-1.6 46" stroke="#fff" stroke-width="3.2" stroke-opacity=".7" stroke-linecap="round"/></g>' +
        '<g transform="rotate(15 78 70)"><path d="M60 32h38l-6 60H66z" fill="url(#g)"/><path d="M63.5 56h31l-3.6 33H67z" fill="url(#l)"/><ellipse cx="79" cy="56" rx="15.5" ry="3" fill="#ffe38a"/><path d="M60 32h38" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M67 38l-1.6 46" stroke="#fff" stroke-width="3.2" stroke-opacity=".7" stroke-linecap="round"/></g>' +
        '<circle cx="55" cy="24" r="3.4" fill="#ffd34d"/><circle cx="66" cy="16" r="2.4" fill="#ffd34d"/><circle cx="61" cy="30" r="2" fill="#ff8a00"/><path d="M60 4v8M48 9l4 6M72 9l-4 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>');
    },
    yonunca: function () {
      return wrap(lg('h', 30, 20, 90, 110, [[0, '#ffe066'], [.55, '#ffc21a'], [1, '#f08c00']]),
        shadow(60, 108, 34, 6) +
        '<path d="M40 102c-8-6-14-17-15-27l-3-17c-1-5 6-7 8-2l5 13V27c0-5 8-5 8 0v26V18c0-5 8-5 8 0v35V22c0-5 8-5 8 0v31V30c0-5 8-5 8 0v40c0 18-9 32-27 32Z" fill="url(#h)"/>' +
        '<path d="M43 30v20M51 22v22M59 26v20M67 34v18" stroke="#fff" stroke-opacity=".45" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M49 74c5 4 13 4 18 0" stroke="#c46a00" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="64" r="2.4" fill="#7a3f00"/><circle cx="64" cy="64" r="2.4" fill="#7a3f00"/>' +
        '<circle cx="95" cy="26" r="13" fill="#ff2e63"/><path d="M89 20l12 12M101 20 89 32" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>');
    },
    verdad: function () {
      return wrap(lg('b', 10, 10, 70, 80, [[0, '#6ea8ff'], [1, '#2457d6']]) + lg('p', 50, 40, 110, 110, [[0, '#ff7aa2'], [1, '#e11d48']]),
        shadow(62, 108, 40, 5) +
        '<path d="M14 22c0-7 6-12 13-12h34c7 0 13 5 13 12v22c0 7-6 12-13 12H40l-14 11 2-11h-1c-7 0-13-5-13-12Z" fill="url(#b)"/><path d="M20 20c2-4 5-5 9-5h28" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M37 27a8 8 0 1 1 11 7c-2 1-3 2-3 5" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="45" cy="47" r="3.2" fill="#fff"/>' +
        '<path d="M46 62c0-7 6-12 13-12h34c7 0 13 5 13 12v20c0 7-6 12-13 12h-1l2 11-14-11H59c-7 0-13-5-13-12Z" fill="url(#p)"/><path d="M52 60c2-4 5-5 9-5h26" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M76 61v16" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="76" cy="86" r="3.6" fill="#fff"/>');
    },
    probable: function () {
      return wrap(lg('g', 20, 20, 100, 100, [[0, '#ffe89a'], [.5, '#ffc21a'], [1, '#d97706']]) + lg('r', 0, 70, 0, 96, [[0, '#ffd34d'], [1, '#b45309']]),
        shadow(60, 104, 40, 6) +
        '<path d="M16 42 36 58 60 26l24 32 20-16-8 44H24Z" fill="url(#g)" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>' +
        '<rect x="22" y="82" width="76" height="16" rx="6" fill="url(#r)"/><path d="M28 86h64" stroke="#fff" stroke-opacity=".5" stroke-width="2.5" stroke-linecap="round"/>' +
        '<circle cx="60" cy="90" r="5" fill="#ff2e63"/><circle cx="40" cy="90" r="4" fill="#3d7bff"/><circle cx="80" cy="90" r="4" fill="#14c8a8"/>' +
        '<circle cx="16" cy="42" r="6" fill="#ffe89a"/><circle cx="60" cy="24" r="7" fill="#ffe89a"/><circle cx="104" cy="42" r="6" fill="#ffe89a"/>' +
        '<path d="M36 50l6 16M60 38v24" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>');
    },
    salseo: function () {
      return wrap(lg('t', 10, 20, 80, 90, [[0, '#5ee7c8'], [1, '#0f9e7f']]) + lg('k', 60, 10, 110, 60, [[0, '#ffb3c9'], [1, '#ff2e63']]),
        shadow(58, 106, 40, 6) +
        '<path d="M10 46c0-14 12-24 30-24h14c18 0 30 10 30 24s-12 24-30 24h-8L26 86l4-16c-12-3-20-12-20-24Z" fill="url(#t)"/><path d="M18 40c3-7 10-11 20-11" stroke="#fff" stroke-opacity=".5" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="32" cy="47" r="5" fill="#fff"/><circle cx="47" cy="47" r="5" fill="#fff"/><circle cx="62" cy="47" r="5" fill="#fff"/>' +
        '<path d="M70 14c0-6 5-10 11-10h16c6 0 11 4 11 10v10c0 6-5 10-11 10h-2l1 8-9-8h-5c-6 0-11-4-11-10Z" fill="url(#k)"/><path d="M89 10v11" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><circle cx="89" cy="28" r="2.6" fill="#fff"/>' +
        '<path d="M84 72c4 6 4 13 0 19 7-2 12-7 12-14 0-6-5-10-7-14 0 4-2 7-5 9Z" fill="#ff8a00"/>');
    },
    prefieres: function () {
      return wrap(lg('a', 10, 20, 60, 100, [[0, '#ff7ab6'], [1, '#db2777']]) + lg('b', 60, 20, 110, 100, [[0, '#67e8f9'], [1, '#0891b2']]),
        shadow(60, 106, 42, 6) +
        '<g transform="rotate(-10 34 60)"><rect x="12" y="24" width="44" height="66" rx="10" fill="url(#a)"/><text x="34" y="68" text-anchor="middle" font-family="Unbounded,Figtree,sans-serif" font-weight="800" font-size="34" fill="#fff">A</text><path d="M18 30h20" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/></g>' +
        '<g transform="rotate(10 86 60)"><rect x="64" y="24" width="44" height="66" rx="10" fill="url(#b)"/><text x="86" y="68" text-anchor="middle" font-family="Unbounded,Figtree,sans-serif" font-weight="800" font-size="34" fill="#fff">B</text><path d="M70 30h20" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/></g>' +
        '<circle cx="60" cy="56" r="15" fill="#16121b" stroke="#fff" stroke-width="3"/><text x="60" y="61.5" text-anchor="middle" font-family="Unbounded,Figtree,sans-serif" font-weight="800" font-size="14" fill="#ffc93c">o</text>');
    },
    trivial: function () {
      return wrap(rg('b', 52, 40, 44, [[0, '#fff8c4'], [.5, '#ffd94d'], [1, '#f59e0b']]) + lg('m', 0, 76, 0, 100, [[0, '#c7c2d1'], [1, '#6b6478']]),
        shadow(60, 108, 30, 5) +
        '<path d="M60 10c-20 0-34 14-34 32 0 12 6 20 13 27 4 4 6 8 6 12h30c0-4 2-8 6-12 7-7 13-15 13-27 0-18-14-32-34-32Z" fill="url(#b)"/>' +
        '<path d="M38 30c4-8 11-12 19-13" stroke="#fff" stroke-width="4" stroke-opacity=".8" stroke-linecap="round" fill="none"/>' +
        '<rect x="44" y="81" width="32" height="20" rx="5" fill="url(#m)"/><path d="M44 88h32M44 94h32" stroke="#4b4555" stroke-width="2"/><path d="M52 101h16l-3 5h-10z" fill="#4b4555"/>' +
        '<path d="M52 37a8 8 0 1 1 11 7c-2 1-3 3-3 6" stroke="#b45309" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="60" r="3.2" fill="#b45309"/>' +
        '<path d="M14 26l-7-4M106 26l7-4M18 52H9M102 52h9" stroke="#ffd94d" stroke-width="3.5" stroke-linecap="round"/>');
    },
    bomba: function () {
      return wrap(rg('b', 46, 52, 52, [[0, '#6b6578'], [.45, '#2a2532'], [1, '#09080b']]) + lg('c', 46, 0, 74, 0, [[0, '#8a8494'], [.5, '#e6e1ec'], [1, '#5f5968']]) + rg('s', 92, 18, 14, [[0, '#ffffff'], [.35, '#ffe066'], [.7, '#ff7a00', .8], [1, '#ff2e00', 0]]),
        shadow(56, 108, 36, 6) +
        '<circle cx="56" cy="68" r="38" fill="url(#b)"/><ellipse cx="42" cy="52" rx="12" ry="7" transform="rotate(-35 42 52)" fill="#fff" opacity=".22"/><circle cx="38" cy="49" r="3.4" fill="#fff" opacity=".55"/>' +
        '<rect x="45" y="24" width="22" height="13" rx="4" fill="url(#c)"/>' +
        '<path d="M56 25c0-10 8-15 16-12s10 8 18 4" fill="none" stroke="#c9a46b" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="92" cy="17" r="14" fill="url(#s)"/><path d="M92 6v22M81 17h22M85 10l14 14M99 10 85 24" stroke="#fff3b0" stroke-width="2" stroke-linecap="round"/>');
    },
    impostor: function () {
      return wrap(lg('m', 10, 30, 110, 90, [[0, '#a78bfa'], [.5, '#7c3aed'], [1, '#4c1d95']]) + lg('s', 0, 40, 0, 70, [[0, '#fff', .45], [1, '#fff', 0]]),
        shadow(60, 104, 40, 6) +
        '<path d="M8 50c8-16 26-20 40-12 4 3 8 3 12 3s8 0 12-3c14-8 32-4 40 12-4 22-18 30-32 28-8-1-12-8-20-8s-12 7-20 8C26 80 12 72 8 50Z" fill="url(#m)"/>' +
        '<path d="M14 50c8-14 24-16 34-10" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M26 54c5-6 14-7 20-1-6 6-15 6-20 1ZM74 53c6-6 15-5 20 1-5 5-14 5-20-1Z" fill="#16121b"/>' +
        '<circle cx="40" cy="54" r="2.2" fill="#fff"/><circle cx="86" cy="53" r="2.2" fill="#fff"/>' +
        '<path d="M60 70v26" stroke="#4c1d95" stroke-width="4" stroke-linecap="round"/><path d="M50 96h20" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M96 18c3 5 3 10 0 15M104 14c5 8 5 16 0 24" stroke="#c4b5fd" stroke-width="3" fill="none" stroke-linecap="round"/>');
    },
    oca: function () {
      return wrap(lg('gr', 0, 80, 0, 110, [[0, '#4ade80'], [1, '#15803d']]) + lg('w', 30, 30, 90, 100, [[0, '#ffffff'], [1, '#d8d2c6']]),
        '<ellipse cx="60" cy="98" rx="52" ry="14" fill="url(#gr)"/><path d="M20 92l3-7 3 7M92 96l3-8 3 8M40 102l2-6 2 6" stroke="#166534" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="54" cy="78" rx="30" ry="17" fill="url(#w)"/>' +
        '<path d="M70 72c6-9 3-20 5-30 1-8 9-11 14-7 4 3 4 9-1 12-3 3-5 6-4 14" fill="url(#w)"/>' +
        '<path d="M88 30l12 4-12 4z" fill="#ff9f1c"/><circle cx="85.5" cy="31" r="2.2" fill="#16121b"/><circle cx="86.3" cy="30.2" r=".7" fill="#fff"/>' +
        '<path d="M32 76c9 3 20 3 28-2" stroke="#c9c1b2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M38 66c6-4 14-5 20-3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M44 93v8M58 93v8" stroke="#ff9f1c" stroke-width="4" stroke-linecap="round"/><path d="M40 101h8M54 101h8" stroke="#ff9f1c" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="22" cy="24" r="9" fill="#ffd34d"/><path d="M22 8v4M22 36v4M6 24h4M34 24h4" stroke="#ffd34d" stroke-width="3" stroke-linecap="round"/>');
    },
    botella: function () {
      return wrap(lg('g', 20, 30, 100, 90, [[0, '#5ee39a'], [.5, '#1e9a57'], [1, '#0b5d31']]) + lg('l', 0, 50, 0, 78, [[0, '#fff8ea'], [1, '#e9dcc3']]),
        shadow(60, 100, 46, 7) +
        '<g transform="rotate(-24 60 62)"><path d="M14 52c0-6 4-10 10-10h44c4 0 7-2 10-4l10-4h12c2 0 3 1 3 3v12c0 2-1 3-3 3H88l-10-4c-3-2-6-4-10-4" fill="url(#g)"/><path d="M14 52v20c0 6 4 10 10 10h44c4 0 7-2 10-4l10-4" fill="url(#g)"/>' +
        '<rect x="28" y="46" width="30" height="32" rx="3" fill="url(#l)"/><text x="43" y="66" text-anchor="middle" font-family="Unbounded,Figtree,sans-serif" font-weight="800" font-size="8" fill="#e11d48">G-SHOT</text>' +
        '<rect x="99" y="34" width="8" height="18" rx="2" fill="#f2c14e"/><path d="M20 50h34" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/></g>' +
        '<path d="M18 22a50 50 0 0 1 30-12M102 96a50 50 0 0 1-26 14" stroke="#fff" stroke-opacity=".7" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M44 6l6 4-6 4" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>');
    },
    ruleta: function () {
      var cols = ['#ff2e63', '#ffb020', '#8b5cf6', '#14c8a8', '#3d7bff', '#ff7a2f', '#ec4899', '#22c55e'], segs = '';
      for (var i = 0; i < 8; i++) { var a0 = i * Math.PI / 4 - Math.PI / 2, a1 = a0 + Math.PI / 4; segs += '<path d="M60 62L' + (60 + 40 * Math.cos(a0)).toFixed(1) + ' ' + (62 + 40 * Math.sin(a0)).toFixed(1) + 'A40 40 0 0 1 ' + (60 + 40 * Math.cos(a1)).toFixed(1) + ' ' + (62 + 40 * Math.sin(a1)).toFixed(1) + 'Z" fill="' + cols[i] + '"/>'; }
      return wrap(rg('sh', 48, 46, 50, [[0, '#fff', .35], [.6, '#fff', 0], [1, '#000', .25]]),
        shadow(60, 108, 38, 6) + '<circle cx="60" cy="62" r="46" fill="#2a2230"/><circle cx="60" cy="62" r="44" fill="none" stroke="#e7b85c" stroke-width="4"/>' + segs +
        '<circle cx="60" cy="62" r="40" fill="url(#sh)"/><circle cx="60" cy="62" r="9" fill="#fff"/><circle cx="60" cy="62" r="5" fill="#e7b85c"/><path d="M52 8h16l-8 16z" fill="#fff" stroke="#16121b" stroke-width="2" stroke-linejoin="round"/>');
    },
    dados: function () {
      return wrap('', shadow(60, 106, 46, 6) +
        cube(40, 22, 25, ['#ff5a7e', '#e11d48', '#a3102f', '#ffffff'], [5, 3, 4]) +
        cube(78, 46, 25, ['#ffffff', '#e4dff0', '#b9b2c8', '#16121b'], [6, 2, 1]));
    },
    rusa: function () {
      var holes = '';
      for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 - Math.PI / 2; holes += '<circle cx="' + (60 + 23 * Math.cos(a)).toFixed(1) + '" cy="' + (62 + 23 * Math.sin(a)).toFixed(1) + '" r="9" fill="url(#h)"/>'; }
      return wrap(rg('s', 46, 46, 60, [[0, '#f1eef5'], [.4, '#a19ca9'], [.8, '#4b4752'], [1, '#26232b']]) + rg('h', 0, 0, 1, [[0, '#2b2830'], [1, '#050406']]) + rg('b', 0, 0, 1, [[0, '#fff2b8'], [.5, '#e3a93c'], [1, '#8a5a12']]),
        shadow(60, 106, 40, 6) + '<circle cx="60" cy="62" r="44" fill="url(#s)"/>' + holes.replace(/url\(#h\)/g, '#0b0a0d') +
        '<circle cx="60" cy="39" r="7" fill="#e3a93c"/><circle cx="58" cy="37" r="2.6" fill="#fff2b8"/>' +
        '<circle cx="60" cy="62" r="9" fill="#cfcad6"/><circle cx="60" cy="62" r="4" fill="#1d1a21"/>' +
        '<path d="M38 30c5-5 12-8 20-8" stroke="#fff" stroke-opacity=".7" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M54 8h12l-6 10z" fill="#ff2e63"/>');
    },
    pareja: function () {
      return wrap(lg('a', 10, 20, 70, 90, [[0, '#ff7a9c'], [1, '#e11d48']]) + lg('b', 50, 20, 110, 100, [[0, '#ffb3d1'], [1, '#ec4899']]),
        shadow(60, 106, 40, 6) +
        '<path d="M44 92S10 72 10 46a17 17 0 0 1 34-6 17 17 0 0 1 34 6c0 26-34 46-34 46Z" fill="url(#a)"/><path d="M20 38c3-6 9-9 15-8" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M78 100S50 84 50 62a14 14 0 0 1 28-5 14 14 0 0 1 28 5c0 22-28 38-28 38Z" fill="url(#b)" stroke="#fff" stroke-width="3"/><path d="M58 56c2-5 7-7 12-6" stroke="#fff" stroke-opacity=".7" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M98 16l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff"/>');
    },
    sutil: function () {
      return wrap(lg('e', 0, 34, 0, 90, [[0, '#fff'], [1, '#ffe4ec']]) + rg('i', 60, 60, 20, [[0, '#ff8fb1'], [1, '#e11d48']]),
        shadow(60, 104, 40, 5) +
        '<path d="M8 60C20 38 38 28 60 28s40 10 52 32C100 82 82 92 60 92S20 82 8 60Z" fill="url(#e)" stroke="#fb7185" stroke-width="4"/>' +
        '<circle cx="60" cy="60" r="22" fill="url(#i)"/><path d="M60 72s-11-6-11-13a5.6 5.6 0 0 1 11-2 5.6 5.6 0 0 1 11 2c0 7-11 13-11 13Z" fill="#fff"/>' +
        '<path d="M14 54c-4-6-6-10-6-16M26 40c-2-7-2-12 0-18M44 31c0-7 1-12 4-17M76 31c0-7-1-12-4-17M94 40c2-7 2-12 0-18M106 54c4-6 6-10 6-16" stroke="#16121b" stroke-width="3.5" fill="none" stroke-linecap="round"/>');
    },
    guarreo: function () {
      return wrap(lg('t', 0, 30, 0, 62, [[0, '#ff4d8d'], [1, '#be123c']]) + lg('b', 0, 58, 0, 96, [[0, '#f43f5e'], [1, '#9f1239']]),
        shadow(60, 104, 44, 6) +
        '<path d="M8 58c10-6 16-24 30-24 8 0 14 6 22 6s14-6 22-6c14 0 20 18 30 24-14 4-30 6-52 6S22 62 8 58Z" fill="url(#t)"/>' +
        '<path d="M8 58c22 4 36 6 52 6s30-2 52-6c-8 20-28 34-52 34S16 78 8 58Z" fill="url(#b)"/>' +
        '<path d="M26 72c10 8 22 11 34 11" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 44c4-3 8-4 12-3" stroke="#fff" stroke-opacity=".6" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M14 58c16 3 30 4 46 4s30-1 46-4" stroke="#881337" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M96 14l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffd1e0"/>');
    },
    xxx: function () {
      return wrap(lg('f', 60, 110, 60, 10, [[0, '#b91c1c'], [.45, '#ef4444'], [.8, '#ff8a00'], [1, '#ffd34d']]) + lg('c', 60, 110, 60, 50, [[0, '#ff8a00'], [1, '#ffe066']]),
        shadow(60, 108, 32, 5) +
        '<path d="M60 106c-22 0-36-14-36-34 0-18 12-26 18-42 5 9 7 14 13 16 0-14 9-26 20-36 0 16 21 30 21 58 0 22-14 38-36 38Z" fill="url(#f)"/>' +
        '<path d="M60 104c-11 0-18-8-18-18 0-9 6-14 10-22 3 5 5 8 8 9 1-7 5-12 10-16 0 9 9 15 9 29 0 11-8 18-19 18Z" fill="url(#c)"/>' +
        '<path d="M36 64c2-8 6-14 10-20" stroke="#fff" stroke-opacity=".55" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
        '<text x="60" y="92" text-anchor="middle" font-family="Unbounded,Figtree,sans-serif" font-weight="800" font-size="15" fill="#9a1212">XXX</text>');
    },
    bestia: function () {
      return wrap(rg('d', 50, 50, 50, [[0, '#ff6b6b'], [.55, '#dc2626'], [1, '#7f1d1d']]) + lg('h', 0, 6, 0, 40, [[0, '#fff3c4'], [1, '#e7b85c']]),
        shadow(60, 108, 36, 6) +
        '<path d="M30 36C22 28 18 16 20 6c8 6 14 14 18 22ZM90 36c8-8 12-20 10-30-8 6-14 14-18 22Z" fill="url(#h)"/>' +
        '<circle cx="60" cy="64" r="40" fill="url(#d)"/><ellipse cx="44" cy="44" rx="12" ry="7" transform="rotate(-30 44 44)" fill="#fff" opacity=".25"/>' +
        '<path d="M36 56l16 6M84 56l-16 6" stroke="#2a0a0a" stroke-width="4" stroke-linecap="round"/><path d="M40 62c3 5 9 5 12 0ZM68 62c3 5 9 5 12 0Z" fill="#ffd34d"/>' +
        '<path d="M38 78c8 12 36 12 44 0-6 4-14 6-22 6s-16-2-22-6Z" fill="#2a0a0a"/><path d="M46 81l3 5 3-4M68 82l3 4 3-5" fill="#fff"/>' +
        '<path d="M100 88c6 0 10 4 10 8 0 5-4 8-8 8" stroke="#dc2626" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 104l6-3-1 6z" fill="#dc2626"/>');
    },
    encaso: function () {
      return wrap(lg('r', 0, 12, 0, 108, [[0, '#ff5a5f'], [1, '#a50f25']]) + lg('g', 30, 28, 92, 92, [[0, '#ffffff', .6], [.45, '#ffffff', .06], [1, '#ffffff', .22]]) + lg('k', 0, 0, 0, 1, [[0, '#ffe08a'], [1, '#f59e0b']]),
        shadow(60, 108, 40, 6) +
        '<rect x="20" y="12" width="80" height="92" rx="13" fill="url(#r)"/><rect x="20" y="12" width="80" height="10" rx="5" fill="#fff" opacity=".18"/>' +
        '<rect x="30" y="28" width="60" height="66" rx="7" fill="#2a0710"/>' +
        '<g transform="rotate(-12 50 62)"><rect x="38" y="42" width="24" height="34" rx="4" fill="url(#k)"/><path d="M50 52l5 7-5 7-5-7Z" fill="#a50f25"/></g>' +
        '<g transform="rotate(10 68 62)"><rect x="56" y="44" width="24" height="34" rx="4" fill="#fff"/><path d="M68 54c-3-4-8-1-6 3l6 6 6-6c2-4-3-7-6-3Z" fill="#ff2e63"/></g>' +
        '<rect x="30" y="28" width="60" height="66" rx="7" fill="url(#g)"/>' +
        '<path d="M61 60l11-12M61 60l-14 7M61 60l4 15M61 60l-6-14" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".9"/>' +
        '<rect x="38" y="15" width="44" height="7" rx="3.5" fill="#fff" opacity=".92"/>' +
        '<g transform="rotate(32 98 84)"><rect x="95" y="70" width="6" height="34" rx="3" fill="#8b5a2b"/><rect x="87" y="63" width="22" height="11" rx="3" fill="#d9dde6"/><rect x="87" y="63" width="22" height="4" rx="2" fill="#fff" opacity=".6"/></g>');
    },
    cultura: function () {
      return wrap(lg('p', 0, 30, 0, 100, [[0, '#60a5fa'], [1, '#1d4ed8']]) + lg('q', 0, 30, 0, 100, [[0, '#a78bfa'], [1, '#6d28d9']]) + lg('s', 0, 52, 0, 104, [[0, '#ffffff', .9], [1, '#dbeafe', .7]]),
        shadow(60, 108, 44, 6) +
        '<path d="M10 38c16-7 34-7 50 3v58c-16-10-34-10-50-3Z" fill="url(#p)"/><path d="M110 38c-16-7-34-7-50 3v58c16-10 34-10 50-3Z" fill="url(#q)"/>' +
        '<path d="M16 42c13-5 27-5 40 2v50c-13-7-27-7-40-2Z" fill="#fff" opacity=".9"/><path d="M104 42c-13-5-27-5-40 2v50c13-7 27-7 40-2Z" fill="#fff" opacity=".9"/>' +
        '<path d="M22 52c9-3 18-3 27 1M22 61c9-3 18-3 27 1M71 53c9-4 18-4 27-1M71 62c9-4 18-4 27-1" stroke="#93c5fd" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M46 58h28l-4.5 42h-19Z" fill="url(#s)" stroke="#fff" stroke-width="2"/><path d="M48.4 74h23.2l-2.6 24H51Z" fill="#ffb703"/><path d="M51 62v30" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>' +
        '<circle cx="60" cy="22" r="13" fill="#ffc93c"/><text x="60" y="29" text-anchor="middle" font-size="20" font-weight="900" fill="#7c2d12" font-family="Arial, sans-serif">?</text>');
    },
    kingscup: function () {
      return wrap(lg('g', 30, 40, 90, 100, [[0, '#fff3b0'], [.5, '#ffc93c'], [1, '#c98a10']]),
        shadow(60, 110, 44, 6) +
        '<g transform="rotate(-26 60 96)"><rect x="18" y="50" width="26" height="38" rx="4" fill="#fff" stroke="#e6e0d4"/><path d="M31 63l5 6-5 6-5-6Z" fill="#e11d48"/></g>' +
        '<g transform="rotate(26 60 96)"><rect x="76" y="50" width="26" height="38" rx="4" fill="#fff" stroke="#e6e0d4"/><path d="M89 62c-3 4-7 6-7 9a3 3 0 0 0 6 1l-1 4h4l-1-4a3 3 0 0 0 6-1c0-3-4-5-7-9Z" fill="#16121b"/></g>' +
        '<path d="M36 50h48l-6 40c-1 5-4 8-9 8H51c-5 0-8-3-9-8Z" fill="url(#g)"/><path d="M40 56h40l-1.5 10H41.5Z" fill="#ff8a00" opacity=".85"/>' +
        '<path d="M52 98h16l3 9H49Z" fill="url(#g)"/><path d="M44 58v26" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>' +
        '<path d="M38 42h44l3-20-12 8-13-15-13 15-12-8Z" fill="url(#g)" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="28" r="3.6" fill="#ff2e63"/>');
    },
    piramide: function () {
      var cards = '', pos = [[34, 72], [60, 72], [86, 72], [47, 44], [73, 44], [60, 16]], cols = ['#f4b400', '#e63946', '#3d7bff', '#4caf50', '#f4b400', '#e63946'];
      pos.forEach(function (p, i) { cards += '<g transform="translate(' + (p[0] - 12) + ' ' + p[1] + ')"><rect width="24" height="34" rx="4" fill="' + (i === 5 ? '#fffaf0' : '#1d4e89') + '" stroke="#fff" stroke-width="2"/>' + (i === 5 ? '<circle cx="12" cy="17" r="7" fill="' + cols[i] + '"/>' : '<path d="M12 8l6 9-6 9-6-9Z" fill="none" stroke="#f4b400" stroke-width="1.6"/>') + '</g>'; });
      return wrap('', shadow(60, 112, 44, 6) + cards);
    },
    conoces: function () {
      return wrap(lg('h1', 0, 20, 0, 100, [[0, '#ff6b9a'], [1, '#c2185b']]) + lg('h2', 0, 20, 0, 100, [[0, '#c084fc'], [1, '#7e22ce']]),
        shadow(60, 108, 42, 6) +
        '<path d="M44 94S12 74 12 50a17 17 0 0 1 32-8 17 17 0 0 1 32 8c0 24-32 44-32 44Z" fill="url(#h2)" transform="rotate(-12 44 60)"/>' +
        '<path d="M76 98S44 78 44 54a17 17 0 0 1 32-8 17 17 0 0 1 32 8c0 24-32 44-32 44Z" fill="url(#h1)" transform="rotate(10 76 64)"/>' +
        '<path d="M58 46a10 10 0 0 1 9-6" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6" fill="none" transform="rotate(10 76 64)"/>' +
        '<circle cx="78" cy="30" r="15" fill="#fff"/><text x="78" y="37" text-anchor="middle" font-size="21" font-weight="900" fill="#c2185b" font-family="Arial, sans-serif">?</text>');
    },
    cuerpo: function () {
      var seg = '', cols = ['#ff2e63', '#a855f7', '#ff8a00', '#3d7bff', '#22c55e', '#ffc93c', '#ec4899', '#14b8a6'];
      for (var i = 0; i < 8; i++) { var a0 = (i * 45 - 90) * Math.PI / 180, a1 = ((i + 1) * 45 - 90) * Math.PI / 180; seg += '<path d="M60 58L' + (60 + 44 * Math.cos(a0)).toFixed(1) + ' ' + (58 + 44 * Math.sin(a0)).toFixed(1) + 'A44 44 0 0 1 ' + (60 + 44 * Math.cos(a1)).toFixed(1) + ' ' + (58 + 44 * Math.sin(a1)).toFixed(1) + 'Z" fill="' + cols[i] + '" stroke="#16121b" stroke-width="2"/>'; }
      return wrap('', shadow(60, 110, 40, 6) + '<circle cx="60" cy="58" r="48" fill="#16121b"/>' + seg + '<circle cx="60" cy="58" r="15" fill="#fff"/><path d="M60 68s-9-5.5-9-11a5 5 0 0 1 9-2.6 5 5 0 0 1 9 2.6c0 5.5-9 11-9 11Z" fill="#ff2e63"/><path d="M60 4l7 12H53Z" fill="#fff"/><rect x="54" y="102" width="12" height="8" rx="2" fill="#fff" opacity=".8"/>');
    },
    contrarreloj: function () {
      return wrap(lg('cr', 0, 20, 0, 110, [[0, '#ff6b6b'], [1, '#b3122a']]),
        shadow(60, 110, 38, 6) + '<rect x="52" y="8" width="16" height="10" rx="3" fill="#ffc93c"/><circle cx="60" cy="64" r="42" fill="url(#cr)"/><circle cx="60" cy="64" r="33" fill="#fff"/>' +
        '<path d="M60 64V40M60 64l16 10" stroke="#16121b" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="64" r="5" fill="#16121b"/>' +
        '<path d="M92 30c8 6 10 16 6 24-2-6-7-8-10-8 3-6 3-11 4-16Z" fill="#ffb703"/><path d="M97 38c3 3 4 8 1 12-1-3-3-4-5-4 2-3 3-5 4-8Z" fill="#fff3b0"/>');
    },
    vapareja: function () {
      return wrap(lg('v1', 0, 10, 0, 80, [[0, '#60a5fa'], [1, '#2563eb']]) + lg('v2', 0, 40, 0, 110, [[0, '#ff6b9a'], [1, '#c2185b']]),
        shadow(60, 110, 42, 6) + '<path d="M12 22a12 12 0 0 1 12-12h40a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12H36l-14 12v-12h0a12 12 0 0 1-10-12Z" fill="url(#v1)"/>' +
        '<text x="44" y="44" text-anchor="middle" font-size="26" font-weight="900" fill="#fff" font-family="Arial, sans-serif">V</text>' +
        '<path d="M108 56a12 12 0 0 0-12-12H56a12 12 0 0 0-12 12v24a12 12 0 0 0 12 12h28l14 12V92a12 12 0 0 0 10-12Z" fill="url(#v2)"/>' +
        '<text x="76" y="78" text-anchor="middle" font-size="26" font-weight="900" fill="#fff" font-family="Arial, sans-serif">A</text>');
    },
    auto: function () {
      return wrap(lg('au', 0, 10, 0, 110, [[0, '#ffe08a'], [1, '#f59e0b']]),
        shadow(60, 110, 42, 6) + '<circle cx="60" cy="58" r="44" fill="url(#au)"/><circle cx="60" cy="58" r="44" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>' +
        '<path d="M38 46a24 24 0 0 1 40-8" stroke="#3b2300" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M80 26l2 16-15-4Z" fill="#3b2300"/>' +
        '<path d="M82 70a24 24 0 0 1-40 8" stroke="#3b2300" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M40 90l-2-16 15 4Z" fill="#3b2300"/>' +
        '<path d="M60 48l3.2 6.6 7.2 1-5.2 5 1.3 7.2L60 64.4l-6.5 3.4 1.3-7.2-5.2-5 7.2-1Z" fill="#fff"/>');
    },
    dadopicante: function () {
      return wrap('', shadow(60, 106, 40, 6) + cube(60, 24, 32, ['#ff8fb1', '#ec4899', '#9d174d', '#ffffff'], [1, 3, 2], true) +
        '<path d="M98 16l2.4 6 6 2.4-6 2.4L98 33l-2.4-6-6-2.4 6-2.4z" fill="#ffd1e0"/><path d="M20 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff" opacity=".8"/>');
    }
  };
  A.get = function (id) { return ART[id] ? ART[id]() : ''; };
  A.has = function (id) { return !!ART[id]; };
})();
