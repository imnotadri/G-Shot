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
        if (heart) out += '<path transform="matrix(' + m.join(' ') + ') translate(' + p[0] + ' ' + (p[1] - .01) + ') scale(.0145)" d="M0 7C-10 0-7-9 0-4 7-9 10 0 0 7Z" fill="' + pipc + '"/>';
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
      return wrap(lg('t', 10, 20, 80, 90, [[0, '#5ee7c8'], [1, '#0f9e7f']]) + lg('k', 60, 10, 110, 60, [[0, '#ffb3c9'], [1, '#ff2e63']]) + lg('f', 0, 58, 0, 104, [[0, '#ffd166'], [.5, '#ff8a00'], [1, '#e2283b']]),
        shadow(58, 106, 40, 6) +
        '<path d="M10 46c0-14 12-24 30-24h14c18 0 30 10 30 24s-12 24-30 24h-8L26 86l4-16c-12-3-20-12-20-24Z" fill="url(#t)"/><path d="M18 40c3-7 10-11 20-11" stroke="#fff" stroke-opacity=".5" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="32" cy="47" r="5" fill="#fff"/><circle cx="47" cy="47" r="5" fill="#fff"/><circle cx="62" cy="47" r="5" fill="#fff"/>' +
        '<path d="M70 14c0-6 5-10 11-10h16c6 0 11 4 11 10v10c0 6-5 10-11 10h-2l1 8-9-8h-5c-6 0-11-4-11-10Z" fill="url(#k)"/><path d="M89 10v11" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><circle cx="89" cy="28" r="2.6" fill="#fff"/>' +
        '<path d="M92 58c10 12 16 20 16 30a16 16 0 0 1-32 0c0-7 4-12 8-16 0 5 2 9 6 10-2-9 0-17 2-24Z" fill="url(#f)"/><path d="M92 82c4 5 7 8 7 12a7 7 0 0 1-14 0c0-3 2-5 3-6 0 2 1 4 3 4-1-4 0-7 1-10Z" fill="#fff1a8"/>');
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
    botella: function () {
      return wrap(lg('g', 44, 0, 76, 0, [[0, '#7a3a06'], [.28, '#d9851f'], [.55, '#f5b44a'], [1, '#6b3405']]) + lg('l', 0, 64, 0, 92, [[0, '#ffffff'], [1, '#efe6d6']]) + lg('c', 0, 8, 0, 18, [[0, '#ffe58a'], [1, '#d99a14']]),
        shadow(60, 104, 44, 6) +
        '<g transform="translate(60 58) rotate(-58) scale(.92) translate(-60 -60)">' +
        '<path d="M44 60c0-10 10-14 10-22V18h12v20c0 8 10 12 10 22v42c0 4-3 7-7 7H51c-4 0-7-3-7-7Z" fill="url(#g)" stroke="#4a2303" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<rect x="52.5" y="10" width="15" height="9" rx="2.5" fill="url(#c)" stroke="#8a5a06" stroke-width="1"/>' +
        '<rect x="44" y="66" width="32" height="26" fill="url(#l)"/><path d="M44 66h32M44 92h32" stroke="#e11d48" stroke-width="2"/>' +
        '<text x="60" y="83" text-anchor="middle" font-family="Unbounded,Figtree,sans-serif" font-weight="900" font-size="7.6" fill="#e11d48">G-SHOT</text>' +
        '<path d="M49 58c1-5 4-8 6-11M49 96V95" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M57.5 22v12" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/><path d="M49 97v4" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/></g>' +
        '<path d="M16 34a48 48 0 0 1 32-24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M42 4l8 6-9 4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M104 84a48 48 0 0 1-32 24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M78 114l-8-6 9-4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>');
    },
    dados: function () {
      return wrap('', shadow(60, 106, 46, 6) +
        cube(40, 22, 25, ['#ff5a7e', '#e11d48', '#a3102f', '#ffffff'], [5, 3, 4]) +
        cube(78, 46, 25, ['#ffffff', '#e4dff0', '#b9b2c8', '#16121b'], [6, 2, 1]));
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
      return wrap(lg('r', 0, 10, 0, 108, [[0, '#ff6a6f'], [.5, '#e2283b'], [1, '#8f0c1f']]) + lg('rs', 20, 0, 100, 0, [[0, '#000', .25], [.12, '#000', 0], [.88, '#000', 0], [1, '#000', .3]]) + lg('g', 30, 26, 92, 96, [[0, '#ffffff', .55], [.4, '#ffffff', .05], [.6, '#ffffff', .02], [1, '#ffffff', .25]]) + lg('k', 0, 40, 0, 80, [[0, '#ffe7a3'], [1, '#f59e0b']]) + lg('w', 0, 40, 0, 80, [[0, '#ffffff'], [1, '#e9e4f0']]) + lg('h', 0, 60, 0, 76, [[0, '#f1f4f9'], [1, '#9aa3b5']]) + lg('hw', 0, 0, 1, 0, [[0, '#a8743f'], [1, '#6b4320']]),
        shadow(60, 108, 42, 6) +
        '<rect x="18" y="10" width="84" height="94" rx="14" fill="url(#r)"/><rect x="18" y="10" width="84" height="94" rx="14" fill="url(#rs)"/>' +
        '<path d="M24 22c0-5 4-8 9-8h52" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round" fill="none"/>' +
        '<rect x="28" y="26" width="64" height="70" rx="8" fill="#3a0812"/><rect x="28" y="26" width="64" height="70" rx="8" fill="none" stroke="#5c0d1c" stroke-width="3"/>' +
        '<g transform="rotate(-13 48 64)"><rect x="35" y="44" width="26" height="37" rx="4.5" fill="url(#k)"/><rect x="38" y="47" width="20" height="31" rx="3" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/><path d="M48 54l5.5 7.5L48 69l-5.5-7.5Z" fill="#c2185b"/></g>' +
        '<g transform="rotate(11 72 64)"><rect x="59" y="45" width="26" height="37" rx="4.5" fill="url(#w)"/><rect x="62" y="48" width="20" height="31" rx="3" fill="none" stroke="#ff2e63" stroke-opacity=".35" stroke-width="1.2"/><path d="M72 58c-3.4-4.6-9.5-1.6-7.4 3.4L72 69l7.4-7.6c2.1-5-4-8-7.4-3.4Z" fill="#ff2e63"/></g>' +
        '<rect x="28" y="26" width="64" height="70" rx="8" fill="url(#g)"/>' +
        '<path d="M32 34l12-6M32 42l20-14" stroke="#fff" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M66 60l12-13M66 60l-15 6M66 60l5 16M66 60l-5-15M66 60l14 5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".95"/><circle cx="66" cy="60" r="2.4" fill="#fff"/>' +
        '<rect x="40" y="14" width="40" height="7" rx="3.5" fill="#fff" opacity=".9"/><rect x="44" y="16.3" width="22" height="2.4" rx="1.2" fill="#e2283b" opacity=".55"/>' +
        '<g transform="rotate(36 96 86)"><rect x="93" y="72" width="7" height="34" rx="3.5" fill="url(#hw)"/><rect x="85" y="63" width="23" height="12" rx="3.5" fill="url(#h)"/><rect x="85" y="63" width="23" height="4" rx="2" fill="#fff" opacity=".7"/></g>');
    },
    cultura: function () {
      return wrap(lg('gl', 36, 0, 84, 0, [[0, '#ffffff', .55], [.25, '#ffffff', .18], [.7, '#ffffff', .08], [1, '#ffffff', .4]]) + lg('lq', 0, 62, 0, 104, [[0, '#ffd166'], [1, '#f08c00']]) + lg('cap', 24, 20, 96, 44, [[0, '#3b3f6b'], [1, '#14162e']]) + lg('cb', 0, 34, 0, 50, [[0, '#25284a'], [1, '#0d0e1f']]) + lg('ts', 0, 34, 0, 60, [[0, '#ffe27a'], [1, '#e0a100']]),
        shadow(60, 108, 34, 6) +
        '<path d="M34 46h52l-6.5 56c-.4 3.6-3.4 6-7 6H47.5c-3.6 0-6.6-2.4-7-6Z" fill="url(#gl)" stroke="#fff" stroke-opacity=".85" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M37.8 64h44.4l-4.5 37.5c-.3 2.4-2.3 4-4.7 4H47c-2.4 0-4.4-1.6-4.7-4Z" fill="url(#lq)"/><ellipse cx="60" cy="64" rx="22.2" ry="3.2" fill="#ffe8a8"/>' +
        '<circle cx="52" cy="80" r="2" fill="#fff" opacity=".7"/><circle cx="66" cy="90" r="1.6" fill="#fff" opacity=".6"/><circle cx="58" cy="96" r="1.3" fill="#fff" opacity=".6"/>' +
        '<path d="M41 52l4 48" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".75"/>' +
        '<path d="M42 34v12c0 3 8 6 18 6s18-3 18-6V34Z" fill="url(#cb)"/>' +
        '<path d="M60 16 98 30 60 44 22 30Z" fill="url(#cap)" stroke="#4b5090" stroke-width="1.4" stroke-linejoin="round"/><path d="M30 30 60 19.5" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="60" cy="30" r="3" fill="url(#ts)"/><path d="M60 30 88 36v14" stroke="url(#ts)" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M84.5 50h7l1.5 11h-10Z" fill="url(#ts)"/>' +
        '<path d="M103 52l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z" fill="#ffe27a"/><path d="M15 60l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#fff" opacity=".85"/>');
    },
    kingscup: function () {
      var card = function (rot, fill, sym, txt, col) {
        return '<g transform="rotate(' + rot + ' 60 104)"><rect x="40" y="36" width="40" height="58" rx="6" fill="' + fill + '" stroke="#d9d2c4" stroke-width="1.4"/><rect x="40" y="36" width="40" height="58" rx="6" fill="url(#sh)"/>' +
          '<text x="45" y="49" font-size="11" font-weight="900" fill="' + col + '" font-family="Georgia, serif">' + txt + '</text><g transform="translate(60 70)">' + sym + '</g></g>';
      };
      var heart = '<path d="M0 9C-13 0-10-12 0-5 10-12 13 0 0 9Z" fill="#e0243c"/>';
      var spade = '<path d="M0-11C-6-3-12 0-12 5a5.5 5.5 0 0 0 10 2.6L-4 13h8l-2-5.4A5.5 5.5 0 0 0 12 5C12 0 6-3 0-11Z" fill="#16121b"/>';
      var diam = '<path d="M0-11 8 0 0 11-8 0Z" fill="#e0243c"/>';
      return wrap(lg('sh', 0, 36, 0, 94, [[0, '#ffffff', 0], [1, '#c9bfae', .35]]) + lg('cg', 0, 6, 0, 34, [[0, '#fff1a8'], [.5, '#ffc93c'], [1, '#c98a10']]) + lg('cs', 0, 26, 0, 34, [[0, '#d99a14'], [1, '#8a5a06']]),
        shadow(60, 108, 42, 6) +
        card(-28, '#fffdf7', spade, 'A', '#16121b') + card(28, '#fffdf7', diam, 'Q', '#e0243c') + card(0, '#ffffff', heart, 'K', '#e0243c') +
        '<g transform="translate(0 -2)"><path d="M38 34 35 12l12 9 13-14 13 14 12-9-3 22Z" fill="url(#cg)" stroke="#9a6a08" stroke-width="1.6" stroke-linejoin="round"/><rect x="37" y="30" width="46" height="8" rx="3" fill="url(#cs)"/>' +
        '<circle cx="60" cy="34" r="2.6" fill="#ff2e63"/><circle cx="48" cy="34" r="2" fill="#3d7bff"/><circle cx="72" cy="34" r="2" fill="#22c55e"/>' +
        '<circle cx="35" cy="12" r="3" fill="#fff1a8"/><circle cx="60" cy="7" r="3.4" fill="#fff1a8"/><circle cx="85" cy="12" r="3" fill="#fff1a8"/><path d="M43 22l4 8" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></g>');
    },
    conoces: function () {
      return wrap(rg('h', 50, 44, 44, [[0, '#ff9cbc'], [.55, '#ff3d7f'], [1, '#b0124f']], 42, 36) + lg('rim', 0, 0, 1, 1, [[0, '#fdfdfd'], [.5, '#b9c0cc'], [1, '#7c8596']]) + rg('lens', 72, 50, 24, [[0, '#ffffff', .15], [.8, '#cfe8ff', .22], [1, '#9bd0ff', .45]]) + lg('hd', 0, 0, 1, 0, [[0, '#5b3a1e'], [1, '#2f1c0c']]),
        shadow(56, 108, 40, 6) +
        '<path d="M50 100S12 78 12 50a20 20 0 0 1 38-9 20 20 0 0 1 38 9c0 28-38 50-38 50Z" fill="url(#h)"/>' +
        '<path d="M22 44a12 12 0 0 1 16-9" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55" fill="none"/>' +
        '<g transform="rotate(-38 92 88)"><rect x="88" y="72" width="9" height="34" rx="4.5" fill="url(#hd)"/><rect x="86.5" y="70" width="12" height="8" rx="2.5" fill="url(#rim)"/></g>' +
        '<circle cx="72" cy="50" r="23" fill="url(#lens)"/><circle cx="72" cy="50" r="23" fill="none" stroke="url(#rim)" stroke-width="6"/>' +
        '<text x="72" y="61" text-anchor="middle" font-size="30" font-weight="900" fill="#fff" font-family="Arial, sans-serif" stroke="#9d0f45" stroke-width="1.2">?</text>' +
        '<path d="M58 40a16 16 0 0 1 12-8" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".8" fill="none"/>' +
        '<path d="M104 18l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z" fill="#ffd1e0"/>');
    },
    cuerpo: function () {
      var seg = '', cols = ['#ff2e63', '#a855f7', '#ff8a00', '#3d7bff', '#22c55e', '#ffc93c', '#ec4899', '#14b8a6'], bulbs = '';
      for (var i = 0; i < 8; i++) {
        var a0 = (i * 45 - 90) * Math.PI / 180, a1 = ((i + 1) * 45 - 90) * Math.PI / 180, R = 38;
        seg += '<path d="M60 54L' + (60 + R * Math.cos(a0)).toFixed(1) + ' ' + (54 + R * Math.sin(a0)).toFixed(1) + 'A' + R + ' ' + R + ' 0 0 1 ' + (60 + R * Math.cos(a1)).toFixed(1) + ' ' + (54 + R * Math.sin(a1)).toFixed(1) + 'Z" fill="' + cols[i] + '"/>';
        var am = (i * 45 - 90 + 22.5) * Math.PI / 180;
        bulbs += '<circle cx="' + (60 + 44 * Math.cos(a0)).toFixed(1) + '" cy="' + (54 + 44 * Math.sin(a0)).toFixed(1) + '" r="2.6" fill="#fff6c2"/>';
        seg += '<circle cx="' + (60 + 26 * Math.cos(am)).toFixed(1) + '" cy="' + (54 + 26 * Math.sin(am)).toFixed(1) + '" r="2.4" fill="#fff" opacity=".85"/>';
      }
      return wrap(lg('rim', 0, 6, 0, 102, [[0, '#ffe58a'], [.5, '#f0a500'], [1, '#a86b00']]) + rg('gl', 46, 36, 46, [[0, '#ffffff', .4], [.5, '#ffffff', .06], [1, '#000000', .25]]) + lg('st', 0, 90, 0, 112, [[0, '#4a3f5c'], [1, '#231b2e']]),
        shadow(60, 110, 34, 5) +
        '<path d="M50 92h20l8 16H42Z" fill="url(#st)"/><rect x="38" y="106" width="44" height="5" rx="2.5" fill="#3a3046"/>' +
        '<circle cx="60" cy="54" r="48" fill="url(#rim)"/><circle cx="60" cy="54" r="40" fill="#2a1f35"/>' + seg + bulbs +
        '<circle cx="60" cy="54" r="38" fill="url(#gl)"/>' +
        '<circle cx="60" cy="54" r="12" fill="#fff"/><circle cx="60" cy="54" r="12" fill="none" stroke="#f0a500" stroke-width="2.5"/><path d="M60 62s-7.5-4.6-7.5-9.2a4.2 4.2 0 0 1 7.5-2.2 4.2 4.2 0 0 1 7.5 2.2c0 4.6-7.5 9.2-7.5 9.2Z" fill="#ff2e63"/>' +
        '<path d="M60 14 52 1h16Z" fill="#fff" stroke="#c9c2d4" stroke-width="1.4" stroke-linejoin="round"/>');
    },
    contrarreloj: function () {
      var ticks = '';
      for (var i = 0; i < 12; i++) { var a = i * 30 * Math.PI / 180, r1 = i % 3 ? 27 : 24; ticks += '<path d="M' + (60 + r1 * Math.sin(a)).toFixed(1) + ' ' + (66 - r1 * Math.cos(a)).toFixed(1) + 'L' + (60 + 30 * Math.sin(a)).toFixed(1) + ' ' + (66 - 30 * Math.cos(a)).toFixed(1) + '" stroke="#3a3046" stroke-width="' + (i % 3 ? 1.6 : 3) + '" stroke-linecap="round"/>'; }
      return wrap(lg('cr', 0, 22, 0, 110, [[0, '#ff7a85'], [.5, '#e2283b'], [1, '#8f0c1f']]) + lg('mt', 0, 0, 1, 0, [[0, '#d7dce6'], [.5, '#ffffff'], [1, '#8f98aa']]) + rg('fc', 52, 56, 40, [[0, '#ffffff'], [1, '#e6e1ee']]),
        shadow(60, 110, 38, 6) +
        '<rect x="54" y="12" width="12" height="12" rx="2" fill="url(#mt)"/><rect x="48" y="6" width="24" height="9" rx="4.5" fill="url(#mt)"/>' +
        '<g transform="rotate(42 60 66)"><rect x="56" y="14" width="8" height="10" rx="2" fill="url(#mt)"/></g>' +
        '<circle cx="60" cy="66" r="42" fill="url(#cr)"/><path d="M28 50a36 36 0 0 1 26-24" stroke="#fff" stroke-opacity=".45" stroke-width="4" stroke-linecap="round" fill="none"/>' +
        '<circle cx="60" cy="66" r="33" fill="url(#fc)"/>' +
        '<path d="M60 66V36A30 30 0 0 1 89.5 60.8Z" fill="#ff2e63" opacity=".22"/>' + ticks +
        '<path d="M60 66 81 54" stroke="#e2283b" stroke-width="3.4" stroke-linecap="round"/><path d="M60 66V44" stroke="#16121b" stroke-width="4.6" stroke-linecap="round"/><circle cx="60" cy="66" r="4.6" fill="#16121b"/><circle cx="60" cy="66" r="1.8" fill="#ffc93c"/>' +
        '<path d="M98 26c-4.6-6.2-12.6-1.4-9.4 4.6L98 40l9.4-9.4c3.2-6-4.8-10.8-9.4-4.6Z" fill="#ff4d8d"/><path d="M92 28a3 3 0 0 1 3-2" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>');
    },
    vapareja: function () {
      return wrap(lg('v1', 20, 20, 60, 90, [[0, '#7cb3ff'], [1, '#1f4fd1']]) + lg('v2', 60, 20, 100, 90, [[0, '#ff7aa8'], [1, '#c2185b']]) + rg('hh', 56, 80, 18, [[0, '#ffe08a'], [1, '#f08c00']], 54, 76),
        shadow(60, 110, 42, 6) +
        '<g transform="rotate(-16 44 70)"><rect x="18" y="20" width="48" height="68" rx="9" fill="url(#v1)"/><rect x="22.5" y="24.5" width="39" height="59" rx="6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>' +
        '<path d="M34 44a8.5 8.5 0 1 1 12 7.6c-2.2 1.1-3.4 2.4-3.4 5.4" stroke="#fff" stroke-width="5.4" fill="none" stroke-linecap="round"/><circle cx="42.6" cy="65" r="3.4" fill="#fff"/></g>' +
        '<g transform="rotate(16 76 70)"><rect x="54" y="20" width="48" height="68" rx="9" fill="url(#v2)"/><rect x="58.5" y="24.5" width="39" height="59" rx="6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>' +
        '<path d="M80 34c6 8 12 12 12 21a12 12 0 0 1-24 0c0-5 3-8 5-10 0 4 2 6 4 6-1-6 1-12 3-17Z" fill="#fff"/><path d="M80 52c2.5 3 4.5 5 4.5 8a4.5 4.5 0 0 1-9 0c0-2 1-3.5 2-4.5 0 1.5 1 2.5 2 2.5-.5-2.5 0-4 .5-6Z" fill="#ff8fb1"/></g>' +
        '<circle cx="60" cy="88" r="15" fill="url(#hh)" stroke="#fff" stroke-width="2.4"/><path d="M60 96s-8-4.8-8-9.6a4.4 4.4 0 0 1 8-2.4 4.4 4.4 0 0 1 8 2.4c0 4.8-8 9.6-8 9.6Z" fill="#c2185b"/>');
    },
    auto: function () {
      var lines = '';
      [-28, -20, -11, -2, 7, 16, 24].forEach(function (d) { var w = Math.sqrt(Math.max(0, 34 * 34 - d * d)); lines += '<path d="M' + (58 - w).toFixed(1) + ' ' + (62 + d) + 'H' + (58 + w).toFixed(1) + '"/>'; });
      [9, 19, 27, 32].forEach(function (rx) { lines += '<ellipse cx="58" cy="62" rx="' + rx + '" ry="34" fill="none"/>'; });
      var facets = '';
      [[44, 44, '#ff7ab8'], [66, 51, '#7ee8ff'], [40, 70, '#c3a6ff'], [70, 76, '#ffe27a'], [56, 86, '#7ee8ff'], [30, 55, '#ffe27a'], [80, 62, '#ff7ab8']].forEach(function (f) { facets += '<rect x="' + f[0] + '" y="' + f[1] + '" width="8" height="7" rx="1" fill="' + f[2] + '" opacity=".75"/>'; });
      return wrap(rg('db', 48, 50, 44, [[0, '#ffffff'], [.35, '#cfd6e4'], [.75, '#7b84a0'], [1, '#3d4460']], 44, 44) + lg('pl', 0, 76, 0, 108, [[0, '#ff6b9a'], [1, '#c2185b']]) + '<clipPath id="cl"><circle cx="58" cy="62" r="34"/></clipPath>',
        shadow(58, 108, 34, 5) +
        '<path d="M58 4v24" stroke="#cfd6e4" stroke-width="2"/><rect x="52" y="24" width="12" height="6" rx="2" fill="#9aa3b5"/>' +
        '<circle cx="58" cy="62" r="34" fill="url(#db)"/><g clip-path="url(#cl)">' + facets + '<g stroke="#2a3048" stroke-opacity=".45" stroke-width="1.3">' + lines + '</g></g>' +
        '<ellipse cx="45" cy="47" rx="9" ry="6" fill="#fff" opacity=".85" transform="rotate(-30 45 47)"/>' +
        '<path d="M14 26l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2z" fill="#7ee8ff"/><path d="M102 20l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z" fill="#ffd1e0"/>' +
        '<circle cx="92" cy="92" r="16" fill="url(#pl)" stroke="#fff" stroke-width="2.6"/><path d="M87.5 84v16l13-8Z" fill="#fff" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>');
    },
    ruleta: function () {
      var cols = ['#ff2e63', '#ffb020', '#8b5cf6', '#14c8a8', '#3d7bff', '#ff7a2f', '#ec4899', '#22c55e'], segs = '', bulbs = '', R = 37;
      for (var i = 0; i < 8; i++) {
        var a0 = i * Math.PI / 4 - Math.PI / 2, a1 = a0 + Math.PI / 4, am = a0 + Math.PI / 8;
        segs += '<path d="M60 56L' + (60 + R * Math.cos(a0)).toFixed(1) + ' ' + (56 + R * Math.sin(a0)).toFixed(1) + 'A' + R + ' ' + R + ' 0 0 1 ' + (60 + R * Math.cos(a1)).toFixed(1) + ' ' + (56 + R * Math.sin(a1)).toFixed(1) + 'Z" fill="' + cols[i] + '"/>';
        segs += '<path d="M60 56L' + (60 + R * Math.cos(a0)).toFixed(1) + ' ' + (56 + R * Math.sin(a0)).toFixed(1) + '" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/>';
        segs += '<circle cx="' + (60 + 25 * Math.cos(am)).toFixed(1) + '" cy="' + (56 + 25 * Math.sin(am)).toFixed(1) + '" r="3.2" fill="#fff" opacity=".9"/>';
        for (var k = 0; k < 2; k++) { var ab = a0 + k * Math.PI / 8; bulbs += '<circle cx="' + (60 + 43 * Math.cos(ab)).toFixed(1) + '" cy="' + (56 + 43 * Math.sin(ab)).toFixed(1) + '" r="2.3" fill="' + (k ? '#fff6c2' : '#ffd166') + '"/>'; }
      }
      return wrap(lg('rim', 0, 6, 0, 104, [[0, '#ffe58a'], [.5, '#e79b0c'], [1, '#9a5d00']]) + rg('gl', 46, 38, 44, [[0, '#ffffff', .45], [.5, '#ffffff', .05], [1, '#000000', .28]]) + lg('st', 0, 92, 0, 112, [[0, '#4a3f5c'], [1, '#221a2c']]) + rg('hub', 57, 53, 10, [[0, '#fff3c4'], [1, '#d99a14']]),
        shadow(60, 110, 34, 5) +
        '<path d="M50 90h20l8 17H42Z" fill="url(#st)"/><rect x="36" y="105" width="48" height="6" rx="3" fill="#3a3046"/>' +
        '<circle cx="60" cy="56" r="48" fill="url(#rim)"/><circle cx="60" cy="56" r="39.5" fill="#2a1f35"/>' + segs + bulbs +
        '<circle cx="60" cy="56" r="37" fill="url(#gl)"/>' +
        '<circle cx="60" cy="56" r="10" fill="url(#hub)" stroke="#9a5d00" stroke-width="1.4"/><path d="M60 50.5l1.7 3.5 3.8.5-2.8 2.6.7 3.8L60 59l-3.4 1.9.7-3.8-2.8-2.6 3.8-.5Z" fill="#fff"/>' +
        '<path d="M60 16 51.5 2h17Z" fill="#fff" stroke="#c9c2d4" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<path d="M28 34a38 38 0 0 1 16-14" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" fill="none"/>');
    },
    rusa: function () {
      var holes = '', flutes = '';
      for (var i = 0; i < 6; i++) {
        var a = i * Math.PI / 3 - Math.PI / 2, x = 60 + 24 * Math.cos(a), y = 60 + 24 * Math.sin(a);
        if (i === 0) holes += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="9.4" fill="url(#bz)" stroke="#5c3a07" stroke-width="1.2"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.6" fill="#c9cdd6" stroke="#6b7280" stroke-width="1"/><circle cx="' + (x - 3).toFixed(1) + '" cy="' + (y - 3).toFixed(1) + '" r="2" fill="#fff" opacity=".85"/>';
        else holes += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="9.4" fill="url(#hl)"/><path d="M' + (x - 6.5).toFixed(1) + ' ' + (y + 3).toFixed(1) + 'a7 7 0 0 0 13 0" stroke="#fff" stroke-opacity=".25" stroke-width="1.6" fill="none"/>';
        var b = a + Math.PI / 6;
        flutes += '<ellipse cx="' + (60 + 44 * Math.cos(b)).toFixed(1) + '" cy="' + (60 + 44 * Math.sin(b)).toFixed(1) + '" rx="4.6" ry="9" transform="rotate(' + (b * 180 / Math.PI + 90).toFixed(1) + ' ' + (60 + 44 * Math.cos(b)).toFixed(1) + ' ' + (60 + 44 * Math.sin(b)).toFixed(1) + ')" fill="url(#fl)"/>';
      }
      return wrap(rg('s', 44, 42, 62, [[0, '#ffffff'], [.25, '#c9cdd6'], [.65, '#6b7280'], [1, '#2a2d36']]) + rg('hl', 0.45, 0.4, 0.7, [[0, '#2c2f38'], [.7, '#0c0d11'], [1, '#000000']]).replace('gradientUnits="userSpaceOnUse"', '') + rg('bz', 0.4, 0.35, 0.7, [[0, '#fff2b8'], [.5, '#e3a93c'], [1, '#8a5a12']]).replace('gradientUnits="userSpaceOnUse"', '') + rg('fl', 0.5, 0.3, 0.8, [[0, '#9aa1ae'], [1, '#2a2d36']]).replace('gradientUnits="userSpaceOnUse"', '') + '<clipPath id="rc"><circle cx="60" cy="60" r="45"/></clipPath>',
        shadow(60, 108, 40, 6) +
        '<circle cx="60" cy="60" r="45" fill="url(#s)"/><g clip-path="url(#rc)">' + flutes + '</g><circle cx="60" cy="60" r="45" fill="none" stroke="#1f2128" stroke-width="1.5"/>' +
        '<circle cx="60" cy="60" r="36" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.5"/>' + holes +
        '<circle cx="60" cy="60" r="8" fill="#d9dce3" stroke="#4b5060" stroke-width="1.4"/><circle cx="60" cy="60" r="3.2" fill="#1d1f26"/>' +
        '<path d="M30 34c6-8 15-13 26-14" stroke="#fff" stroke-opacity=".85" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M60 14 52 1h16Z" fill="#ff2e63" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>');
    },
    impostor: function () {
      return wrap(lg('m', 10, 30, 110, 90, [[0, '#c4b5fd'], [.45, '#8b5cf6'], [1, '#4c1d95']]) + lg('gd', 0, 30, 0, 80, [[0, '#fff1a8'], [1, '#d99a14']]) + lg('f', 0, 4, 0, 50, [[0, '#ff9cbc'], [1, '#e11d74']]),
        shadow(60, 108, 40, 6) +
        '<path d="M98 36c4-14 10-24 18-30-2 12-4 22-10 30Z" fill="url(#f)"/><path d="M92 36c0-14 4-25 10-33 0 12 0 22-4 32Z" fill="#ff6b9a"/><path d="M104 10c-3 8-5 16-7 24" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" fill="none"/>' +
        '<path d="M10 48c7-17 26-22 40-13 4 3 7 4 10 4s6-1 10-4c14-9 33-4 40 13-3 24-18 33-33 31-8-1-11-9-17-9s-9 8-17 9C28 81 13 72 10 48Z" fill="url(#m)" stroke="url(#gd)" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M17 47c8-13 23-16 33-9" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M25 53c6-7 16-8 22-1-6 7-16 7-22 1ZM73 52c6-7 16-6 22 1-6 6-16 6-22-1Z" fill="#170b2e" stroke="url(#gd)" stroke-width="1.6"/>' +
        '<circle cx="40" cy="51" r="2.4" fill="#fff"/><circle cx="88" cy="51" r="2.4" fill="#fff"/>' +
        '<path d="M52 66c3 2 5 3 8 3s5-1 8-3" stroke="url(#gd)" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="60" cy="40" r="3" fill="url(#gd)"/><circle cx="30" cy="66" r="1.8" fill="#fff1a8"/><circle cx="90" cy="66" r="1.8" fill="#fff1a8"/>' +
        '<path d="M60 80 57 110" stroke="url(#gd)" stroke-width="4.5" stroke-linecap="round"/><circle cx="56.6" cy="111" r="3.4" fill="url(#gd)"/>' +
        '<path d="M14 18l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z" fill="#e9d5ff"/>');
    },
    calenton: function () {
      var ticks = '';
      for (var y = 26; y <= 70; y += 11) ticks += '<path d="M66 ' + y + 'h7" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/>';
      return wrap(lg('gl', 44, 0, 76, 0, [[0, '#ffffff', .35], [.5, '#ffffff', .12], [1, '#ffffff', .4]]) + lg('lq', 0, 30, 0, 96, [[0, '#ff7a59'], [1, '#e11d48']]) + rg('bb', 54, 86, 20, [[0, '#ff8fa8'], [.6, '#e11d48'], [1, '#9d0f35']]) + lg('f', 0, 30, 0, 100, [[0, '#ffe066'], [.5, '#ff8a00'], [1, '#e2283b']]),
        shadow(60, 110, 30, 5) +
        '<path d="M92 50c8 9 12 15 12 22a12 12 0 0 1-24 0c0-5 3-9 6-12 0 4 2 7 5 8-1-7 0-13 1-18Z" fill="url(#f)"/><path d="M92 70c3 4 5 6 5 9a5 5 0 0 1-10 0c0-2 1-4 2-5 0 2 1 3 2 3 0-3 0-5 1-7Z" fill="#fff3b0"/>' +
        '<path d="M26 60c6 7 9 12 9 17a9 9 0 0 1-18 0c0-4 2-7 4-9 0 3 2 5 4 6-1-5 0-10 1-14Z" fill="url(#f)" opacity=".85"/>' +
        '<rect x="47" y="10" width="26" height="74" rx="13" fill="url(#gl)" stroke="#fff" stroke-opacity=".85" stroke-width="2.6"/>' +
        '<rect x="54" y="34" width="12" height="54" rx="6" fill="url(#lq)"/>' + ticks +
        '<path d="M60 112S38 99 38 84a11 11 0 0 1 22-4 11 11 0 0 1 22 4c0 15-22 28-22 28Z" fill="url(#bb)" stroke="#fff" stroke-width="2.4"/>' +
        '<path d="M45 82a6 6 0 0 1 7-5" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7" fill="none"/><path d="M52 18v40" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>');
    },
    /* dibujos de la guía */
    g_moviles: function () {
      var ph = function (x, r, c1, c2) { return '<g transform="rotate(' + r + ' ' + (x + 17) + ' 62)"><rect x="' + x + '" y="24" width="34" height="66" rx="8" fill="#1f1a28" stroke="#4b4058" stroke-width="2"/><rect x="' + (x + 4) + '" y="31" width="26" height="50" rx="4" fill="url(#' + c1 + ')"/><rect x="' + (x + 12) + '" y="84" width="10" height="2.5" rx="1.2" fill="#6b5f7a"/><path d="M' + (x + 8) + ' 40h10" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/><circle cx="' + (x + 17) + '" cy="60" r="7" fill="#fff" opacity=".9"/><path d="M' + (x + 14) + ' 60l2 2 4-4" stroke="' + c2 + '" stroke-width="2" fill="none" stroke-linecap="round"/></g>'; };
      return wrap(lg('s1', 0, 30, 0, 80, [[0, '#ff6b9a'], [1, '#8b5cf6']]) + lg('s2', 0, 30, 0, 80, [[0, '#5ee7c8'], [1, '#3d7bff']]),
        shadow(60, 108, 44, 6) + ph(14, -12, 's1', '#8b5cf6') + ph(72, 12, 's2', '#3d7bff') +
        '<path d="M50 40q10-8 20 0M46 32q14-12 28 0" stroke="#ffc93c" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="60" cy="47" r="3.4" fill="#ffc93c"/>');
    },
    g_agua: function () {
      return wrap(lg('gl', 36, 0, 84, 0, [[0, '#ffffff', .5], [.3, '#ffffff', .15], [1, '#ffffff', .45]]) + lg('w', 0, 50, 0, 104, [[0, '#7dd3fc'], [1, '#0284c7']]),
        shadow(60, 110, 30, 5) +
        '<path d="M36 28h48l-6 76c-.3 3-3 5-6 5H48c-3 0-5.7-2-6-5Z" fill="url(#gl)" stroke="#fff" stroke-opacity=".9" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M38.6 54h42.8l-4.2 49c-.2 2-2 3.5-4 3.5H46.8c-2 0-3.8-1.5-4-3.5Z" fill="url(#w)"/><path d="M38.6 54q10.7-5 21.4 0t21.4 0" fill="#bae6fd" opacity=".8"/>' +
        '<circle cx="52" cy="72" r="2.4" fill="#fff" opacity=".8"/><circle cx="66" cy="86" r="2" fill="#fff" opacity=".7"/><circle cx="56" cy="94" r="1.6" fill="#fff" opacity=".7"/>' +
        '<path d="M86 22c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15Z" fill="#38bdf8"/><path d="M83 36a3.5 3.5 0 0 0 3 3" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8" fill="none"/>' +
        '<path d="M44 34l3 64" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>');
    },
    g_ajustes: function () {
      var t = '';
      for (var i = 0; i < 8; i++) t += '<rect x="53" y="10" width="14" height="18" rx="4" fill="url(#g)" transform="rotate(' + (i * 45) + ' 60 60)"/>';
      return wrap(lg('g', 0, 10, 0, 110, [[0, '#e2e8f0'], [.5, '#94a3b8'], [1, '#475569']]) + lg('c', 0, 40, 0, 80, [[0, '#ff6b9a'], [1, '#c2185b']]),
        shadow(60, 110, 34, 5) + t + '<circle cx="60" cy="60" r="36" fill="url(#g)"/><circle cx="60" cy="60" r="16" fill="url(#c)" stroke="#fff" stroke-width="3"/>' +
        '<path d="M34 44a30 30 0 0 1 20-14" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round" fill="none"/>');
    },
    g_instalar: function () {
      return wrap(lg('s', 0, 18, 0, 100, [[0, '#ff6b9a'], [1, '#8b5cf6']]) + lg('b', 0, 64, 0, 96, [[0, '#5ee7c8'], [1, '#14b8a6']]),
        shadow(60, 110, 30, 5) +
        '<rect x="30" y="6" width="60" height="104" rx="13" fill="#1f1a28" stroke="#4b4058" stroke-width="2.4"/><rect x="35" y="14" width="50" height="86" rx="7" fill="url(#s)"/>' +
        '<rect x="41" y="22" width="16" height="16" rx="4" fill="#fff" opacity=".85"/><rect x="63" y="22" width="16" height="16" rx="4" fill="#fff" opacity=".55"/><rect x="41" y="44" width="16" height="16" rx="4" fill="#fff" opacity=".55"/>' +
        '<rect x="63" y="44" width="16" height="16" rx="4" fill="#ffc93c"/><path d="M66.5 49h9l-1.2 8h-6.6Z" fill="#fff"/>' +
        '<circle cx="86" cy="86" r="16" fill="url(#b)" stroke="#fff" stroke-width="3"/><path d="M86 78v16M78 86h16" stroke="#fff" stroke-width="4" stroke-linecap="round"/>');
    },
    g_cabeza: function () {
      return wrap(lg('s', 0, 8, 0, 112, [[0, '#86efac'], [1, '#15803d']]),
        shadow(60, 110, 32, 5) +
        '<path d="M60 8 100 22v30c0 28-18 46-40 56-22-10-40-28-40-56V22Z" fill="url(#s)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M60 84S40 72 40 58a10 10 0 0 1 20-4 10 10 0 0 1 20 4c0 14-20 26-20 26Z" fill="#fff"/><path d="M30 30v18" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>');
    },
    g_trofeo: function () {
      return wrap(lg('g', 30, 10, 90, 100, [[0, '#fff3b0'], [.45, '#ffc93c'], [1, '#c98a10']]) + lg('b', 0, 88, 0, 112, [[0, '#7c2d12'], [1, '#431407']]),
        shadow(60, 112, 30, 5) +
        '<path d="M34 22c-14 0-18 8-16 16 2 9 10 14 20 15M86 22c14 0 18 8 16 16-2 9-10 14-20 15" stroke="url(#g)" stroke-width="6" fill="none"/>' +
        '<path d="M32 12h56v20c0 20-12 34-28 34S32 52 32 32Z" fill="url(#g)"/><path d="M52 66h16l4 18H48Z" fill="url(#g)"/><rect x="38" y="84" width="44" height="24" rx="4" fill="url(#b)"/>' +
        '<rect x="46" y="90" width="28" height="10" rx="2" fill="#ffc93c" opacity=".85"/><path d="M60 22l4 8 9 1-6.5 6 1.5 9-8-4.2-8 4.2 1.5-9-6.5-6 9-1Z" fill="#fff"/>' +
        '<path d="M40 18v16" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>');
    },
    oca: function () {
      var sq = '', cols = ['#ff2e63', '#ffb020', '#3d7bff', '#22c55e', '#a855f7', '#ff7a2f', '#14c8a8', '#ec4899', '#ffd34d', '#3d7bff', '#ff2e63', '#22c55e'];
      for (var i = 0; i < 12; i++) {
        var a = (i / 12) * Math.PI * 2 + 0.2, x = 60 + 46 * Math.cos(a), y = 96 + 13 * Math.sin(a);
        sq += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="7" ry="3.4" fill="' + cols[i] + '" stroke="#fff" stroke-opacity=".6" stroke-width=".8"/>';
      }
      return wrap(lg('bd', 0, 82, 0, 112, [[0, '#4ade80'], [1, '#166534']]) + lg('rim', 0, 90, 0, 116, [[0, '#a16207'], [1, '#5b3a06']]) +
        lg('w', 30, 20, 100, 100, [[0, '#ffffff'], [.6, '#eef0f5'], [1, '#c9cfdb']]) + lg('wg', 40, 60, 80, 90, [[0, '#f4f5f9'], [1, '#cdd2dd']]) + lg('bk', 0, 26, 0, 40, [[0, '#ffc14d'], [1, '#f08c00']]),
        '<ellipse cx="60" cy="100" rx="56" ry="17" fill="url(#rim)"/><ellipse cx="60" cy="96" rx="56" ry="17" fill="url(#bd)"/>' + sq +
        '<ellipse cx="60" cy="96" rx="22" ry="6" fill="#ffd34d" stroke="#fff" stroke-opacity=".7" stroke-width="1"/><ellipse cx="56" cy="95" rx="20" ry="4" fill="#000" opacity=".18"/>' +
        '<path d="M50 88v8M60 88v8" stroke="#f08c00" stroke-width="3.4" stroke-linecap="round"/><path d="M46 96h8M56 96h8" stroke="#f08c00" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M28 70c0-11 9-18 22-18h9c5 0 8-4 7-9l-2-10c-1-7 4-12 10-12 6 0 10 5 10 10 0 4-2 7-4 11-3 4-3 8 0 12 3 4 5 8 5 13 0 11-11 18-26 18H44c-10 0-16-6-16-15Z" fill="url(#w)" stroke="#b9c0cc" stroke-width="1.2"/>' +
        '<path d="M36 72c7-8 19-10 29-4-5 8-17 11-29 4Z" fill="url(#wg)" stroke="#b9c0cc" stroke-width="1.2" stroke-linejoin="round"/><path d="M42 73c5-3 11-3 16-1" stroke="#b9c0cc" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
        '<path d="M84 25l15 5-15 6Z" fill="url(#bk)" stroke="#c76b00" stroke-width="1" stroke-linejoin="round"/><path d="M84 30.5h12" stroke="#c76b00" stroke-width="1" opacity=".6"/>' +
        '<circle cx="79" cy="27" r="2.6" fill="#16121b"/><circle cx="79.9" cy="26.1" r=".9" fill="#fff"/>' +
        '<path d="M70 22c2-3 5-4 8-4" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M34 62c4-6 10-9 16-9" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>' +
        '<path d="M14 26l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z" fill="#ffd34d"/><path d="M104 54l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#fff" opacity=".85"/>');
    },
    yonunca: function () {
      var fing = function (x, y, h) { return '<rect x="' + x + '" y="' + y + '" width="12" height="' + h + '" rx="6" fill="url(#h)"/><path d="M' + (x + 3.4) + ' ' + (y + 6) + 'v' + Math.round(h * 0.3) + '" stroke="#fff" stroke-opacity=".6" stroke-width="2.6" stroke-linecap="round"/><path d="M' + (x + 2.5) + ' ' + (y + 4.5) + 'h7" stroke="#e8a200" stroke-opacity=".0" stroke-width="1"/>'; };
      return wrap(lg('h', 30, 0, 92, 0, [[0, '#ffe680'], [.55, '#ffc21a'], [1, '#ea8a00']]) + lg('pm', 30, 50, 90, 110, [[0, '#ffd84a'], [1, '#f39200']]) + rg('b', 0.4, 0.35, 0.7, [[0, '#ff7a9c'], [1, '#c8103f']]).replace('gradientUnits="userSpaceOnUse"', ''),
        shadow(58, 112, 32, 5) +
        '<g transform="rotate(-6 58 80)">' +
        fing(34, 32, 46) + fing(47, 20, 58) + fing(60, 24, 54) + fing(73, 36, 42) +
        '<path d="M37 78c-6-5-10-11-13-18-2-4 1-8 5-8 3 0 5 2 7 5l6 9" fill="url(#h)" stroke="#e08a00" stroke-width="1" stroke-linejoin="round"/>' +
        '<path d="M34 66h51v18c0 15-11 26-25.5 26S34 99 34 84Z" fill="url(#pm)"/>' +
        '<path d="M40 66q3 3 6 0M53 66q3 3 6 0M66 66q3 3 6 0" stroke="#e08a00" stroke-opacity=".55" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="51" cy="82" r="2.8" fill="#6b3a00"/><circle cx="67" cy="82" r="2.8" fill="#6b3a00"/><circle cx="51.9" cy="81.1" r=".9" fill="#fff"/><circle cx="67.9" cy="81.1" r=".9" fill="#fff"/>' +
        '<path d="M54 90c3 2.6 7 2.6 10 0" stroke="#6b3a00" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="45" cy="88" rx="3.6" ry="2.2" fill="#ff7a59" opacity=".5"/><ellipse cx="73" cy="88" rx="3.6" ry="2.2" fill="#ff7a59" opacity=".5"/></g>' +
        '<circle cx="96" cy="26" r="15" fill="url(#b)" stroke="#fff" stroke-width="2.6"/><path d="M90 20l12 12M102 20 90 32" stroke="#fff" stroke-width="3.8" stroke-linecap="round"/>');
    },
    xxx: function () {
      return wrap(lg('f', 60, 110, 60, 6, [[0, '#b91c1c'], [.45, '#ef4444'], [.8, '#ff8a00'], [1, '#ffd34d']]) + lg('c', 60, 108, 60, 46, [[0, '#ff8a00'], [1, '#ffe066']]) + lg('bd', 0, 84, 0, 112, [[0, '#2a1218'], [1, '#12070a']]),
        shadow(60, 112, 34, 5) +
        '<path d="M60 102c-22 0-36-14-36-34 0-18 12-26 18-42 5 9 7 14 13 16 0-14 9-26 20-36 0 16 21 30 21 58 0 22-14 38-36 38Z" fill="url(#f)"/>' +
        '<path d="M60 100c-11 0-18-8-18-18 0-9 6-14 10-22 3 5 5 8 8 9 1-7 5-12 10-16 0 9 9 15 9 29 0 11-8 18-19 18Z" fill="url(#c)"/>' +
        '<path d="M36 60c2-8 6-14 10-20" stroke="#fff" stroke-opacity=".55" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
        '<rect x="30" y="88" width="60" height="22" rx="11" fill="url(#bd)" stroke="#ff4d6d" stroke-width="2"/>' +
        '<text x="60" y="104.5" text-anchor="middle" font-family="Unbounded,Figtree,sans-serif" font-weight="900" font-size="14" letter-spacing="1.5" fill="#fff">XXX</text>');
    },
    dadopicante: function () {
      return wrap('', shadow(60, 106, 46, 6) +
        cube(40, 22, 25, ['#ff8fb1', '#ec4899', '#9d174d', '#ffffff'], [5, 3, 4], true) +
        cube(78, 46, 25, ['#ffffff', '#f3e3ec', '#d4b8c8', '#e11d74'], [6, 2, 1], true) +
        '<path d="M104 14l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z" fill="#ffd1e0"/><path d="M14 74l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff" opacity=".8"/>');
    },
    /* dibujitos de las cartas (cabecera de cada carta según su tipo) */
    k_reto: function () {
      return wrap(lg('b', 30, 6, 90, 114, [[0, '#fff3b0'], [.45, '#ffc21a'], [1, '#f97316']]),
        '<path d="M72 4 22 68h32l-10 48 54-66H66Z" fill="url(#b)" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/><path d="M64 16 36 56" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>');
    },
    k_pregunta: function () {
      return wrap(lg('b', 10, 10, 100, 110, [[0, '#7cb3ff'], [1, '#1f4fd1']]),
        '<path d="M12 30c0-12 9-20 22-20h52c13 0 22 8 22 20v34c0 12-9 20-22 20H52l-24 22 4-22h2c-13 0-22-8-22-20Z" fill="url(#b)"/><path d="M22 28c2-7 8-10 15-10h30" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M48 38a12 12 0 1 1 17 11c-3 1.6-5 3.4-5 7.6" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="60" cy="72" r="5.6" fill="#fff"/>');
    },
    k_duelo: function () {
      return wrap(lg('r', 0, 10, 0, 110, [[0, '#ff6b81'], [1, '#c8103f']]) + lg('u', 0, 10, 0, 110, [[0, '#6ea8ff'], [1, '#1f4fd1']]),
        '<path d="M60 8a52 52 0 0 0 0 104Z" fill="url(#r)"/><path d="M60 8a52 52 0 0 1 0 104Z" fill="url(#u)"/><path d="M66 4 52 58h14l-10 58" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/>' +
        '<text x="34" y="72" text-anchor="middle" font-family="Unbounded,Figtree,sans-serif" font-weight="900" font-size="30" fill="#fff">V</text><text x="86" y="72" text-anchor="middle" font-family="Unbounded,Figtree,sans-serif" font-weight="900" font-size="30" fill="#fff">S</text>' +
        '<path d="M22 40a44 44 0 0 1 22-24" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round" fill="none"/>');
    },
    k_todos: function () {
      var face = function (cx, cy, r, c1, c2) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c1 + '" stroke="' + c2 + '" stroke-width="2.5"/><circle cx="' + (cx - r * .32) + '" cy="' + (cy - r * .12) + '" r="' + r * .1 + '" fill="#2a1d14"/><circle cx="' + (cx + r * .32) + '" cy="' + (cy - r * .12) + '" r="' + r * .1 + '" fill="#2a1d14"/><path d="M' + (cx - r * .38) + ' ' + (cy + r * .22) + 'q' + r * .38 + ' ' + r * .38 + ' ' + r * .76 + ' 0" stroke="#2a1d14" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M' + (cx - r * .6) + ' ' + (cy - r * .45) + 'a' + r * .8 + ' ' + r * .8 + ' 0 0 1 ' + r * .5 + '-' + r * .3 + '" stroke="#fff" stroke-opacity=".6" stroke-width="3.5" fill="none" stroke-linecap="round"/>'; };
      return wrap('', face(30, 70, 25, '#ffb020', '#c27400') + face(90, 70, 25, '#ff5d8f', '#b8124a') + face(60, 52, 30, '#5ee7c8', '#0f8a6d'));
    },
    k_mimica: function () {
      return wrap(lg('g', 0, 10, 0, 100, [[0, '#fff1a8'], [1, '#f0a500']]) + lg('p', 0, 20, 0, 110, [[0, '#c4b5fd'], [1, '#6d28d9']]),
        '<g transform="rotate(14 80 62)"><path d="M56 26h50v34c0 22-11 38-25 38S56 82 56 60Z" fill="url(#p)" stroke="#4c1d95" stroke-width="2.5"/><path d="M64 46q6-5 12 0M88 46q6-5 12 0" stroke="#170b2e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M70 78q11-9 22 0" stroke="#170b2e" stroke-width="4" fill="none" stroke-linecap="round"/></g>' +
        '<g transform="rotate(-12 40 52)"><path d="M14 16h50v34c0 22-11 38-25 38S14 72 14 50Z" fill="url(#g)" stroke="#a16207" stroke-width="2.5"/><path d="M22 40q6-6 12 0M46 40q6-6 12 0" stroke="#3b2300" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M28 60q11 11 22 0" stroke="#3b2300" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M20 22h20" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/></g>');
    },
    k_anecdota: function () {
      var grid = '';
      for (var y = 22; y <= 54; y += 8) grid += '<path d="M40 ' + y + 'H80" stroke="#4b5060" stroke-opacity=".5" stroke-width="2"/>';
      return wrap(rg('h', 50, 26, 34, [[0, '#ffffff'], [.5, '#b9c0cc'], [1, '#5b6270']]) + lg('gd', 0, 56, 0, 68, [[0, '#ffe58a'], [1, '#d99a14']]) + lg('k', 0, 0, 1, 0, [[0, '#3a3046'], [1, '#16121b']]),
        '<rect x="38" y="8" width="44" height="56" rx="22" fill="url(#h)"/>' + grid + '<path d="M46 16a16 16 0 0 1 10-6" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>' +
        '<rect x="36" y="56" width="48" height="12" rx="4" fill="url(#gd)"/><path d="M50 68h20l-4 44H54Z" fill="url(#k)"/>' +
        '<path d="M24 34a36 36 0 0 0 4 24M96 34a36 36 0 0 1-4 24" stroke="#ffd1e0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M12 28a50 50 0 0 0 6 36M108 28a50 50 0 0 1-6 36" stroke="#ffd1e0" stroke-opacity=".6" stroke-width="4" fill="none" stroke-linecap="round"/>');
    },
    k_fuego: function () {
      return wrap(lg('f', 0, 6, 0, 116, [[0, '#ffe066'], [.45, '#ff8a00'], [1, '#e2283b']]),
        '<path d="M62 4c22 24 38 42 38 66a40 40 0 0 1-80 0c0-16 10-28 20-38 0 12 6 22 16 24-4-20 0-38 6-52Z" fill="url(#f)"/><path d="M62 62c10 12 16 18 16 28a16 16 0 0 1-32 0c0-6 4-11 7-14 0 5 3 8 6 8-1-8 1-16 3-22Z" fill="#fff3b0"/>' +
        '<path d="M34 58c-4 8-4 16 0 24" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round" fill="none"/>');
    },
    k_evento: function () {
      return wrap(rg('s', 50, 44, 56, [[0, '#fff8d1'], [.5, '#ffc93c'], [1, '#f08c00']]),
        '<path d="M60 4l13 32 34 4-26 22 8 34-29-18-29 18 8-34-26-22 34-4Z" fill="url(#s)" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/><path d="M46 40l8-18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M100 82l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff"/><path d="M18 86l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff" opacity=".85"/>');
    },
    k_estrella: function () {
      var p = '';
      for (var i = 0; i < 24; i++) { var r = i % 2 ? 30 : 54, a = i * Math.PI / 12 - Math.PI / 2; p += (i ? 'L' : 'M') + (60 + r * Math.cos(a)).toFixed(1) + ' ' + (60 + r * Math.sin(a)).toFixed(1); }
      return wrap(rg('s', 50, 46, 56, [[0, '#ffd1e0'], [.5, '#ff4d8d'], [1, '#b8124a']]),
        '<path d="' + p + 'Z" fill="url(#s)" stroke="#8a0d39" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="60" r="16" fill="#fff" opacity=".9"/><path d="M60 50l3 6.4 7 1-5 4.8 1.2 7L60 66l-6.2 3.2 1.2-7-5-4.8 7-1Z" fill="#ff2e63"/>');
    },
  };
  A.get = function (id) { return ART[id] ? ART[id]() : ''; };
  /* dibujito para la cabecera de cada carta, según su tipo */
  var CARD = { R: 'k_reto', Q: 'k_pregunta', D: 'k_duelo', T: 'k_todos', J: 'pareja', M: 'k_mimica', H: 'k_anecdota', B: 'previa', Y: 'yonunca', P: 'probable', W: 'prefieres', V: 'k_fuego', E: 'k_evento', S: 'salseo', K: 'k_estrella', X: 'trivial' };
  var cardCache = {};
  A.card = function (t) { var id = CARD[t]; if (!id) return ''; return cardCache[t] || (cardCache[t] = ART[id]()); };
  A.has = function (id) { return !!ART[id]; };
})();
