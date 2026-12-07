/* G-SHOT · app */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var app = $('#app'), layer = $('#layer'), toastEl = $('#toast'), bgEl = $('#bg');
  var INK = '#16121b';
  var KEY = 'gshot.v2';
  var COLORS = ['#ff2e63', '#3d7bff', '#ffb020', '#14c8a8', '#8b5cf6', '#ff7a2f', '#ec4899', '#22c55e', '#06b6d4', '#e11d48', '#a855f7', '#64748b'];
  var MAXP = 15;

  /* ---------- fichas (15, no se repiten) ---------- */
  var TOKENS = {
    peon: { n: 'Peón', d: '<circle cx="12" cy="6.8" r="3.3"/><path d="M8.6 12.4c0-1.5 1.5-2.6 3.4-2.6s3.4 1.1 3.4 2.6h-1.5l1.3 5.4H8.8l1.3-5.4Z"/><rect x="6.5" y="17.6" width="11" height="2.9" rx="1.45"/>' },
    oca: { n: 'Oca', d: '<path transform="scale(.5)" d="M14 41C6 41 3.5 33 9.5 28.5 14.5 25 21 27 25.5 26 27.5 22 25.5 17 26.5 12.5 27.5 8 33.5 7.5 35.5 11.5 36 16 33.5 20 34 27.5 38.5 31 38.5 41 30 41Z"/><path transform="scale(.5)" d="M35 11 43 13.2 35 15.4Z" fill="#ffc93c"/><circle cx="15.8" cy="5.9" r=".9" fill="var(--pc)"/>' },
    chupito: { n: 'Chupito', d: '<path d="M6 3.5h12l-1.8 17H7.8Z"/><path d="M7.2 10h9.6l-1.1 9.6H8.3Z" fill="var(--pc)" opacity=".45"/>' },
    corona: { n: 'Corona', d: '<path d="M3.5 8.5l4.3 3.4L12 5l4.2 6.9 4.3-3.4-1.6 9.6H5.1Z"/><rect x="5" y="18.6" width="14" height="2.2" rx="1.1"/>' },
    corazon: { n: 'Corazón', d: '<path d="M12 20.5S3.5 15.6 3.5 9.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.6c0 6-8.5 10.9-8.5 10.9Z"/>' },
    estrella: { n: 'Estrella', d: '<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.7l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8Z"/>' },
    rayo: { n: 'Rayo', d: '<path d="M13.5 2 5 13.6h5.6L9.4 22 19 9.8h-5.7Z"/>' },
    calavera: { n: 'Calavera', d: '<path d="M12 3C7.3 3 4.5 6.3 4.5 10.2c0 2.4 1.1 4.2 2.7 5.2V20h9.6v-4.6c1.6-1 2.7-2.8 2.7-5.2C19.5 6.3 16.7 3 12 3Z"/><circle cx="9" cy="10.6" r="2" fill="var(--pc)"/><circle cx="15" cy="10.6" r="2" fill="var(--pc)"/><path d="M12 13.4l-1.2 2h2.4Z" fill="var(--pc)"/><path d="M10.4 17.5v2.4M13.6 17.5v2.4" stroke="var(--pc)" stroke-width="1.2"/>' },
    diamante: { n: 'Diamante', d: '<path d="M7 4h10l4 5-9 11.5L3 9Z"/><path d="M3 9h18M9.5 4 8 9l4 11.5L16 9l-1.5-5" fill="none" stroke="var(--pc)" stroke-width="1.1" opacity=".55"/>' },
    dado: { n: 'Dado', d: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="8.5" cy="8.5" r="1.6" fill="var(--pc)"/><circle cx="12" cy="12" r="1.6" fill="var(--pc)"/><circle cx="15.5" cy="15.5" r="1.6" fill="var(--pc)"/>' },
    luna: { n: 'Luna', d: '<path d="M15.5 3.2A9 9 0 1 0 20.8 16 7.6 7.6 0 0 1 15.5 3.2Z"/>' },
    cereza: { n: 'Cerezas', d: '<circle cx="8" cy="16" r="3.8"/><circle cx="16.6" cy="17" r="3.4"/><path d="M8 12.3C9 8 12 5 17 3.5M16.6 13.7c-.6-3.2-1.4-6.5.4-10.2" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>' },
    fuego: { n: 'Fuego', d: '<path d="M12 21.5c-4.2 0-7-2.8-7-6.6 0-3.6 2.4-5.3 3.5-8.4 1 1.7 1.4 2.8 2.5 3.1 0-2.8 1.7-5.2 3.8-7.1 0 3.2 4.2 5.9 4.2 11.5 0 4.6-2.8 7.5-7 7.5Z"/>' },
    cohete: { n: 'Cohete', d: '<path d="M12 2.5c3.4 2.3 5 6 5 10.3l2.6 2.9-1 4-3.7-1.9H9.1l-3.7 1.9-1-4L7 12.8c0-4.3 1.6-8 5-10.3Z"/><circle cx="12" cy="10" r="2" fill="var(--pc)"/>' },
    trebol: { n: 'Trébol', d: '<circle cx="12" cy="7.6" r="3.7"/><circle cx="7.5" cy="12.8" r="3.7"/><circle cx="16.5" cy="12.8" r="3.7"/><path d="M12 12.5v8.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>' }
  };
  var TOKEN_IDS = Object.keys(TOKENS);

  /* ---------- estado ---------- */
  var S = (function () {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    var s = Object.assign({ players: [], drink: 'normal', sound: true, adult: false, couplesOnly: true, events: true, tab: 'fiesta', mix: ['previa', 'yonunca', 'salseo', 'retos'], mixRamp: false }, d || {});
    s.players.forEach(function (p, i) {
      if (p.on === undefined) p.on = true;
      if (!p.token || !TOKENS[p.token]) p.token = null;
    });
    s.players.forEach(function (p) { if (!p.token) p.token = freeToken(s.players, p); });
    return s;
  })();
  function freeToken(list, me) {
    var used = list.filter(function (o) { return o !== me && o.token; }).map(function (o) { return o.token; });
    return TOKEN_IDS.find(function (t) { return used.indexOf(t) < 0; }) || TOKEN_IDS[0];
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  SFX.set(S.sound);
  var hotSeen = false;
  var lastChoice = {}; // verdad/reto alterno por jugador

  /* ---------- utilidades ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function uid() { return Math.random().toString(36).slice(2, 9); }
  var tT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(function () { toastEl.classList.remove('on'); }, 2600); }
  function setBg(grad, b1, b2) {
    bgEl.style.setProperty('--grad', grad || 'var(--bg)');
    bgEl.style.setProperty('--b1', b1 || 'rgba(255,46,99,.35)');
    bgEl.style.setProperty('--b2', b2 || 'rgba(139,92,246,.35)');
  }

  /* ---------- jugadores ---------- */
  function act() { return S.players.filter(function (p) { return p.on !== false; }); }
  function byId(id) { return S.players.find(function (p) { return p.id === id; }); }
  function partnerOf(p) { var q = p && p.partner ? byId(p.partner) : null; return q && q.partner === p.id ? q : null; }
  function likesOk(x, y) { if (x.likes === 'h') return y.g === 'h'; if (x.likes === 'm') return y.g === 'm'; return true; }
  function compatible(a, b) { return a && b && a.id !== b.id && likesOk(a, b) && likesOk(b, a); }
  function tokenSVG(p) { var t = TOKENS[p.token] || TOKENS.peon; return '<svg viewBox="0 0 24 24" fill="#fff">' + t.d + '</svg>'; }
  function avatar(p, size) { return '<span class="av" style="--pc:' + p.color + (size ? ';--avs:' + size : '') + '">' + tokenSVG(p) + '</span>'; }
  function b(p) { return '<span class="nm" style="--pc:' + p.color + '">' + avatar(p) + esc(p.name) + '</span>'; }
  function sipsN(base) { if (S.drink === 'suave') return base; if (S.drink === 'saco') return base + 1 + rnd(2); return base + rnd(2); }
  function sipsTxt(n) { return n === 1 ? '1 trago' : n + ' tragos'; }
  function sips(base) { return '<span class="sips">' + sipsTxt(sipsN(base || 1)) + '</span>'; }
  function setPartner(p, id) {
    var old = partnerOf(p); if (old) old.partner = null;
    p.partner = null;
    if (id) { var q = byId(id); if (q) { var oq = partnerOf(q); if (oq) oq.partner = null; q.partner = p.id; p.partner = q.id; } }
  }

  /* ---------- iconos de interfaz ---------- */
  function icon(n) {
    var I = {
      x: '<path d="M6 6l12 12M18 6L6 18"/>',
      back: '<path d="M15 5l-7 7 7 7"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.4M12 17h.01"/>',
      zoom: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6"/>',
      target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
      prev: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
      next: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
      sound: '<path d="M4 9h4l5-4v14l-5-4H4Z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
      mute: '<path d="M4 9h4l5-4v14l-5-4H4Z"/><path d="M17 9l5 5M22 9l-5 5"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      heart: '<path d="M12 20s-8-4.6-8-10.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.4 12 20 12 20Z" fill="currentColor"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
      lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
      check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
      // tipos de carta
      T: '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19c0-3 2.5-5 5-5s5 2 5 5M11 19c0-3 2.5-5 5-5s5 2 5 5"/>',
      N: '<path d="M6 3.5h12v17l-6-3.5-6 3.5Z"/>',
      V: '<circle cx="12" cy="12" r="4.5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
      D: '<path d="M4 4l10 10M20 4 10 14M13 17l4 4M11 17l-4 4M15 13l4 4M9 13l-4 4"/>',
      Q: '<path d="M9.2 9a2.9 2.9 0 1 1 4.1 2.7c-.8.4-1.3 1-1.3 1.8v.6M12 17.5h.01"/><circle cx="12" cy="12" r="9.5"/>',
      J: '<path d="M8.5 18s-5.5-3.2-5.5-7a3 3 0 0 1 5.5-1.7A3 3 0 0 1 14 11c0 3.8-5.5 7-5.5 7Z"/><path d="M15.5 6.5a3 3 0 0 1 5.5 1.7c0 3.4-4.3 6.3-5.3 6.9"/>',
      R: '<path d="M13.5 2.5 5 13.5h6l-1 8 8.5-11h-6Z"/>',
      Y: '<path d="M8 20v-8.5c0-1.5 2.5-1.5 2.5 0V5.5c0-1.6 2.5-1.6 2.5 0v6-7.5c0-1.6 2.5-1.6 2.5 0V12v-5c0-1.6 2.5-1.6 2.5 0v7.5c0 4.5-2.5 6.5-6 6.5s-6-2-6-6"/>',
      E: '<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.7l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8Z"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || '') + '</svg>';
  }

  /* ---------- iconos de modos (dos tonos) ---------- */
  function modeIcon(id) {
    var F = 'fill="rgba(255,255,255,.26)" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
    var L = 'fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
    var W = 'fill="#fff"';
    var M = {
      mezcla: '<rect x="6" y="12" width="17" height="25" rx="4" transform="rotate(-15 14.5 24.5)" ' + F + '/><rect x="25" y="12" width="17" height="25" rx="4" transform="rotate(15 33.5 24.5)" ' + F + '/><rect x="15.5" y="8" width="17" height="27" rx="4" ' + W + '/><path d="M20 19.5c2-3 6-3 8 0M28 19.5v-3.2M20 24.5c2 3 6 3 8 0M20 24.5v3.2" stroke="var(--mc)" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
      previa: '<g transform="rotate(-14 17 27)"><path d="M9 13h16l-2.4 25H11.4Z" ' + F + '/><path d="M10.2 23h13.6l-1.4 13H11.6Z" ' + W + '/></g><g transform="rotate(14 31 27)"><path d="M23 13h16l-2.4 25H25.4Z" ' + F + '/><path d="M24.2 23h13.6l-1.4 13H25.6Z" ' + W + '/></g><path d="M24 4v5M16.5 6.5l2.6 3.6M31.5 6.5l-2.6 3.6" ' + L + '/>',
      yonunca: '<path d="M14 43V25c0-2.6 4.5-2.6 4.5 0V10c0-2.8 4.5-2.8 4.5 0v13-15c0-2.8 4.5-2.8 4.5 0v15-11c0-2.8 4.5-2.8 4.5 0v18c0 9-4.5 13-11 13S11 41 11 35v-5c0-2.4 3-3 3-.5" ' + F + '/><path d="M6 17l4 1.6M5 25.5h4.4" ' + L + '/>',
      verdad: '<path d="M6 9h22a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H15l-6 5v-5H6a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3Z" ' + F + '/><path d="M22 20h20a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-3v5l-6-5H22a3 3 0 0 1-3-3V23a3 3 0 0 1 3-3Z" ' + W + '/><text x="17" y="24" text-anchor="middle" font-family="Unbounded,Arial Black" font-weight="800" font-size="12" fill="#fff">?</text><text x="32" y="33.5" text-anchor="middle" font-family="Unbounded,Arial Black" font-weight="800" font-size="12" fill="var(--mc)">!</text>',
      probable: '<path d="M14 13l4-6 6 5 6-5 4 6-2.5 6h-15Z" ' + W + '/><circle cx="11" cy="29" r="5" ' + F + '/><circle cx="24" cy="27" r="6" ' + W + '/><circle cx="37" cy="29" r="5" ' + F + '/><path d="M3 44c.8-4.5 4-7 8-7s7.2 2.5 8 7M15 44c1-5.5 4.6-8.5 9-8.5s8 3 9 8.5M29 44c.8-4.5 4-7 8-7s7.2 2.5 8 7" ' + L + '/>',
      salseo: '<path d="M10 14c0-2 1.6-3.5 3.5-3.5h21A3.5 3.5 0 0 1 38 14v11a3.5 3.5 0 0 1-3.5 3.5H20l-7 6v-6A3.5 3.5 0 0 1 10 25Z" ' + F + '/><circle cx="18" cy="19.5" r="2.3" ' + W + '/><circle cx="24" cy="19.5" r="2.3" ' + W + '/><circle cx="30" cy="19.5" r="2.3" ' + W + '/><path d="M33 33.5c3 2.2 6.5 3.3 10 3-1.8-1.6-2.6-3.6-2.5-6" ' + L + '/>',
      bomba: '<circle cx="21" cy="29" r="13" ' + F + '/><path d="M15 24.5a7.5 7.5 0 0 1 5.5-4.4" ' + L + '/><path d="M28.5 18l4-4" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M33 13.5c2.8-3.2 6-2.6 7.2.3" ' + L + '/><path d="M42 8l2.5-2.5M43 12.5h3.5M40 5.5l-.6-3" stroke="#ffe08a" stroke-width="2.6" stroke-linecap="round"/>',
      impostor: '<path d="M5 20c5.5-5 12.5-5 19 0 6.5-5 13.5-5 19 0-.5 9.5-5.5 15-11 15-4 0-6.5-2.4-8-4.5C22.5 32.6 20 35 16 35 10.5 35 5.5 29.5 5 20Z" ' + F + '/><path d="M12 24.5c1.8-1.6 4.2-1.6 6 0M30 24.5c1.8-1.6 4.2-1.6 6 0" stroke="#fff" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M24 39v5" ' + L + '/>',
      botella: '<g transform="rotate(-38 24 24)"><path d="M20 3.5h8v7c0 3 5 5 5 11v20c0 2.2-1.8 4-4 4H19c-2.2 0-4-1.8-4-4v-20c0-6 5-8 5-11Z" ' + F + '/><path d="M15 25h18v10H15Z" ' + W + '/><path d="M19.5 14c-1.5 2-1.8 4.5-1.8 6.5" ' + L + '/></g>',
      ruleta: '<circle cx="24" cy="25" r="17" ' + F + '/><path d="M24 25V8M24 25l14.7-8.5M24 25l14.7 8.5M24 25v17M24 25 9.3 33.5M24 25 9.3 16.5" ' + L + '/><circle cx="24" cy="25" r="4.5" ' + W + '/><path d="M24 2.5l-3.5 6h7Z" ' + W + '/>',
      oca: '<path transform="translate(1 1)" d="M14 41C6 41 3.5 33 9.5 28.5 14.5 25 21 27 25.5 26 27.5 22 25.5 17 26.5 12.5 27.5 8 33.5 7.5 35.5 11.5 36 16 33.5 20 34 27.5 38.5 31 38.5 41 30 41Z" ' + F + '/><path transform="translate(1 1)" d="M35.5 11.5 43 13.4 35.4 15.6Z" ' + W + '/><path transform="translate(1 1)" d="M13 34c6 3 12 3 16-1" ' + L + '/><circle cx="32.5" cy="12.8" r="1.8" ' + W + '/>',
      dados: '<rect x="4" y="15" width="22" height="22" rx="5.5" transform="rotate(-12 15 26)" ' + F + '/><rect x="22" y="11" width="22" height="22" rx="5.5" transform="rotate(12 33 22)" ' + W + '/><circle cx="11" cy="22" r="2" ' + W + '/><circle cx="15.5" cy="26.5" r="2" ' + W + '/><circle cx="19.5" cy="31" r="2" ' + W + '/><circle cx="29" cy="17" r="2" fill="var(--mc)"/><circle cx="37" cy="27" r="2" fill="var(--mc)"/><circle cx="35" cy="17.8" r="2" fill="var(--mc)"/><circle cx="31" cy="26.2" r="2" fill="var(--mc)"/>',
      pareja: '<path d="M18 40S5 32.5 5 22.8A7.3 7.3 0 0 1 18 18a7.3 7.3 0 0 1 13 4.8C31 32.5 18 40 18 40Z" ' + F + '/><path d="M31.5 35S43 28.5 43 20.2a6.4 6.4 0 0 0-11.5-4 6.4 6.4 0 0 0-11.5 4c0 1 .1 1.8.4 2.7" ' + W + '/>',
      sutil: '<path d="M3 26s8.5-11 21-11 21 11 21 11-8.5 11-21 11S3 26 3 26Z" ' + F + '/><circle cx="24" cy="26" r="6.5" ' + W + '/><circle cx="24" cy="26" r="2.6" fill="var(--mc)"/><path d="M11 16.5 8.5 12M18 13.5l-1-5M30 13.5l1-5M37 16.5l2.5-4.5" ' + L + '/>',
      guarreo: '<path d="M3 24c4.5-6.5 9.5-9.5 14.5-9.5 3 0 5 2.3 6.5 2.3s3.5-2.3 6.5-2.3c5 0 10 3 14.5 9.5-5.5 7.5-12.5 12-21 12S8.5 31.5 3 24Z" ' + F + '/><path d="M6.5 24c6 2.3 11.5 3.3 17.5 3.3s11.5-1 17.5-3.3c-4.5 6-10.5 9-17.5 9s-13-3-17.5-9Z" ' + W + '/>',
      xxx: '<path d="M24 45c-9 0-15-6-15-14.5 0-7.6 5.2-11.3 7.5-18 2.2 3.6 3 6 5.4 6.8 0-6.2 3.7-11.4 8.3-15.3 0 7 9 12.7 9 24.8C39.2 38.8 33 45 24 45Z" ' + F + '/><path d="M24 43c-4.6 0-7.6-3-7.6-7.3 0-3.8 2.7-5.7 3.9-9 1.4 2.3 2.4 3 3.8 3.6.6-2.5 2-4.2 3.6-5.3.9 4.4 3.9 6.3 3.9 10.7 0 4.3-3 7.3-7.6 7.3Z" ' + W + '/>',
      bestia: '<path d="M7.5 5c.5 8.5 3.5 13 8.5 15.5M40.5 5c-.5 8.5-3.5 13-8.5 15.5" ' + L + '/><path d="M7.5 5c-1 8 1.5 13 6.8 16.6l3.3-3.3C12.8 15.3 9.6 11 7.5 5ZM40.5 5c1 8-1.5 13-6.8 16.6l-3.3-3.3c4.8-3 8-7.3 10.1-13.3Z" ' + W + '/><circle cx="24" cy="29" r="14" ' + F + '/><path d="M16.5 26.5l5 2.4M31.5 26.5l-5 2.4" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M17.5 35c4 3.5 9 3.5 13 0" ' + L + '/>',
      dadopicante: '<rect x="7" y="7" width="34" height="34" rx="9" transform="rotate(-8 24 24)" ' + F + '/><path d="M24 36s-10-5.8-10-12.4a5.5 5.5 0 0 1 10-3.1 5.5 5.5 0 0 1 10 3.1C34 30.2 24 36 24 36Z" ' + W + '/>'
    };
    return '<svg viewBox="0 0 48 48" aria-hidden="true">' + (M[id] || '') + '</svg>';
  }

  /* ---------- modos ---------- */
  var MODES = [
    { id: 'mezcla', t: 'fiesta', name: 'Mezcla a tu rollo', desc: 'Tú eliges qué mazos entran en la baraja.', g: ['#3d7bff', '#8b5cf6'], w: true, min: 2 },
    { id: 'previa', t: 'fiesta', name: 'La Previa', desc: 'Retos, duelos, normas y virus.', g: ['#ff7a2f', '#ff2e63'], min: 2 },
    { id: 'yonunca', t: 'fiesta', name: 'Yo nunca', desc: 'Si lo has hecho, bebes.', g: ['#06b6d4', '#3d7bff'], min: 2 },
    { id: 'verdad', t: 'fiesta', name: 'Verdad o reto', desc: 'Suave, picante o +18.', g: ['#ffb020', '#ff7a2f'], min: 2 },
    { id: 'probable', t: 'fiesta', name: '¿Quién es más probable?', desc: 'A la de tres, todos señaláis.', g: ['#a855f7', '#6d28d9'], min: 3 },
    { id: 'salseo', t: 'fiesta', name: 'Salseo', desc: 'Respondes o bebes doble.', g: ['#14c8a8', '#0e7490'], min: 2 },
    { id: 'bomba', t: 'fiesta', name: 'La Bomba', desc: 'Pasa el móvil antes de que explote.', g: ['#3a3340', '#16121b'], min: 0, accent: '#ff2e63' },
    { id: 'impostor', t: 'fiesta', name: 'El Impostor', desc: 'Todos saben la palabra menos uno. Pillad al que disimula.', g: ['#475569', '#1e293b'], w: true, min: 3 },
    { id: 'oca', t: 'mesa', name: 'La Oca', desc: 'Tablero que cambia cada ronda, fichas a elegir y retos que suben de tono.', g: ['#f59e0b', '#ea580c'], w: true, min: 2 },
    { id: 'botella', t: 'mesa', name: 'La Botella', desc: 'Gírala y a quien apunte le toca.', g: ['#22c55e', '#047857'], min: 2 },
    { id: 'ruleta', t: 'mesa', name: 'La Ruleta', desc: 'Gira y cumple lo que salga.', g: ['#ec4899', '#8b5cf6'], min: 2 },
    { id: 'dados', t: 'mesa', name: 'Dados locos', desc: 'Dos dados y una regla para cada tirada.', g: ['#ef4444', '#991b1b'], w: true, min: 2 },
    { id: 'pareja', t: 'hot', name: 'Pareja', desc: 'Solo vosotros dos: de romántico a fuego.', g: ['#ff5c8a', '#be185d'], w: true, heat: 3, min: 2 },
    { id: 'sutil', t: 'hot', name: 'Sutil', desc: 'Miradas, cumplidos y cercanía.', g: ['#f9a8d4', '#ec4899'], heat: 1, min: 2 },
    { id: 'guarreo', t: 'hot', name: 'Guarreo', desc: 'Besos, morreos, roces y prendas.', g: ['#ff2e63', '#be123c'], heat: 2, min: 2 },
    { id: 'xxx', t: 'hot', name: 'XXX', desc: 'Preliminares y sexo.', g: ['#9f1239', '#4c0519'], heat: 3, min: 2 },
    { id: 'bestia', t: 'hot', name: 'Bestia', desc: 'Atar, mandar, juguetes.', g: ['#450a0a', '#0a0405'], heat: 4, min: 2, accent: '#ff1f3d' },
    { id: 'dadopicante', t: 'hot', name: 'Dado picante', desc: 'Acción, zona y cómo, con cronómetro.', g: ['#db2777', '#7e22ce'], w: true, heat: 2, min: 2 }
  ];
  function mode(id) { return MODES.find(function (m) { return m.id === id; }); }
  function grad(m) { return 'linear-gradient(150deg,' + m.g[0] + ',' + m.g[1] + ')'; }
  var HELP = {
    mezcla: 'Marca los mazos que quieras y se barajan juntos. Con «que suba de tono sola», empieza por lo suave y cada 8 cartas entra el siguiente nivel.',
    previa: 'Cada carta es para quien tiene el turno. Las normas se quedan arriba hasta que las quitéis y los virus duran tres rondas. Desliza a la derecha para la siguiente y a la izquierda para volver.',
    yonunca: 'Quien tiene el turno lee la carta. Todos los que lo hayan hecho beben.',
    verdad: 'Quien tiene el turno elige verdad o reto. La siguiente vez le toca lo contrario sí o sí.',
    probable: 'Leed la pregunta, contad hasta tres y todos señalan a la vez. Quien tenga más dedos encima bebe. En empate, todos los empatados.',
    salseo: 'Quien tiene el turno responde con sinceridad o bebe el doble.',
    bomba: 'Enciende la mecha y di algo del tema. Pasa el móvil y el siguiente dice otra cosa. Quien lo tenga cuando explote, bebe.',
    impostor: 'Pasad el móvil: todos ven la misma palabra menos el impostor. Por turnos, cada uno dice una pista sin decirla. Luego votáis.',
    oca: 'Tira el dado y avanza. Reglas clásicas de la Oca y, en cada ronda, casillas nuevas: reto, trago, duelo, pareja, turbo, cambio y escudo. Cuanto más avanza la partida, más sube el tono. Se gana entrando justo en la 63.',
    botella: 'Gira la botella. A quien apunte elige verdad o reto; la siguiente vez le toca lo contrario.',
    ruleta: 'Quien tiene el turno gira la ruleta y cumple lo que salga.',
    dados: '2: todos beben · 3: te conviertes en el Tres (bebe cada vez que salga un 3) · 4: bebe el siguiente · 5: nada · 6: pregunta trampa · 7: el último en tocar la mesa bebe · 8: bebe el anterior · 9: pones una norma · 10: todos beben · 11: eliges compañero · 12: cascada. Con dobles repartes y vuelves a tirar.',
    pareja: 'Para dos. Os turnáis; las cartas «Juntos» son para los dos. «Subiendo» empieza romántico y va calentando solo.',
    sutil: 'Coqueteo suave: nada que no harías delante de tus amigos.',
    guarreo: 'Besos y prendas. Las cartas solo os emparejan con quien os va.',
    xxx: 'Preliminares y sexo. Con pareja marcada, las cartas van a tu pareja.',
    bestia: 'El nivel más fuerte. Lo de mandar o dejarse solo le sale a quien lo tenga marcado.',
    dadopicante: 'Tira los dados: acción + zona (+ cómo en XXX y Bestia). Se lo haces a quien te toque durante el tiempo que salga.'
  };

  /* ---------- motor de cartas ---------- */
  var KIND = {
    T: ['Todos', '#f59e0b'], N: ['Norma', '#8b5cf6'], V: ['Virus', '#0d9488'], D: ['Duelo', '#ea580c'],
    Q: ['Pregunta', '#3d7bff'], J: ['Juntos', '#e11d48'], R: ['Reto', '#ff2e63'], Y: ['Yo nunca', '#0891b2'], E: ['Evento', '#b7791f']
  };
  function parse(raw) {
    var f = { s: false, d: false, ag: null, bg: null }, t = raw, m;
    while ((m = /^(@[sd]|%[AB][hm]) /.exec(t))) {
      var tag = m[1];
      if (tag[0] === '@') f[tag[1]] = true; else f[tag[1] === 'A' ? 'ag' : 'bg'] = tag[2];
      t = t.slice(tag.length + 1);
    }
    var mm = /^([TNVDQJYE])\|/.exec(t), type = 'R';
    if (mm) { type = mm[1]; t = t.slice(2); }
    return { f: f, type: type, text: t };
  }
  var pairNow = null;
  function candidates(A, item, needSub, bg) {
    var out;
    if (item.couple === '__pair') { var o = pairNow ? pairNow.find(function (p) { return p.id !== A.id; }) : null; out = o ? [o] : []; }
    else {
      var others = act().filter(function (o) { return o.id !== A.id; });
      if (!item.hot) out = others;
      else {
        out = others.filter(function (o) { return compatible(A, o); });
        if (item.strict && S.couplesOnly) {
          var pa = partnerOf(A);
          out = pa ? out.filter(function (o) { return o.id === pa.id; }) : out.filter(function (o) { return !partnerOf(o); });
        }
      }
    }
    if (needSub) out = out.filter(function (o) { return o.sub; });
    if (bg) out = out.filter(function (o) { return o.g === bg; });
    return out;
  }
  function agree(p, a, b) { return p.g === 'm' ? b : p.g === 'h' ? a : (a && b ? a + '/' + b : a || b); }
  function fill(item, A) {
    var p = parse(item.raw), t = p.text;
    if (p.f.s && !A.sub) return null;
    if (p.f.ag && A.g !== p.f.ag) return null;
    var B = null, P = null, C = null;
    if (/\{[BP]/.test(t)) {
      var cand = candidates(A, item, p.f.d, p.f.bg);
      if (!cand.length) return null;
      var pa = partnerOf(A);
      var hasPa = pa && cand.indexOf(pa) > -1;
      P = hasPa ? pa : pick(cand);
      B = /\{P/.test(t) ? P : ((item.hot && hasPa && Math.random() < 0.6) ? pa : pick(cand));
      if (/\{P/.test(t) && /\{B/.test(t)) { var rest = cand.filter(function (o) { return o !== P; }); B = rest.length ? pick(rest) : P; }
    }
    if (/\{C\}/.test(t)) {
      var cc = act().filter(function (o) { return o.id !== A.id && o !== B && o !== P; });
      if (!cc.length) return null; C = pick(cc);
    }
    var who = { A: A, B: B, P: P };
    var html = esc(t)
      .replace(/\{([ABP]):([^|}]*)\|([^}]*)\}/g, function (_, k, a, bb) { return who[k] ? agree(who[k], a, bb) : a; })
      .replace(/\{A\}/g, b(A)).replace(/\{B\}/g, B ? b(B) : '').replace(/\{P\}/g, P ? b(P) : '').replace(/\{C\}/g, C ? b(C) : '')
      .replace(/\{S2\}/g, function () { return sips(2); }).replace(/\{S\}/g, function () { return sips(1); });
    var k = KIND[p.type];
    return { type: p.type, label: k[0], color: k[1], html: html, pass: 'RQDJ'.indexOf(p.type) > -1, A: A, B: B || P, src: item.src || '' };
  }
  function Bag(items) { this.items = items; this.q = []; this.last = null; }
  Bag.prototype.draw = function () {
    if (!this.q.length) { this.q = shuffle(this.items); if (this.q.length > 1 && this.q[this.q.length - 1] === this.last) this.q.unshift(this.q.pop()); }
    this.last = this.q.pop(); return this.last;
  };
  function drawFor(bag, A, tries) {
    if (bag.items.length) for (var i = 0; i < (tries || 90); i++) { var c = fill(bag.draw(), A); if (c) return c; }
    return { type: 'R', label: 'Trago', color: '#f59e0b', html: b(A) + ' no tiene carta que cuadre esta vez: bebe ' + sips(1) + ' y pasa.', pass: false, A: A, src: '' };
  }
  function withPrefix(raw, pre) { var fl = ''; var m; while ((m = /^(@[sd]|%[AB][hm]) /.exec(raw))) { fl += m[0]; raw = raw.slice(m[0].length); } return fl + pre + raw; }
  var SOURCES = {
    previa: { name: 'La Previa', heat: 0, items: function () { return GS.previa; } },
    yonunca: { name: 'Yo nunca', heat: 0, items: function () { return GS.yoNunca.map(function (t) { return 'Y|' + t + ' Quien lo haya hecho bebe {S}.'; }); } },
    yonunca18: { name: 'Yo nunca +18', heat: 2, hot: true, items: function () { return GS.yoNuncaPicante.map(function (t) { return 'Y|' + t + ' Quien lo haya hecho bebe {S}.'; }); } },
    salseo: { name: 'Salseo', heat: 0, items: function () { return GS.salseo.map(function (t) { return 'Q|' + t; }); } },
    verdades: { name: 'Verdades', heat: 0, items: function () { return GS.verdades.suave.map(function (t) { return 'Q|{A}: ' + t; }); } },
    retos: { name: 'Retos', heat: 0, items: function () { return GS.retos.suave.map(function (t) { return withPrefix(t, '{A}: '); }); } },
    verdades18: { name: 'Verdades picantes', heat: 2, hot: true, items: function () { return GS.verdades.picante.map(function (t) { return 'Q|{A}: ' + t; }); } },
    retos18: { name: 'Retos picantes', heat: 2, hot: true, items: function () { return GS.retos.picante.map(function (t) { return withPrefix(t, '{A}: '); }); } },
    probable: { name: 'Más probable', heat: 0, items: function () { return GS.masProbable.map(function (t) { return 'T|A la de tres, todos señalan: ' + t + ' El más señalado bebe {S}.'; }); } },
    probable18: { name: 'Más probable +18', heat: 2, hot: true, items: function () { return GS.masProbablePicante.map(function (t) { return 'T|A la de tres, todos señalan: ' + t + ' El más señalado bebe {S}.'; }); } },
    sutil: { name: 'Sutil', heat: 1, hot: true, items: function () { return GS.sutil; } },
    guarreo: { name: 'Guarreo', heat: 2, hot: true, items: function () { return GS.guarreo; } },
    xxx: { name: 'XXX', heat: 3, hot: true, strict: true, items: function () { return GS.xxx; } },
    bestia: { name: 'Bestia', heat: 4, hot: true, strict: true, items: function () { return GS.bestia; } }
  };
  function itemsOf(ids, maxHeat) {
    var out = [];
    ids.forEach(function (id) {
      var s = SOURCES[id]; if (!s || (maxHeat != null && s.heat > maxHeat)) return;
      s.items().forEach(function (raw) { out.push({ raw: raw, heat: s.heat, src: s.name, hot: !!s.hot, strict: !!s.strict }); });
    });
    return out;
  }
  function eventItems(kind) {
    var arr = kind === 'pareja' ? GS.eventosPareja : kind === 'hot' ? GS.eventosHot.concat(GS.eventos.slice(0, 10)) : GS.eventos;
    return arr.map(function (raw) {
      var fl = '', m, t = raw;
      while ((m = /^(@[sd]|%[AB][hm]) /.exec(t))) { fl += m[0]; t = t.slice(m[0].length); }
      var tm = /^([TNVDQJY])\|/.exec(t), type = tm ? tm[1] : 'R';
      if (tm) t = t.slice(2);
      return { raw: fl + (type === 'N' || type === 'V' ? type : 'E') + '|' + t, src: 'Evento sorpresa', hot: kind === 'hot', couple: kind === 'pareja' ? '__pair' : null };
    });
  }

  /* ---------- capa: hojas, modales, eventos ---------- */
  function sheet(html, mount) {
    layer.innerHTML = '<div class="scrim"><div class="sheet" role="dialog" aria-modal="true">' + html + '</div></div>';
    var scrim = layer.firstChild, sh = scrim.firstChild;
    scrim.addEventListener('click', function (e) { if (e.target === scrim) closeLayer(); });
    if (mount) mount(sh);
    return sh;
  }
  function closeLayer() { layer.innerHTML = ''; }
  function modal(o) {
    return new Promise(function (res) {
      var btns = o.buttons || (o.pass ? [['Paso · bebo', 'pass'], ['¡Hecho!', 'ok']] : [['Vale', 'ok']]);
      layer.innerHTML = '<div class="scrim mid"><div class="mcard' + (o.gold ? ' gold' : '') + '" role="dialog" aria-modal="true">' +
        (o.icon ? '<div class="mic">' + o.icon + '</div>' : '') +
        '<span class="kp" style="--kc:' + (o.color || INK) + '">' + esc(o.kind || '') + '</span><div class="ctext">' + o.text + '</div>' +
        '<div class="acts">' + btns.map(function (x, i) { return '<button class="btn' + (i === btns.length - 1 ? ' pri' : '') + '" data-v="' + x[1] + '">' + esc(x[0]) + '</button>'; }).join('') + '</div></div></div>';
      SFX.flip();
      $$('[data-v]', layer).forEach(function (el) {
        el.addEventListener('click', function () {
          var v = el.dataset.v; closeLayer();
          if (v === 'pass' && o.who) toast(o.who.name + ' pasa y bebe ' + sipsTxt(sipsN(2)));
          SFX.tap(); res(v);
        });
      });
    });
  }
  function confetti() {
    var box = document.createElement('div'); box.className = 'confetti';
    var cols = ['#ff2e63', '#ffc93c', '#3d7bff', '#14c8a8', '#a855f7', '#fff'];
    for (var i = 0; i < 64; i++) {
      var p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw'; p.style.background = pick(cols);
      p.style.animationDuration = (1.8 + Math.random() * 2) + 's'; p.style.animationDelay = Math.random() * .5 + 's';
      if (Math.random() < .4) p.style.borderRadius = '50%';
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 4800);
  }
  /* evento sorpresa a pantalla completa */
  function eventOverlay(card) {
    return new Promise(function (res) {
      var ov = document.createElement('div'); ov.className = 'event';
      ov.innerHTML = '<div class="rays"></div><h2>¡EVENTO!</h2><div class="mcard gold holo"><span class="kp" style="--kc:#2a1800">' + icon('E') + esc(card.label === 'Evento' ? 'Evento sorpresa' : card.label) + '</span><div class="ctext">' + card.html + '</div><div class="acts"><button class="btn pri">¡Vamos!</button></div></div>';
      document.body.appendChild(ov); SFX.event(); confetti();
      ov.querySelector('button').onclick = function () { ov.remove(); SFX.tap(); res(); };
    });
  }
  /* ruleta: segs = [[etiqueta, carta]] */
  var WCOL = ['#ff2e63', '#ffb020', '#3d7bff', '#14c8a8', '#a855f7', '#ff7a2f', '#ec4899', '#22c55e'];
  function wheelSVG(segs) {
    var n = segs.length, R = 100, h = '<svg viewBox="-104 -104 208 208">';
    segs.forEach(function (s, k) {
      var a0 = (k * 360 / n - 180 / n) * Math.PI / 180, a1 = (k * 360 / n + 180 / n) * Math.PI / 180;
      var x0 = R * Math.sin(a0), y0 = -R * Math.cos(a0), x1 = R * Math.sin(a1), y1 = -R * Math.cos(a1);
      h += '<path d="M0 0L' + x0.toFixed(2) + ' ' + y0.toFixed(2) + 'A' + R + ' ' + R + ' 0 0 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + 'Z" fill="' + WCOL[k % WCOL.length] + '"/>';
      h += '<text transform="rotate(' + (k * 360 / n - 90) + ')" x="61" y="0" text-anchor="middle" dominant-baseline="central" font-family="Figtree,system-ui" font-weight="900" font-size="' + (s[0].length > 8 ? 11 : 13) + '" fill="#fff">' + esc(s[0]) + '</text>';
    });
    h += '<circle r="100" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>';
    for (var k = 0; k < n; k++) { var a = (k * 360 / n + 180 / n) * Math.PI / 180; h += '<circle cx="' + (94 * Math.sin(a)).toFixed(1) + '" cy="' + (-94 * Math.cos(a)).toFixed(1) + '" r="3" fill="#fff"/>'; }
    return h + '</svg>';
  }
  function pointerSVG() { return '<svg class="pointer" viewBox="0 0 34 40"><path d="M17 38 3 8a14 14 0 1 1 28 0Z" fill="#fff"/><circle cx="17" cy="13" r="5" fill="#ff2e63"/></svg>'; }
  function spinWheel(wheelEl, segs, state) {
    var n = segs.length, k = rnd(n);
    var target = -(k * 360 / n) + (Math.random() - .5) * (360 / n) * .6;
    var curMod = ((state.rot % 360) + 360) % 360, delta = (((target - curMod) % 360) + 360) % 360;
    state.rot += 360 * (5 + rnd(2)) + delta;
    wheelEl.style.transform = 'rotate(' + state.rot + 'deg)';
    SFX.wheel(4.3);
    return wait(4500).then(function () { SFX.good(); return k; });
  }
  function wheelOverlay(A, segs, level) {
    return new Promise(function (res) {
      var ov = document.createElement('div'); ov.className = 'event';
      ov.innerHTML = '<div class="rays"></div><h2>¡RULETA!</h2><div class="ev"><div class="pill">' + avatar(A) + 'Gira ' + esc(A.name) + '</div>' +
        '<div class="wheel-wrap">' + pointerSVG() + '<div class="wheel">' + wheelSVG(segs) + '</div><div class="hub">G</div></div>' +
        '<div class="res"></div><button class="btn pri" style="min-width:220px">Girar</button></div>';
      document.body.appendChild(ov); SFX.event();
      var btn = ov.querySelector('button'), st = { rot: 0 }, spun = false;
      btn.onclick = async function () {
        if (spun) { ov.remove(); SFX.tap(); return res(); }
        spun = true; btn.disabled = true;
        var k = await spinWheel(ov.querySelector('.wheel'), segs, st);
        var c = fill({ raw: segs[k][1], hot: level !== 'fiesta', strict: level === 'xxx' }, A) || { html: b(A) + ' se libra.' };
        ov.querySelector('.res').innerHTML = '<span class="pop" style="display:block">' + c.html + '</span>';
        btn.disabled = false; btn.textContent = '¡Hecho!';
      };
    });
  }

  /* ---------- puerta +18 ---------- */
  function glass() { return '<svg viewBox="0 0 40 48" aria-hidden="true"><defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2e63"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><path d="M3 3h34l-5 42H8Z" fill="rgba(255,255,255,.14)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M6.4 18h27.2l-3.5 26H9.9Z" fill="url(#lg1)"/><path d="M12 23l1.8 16" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".75"/></svg>'; }
  function renderGate() {
    setBg();
    app.innerHTML = '<div class="screen gate"><div class="logo">' + glass() + '<span>G-<b>SHOT</b></span></div><span class="big18">+18</span>' +
      '<p>Juego para adultos: hay alcohol y modos muy picantes. Bebe con cabeza y nadie tiene que hacer nada que no quiera.</p>' +
      '<div class="row"><button class="btn" id="no">Soy menor</button><button class="btn brand" id="yes">Tengo 18 o más</button></div></div>';
    $('#yes').onclick = function () { S.adult = true; save(); SFX.unlock(); SFX.good(); renderHome(); };
    $('#no').onclick = function () { $('.gate p').textContent = 'Vuelve cuando cumplas 18.'; $('.gate .row').remove(); };
  }

  /* ---------- HOME ---------- */
  function tile(m) {
    var heat = m.heat ? '<div class="heat">' + [1, 2, 3, 4].map(function (i) { return '<i class="' + (i <= m.heat ? 'on' : '') + '"></i>'; }).join('') + '</div>' : '';
    return '<button class="mt' + (m.w ? ' w' : '') + '" data-mode="' + m.id + '" style="--mg:' + grad(m) + ';--mc:' + m.g[1] + (m.accent ? ';--acc:' + m.accent : '') + '">' +
      '<span class="mi">' + modeIcon(m.id) + '</span><span class="deco">' + modeIcon(m.id) + '</span>' + heat +
      '<h3>' + esc(m.name) + '</h3><p>' + esc(m.desc) + '</p></button>';
  }
  function playersHTML() {
    var on = act().length;
    var chips = S.players.map(function (p) {
      var pa = partnerOf(p);
      return '<button class="pc' + (p.on === false ? ' off' : '') + '" data-edit="' + p.id + '"><span class="wrap">' + avatar(p) +
        (pa ? '<span class="heart">' + icon('heart') + '</span>' : '') + '</span><span class="n">' + esc(p.name) + '</span></button>';
    }).join('');
    return '<div class="lbl"><span>Jugadores</span><span><b>' + on + '</b> juegan' + (S.players.length > on ? ' · ' + (S.players.length - on) + ' descansan' : '') + '</span></div>' +
      '<div class="chips"><button class="pc" id="addp"><span class="add">' + icon('plus') + '</span><span class="n">Añadir</span></button>' + chips + '</div>';
  }
  function renderHome() {
    setBg();
    var tabs = [['fiesta', 'Fiesta'], ['mesa', 'Mesa'], ['hot', '+18']];
    app.innerHTML = '<div class="screen wide home">' +
      '<div class="hdr"><div class="logo">' + glass() + '<span>G-<b>SHOT</b></span></div><button class="ib" id="sets" aria-label="Ajustes">' + icon('gear') + '</button></div>' +
      '<section class="players" id="plist">' + playersHTML() + '</section>' +
      '<div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button role="tab" data-tab="' + t[0] + '" aria-selected="' + (S.tab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="modes" id="modes"></div></div>';
    drawModes();
    $('#plist').addEventListener('click', function (e) {
      if (e.target.closest('#addp')) return playerSheet(null);
      var c = e.target.closest('[data-edit]'); if (c) playerSheet(byId(c.dataset.edit));
    });
    $('#sets').onclick = settingsSheet;
    $$('[data-tab]').forEach(function (el) { el.onclick = function () { S.tab = el.dataset.tab; save(); $$('[data-tab]').forEach(function (x) { x.setAttribute('aria-selected', x === el); }); drawModes(); SFX.tap(); }; });
  }
  function drawModes() {
    var box = $('#modes'); if (!box) return;
    box.innerHTML = MODES.filter(function (m) { return m.t === S.tab; }).map(tile).join('');
    $$('[data-mode]', box).forEach(function (el) { el.onclick = function () { SFX.unlock(); SFX.tap(); start(el.dataset.mode); }; });
  }
  function refreshPlayers() { var pl = $('#plist'); if (pl) pl.innerHTML = playersHTML(); }

  /* ficha del jugador: se abre al añadir y al tocar un nombre */
  function seg(name, opts, val) {
    return '<div class="seg" role="group">' + opts.map(function (o) { return '<button type="button" data-' + name + '="' + o[0] + '" aria-pressed="' + (val === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>';
  }
  function bindSeg(root, name, cb) {
    $$('[data-' + name + ']', root).forEach(function (el) {
      el.addEventListener('click', function () {
        $$('[data-' + name + ']', root).forEach(function (x) { x.setAttribute('aria-pressed', x === el); });
        SFX.tap(); cb(el.dataset[name]);
      });
    });
  }
  var G_OPTS = [['h', 'Chico'], ['m', 'Chica'], ['x', 'Otro']];
  var L_OPTS = [['m', 'Chicas'], ['h', 'Chicos'], ['t', 'De todo']];
  function playerSheet(p) {
    var isNew = !p;
    if (isNew && S.players.length >= MAXP) return toast('Máximo ' + MAXP + ' jugadores guardados');
    var d = p ? Object.assign({}, p) : { id: uid(), name: '', color: COLORS.find(function (c) { return !S.players.some(function (o) { return o.color === c; }); }) || pick(COLORS), token: freeToken(S.players, null), g: 'h', likes: 'm', partner: null, sub: false, on: true };
    var others = S.players.filter(function (o) { return o.id !== d.id; });
    var taken = others.map(function (o) { return o.token; });
    var pa = p ? partnerOf(p) : null;
    sheet('<h2><span id="pv">' + avatar(d, '40px') + '</span>' + (isNew ? 'Nuevo jugador' : esc(d.name)) + '</h2>' +
      '<div class="f"><label for="pn">Nombre</label><input type="text" id="pn" value="' + esc(d.name) + '" maxlength="16" placeholder="Cómo se llama" autocomplete="off"></div>' +
      '<div class="f"><span class="l">Ficha</span><div class="toks" id="tk">' + TOKEN_IDS.map(function (t) {
        var dis = taken.indexOf(t) > -1;
        return '<button type="button" data-tk="' + t + '" aria-pressed="' + (d.token === t) + '"' + (dis ? ' disabled style="opacity:.25"' : '') + ' aria-label="' + TOKENS[t].n + '">' + avatar({ color: d.color, token: t }) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="f"><span class="l">Color</span><div class="cols">' + COLORS.map(function (c) { return '<button type="button" data-col="' + c + '" style="background:' + c + '" aria-pressed="' + (d.color === c) + '" aria-label="Color"></button>'; }).join('') + '</div></div>' +
      '<div class="f"><span class="l">Es</span>' + seg('g', G_OPTS, d.g) + '</div>' +
      '<div class="f"><span class="l">Le gustan</span>' + seg('l', L_OPTS, d.likes) + '</div>' +
      (others.length ? '<div class="f"><span class="l">Pareja</span><div class="opts" id="po"><button type="button" data-pa="" aria-pressed="' + !pa + '">Sin pareja</button>' + others.map(function (o) { return '<button type="button" data-pa="' + o.id + '" aria-pressed="' + (pa && pa.id === o.id) + '">' + avatar(o) + esc(o.name) + '</button>'; }).join('') + '</div></div>' : '') +
      '<label class="line"><span>Le va que le dominen<small>Atar, obedecer, azotes… Si está apagado, nunca le sale.</small></span><input type="checkbox" class="sw" id="psub"' + (d.sub ? ' checked' : '') + '></label>' +
      (isNew ? '' : '<label class="line"><span>Juega esta partida<small>Apágalo si hoy no está.</small></span><input type="checkbox" class="sw" id="pon"' + (d.on !== false ? ' checked' : '') + '></label>') +
      '<div class="acts">' + (isNew ? '<button class="btn" id="pc">Cancelar</button>' : '<button class="btn" id="pdel">Borrar</button>') + '<button class="btn brand" id="pok">Guardar</button></div>',
      function (sh) {
        var pv = function () { $('#pv', sh).innerHTML = avatar(d, '40px'); $$('#tk [data-tk]', sh).forEach(function (el) { el.innerHTML = avatar({ color: d.color, token: el.dataset.tk }); }); };
        $$('[data-tk]', sh).forEach(function (el) { el.onclick = function () { d.token = el.dataset.tk; $$('[data-tk]', sh).forEach(function (x) { x.setAttribute('aria-pressed', x === el); }); pv(); SFX.tap(); }; });
        $$('[data-col]', sh).forEach(function (el) { el.onclick = function () { d.color = el.dataset.col; $$('[data-col]', sh).forEach(function (x) { x.setAttribute('aria-pressed', x === el); }); pv(); SFX.tap(); }; });
        bindSeg(sh, 'g', function (v) { d.g = v; });
        bindSeg(sh, 'l', function (v) { d.likes = v; });
        var newPa = pa ? pa.id : '';
        $$('[data-pa]', sh).forEach(function (el) { el.onclick = function () { newPa = el.dataset.pa; $$('[data-pa]', sh).forEach(function (x) { x.setAttribute('aria-pressed', x === el); }); SFX.tap(); }; });
        var inp = $('#pn', sh); if (isNew) setTimeout(function () { inp.focus(); }, 80);
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
        $('#pok', sh).onclick = function () {
          var n = inp.value.trim().slice(0, 16);
          if (!n) { inp.focus(); return toast('Ponle un nombre'); }
          if (S.players.some(function (o) { return o.id !== d.id && o.name.toLowerCase() === n.toLowerCase(); })) return toast('Ya hay alguien que se llama ' + n);
          d.name = n; d.sub = $('#psub', sh).checked; if (!isNew) d.on = $('#pon', sh).checked;
          var target = p || d;
          if (p) Object.assign(p, d); else S.players.push(d);
          setPartner(target, newPa || null);
          save(); closeLayer(); refreshPlayers(); SFX.good();
          if (isNew) toast(n + ' guardado para las próximas partidas');
        };
        if (isNew) $('#pc', sh).onclick = closeLayer;
        else $('#pdel', sh).onclick = function () { setPartner(p, null); S.players = S.players.filter(function (o) { return o.id !== p.id; }); save(); closeLayer(); refreshPlayers(); };
      });
  }
  function settingsSheet() {
    sheet('<h2>Ajustes</h2>' +
      '<div class="f"><span class="l">Cuánto se bebe</span>' + seg('dr', [['suave', 'Suave'], ['normal', 'Normal'], ['saco', 'A saco']], S.drink) + '</div>' +
      '<label class="line"><span>Sonido</span><input type="checkbox" class="sw" id="ss"' + (S.sound ? ' checked' : '') + '></label>' +
      '<label class="line"><span>Eventos sorpresa<small>De vez en cuando salta un evento o la ruleta.</small></span><input type="checkbox" class="sw" id="se"' + (S.events ? ' checked' : '') + '></label>' +
      '<label class="line"><span>Con pareja, solo con tu pareja<small>En XXX y Bestia.</small></span><input type="checkbox" class="sw" id="sc"' + (S.couplesOnly ? ' checked' : '') + '></label>' +
      '<div class="acts"><button class="btn brand" id="ok">Listo</button></div>',
      function (sh) {
        bindSeg(sh, 'dr', function (v) { S.drink = v; save(); });
        $('#ss', sh).onchange = function () { S.sound = this.checked; SFX.set(S.sound); save(); if (S.sound) SFX.good(); };
        $('#se', sh).onchange = function () { S.events = this.checked; save(); };
        $('#sc', sh).onchange = function () { S.couplesOnly = this.checked; save(); };
        $('#ok', sh).onclick = closeLayer;
      });
  }
  function hotIntro(list, done) {
    list = list || act();
    var missing = list.filter(function (p) { return p.g === 'x' && p.likes !== 't'; });
    sheet('<h2>Antes de calentar</h2><ul class="rules-list"><li>Todo es opcional: «Paso» y bebes, sin explicaciones.</li><li>Palabra para parar cualquier cosa: «rojo».</li>' +
      '<li>Las cartas solo os emparejan con quien os va y se adaptan a quién le toca. Lo de mandar o dejarse solo sale a quien lo marque.</li></ul>' +
      (missing.length ? '<p class="note">Revisa los gustos de ' + missing.map(function (p) { return esc(p.name); }).join(', ') + ' tocando su nombre en el inicio.</p>' : '') +
      '<div class="acts"><button class="btn brand" id="go">¡Vamos!</button></div>',
      function (sh) { $('#go', sh).onclick = function () { hotSeen = true; closeLayer(); done(); }; });
  }

  /* ---------- arranque de modos ---------- */
  var cleanups = [];
  function cleanup() { cleanups.forEach(function (f) { try { f(); } catch (e) {} }); cleanups = []; closeLayer(); $$('.event,.flash').forEach(function (e) { e.remove(); }); }
  function exit() { cleanup(); renderHome(); }
  function onKey(fn) { var h = function (e) { if (!document.querySelector('.scrim,.event,.flash')) fn(e); }; document.addEventListener('keydown', h); cleanups.push(function () { document.removeEventListener('keydown', h); }); }
  function start(id) {
    var m = mode(id), n = act().length;
    if (n < m.min) { toast(m.min === 3 ? 'Este modo necesita al menos 3 jugadores' : 'Añade al menos ' + m.min + ' jugadores'); if (!S.players.length) playerSheet(null); return; }
    var run = function () { RUN[id](m); };
    if (m.t === 'hot' && !hotSeen && id !== 'pareja') return hotIntro(null, run);
    run();
  }
  var RUN = {};

  function shell(m, opt) {
    setBg(grad(m), 'rgba(255,255,255,.16)', 'rgba(0,0,0,.25)');
    app.innerHTML = '<div class="screen game" style="--cb:' + grad(m) + ';--mc:' + m.g[1] + '">' +
      '<div class="top"><button class="ib" data-a="exit" aria-label="Salir">' + icon('back') + '</button><h1>' + esc(opt.title || m.name) + '</h1>' +
      '<button class="ib" data-a="help" aria-label="Cómo se juega">' + icon('help') + '</button></div>' +
      (opt.levels ? '<div class="levels">' + seg('lv', opt.levels, opt.level) + '</div>' : '') +
      '<div class="who" id="who"></div><div class="rules" id="rules"></div>' +
      '<div class="stage" id="stage"></div><div id="ctrls"></div><div class="hint" id="hint"></div></div>';
    $('[data-a="exit"]').onclick = exit;
    $('[data-a="help"]').onclick = function () { modal({ kind: m.name, color: m.g[1], text: '<p style="font-size:17px;font-weight:600;line-height:1.45">' + esc(HELP[m.id] || '') + '</p>', buttons: [['Entendido', 'ok']] }); };
    if (opt.levels) bindSeg(app, 'lv', opt.onLevel);
  }
  function whoPill(p, verb) { return '<span class="pill">' + avatar(p) + (verb || 'Turno de') + ' ' + esc(p.name) + '</span>'; }
  function cardEl(c, m) {
    var gold = c.type === 'E' || c.gold;
    var d = document.createElement('div'); d.className = 'card';
    d.innerHTML = '<div class="face back"><span class="emb">' + glass() + '<span>G-SHOT</span></span></div>' +
      '<div class="face front' + (gold ? ' gold holo' : '') + '" style="--kc:' + c.color + '"><span class="kp">' + icon(c.type) + esc(c.label) + '</span>' +
      '<span class="wm">' + icon(c.type) + '</span><div class="ctext"><div>' + c.html + '</div></div>' +
      '<div class="cfoot"><span class="src">' + esc(c.src || (m ? m.name : '')) + '</span>' + (c.pass ? '<button class="pass" data-a="pass">Paso · bebo ' + sipsN(2) + '</button>' : '') + '</div></div>';
    return d;
  }
  function fitText(card) {
    var box = $('.ctext', card), inner = box && box.firstElementChild; if (!inner) return;
    var h = card.offsetHeight || 500, size = Math.max(17, Math.min(32, h * 0.066));
    box.style.fontSize = size + 'px';
    while (inner.scrollHeight > box.clientHeight - 4 && size > 14) { size -= 1; box.style.fontSize = size + 'px'; }
  }

  /* baraja: turnos, normas, virus, historial, eventos y deslizar */
  function deckGame(m, cfg) {
    var list = cfg.players || act();
    var g = { hist: [], at: -1, turn: rnd(list.length), rules: [], drawn: 0, swipes: 0 };
    var bag = new Bag(cfg.items()), evBag = cfg.events ? new Bag(eventItems(cfg.events)) : null;
    shell(m, { title: cfg.title, levels: cfg.levels, level: cfg.level, onLevel: function (v) { cfg.setLevel(v); bag = new Bag(cfg.items()); toast('Nivel: ' + cfg.levels.find(function (l) { return l[0] === v; })[1]); next(); } });
    var stage = $('#stage');
    stage.innerHTML = '<div class="deck" id="deck"><div class="ghost g2"></div><div class="ghost g1"></div></div>';
    var deck = $('#deck');
    $('#ctrls').innerHTML = '<div class="ctrls"><button class="btn" data-a="prev">' + icon('prev') + 'Anterior</button><button class="btn pri" data-a="next">Siguiente' + icon('next') + '</button></div>';
    var hint = $('#hint');
    var curEl = null;

    function show(c, dir) {
      var old = curEl;
      if (old) {
        old.classList.add('out');
        old.style.transform = 'translateX(' + (dir > 0 ? 120 : -120) + '%) rotate(' + (dir > 0 ? 16 : -16) + 'deg) rotateY(180deg)';
        setTimeout(function () { old.remove(); }, 330);
      }
      var el = cardEl(c, m); deck.appendChild(el); curEl = el;
      requestAnimationFrame(function () { fitText(el); requestAnimationFrame(function () { el.classList.add('on'); }); });
      SFX.flip();
      $('#who').innerHTML = whoPill(c.A, cfg.verb);
      var pv = $('[data-a="prev"]'); pv.disabled = g.at <= 0;
      hint.textContent = g.swipes < 2 ? 'Desliza a la derecha para la siguiente · a la izquierda para volver' : '';
      bindCard(el);
      renderRules();
    }
    function renderRules() {
      $('#rules').innerHTML = g.rules.map(function (r, i) {
        return '<div class="rule"><em>' + (r.type === 'N' ? 'Norma' : 'Virus · ' + Math.max(1, Math.ceil(r.left / Math.max(1, list.length)))) + '</em><span>' + r.html + '</span><button data-rm="' + i + '" aria-label="Quitar">×</button></div>';
      }).join('');
    }
    async function next() {
      if (g.at < g.hist.length - 1) { g.at++; return show(g.hist[g.at], 1); }
      g.turn = (g.turn + 1) % list.length;
      if (cfg.ramp) { var nb = cfg.ramp(g.drawn); if (nb) bag = nb; }
      g.rules.forEach(function (r) { if (r.type === 'V') r.left--; });
      g.rules = g.rules.filter(function (r) { return r.type !== 'V' || r.left > 0; });
      var A = list[g.turn], c = null;
      if (evBag && S.events && g.drawn >= 3 && Math.random() < 0.1) {
        if (cfg.wheel && Math.random() < 0.4) { g.drawn++; await wheelOverlay(A, GS.ruleta[cfg.wheel()], cfg.wheel()); }
        else { c = drawFor(evBag, A); c.gold = true; if (c.type !== 'N' && c.type !== 'V') { c.label = 'Evento'; c.type = 'E'; } await eventOverlay(c); }
      }
      if (!c) c = drawFor(bag, A);
      g.drawn++;
      if (c.type === 'N') { g.rules.unshift({ type: 'N', html: c.html }); g.rules = g.rules.filter(function (r, i) { return r.type !== 'N' || i < 3; }); }
      if (c.type === 'V') g.rules.unshift({ type: 'V', html: c.html, left: 3 * list.length });
      g.hist.push(c); if (g.hist.length > 80) g.hist.shift(); g.at = g.hist.length - 1;
      show(c, 1);
    }
    function prev() { if (g.at > 0) { g.at--; show(g.hist[g.at], -1); } else snap(); }
    function pass() { var c = g.hist[g.at]; toast(c.A.name + ' pasa y bebe ' + sipsTxt(sipsN(2))); SFX.bad(); next(); }
    function snap() { if (curEl) { curEl.classList.remove('drag'); curEl.style.transform = ''; } }
    function bindCard(el) {
      var sx = 0, sy = 0, dx = 0, on = false;
      var pb = $('[data-a="pass"]', el); if (pb) pb.onclick = function (e) { e.stopPropagation(); pass(); };
      el.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button')) return;
        on = true; sx = e.clientX; sy = e.clientY; dx = 0; el.classList.add('drag');
        try { el.setPointerCapture(e.pointerId); } catch (er) {}
      });
      el.addEventListener('pointermove', function (e) {
        if (!on) return; dx = e.clientX - sx; var dy = e.clientY - sy;
        el.style.transform = 'translate(' + dx + 'px,' + dy * .15 + 'px) rotate(' + dx / 16 + 'deg) rotateY(180deg)';
        el.dataset.dir = dx > 40 ? 'next' : dx < -40 ? 'prev' : '';
      });
      var end = function () {
        if (!on) return; on = false; el.classList.remove('drag'); el.dataset.dir = '';
        if (dx > 90) { g.swipes++; next(); }
        else if (dx < -90) { g.swipes++; if (g.at > 0) prev(); else snap(); }
        else snap();
      };
      el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    }
    $('[data-a="next"]').onclick = next;
    $('[data-a="prev"]').onclick = prev;
    $('#rules').addEventListener('click', function (e) { var r = e.target.closest('[data-rm]'); if (r) { g.rules.splice(+r.dataset.rm, 1); renderRules(); } });
    onKey(function (e) { if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); } if (e.key === 'ArrowLeft') prev(); if (e.key === 'Escape') exit(); });
    var ro = new ResizeObserver(function () { if (curEl) fitText(curEl); }); ro.observe(stage); cleanups.push(function () { ro.disconnect(); });
    next();
  }

  RUN.previa = function (m) { deckGame(m, { items: function () { return itemsOf(['previa']); }, events: 'fiesta', wheel: function () { return 'fiesta'; } }); };
  RUN.salseo = function (m) { deckGame(m, { items: function () { return itemsOf(['salseo']); }, events: 'fiesta', wheel: function () { return 'fiesta'; } }); };
  RUN.yonunca = function (m) {
    var lv = 'normal';
    deckGame(m, {
      verb: 'Lee', levels: [['normal', 'Normal'], ['mix', 'Las dos'], ['picante', '+18']], level: lv, events: 'fiesta',
      setLevel: function (v) { lv = v; },
      items: function () { return itemsOf(lv === 'normal' ? ['yonunca'] : lv === 'picante' ? ['yonunca18'] : ['yonunca', 'yonunca18']); }
    });
  };
  ['sutil', 'guarreo', 'xxx', 'bestia'].forEach(function (id) {
    RUN[id] = function (m) {
      deckGame(m, { items: function () { return itemsOf([id]); }, events: 'hot', wheel: function () { return id === 'sutil' ? 'fiesta' : id === 'guarreo' ? 'picante' : 'xxx'; } });
    };
  });

  /* MEZCLA */
  var MIX = [['previa', 'La Previa'], ['yonunca', 'Yo nunca'], ['salseo', 'Salseo'], ['verdades', 'Verdades'], ['retos', 'Retos'], ['probable', 'Más probable'],
    ['yonunca18', 'Yo nunca +18'], ['verdades18', 'Verdades picantes'], ['retos18', 'Retos picantes'], ['probable18', 'Más probable +18'],
    ['sutil', 'Sutil'], ['guarreo', 'Guarreo'], ['xxx', 'XXX'], ['bestia', 'Bestia']];
  var HEATC = ['#a59eae', '#f9a8d4', '#ff2e63', '#9f1239', '#ff1f3d'];
  RUN.mezcla = function (m) {
    var sel = S.mix.slice();
    sheet('<h2>Mezcla a tu rollo</h2><p class="note">Marca los mazos que entran en la baraja.</p><div class="grid2">' + MIX.map(function (x) {
      return '<button type="button" data-mx="' + x[0] + '" aria-pressed="' + (sel.indexOf(x[0]) > -1) + '"><i style="background:' + HEATC[SOURCES[x[0]].heat] + '"></i>' + x[1] + '</button>';
    }).join('') + '</div><label class="line" style="margin-top:12px"><span>Que suba de tono sola<small>Empieza por lo suave y cada 8 cartas entra el siguiente nivel.</small></span><input type="checkbox" class="sw" id="ramp"' + (S.mixRamp ? ' checked' : '') + '></label>' +
      '<div class="acts"><button class="btn brand" id="go">Barajar y jugar</button></div>',
      function (sh) {
        $$('[data-mx]', sh).forEach(function (el) { el.onclick = function () { var id = el.dataset.mx, i = sel.indexOf(id); if (i > -1) sel.splice(i, 1); else sel.push(id); el.setAttribute('aria-pressed', i < 0); SFX.tap(); }; });
        $('#go', sh).onclick = function () {
          if (!sel.length) return toast('Marca al menos un mazo');
          S.mix = sel; S.mixRamp = $('#ramp', sh).checked; save(); closeLayer();
          var hot = sel.some(function (id) { return SOURCES[id].heat > 0; });
          var go = function () { playMix(m, hot); };
          if (hot && !hotSeen) hotIntro(null, go); else go();
        };
      });
  };
  function playMix(m, hot) {
    var heats = S.mix.map(function (id) { return SOURCES[id].heat; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
    var level = 0, cur = S.mixRamp ? heats[0] : 99;
    deckGame(m, {
      items: function () { return itemsOf(S.mix, cur); }, events: hot ? 'hot' : 'fiesta',
      wheel: function () { var h = Math.min(cur, Math.max.apply(null, heats)); return h >= 3 ? 'xxx' : h >= 2 ? 'picante' : 'fiesta'; },
      ramp: S.mixRamp ? function (drawn) {
        var want = Math.min(heats.length - 1, Math.floor(drawn / 8));
        if (want !== level) { level = want; cur = heats[want]; toast('Sube el tono: ' + ['suave', 'sutil', 'picante', 'XXX', 'Bestia'][cur]); return new Bag(itemsOf(S.mix, cur)); }
        return null;
      } : null
    });
  }

  /* PAREJA */
  RUN.pareja = function (m) {
    var list = act();
    var a = list.find(function (p) { var q = partnerOf(p); return q && q.on !== false; }) || list[0];
    var sel = [a.id, (partnerOf(a) && partnerOf(a).on !== false ? partnerOf(a) : list.find(function (p) { return p !== a; })).id];
    var lv = 'sube';
    sheet('<h2>Pareja</h2><p class="note">Elige a los dos. Nada de cosas de grupo.</p>' +
      '<div class="f"><div class="opts" id="pp">' + list.map(function (p) { return '<button type="button" data-pp="' + p.id + '" aria-pressed="' + (sel.indexOf(p.id) > -1) + '">' + avatar(p) + esc(p.name) + '</button>'; }).join('') + '</div></div>' +
      '<div class="f"><span class="l">Nivel</span>' + seg('pl', [['sube', 'Subiendo'], ['romantico', 'Romántico'], ['picante', 'Picante'], ['fuego', 'Fuego']], lv) + '</div>' +
      '<div class="acts"><button class="btn brand" id="go">Empezar</button></div>',
      function (sh) {
        bindSeg(sh, 'pl', function (v) { lv = v; });
        $$('[data-pp]', sh).forEach(function (el) {
          el.onclick = function () {
            var id = el.dataset.pp, i = sel.indexOf(id);
            if (i > -1) sel.splice(i, 1); else { sel.push(id); if (sel.length > 2) sel.shift(); }
            $$('[data-pp]', sh).forEach(function (x) { x.setAttribute('aria-pressed', sel.indexOf(x.dataset.pp) > -1); }); SFX.tap();
          };
        });
        $('#go', sh).onclick = function () {
          if (sel.length !== 2) return toast('Elige a dos personas');
          closeLayer(); playPareja(m, sel.map(byId), lv);
        };
      });
  };
  function playPareja(m, two, lv) {
    var tiers = ['romantico', 'picante', 'fuego'], tier = lv === 'sube' ? 0 : tiers.indexOf(lv);
    var mk = function (t) { return GS.pareja[tiers[t]].map(function (raw) { return { raw: raw, src: ['Romántico', 'Picante', 'Fuego'][t], couple: '__pair' }; }); };
    pairNow = two; cleanups.push(function () { pairNow = null; });
    deckGame(m, {
      title: two[0].name + ' y ' + two[1].name, players: two, events: 'pareja',
      items: function () { return mk(tier); },
      ramp: lv === 'sube' ? function (drawn) {
        var want = Math.min(2, Math.floor(drawn / 12));
        if (want !== tier) { tier = want; toast(tier === 1 ? 'Sube a picante' : 'Nivel fuego'); return new Bag(mk(tier)); }
        return null;
      } : null
    });
  }

  /* VERDAD O RETO (alterno obligatorio) */
  function vorPools(lv) {
    if (lv === 'suave') return { v: itemsOf(['verdades']), r: itemsOf(['retos']) };
    if (lv === 'picante') return { v: itemsOf(['verdades18']), r: itemsOf(['retos18']) };
    var v = itemsOf(['verdades18']), r = [];
    ['guarreo', 'xxx'].forEach(function (id) { itemsOf([id]).forEach(function (it) { var t = parse(it.raw).type; if (t === 'Q') v.push(it); else if (t === 'R') r.push(it); }); });
    return { v: v, r: r };
  }
  function forced(A) { var l = lastChoice[A.id]; return l === 'v' ? 'r' : l === 'r' ? 'v' : null; }
  RUN.verdad = function (m) {
    var lv = 'suave', pools = vorPools(lv), bags = { v: new Bag(pools.v), r: new Bag(pools.r) }, list = act(), turn = rnd(list.length);
    shell(m, {
      levels: [['suave', 'Suave'], ['picante', 'Picante'], ['18', '+18']], level: lv,
      onLevel: function (v) { var go = function () { lv = v; pools = vorPools(lv); bags = { v: new Bag(pools.v), r: new Bag(pools.r) }; choose(); }; if (v !== 'suave' && !hotSeen) hotIntro(null, go); else go(); }
    });
    var stage = $('#stage'), ctrls = $('#ctrls');
    function choose() {
      var A = list[turn], f = forced(A);
      $('#who').innerHTML = whoPill(A);
      stage.innerHTML = '<div class="choice">' +
        '<button data-c="v" style="background:linear-gradient(150deg,#3d7bff,#1e3a8a)"' + (f === 'r' ? ' disabled class="locked"' : '') + '>' + modeIcon('verdad') + 'Verdad' + (f === 'r' ? '<small>La última fue verdad</small>' : '') + '</button>' +
        '<button data-c="r" style="background:linear-gradient(150deg,#ff2e63,#9f1239)"' + (f === 'v' ? ' disabled class="locked"' : '') + '>' + modeIcon('previa') + 'Reto' + (f === 'v' ? '<small>La última fue reto</small>' : '') + '</button></div>';
      ctrls.innerHTML = ''; $('#hint').textContent = f ? 'Esta vez toca ' + (f === 'v' ? 'verdad' : 'reto') + ' sí o sí' : 'Elige antes de ver la carta';
      $$('[data-c]', stage).forEach(function (el) { el.onclick = function () { if (!el.disabled) reveal(el.dataset.c); }; });
    }
    function reveal(k) {
      var A = list[turn], c = drawFor(bags[k], A);
      lastChoice[A.id] = k;
      c.label = k === 'v' ? 'Verdad' : 'Reto'; c.type = k === 'v' ? 'Q' : 'R'; c.color = k === 'v' ? '#3d7bff' : '#ff2e63'; c.src = { suave: 'Suave', picante: 'Picante', '18': '+18' }[lv]; c.pass = false;
      stage.innerHTML = '<div class="deck"><div class="ghost g2"></div><div class="ghost g1"></div></div>';
      var el = cardEl(c, m); $('.deck', stage).appendChild(el);
      requestAnimationFrame(function () { fitText(el); requestAnimationFrame(function () { el.classList.add('on'); }); }); SFX.flip();
      ctrls.innerHTML = '<div class="ctrls"><button class="btn" data-a="pass">Paso · bebo</button><button class="btn pri" data-a="next">Siguiente' + icon('next') + '</button></div>';
      $('#hint').textContent = '';
      $('[data-a="pass"]').onclick = function () { toast(A.name + ' pasa y bebe ' + sipsTxt(sipsN(2))); SFX.bad(); nextP(); };
      $('[data-a="next"]').onclick = nextP;
    }
    function nextP() { turn = (turn + 1) % list.length; choose(); }
    onKey(function (e) { if (e.key === 'Escape') exit(); });
    choose();
  };

  /* MÁS PROBABLE */
  RUN.probable = function (m) {
    var lv = 'normal', bag, list = act();
    function mk() { bag = new Bag(lv === 'normal' ? GS.masProbable : lv === '18' ? GS.masProbablePicante : GS.masProbable.concat(GS.masProbablePicante)); }
    mk();
    shell(m, { levels: [['normal', 'Normal'], ['mix', 'Las dos'], ['18', '+18']], level: lv, onLevel: function (v) { lv = v; mk(); ask(); } });
    var stage = $('#stage'), ctrls = $('#ctrls');
    function ask() {
      var q = bag.draw();
      $('#who').innerHTML = '<span class="pill plain">Todos a la vez</span>';
      stage.innerHTML = '<div class="col"><div class="panel pop"><small>¿Quién es más probable…?</small><div class="big">' + esc(q.replace(/^¿Quién es más probable que /, '…que ')) + '</div></div></div>';
      ctrls.innerHTML = '<div class="ctrls one"><button class="btn pri" data-a="go">¡A la de tres!</button></div>';
      $('#hint').textContent = 'Todos señaláis a la vez';
      $('[data-a="go"]').onclick = function () { count(q); };
      SFX.flip();
    }
    async function count(q) {
      ctrls.innerHTML = '';
      for (var n = 3; n > 0; n--) { stage.innerHTML = '<div class="col"><div class="count">' + n + '</div></div>'; SFX.tick(n === 1); await wait(650); }
      stage.innerHTML = '<div class="col"><div class="count" style="font-size:clamp(40px,14cqw,90px)">¡Señalad!</div></div>'; SFX.alarm(); await wait(900);
      stage.innerHTML = '<div class="col"><p style="font-weight:800;text-align:center">¿Quién se ha llevado más dedos? Si hay empate, marca a todos.</p><div class="pgrid">' +
        list.map(function (p) { return '<button class="pb" data-p="' + p.id + '" aria-pressed="false">' + avatar(p) + '<span>' + esc(p.name) + '</span></button>'; }).join('') + '</div></div>';
      ctrls.innerHTML = '<div class="ctrls one"><button class="btn pri" data-a="ok">Que beban</button></div>';
      $$('[data-p]', stage).forEach(function (el) { el.onclick = function () { el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true'); SFX.tap(); }; });
      $('[data-a="ok"]').onclick = function () {
        var who = $$('[data-p][aria-pressed="true"]', stage).map(function (el) { return byId(el.dataset.p).name; });
        if (who.length) toast(who.join(', ') + (who.length > 1 ? ' beben ' : ' bebe ') + sipsTxt(sipsN(1)));
        ask();
      };
    }
    onKey(function (e) { if (e.key === 'Escape') exit(); });
    ask();
  };

  /* BOMBA */
  RUN.bomba = function (m) {
    shell(m, {});
    var stage = $('#stage'), ctrls = $('#ctrls'), bag = new Bag(GS.bomba), timer = null, topic = bag.draw();
    cleanups.push(function () { clearTimeout(timer); });
    function bombSVG(lit) {
      return '<svg class="bomb' + (lit ? ' lit' : '') + '" viewBox="0 0 200 200"><defs><radialGradient id="bg1" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#6b6270"/><stop offset=".55" stop-color="#2c2630"/><stop offset="1" stop-color="#0f0c12"/></radialGradient></defs>' +
        '<ellipse cx="96" cy="186" rx="56" ry="8" fill="rgba(0,0,0,.35)"/><circle cx="96" cy="116" r="66" fill="url(#bg1)"/>' +
        '<rect x="114" y="40" width="34" height="28" rx="6" transform="rotate(35 131 54)" fill="#4b4350"/><path d="M142 40c14-16 30-12 34 2" fill="none" stroke="#c9b89a" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M58 92c8-16 20-24 34-26" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".35"/>' +
        (lit ? '<g class="spark"><circle cx="170" cy="34" r="9" fill="#fff3c4"/><path d="M170 14v40M150 34h40M156 20l28 28M184 20l-28 28" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/></g>' : '') + '</svg>';
    }
    function idle() {
      $('#who').innerHTML = '<span class="pill plain">Pasa el móvil al de tu derecha</span>';
      stage.innerHTML = '<div class="col">' + bombSVG(false) + '<div class="panel"><small>Tema</small><div class="big">' + esc(topic) + '</div></div></div>';
      ctrls.innerHTML = '<div class="ctrls"><button class="btn" data-a="other">Otro tema</button><button class="btn pri" data-a="go">Encender mecha</button></div>';
      $('#hint').textContent = '';
      $('[data-a="other"]').onclick = function () { topic = bag.draw(); idle(); SFX.tap(); };
      $('[data-a="go"]').onclick = lit;
    }
    function lit() {
      var total = 20000 + rnd(30000), t0 = Date.now();
      stage.innerHTML = '<div class="col">' + bombSVG(true) + '<div class="panel"><small>Tema</small><div class="big">' + esc(topic) + '</div></div></div>';
      ctrls.innerHTML = '<div class="ctrls one"><button class="btn" disabled>¡Di algo y pásalo!</button></div>';
      var bomb = $('.bomb', stage);
      (function loop() {
        var k = (Date.now() - t0) / total;
        if (k >= 1) return boom();
        var period = Math.max(130, 900 - k * 790);
        bomb.style.setProperty('--t', period * 2 + 'ms');
        SFX.tick(k > .75);
        timer = setTimeout(loop, period);
      })();
    }
    function boom() {
      SFX.boom();
      var ov = document.createElement('div'); ov.className = 'flash';
      ov.innerHTML = '<div><h2>¡BUM!</h2><p>Quien tenga el móvil bebe ' + sipsTxt(sipsN(2)) + '.</p><button class="btn pri" style="min-width:220px">Otra ronda</button></div>';
      document.body.appendChild(ov); app.classList.add('shake'); setTimeout(function () { app.classList.remove('shake'); }, 500);
      ov.querySelector('button').onclick = function () { ov.remove(); topic = bag.draw(); idle(); };
    }
    onKey(function (e) { if (e.key === 'Escape') exit(); });
    idle();
  };

  /* IMPOSTOR */
  RUN.impostor = function (m) {
    var cats = GS.impostor, n = 1, ci = -1, hint = true;
    sheet('<h2>El Impostor</h2>' +
      '<div class="f"><span class="l">Categoría</span><div class="opts" id="ic"><button type="button" data-ci="-1" aria-pressed="true">Aleatoria</button>' + cats.map(function (c, i) { return '<button type="button" data-ci="' + i + '" aria-pressed="false">' + esc(c[0]) + '</button>'; }).join('') + '</div></div>' +
      '<div class="f"><span class="l">Impostores</span>' + seg('in', [['1', 'Uno'], ['2', 'Dos']], '1') + '</div>' +
      '<label class="line"><span>El impostor ve la categoría<small>Una pista para que pueda disimular.</small></span><input type="checkbox" class="sw" id="ih" checked></label>' +
      '<div class="acts"><button class="btn brand" id="go">Repartir</button></div>',
      function (sh) {
        bindSeg(sh, 'in', function (v) { n = +v; });
        $$('[data-ci]', sh).forEach(function (el) { el.onclick = function () { ci = +el.dataset.ci; $$('[data-ci]', sh).forEach(function (x) { x.setAttribute('aria-pressed', x === el); }); SFX.tap(); }; });
        $('#go', sh).onclick = function () {
          if (n === 2 && act().length < 5) return toast('Con dos impostores hacen falta 5 jugadores');
          var c = ci < 0 ? rnd(cats.length) : ci; hint = $('#ih', sh).checked; closeLayer();
          playImpostor(m, cats[c][0], pick(cats[c][1]), n, hint);
        };
      });
  };
  function playImpostor(m, cat, word, n, hint) {
    shell(m, {});
    var list = act(), order = shuffle(list), imps = shuffle(list).slice(0, n).map(function (p) { return p.id; }), i = 0;
    var stage = $('#stage'), ctrls = $('#ctrls'), timer = null;
    cleanups.push(function () { clearInterval(timer); });
    function hand() {
      if (i >= order.length) return talk();
      var p = order[i];
      $('#who').innerHTML = whoPill(p, 'Pásale el móvil a');
      stage.innerHTML = '<div class="secret">' + modeIcon('impostor') + '<div class="w">Solo ' + esc(p.name) + '</div><p>Toca para ver tu palabra</p></div>';
      ctrls.innerHTML = ''; $('#hint').textContent = (i + 1) + ' de ' + order.length;
      $('.secret', stage).onclick = function () {
        var imp = imps.indexOf(p.id) > -1;
        this.classList.add('open'); SFX.flip(); this.onclick = null;
        this.innerHTML = imp ? '<div class="w imp">IMPOSTOR</div><p>' + (hint ? 'Categoría: ' + esc(cat) + '. ' : '') + 'Disimula.</p>' : '<p>' + esc(cat) + '</p><div class="w">' + esc(word) + '</div>';
        ctrls.innerHTML = '<div class="ctrls one"><button class="btn pri">Ocultar y pasar</button></div>';
        $('button', ctrls).onclick = function () { i++; hand(); };
      };
    }
    function talk() {
      var first = pick(list), left = 120;
      $('#who').innerHTML = whoPill(first, 'Empieza');
      stage.innerHTML = '<div class="col"><div class="timer" id="tm">2:00</div><div class="panel"><div class="big" style="font-size:19px">Por turnos, cada uno dice una pista de una palabra. Sin decirla.</div></div></div>';
      ctrls.innerHTML = '<div class="ctrls one"><button class="btn pri">Votar ya</button></div>'; $('#hint').textContent = '';
      timer = setInterval(function () {
        left--; var t = $('#tm'); if (!t) return clearInterval(timer);
        t.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
        if (left <= 10 && left > 0) SFX.tick(true);
        if (left <= 0) { clearInterval(timer); SFX.alarm(); vote(); }
      }, 1000);
      $('button', ctrls).onclick = function () { clearInterval(timer); vote(); };
    }
    function vote() {
      $('#who').innerHTML = '<span class="pill plain">' + (n > 1 ? 'Marcad a dos' : '¿Quién es?') + '</span>';
      stage.innerHTML = '<div class="col"><div class="pgrid">' + list.map(function (p) { return '<button class="pb" data-p="' + p.id + '" aria-pressed="false">' + avatar(p) + '<span>' + esc(p.name) + '</span></button>'; }).join('') + '</div></div>';
      ctrls.innerHTML = '<div class="ctrls one"><button class="btn pri">Desvelar</button></div>';
      $$('[data-p]', stage).forEach(function (el) { el.onclick = function () { el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true'); SFX.tap(); }; });
      $('button', ctrls).onclick = function () {
        var chosen = $$('[data-p][aria-pressed="true"]', stage).map(function (el) { return el.dataset.p; });
        var hit = chosen.length === imps.length && imps.every(function (id) { return chosen.indexOf(id) > -1; });
        var names = imps.map(function (id) { return byId(id).name; }).join(' y ');
        if (hit) { SFX.win(); confetti(); } else SFX.bad();
        stage.innerHTML = '<div class="secret open pop"><p>La palabra era</p><div class="w">' + esc(word) + '</div><p style="font-size:19px;opacity:1">' +
          (hit ? '¡Pillado! ' + esc(names) + ' bebe ' + sipsTxt(sipsN(2)) + '.' : 'Era ' + esc(names) + '. Todos los demás beben ' + sipsTxt(sipsN(1)) + '.') + '</p></div>';
        ctrls.innerHTML = '<div class="ctrls"><button class="btn" data-a="home">Salir</button><button class="btn pri" data-a="again">Otra ronda</button></div>';
        $('[data-a="home"]').onclick = exit;
        $('[data-a="again"]').onclick = function () { cleanup(); RUN.impostor(m); };
      };
    }
    hand();
  }

  /* BOTELLA */
  RUN.botella = function (m) {
    var lv = 'suave', rot = 0, spinning = false, pools = vorPools(lv), bags = { v: new Bag(pools.v), r: new Bag(pools.r) }, list = act(), n = list.length;
    shell(m, { levels: [['suave', 'Suave'], ['picante', 'Picante'], ['18', '+18']], level: lv,
      onLevel: function (v) { var go = function () { lv = v; pools = vorPools(lv); bags = { v: new Bag(pools.v), r: new Bag(pools.r) }; }; if (v !== 'suave' && !hotSeen) hotIntro(null, go); else go(); } });
    var stage = $('#stage'), ctrls = $('#ctrls');
    $('#who').innerHTML = '<span class="pill plain">Gira y a quien apunte</span>';
    stage.innerHTML = '<div class="tscene"><div class="table">' + list.map(function (p, k) {
      var a = (k * 360 / n) * Math.PI / 180;
      return '<div class="seat" data-k="' + k + '" style="left:' + (50 + Math.sin(a) * 40) + '%;top:' + (50 - Math.cos(a) * 40) + '%"><div class="lift">' + avatar(p) + '<span>' + esc(p.name) + '</span></div></div>';
    }).join('') +
      '<div class="bottle" id="btl"><svg viewBox="0 0 200 52"><defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9af0bb"/><stop offset=".45" stop-color="#2f9e5b"/><stop offset="1" stop-color="#0f4a29"/></linearGradient></defs>' +
      '<ellipse cx="100" cy="46" rx="92" ry="6" fill="rgba(0,0,0,.3)"/><path d="M8 8h104c14 0 22 8 34 10h34c4 0 6 3 6 8s-2 8-6 8h-34c-12 2-20 10-34 10H8c-4 0-6-3-6-7V15c0-4 2-7 6-7Z" fill="url(#gl)" stroke="#0b3a20" stroke-width="2.5"/>' +
      '<rect x="180" y="16" width="14" height="20" rx="3" fill="#ffc93c" stroke="#8a5a00" stroke-width="2"/><rect x="26" y="12" width="56" height="28" rx="4" fill="#fff"/>' +
      '<text x="54" y="31" text-anchor="middle" font-family="Unbounded,Arial Black" font-weight="800" font-size="11" fill="#16121b">G-SHOT</text><path d="M12 14h90" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/></svg></div></div></div>';
    ctrls.innerHTML = '<div class="ctrls one"><button class="btn pri" data-a="spin">Girar la botella</button></div>';
    $('#hint').textContent = 'También puedes tocar la mesa';
    var btl = $('#btl');
    async function spin() {
      if (spinning) return; spinning = true;
      $$('.seat', stage).forEach(function (s) { s.classList.remove('win'); });
      var k = rnd(n), target = k * 360 / n - 90 + (Math.random() - .5) * (300 / n) * .45;
      var curMod = ((rot % 360) + 360) % 360, delta = (((target - curMod) % 360) + 360) % 360;
      rot += 360 * (4 + rnd(3)) + delta;
      btl.style.transform = 'translate(-50%,-50%) rotate(' + rot + 'deg)'; SFX.spin();
      await wait(4300);
      $('.seat[data-k="' + k + '"]', stage).classList.add('win'); SFX.good();
      var A = list[k], f = forced(A);
      var c = await modal({ kind: 'Le toca a ' + A.name, color: A.color, text: b(A) + (f ? ', esta vez toca <b>' + (f === 'v' ? 'verdad' : 'reto') + '</b> sí o sí.' : ', ¿verdad o reto?'), buttons: f ? [[f === 'v' ? 'Verdad' : 'Reto', f]] : [['Verdad', 'v'], ['Reto', 'r']] });
      lastChoice[A.id] = c;
      var card = drawFor(bags[c], A);
      await modal({ kind: c === 'v' ? 'Verdad' : 'Reto', color: c === 'v' ? '#3d7bff' : '#ff2e63', text: card.html, pass: true, who: A });
      spinning = false;
    }
    $('[data-a="spin"]').onclick = spin;
    $('.table', stage).onclick = spin;
    onKey(function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); spin(); } if (e.key === 'Escape') exit(); });
  };

  /* RULETA */
  RUN.ruleta = function (m) {
    var lv = 'fiesta', list = act(), turn = rnd(list.length), st = { rot: 0 }, busy = false;
    shell(m, { levels: [['fiesta', 'Fiesta'], ['picante', 'Picante'], ['xxx', '+18']], level: lv,
      onLevel: function (v) { var go = function () { lv = v; draw(); }; if (v !== 'fiesta' && !hotSeen) hotIntro(null, go); else go(); } });
    var stage = $('#stage'), ctrls = $('#ctrls');
    function draw() {
      stage.innerHTML = '<div class="wscene"><div class="wheel-wrap">' + pointerSVG() + '<div class="wheel" id="wh" style="transform:rotate(' + st.rot + 'deg)">' + wheelSVG(GS.ruleta[lv]) + '</div><div class="hub">G</div></div></div>';
      $('#wh').onclick = spin;
      who();
    }
    function who() { $('#who').innerHTML = whoPill(list[turn], 'Gira'); }
    ctrls.innerHTML = '<div class="ctrls one"><button class="btn pri" data-a="spin">Girar la ruleta</button></div>';
    async function spin() {
      if (busy) return; busy = true;
      var A = list[turn], k = await spinWheel($('#wh'), GS.ruleta[lv], st);
      var c = fill({ raw: GS.ruleta[lv][k][1], hot: lv !== 'fiesta', strict: lv === 'xxx' }, A) || { html: b(A) + ' no tiene a nadie compatible para esta: se libra.' };
      await modal({ kind: GS.ruleta[lv][k][0], color: WCOL[k], text: c.html, pass: true, who: A });
      turn = (turn + 1) % list.length; who(); busy = false;
    }
    $('[data-a="spin"]').onclick = spin;
    onKey(function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); spin(); } if (e.key === 'Escape') exit(); });
    draw();
  };

  /* DADOS LOCOS */
  RUN.dados = function (m) {
    shell(m, {});
    var stage = $('#stage'), ctrls = $('#ctrls'), list = act(), turn = rnd(list.length), tres = null, busy = false;
    stage.innerHTML = '<div class="col"><div class="dice-row" id="dr"></div><div class="panel" id="res"><small>Tirada</small><div class="big">Toca los dados para tirar</div></div></div>';
    var size = Math.max(74, Math.min(120, stage.clientHeight * 0.24, stage.clientWidth * 0.3));
    var d1 = GSDice.create({ size: size }), d2 = GSDice.create({ size: size, color: '#ff4d4d', dark: '#b91c1c', pip: '#fff' });
    $('#dr').append(d1.el, d2.el); d1.show(4); d2.show(1);
    ctrls.innerHTML = '<div class="ctrls one"><button class="btn pri" data-a="roll">Tirar los dados</button></div>';
    function who() { $('#who').innerHTML = whoPill(list[turn], 'Tira') + (tres ? '<span class="pill">' + avatar(tres) + 'El Tres</span>' : ''); }
    async function roll() {
      if (busy) return; busy = true;
      var A = list[turn], nx = list[(turn + 1) % list.length], pv = list[(turn - 1 + list.length) % list.length];
      var r = await Promise.all([d1.roll(), d2.roll()]); var a = r[0] + 1, c = r[1] + 1, sum = a + c, dbl = a === c, txt;
      switch (sum) {
        case 2: txt = '¡Ojos de serpiente! Todos beben ' + sips(1) + '.'; break;
        case 3: tres = A; txt = b(A) + ' es el nuevo Tres: bebe ' + sips(1) + ' y a partir de ahora bebe cada vez que salga un 3.'; break;
        case 4: txt = b(nx) + ' bebe ' + sips(1) + '.'; break;
        case 5: txt = 'Nada. Respira, que viene lo bueno.'; break;
        case 6: txt = b(A) + ' hace una pregunta a quien quiera. Si duda, bebe ' + sips(1) + '.'; break;
        case 7: txt = 'Siete: el último en tocar la mesa bebe ' + sips(1) + '.'; break;
        case 8: txt = b(pv) + ' bebe ' + sips(1) + '.'; break;
        case 9: txt = b(A) + ' pone una norma nueva.'; break;
        case 10: txt = 'Todos beben ' + sips(1) + '.'; break;
        case 11: txt = b(A) + ' elige compañero y bebéis ' + sips(1) + ' los dos.'; break;
        default: txt = '¡Doce! Cascada: empieza ' + b(A) + ' y nadie para hasta que pare el anterior.';
      }
      if (tres && sum !== 3 && (a === 3 || c === 3)) txt += ' Ha salido un 3: ' + b(tres) + ' bebe ' + sips(1) + '.';
      if (dbl && sum !== 2 && sum !== 12) txt += ' Dobles: ' + b(A) + ' reparte ' + a + ' tragos y vuelve a tirar.';
      $('#res').innerHTML = '<div class="pop"><small>' + a + ' + ' + c + ' = ' + sum + '</small><div class="big">' + txt + '</div></div>';
      if (!dbl) turn = (turn + 1) % list.length;
      who(); busy = false;
    }
    $('[data-a="roll"]').onclick = roll; $('#dr').onclick = roll;
    onKey(function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); roll(); } if (e.key === 'Escape') exit(); });
    who();
  };

  /* DADO PICANTE */
  RUN.dadopicante = function (m) {
    var lv = 'guarreo', list = act(), turn = rnd(list.length), busy = false, timer = null, dice = [];
    shell(m, { levels: [['sutil', 'Sutil'], ['guarreo', 'Guarreo'], ['xxx', 'XXX'], ['bestia', 'Bestia']], level: lv, onLevel: function (v) { lv = v; build(); } });
    var stage = $('#stage'), ctrls = $('#ctrls');
    cleanups.push(function () { clearInterval(timer); });
    var COL = { sutil: ['#f9a8d4', '#db2777'], guarreo: ['#ff2e63', '#9f1239'], xxx: ['#9f1239', '#4c0519'], bestia: ['#2a0a0d', '#000'] };
    function build() {
      var f = GS.dadoPicante[lv], n = f[2] ? 3 : 2;
      stage.innerHTML = '<div class="col"><div class="dice-row" id="dr"></div><div class="panel" id="res"><small>Tirada</small><div class="big">Tira los dados</div></div></div>';
      var size = Math.max(70, Math.min(n === 3 ? 96 : 116, stage.clientHeight * 0.22, stage.clientWidth * (n === 3 ? .26 : .32)));
      dice = [];
      for (var i = 0; i < n; i++) {
        var light = i === 1;
        var d = GSDice.create({ faces: f[i], size: size, color: light ? '#fff' : COL[lv][0], dark: light ? '#e6dfeb' : COL[lv][1], pip: light ? INK : '#fff' });
        d.show(rnd(6)); dice.push(d); $('#dr').appendChild(d.el);
      }
      ctrls.innerHTML = '<div class="ctrls one"><button class="btn pri" data-a="roll">Tirar</button></div>';
      $('[data-a="roll"]').onclick = roll; $('#dr').onclick = roll;
      who();
    }
    function who() { $('#who').innerHTML = whoPill(list[turn], 'Tira'); }
    async function roll() {
      if (busy) return; busy = true; clearInterval(timer);
      var A = list[turn], strict = lv === 'xxx' || lv === 'bestia';
      var cand = candidates(A, { hot: true, strict: strict }, false);
      if (!cand.length) { toast('No hay nadie compatible con ' + A.name + ': pasa el turno'); turn = (turn + 1) % list.length; who(); busy = false; return; }
      var pa = partnerOf(A), B = pa && cand.indexOf(pa) > -1 ? pa : pick(cand);
      var f = GS.dadoPicante[lv], r = await Promise.all(dice.map(function (d) { return d.roll(); }));
      var secs = { sutil: [10, 15, 20], guarreo: [15, 20, 30], xxx: [30, 45, 60], bestia: [45, 60, 90] }[lv][rnd(3)];
      var actn = esc(f[0][r[0]].toLowerCase()), zone = f[1][r[1]];
      var what = /^donde/.test(zone) ? actn + ' a ' + b(B) + ' ' + esc(zone) : actn + ' ' + esc(zone) + ' de ' + b(B);
      $('#res').innerHTML = '<div class="pop"><small>' + secs + ' segundos</small><div class="big">' + b(A) + ': ' + what + (f[2] ? ', ' + esc(f[2][r[2]]) : '') + '.</div></div>';
      ctrls.innerHTML = '<div class="ctrls three"><button class="btn" data-a="pass">Paso</button><button class="btn" data-a="t">' + secs + ' s</button><button class="btn pri" data-a="n">Siguiente</button></div>';
      $('[data-a="pass"]').onclick = function () { toast(A.name + ' pasa y bebe ' + sipsTxt(sipsN(2))); nextT(); };
      $('[data-a="n"]').onclick = nextT;
      $('[data-a="t"]').onclick = function () {
        var left = secs, btn = this; clearInterval(timer); btn.textContent = left + ' s';
        timer = setInterval(function () { left--; btn.textContent = left > 0 ? left + ' s' : '¡Ya!'; if (left <= 3 && left > 0) SFX.tick(true); if (left <= 0) { clearInterval(timer); SFX.alarm(); } }, 1000);
      };
      busy = false;
    }
    function nextT() { clearInterval(timer); turn = (turn + 1) % list.length; build(); }
    onKey(function (e) { if (e.key === 'Escape') exit(); });
    build();
  };

  /* OCA: nivel, jugadores y fichas */
  RUN.oca = function (m) {
    var lv = 'fiesta', sel = act().slice(0, 8).map(function (p) { return p.id; });
    function step1() {
      sheet('<h2>La Oca</h2><p class="note">El tablero cambia cada ronda y el tono sube según avanza la partida.</p>' +
        '<div class="f"><span class="l">Retos</span>' + seg('ol', [['fiesta', 'Fiesta'], ['picante', 'Picante'], ['xxx', 'XXX']], lv) + '</div>' +
        '<div class="f"><span class="l">Juegan (hasta 8)</span><div class="opts">' + act().map(function (p) { return '<button type="button" data-p="' + p.id + '" aria-pressed="' + (sel.indexOf(p.id) > -1) + '">' + avatar(p) + esc(p.name) + '</button>'; }).join('') + '</div></div>' +
        '<div class="acts"><button class="btn brand" id="go">Elegir fichas</button></div>',
        function (sh) {
          bindSeg(sh, 'ol', function (v) { lv = v; });
          $$('[data-p]', sh).forEach(function (el) {
            el.onclick = function () {
              var id = el.dataset.p, i = sel.indexOf(id);
              if (i > -1) sel.splice(i, 1); else { if (sel.length >= 8) return toast('Máximo 8 fichas'); sel.push(id); }
              el.setAttribute('aria-pressed', i < 0); SFX.tap();
            };
          });
          $('#go', sh).onclick = function () { if (sel.length < 2) return toast('Hacen falta al menos 2 jugadores'); step2(); };
        });
    }
    function step2() {
      var ps = sel.map(byId);
      function rows() {
        return ps.map(function (p) {
          var takenBy = ps.filter(function (o) { return o !== p; }).map(function (o) { return o.token; });
          return '<div class="prow"><span class="pn">' + esc(p.name) + '</span><div class="toks">' + TOKEN_IDS.map(function (t) {
            var dis = takenBy.indexOf(t) > -1;
            return '<button type="button" data-who="' + p.id + '" data-tk="' + t + '" aria-pressed="' + (p.token === t) + '"' + (dis ? ' disabled style="opacity:.22"' : '') + ' aria-label="' + TOKENS[t].n + '">' + avatar({ color: p.color, token: t }) + '</button>';
          }).join('') + '</div></div>';
        }).join('');
      }
      sheet('<h2>Elegid ficha</h2><p class="note">Cada ficha solo la puede llevar uno.</p><div id="rows">' + rows() + '</div><div class="acts"><button class="btn" id="bk">Atrás</button><button class="btn brand" id="go">Al tablero</button></div>',
        function (sh) {
          function bind() {
            $$('[data-tk]', sh).forEach(function (el) {
              el.onclick = function () {
                var p = byId(el.dataset.who), t = el.dataset.tk;
                var holder = S.players.find(function (o) { return o !== p && o.token === t; });
                if (holder) holder.token = p.token; // quien no juega se queda con la tuya
                p.token = t; save(); SFX.tap();
                var sc = $$('.toks', sh).map(function (x) { return x.scrollLeft; });
                $('#rows', sh).innerHTML = rows(); $$('.toks', sh).forEach(function (x, i) { x.scrollLeft = sc[i] || 0; }); bind();
              };
            });
          }
          bind();
          $('#bk', sh).onclick = step1;
          $('#go', sh).onclick = function () { closeLayer(); var go = function () { playOca(m, ps, lv); }; if (lv !== 'fiesta' && !hotSeen) hotIntro(ps, go); else go(); };
        });
    }
    step1();
  };
  function playOca(m, ps, lv) {
    setBg('linear-gradient(160deg,#0f2a1f,#0d0b10)', 'rgba(245,158,11,.22)', 'rgba(20,200,168,.18)');
    var TIERS = { fiesta: [['previa'], ['previa', 'retos'], ['previa', 'retos', 'salseo']], picante: [['sutil', 'retos'], ['sutil', 'guarreo'], ['guarreo', 'retos18']], xxx: [['guarreo'], ['guarreo', 'xxx'], ['xxx']] };
    var noRules = function (it) { return 'NV'.indexOf(parse(it.raw).type) < 0; };
    var bags = TIERS[lv].map(function (ids) { return new Bag(itemsOf(ids).filter(noRules)); });
    var duelBag = new Bag(itemsOf(['previa']).filter(function (it) { return parse(it.raw).type === 'D'; }));
    var pairBag = lv === 'fiesta' ? null : new Bag(itemsOf(lv === 'picante' ? ['guarreo'] : ['xxx']).filter(function (it) { return /\{[BP]/.test(it.raw) && 'TNVQ'.indexOf(parse(it.raw).type) < 0; }));
    var saved = act; act = function () { return ps; }; cleanups.push(function () { act = saved; });
    GSOca.mount(app, {
      players: ps, level: lv,
      api: {
        icon: icon, esc: esc, b: b, avatar: avatar, sips: sips, toast: toast, modal: modal, confetti: confetti,
        card: function (tier, p) { var c = drawFor(bags[Math.min(tier, bags.length - 1)], p); c.src = ''; return c; },
        duel: function (p) { return drawFor(duelBag, p); },
        pair: function (p) { if (!pairBag) return null; for (var i = 0; i < 60; i++) { var c = fill(pairBag.draw(), p); if (c) return c; } return null; },
        hasMatch: function (p) { return lv !== 'fiesta' && candidates(p, { hot: true, strict: lv === 'xxx' }, false).length > 0; }
      },
      onExit: exit
    });
  }

  /* ---------- arranque ---------- */
  if (!S.adult) renderGate(); else renderHome();
  document.addEventListener('pointerdown', function () { SFX.unlock(); }, { once: true });
  if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window.self) {
    try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {}
  }
})();
