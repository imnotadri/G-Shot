/* G-SHOT · núcleo: estado guardado, jugadores, compatibilidad y motor de cartas inteligentes */
(function () {
  'use strict';
  var G = window.G = window.G || {};
  var GS = window.GS;

  /* ───────── utilidades ───────── */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function uid() { return Math.random().toString(36).slice(2, 9); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  Object.assign(G, { $: $, $$: $$, esc: esc, rnd: rnd, pick: pick, shuffle: shuffle, wait: wait, uid: uid, hash: hash });

  /* ───────── fichas: 15 diseños, no se repiten ───────── */
  var TOKENS = {
    peon: { n: 'Peón', d: '<circle cx="12" cy="6.4" r="3.5"/><path d="M8.4 11.8c0-1.4 1.6-2.4 3.6-2.4s3.6 1 3.6 2.4H14l1.3 5.8H8.7L10 11.8Z"/><path d="M6.2 18.2c0-.6.5-1 1-1h9.6c.6 0 1 .4 1 1v1.6c0 .7-.5 1.2-1.2 1.2H7.4c-.7 0-1.2-.5-1.2-1.2Z"/>' },
    oca: { n: 'Oca', d: '<path d="M3.5 15c0-2.8 2.3-4.6 5.2-4.6h3.6c1 0 1.6-.8 1.4-1.8l-.7-3.2C12.7 3.5 14.1 2 15.9 2c1.7 0 3 1.3 3 3 0 1.2-.5 2.1-1.2 3.3-.7 1.2-.6 2.6.2 3.7.9 1.3 1.6 2.5 1.6 4.1 0 3.6-3.2 5.9-7.6 5.9H9.2C5.8 22 3.5 19.2 3.5 15Z"/><path d="M18.4 4.1l4.1 1.2-4.1 1.4Z" fill="#ffb020"/><circle cx="16.3" cy="4.6" r=".9" fill="var(--pc)"/><path d="M7.2 15.4c2.1-1.8 5.4-2 8-.5-1.6 2.3-5.3 3-8 .5Z" fill="var(--pc)" opacity=".22"/>' },
    chupito: { n: 'Chupito', d: '<path d="M6 3.5h12l-1.8 17H7.8Z"/><path d="M7.2 10h9.6l-1.1 9.6H8.3Z" fill="var(--pc)" opacity=".45"/>' },
    corona: { n: 'Corona', d: '<path d="M3 8.6l4.6 3.7L12 5.3l4.4 7 4.6-3.7-1.7 9.8H4.7Z"/><circle cx="3" cy="7.6" r="1.5"/><circle cx="12" cy="4" r="1.6"/><circle cx="21" cy="7.6" r="1.5"/><rect x="4.6" y="18.6" width="14.8" height="2.6" rx="1.3"/><circle cx="12" cy="14.8" r="1.4" fill="var(--pc)"/><circle cx="7.8" cy="15.4" r=".9" fill="var(--pc)"/><circle cx="16.2" cy="15.4" r=".9" fill="var(--pc)"/>' },
    corazon: { n: 'Corazón', d: '<path d="M12 20.5S3.5 15.6 3.5 9.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.6c0 6-8.5 10.9-8.5 10.9Z"/>' },
    estrella: { n: 'Estrella', d: '<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.7l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8Z"/>' },
    rayo: { n: 'Rayo', d: '<path d="M13.5 2 5 13.6h5.6L9.4 22 19 9.8h-5.7Z"/>' },
    calavera: { n: 'Calavera', d: '<path d="M12 3C7.3 3 4.5 6.3 4.5 10.2c0 2.4 1.1 4.2 2.7 5.2V20h9.6v-4.6c1.6-1 2.7-2.8 2.7-5.2C19.5 6.3 16.7 3 12 3Z"/><circle cx="9" cy="10.6" r="2" fill="var(--pc)"/><circle cx="15" cy="10.6" r="2" fill="var(--pc)"/><path d="M12 13.4l-1.2 2h2.4Z" fill="var(--pc)"/><path d="M10.4 17.5v2.4M13.6 17.5v2.4" stroke="var(--pc)" stroke-width="1.2"/>' },
    diamante: { n: 'Diamante', d: '<path d="M7 4h10l4 5-9 11.5L3 9Z"/><path d="M3 9h18M9.5 4 8 9l4 11.5L16 9l-1.5-5" fill="none" stroke="var(--pc)" stroke-width="1.1" opacity=".55"/>' },
    dado: { n: 'Dado', d: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="8.5" cy="8.5" r="1.6" fill="var(--pc)"/><circle cx="12" cy="12" r="1.6" fill="var(--pc)"/><circle cx="15.5" cy="15.5" r="1.6" fill="var(--pc)"/>' },
    luna: { n: 'Luna', d: '<path d="M15.5 3.2A9 9 0 1 0 20.8 16 7.6 7.6 0 0 1 15.5 3.2Z"/><circle cx="8.6" cy="9.4" r="1.4" fill="var(--pc)" opacity=".25"/><circle cx="10.4" cy="16" r="2" fill="var(--pc)" opacity=".25"/><circle cx="6.4" cy="14" r=".9" fill="var(--pc)" opacity=".25"/>' },
    cereza: { n: 'Cerezas', d: '<circle cx="8" cy="16.2" r="3.9"/><circle cx="16.6" cy="17" r="3.5"/><path d="M8 12.3C9 8 12 5 17 3.5M16.6 13.7c-.6-3.2-1.4-6.5.4-10.2" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/><path d="M17 3.6c2.4-1.3 4.6-.8 5.6.8-2.4 1.3-4.6.9-5.6-.8Z" fill="#3fbf5f"/><circle cx="6.6" cy="14.8" r="1" fill="var(--pc)" opacity=".3"/>' },
    fuego: { n: 'Fuego', d: '<path d="M12 21.5c-4.2 0-7-2.8-7-6.6 0-3.6 2.4-5.3 3.5-8.4 1 1.7 1.4 2.8 2.5 3.1 0-2.8 1.7-5.2 3.8-7.1 0 3.2 4.2 5.9 4.2 11.5 0 4.6-2.8 7.5-7 7.5Z"/><path d="M12 20.4c-2 0-3.3-1.4-3.3-3.2 0-1.8 1.2-2.6 1.8-4.1.5.9.8 1.4 1.3 1.5.1-1.4.9-2.6 1.9-3.5 0 1.6 1.7 2.9 1.7 5.6 0 2.3-1.4 3.7-3.4 3.7Z" fill="var(--pc)" opacity=".3"/>' },
    cohete: { n: 'Cohete', d: '<path d="M12 1.8c3.2 2.4 4.8 6 4.8 10.4V17H7.2v-4.8C7.2 7.8 8.8 4.2 12 1.8Z"/><path d="M7.2 11.8 3.8 15.6v3.6l3.4-2ZM16.8 11.8l3.4 3.8v3.6l-3.4-2Z"/><circle cx="12" cy="9.4" r="2.2" fill="var(--pc)"/><path d="M9.4 17.6h5.2l-1.1 3-1.5 1.8-1.5-1.8Z" fill="#ffb020"/>' },
    trebol: { n: 'Trébol', d: '<circle cx="12" cy="7" r="4"/><circle cx="7" cy="12.6" r="4"/><circle cx="17" cy="12.6" r="4"/><path d="M11 11.5h2l1.8 9.5H9.2Z"/>' }
  };
  var TOKEN_IDS = Object.keys(TOKENS);
  var COLORS = ['#ff2e63', '#3d7bff', '#ffb020', '#14c8a8', '#8b5cf6', '#ff7a2f', '#ec4899', '#22c55e', '#06b6d4', '#e11d48', '#a855f7', '#64748b'];
  var MAXP = 15;
  G.TOKENS = TOKENS; G.TOKEN_IDS = TOKEN_IDS; G.COLORS = COLORS; G.MAXP = MAXP;

  /* ───────── estado guardado ───────── */
  /* ───────── sesión: dura mientras la app no se cierre del todo ───────── */
  var FRESH = false;
  try { FRESH = !sessionStorage.getItem('gshot.sess'); sessionStorage.setItem('gshot.sess', String(Date.now())); } catch (e) { FRESH = false; }
  G.fresh = FRESH;
  G.sess = function (k, v) {
    try {
      if (arguments.length > 1) { if (v == null) sessionStorage.removeItem('gshot.' + k); else sessionStorage.setItem('gshot.' + k, String(v)); return v; }
      return sessionStorage.getItem('gshot.' + k);
    } catch (e) { return null; }
  };
  var MAXSAVED = 40;
  var KEY = 'gshot.v3';
  function defaults() {
    return { v: 3, players: [], drink: 'suave', drinkV: 2, sound: true, adult: false, events: true, tab: 'fiesta', toys: [], cfg: {}, mix: { styles: ['fiesta', 'salseo'], subs: ['yonunca', 'verdad', 'reto', 'probable', 'prefieres', 'salseo', 'mimica', 'duelos', 'todos', 'tragos'], ramp: true }, seen: {} };
  }
  var S = (function () {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    if (!d) {
      try {
        var o = JSON.parse(localStorage.getItem('gshot.v2') || 'null');
        if (o && o.players) d = { players: o.players, drink: o.drink === 'saco' ? 'fuerte' : o.drink, sound: o.sound, adult: o.adult, tab: o.tab };
      } catch (e) { d = null; }
    }
    var s = Object.assign(defaults(), d || {});
    if (['suave', 'normal', 'fuerte'].indexOf(s.drink) < 0) s.drink = 'suave';
    /* tragos nuevos (1-2 · 3-4 · 5-6): todos empiezan en lo normal, 1-2 */
    if (!d || d.drinkV !== 2) { s.drinkV = 2; s.drink = 'suave'; }
    /* estilos por defecto: fiesta y salseo (lo chill se marca a mano si se quiere) */
    if (!d || d.stV !== 2) {
      s.stV = 2;
      var old3 = function (a) { return Array.isArray(a) && a.length === 3 && a.indexOf('chill') >= 0 && a.indexOf('fiesta') >= 0 && a.indexOf('salseo') >= 0; };
      if (s.mix && old3(s.mix.styles)) s.mix.styles = ['fiesta', 'salseo'];
      Object.keys(s.cfg || {}).forEach(function (k) { var c = s.cfg[k]; if (c && old3(c.styles)) c.styles = ['fiesta', 'salseo']; });
    }
    if (['fiesta', 'mesa', 'hot'].indexOf(s.tab) < 0) s.tab = 'fiesta';
    s.players = (s.players || []).filter(function (p) { return p && p.name; }).slice(0, MAXSAVED).map(function (p) {
      return { id: p.id || uid(), name: String(p.name).slice(0, 16), color: p.color || COLORS[0], token: TOKENS[p.token] ? p.token : null, g: ['h', 'm', 'x'].indexOf(p.g) >= 0 ? p.g : null, likes: ['h', 'm', 't'].indexOf(p.likes) >= 0 ? p.likes : null, partner: p.partner || null, sub: !!p.sub, noAlc: !!p.noAlc, on: p.on !== false, seen: +p.seen || 0 };
    });
    if (!Array.isArray(s.toys)) s.toys = [];
    /* sesión nueva (la app se ha cerrado del todo): nadie juega todavía y los objetos se vuelven a elegir */
    if (FRESH) { s.players.forEach(function (p) { p.on = false; }); s.toys = []; }
    /* fichas sin repetir entre los que juegan */
    var used = {};
    s.players.forEach(function (p) { if (p.on && p.token && !used[p.token]) used[p.token] = 1; else if (p.on) p.token = null; });
    s.players.forEach(function (p) { if (!p.token) { p.token = TOKEN_IDS.find(function (t) { return !used[t]; }) || 'peon'; if (p.on) used[p.token] = 1; } });
    return s;
  })();
  var saveT = 0;
  function save() { clearTimeout(saveT); saveT = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 60); }
  function saveNow() { clearTimeout(saveT); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  window.addEventListener('pagehide', saveNow);
  G.S = S; G.save = save; G.saveNow = saveNow;
  G.cfg = function (mode) { return S.cfg[mode] || (S.cfg[mode] = {}); };

  /* ───────── jugadores ───────── */
  function act() { return S.players.filter(function (p) { return p.on !== false; }); }
  function byId(id) { return S.players.find(function (p) { return p.id === id; }) || null; }
  function partnerOf(p, list) {
    if (!p || !p.partner) return null;
    var q = (list || S.players).find(function (x) { return x.id === p.partner; });
    return q && q.partner === p.id ? q : null;
  }
  function setPartner(p, id) {
    var old = partnerOf(p);
    if (old) old.partner = null;
    p.partner = null;
    if (id) { var q = byId(id); if (q) { var qo = partnerOf(q); if (qo) qo.partner = null; q.partner = p.id; p.partner = q.id; } }
  }
  function likesOk(x, y) { if (!x.likes || !y.g) return false; if (x.likes === 't') return true; return x.likes === y.g; }
  function profileOk(p) { return !!(p.g && p.likes); }
  /* con quién puede hacer cosas: su pareja si juega; si no, solteros que se gusten mutuamente */
  function mates(A, list) {
    var pa = partnerOf(A);
    if (pa) return list.indexOf(pa) >= 0 ? [pa] : [];
    return list.filter(function (p) { return p !== A && !partnerOf(p) && likesOk(A, p) && likesOk(p, A); });
  }
  function freeToken(me) {
    var used = act().filter(function (o) { return o !== me; }).map(function (o) { return o.token; });
    return TOKEN_IDS.find(function (t) { return used.indexOf(t) < 0; }) || 'peon';
  }
  function freeColor(me) {
    var used = act().filter(function (o) { return o !== me; }).map(function (o) { return o.color; });
    return COLORS.find(function (c) { return used.indexOf(c) < 0; }) || pick(COLORS);
  }
  /* meter en la partida a alguien guardado (recientes): si su ficha o su color ya los lleva otro, se le cambian */
  function activate(p) {
    var others = act().filter(function (o) { return o !== p; });
    if (p.on !== false) { p.seen = Date.now(); return true; }
    if (others.length >= MAXP) return false;
    if (others.some(function (o) { return o.token === p.token; })) p.token = freeToken(p);
    if (others.some(function (o) { return o.color === p.color; })) p.color = freeColor(p);
    p.on = true; p.seen = Date.now();
    return true;
  }
  function forget(p) {
    setPartner(p, null);
    var i = S.players.indexOf(p);
    if (i >= 0) S.players.splice(i, 1);
  }
  var GW = '<defs><linearGradient id="tkw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece6f4"/></linearGradient></defs>';
  function glyph(p) { var t = TOKENS[p.token] || TOKENS.peon; return '<svg viewBox="0 0 24 24" fill="url(#tkw)" aria-hidden="true">' + GW + t.d + '</svg>'; }
  function avatar(p, cls) { return '<span class="av' + (cls ? ' ' + cls : '') + '" style="--pc:' + p.color + '">' + glyph(p) + '</span>'; }
  function pill(p) { return '<span class="nm" style="--pc:' + p.color + '"><span class="nt">' + glyph(p) + '</span>' + esc(p.name) + '</span>'; }
  function glyphSVG(p, color) { var t = TOKENS[p.token] || TOKENS.peon; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#fff" style="--pc:' + (color || p.color) + '">' + t.d.replace(/var\(--pc\)/g, color || p.color) + '</svg>'; }
  Object.assign(G, { act: act, byId: byId, activate: activate, forget: forget, MAXSAVED: MAXSAVED, partnerOf: partnerOf, setPartner: setPartner, likesOk: likesOk, profileOk: profileOk, mates: mates, freeToken: freeToken, freeColor: freeColor, glyph: glyph, glyphSVG: glyphSVG, avatar: avatar, pill: pill });

  /* ───────── tragos ───────── */
  var SIPS = { suave: [1, 2], normal: [3, 4], fuerte: [5, 6] };
  function sipsN(two) { return SIPS[S.drink][two ? 1 : 0]; }
  function sipsTxt(two) { var n = sipsN(two); return n === 1 ? '1 trago' : n + ' tragos'; }
  G.sipsN = sipsN; G.sipsTxt = sipsTxt;
  G.sips = function (two) { return '<b class="sp">' + sipsTxt(two) + '</b>'; };
  /* quien no bebe alcohol: sus tragos son sorbos sin alcohol */
  function sorbosTxt(two) { var n = sipsN(two); return n === 1 ? '1 sorbo sin alcohol' : n + ' sorbos sin alcohol'; }
  G.sorbosTxt = sorbosTxt;

  /* ───────── cartas: lectura de marcas ───────── */
  var TOK = /^(Q\||J\||D\||T\||M\||H\||B\||R\||@[sd]|%[AB][hmx]|#[a-z]+|#\d|\+[a-z]+|\^\d|~[sp]|![cfs]{1,3})\s+/;
  var GROUP = /\b(todos|todas|el resto|los demás|las demás|cada uno|cada una|votad|votación|quién de (aquí|esta mesa)|alguien de (aquí|esta mesa)|a tu (derecha|izquierda)|a su (derecha|izquierda))\b/i;
  function parse(raw, base) {
    var it = { raw: raw, type: 'R', cats: [], items: [], min: 0, heat: 0, vibe: '' };
    if (base) for (var k in base) it[k] = base[k];
    var s = raw, m, minSet = false;
    while ((m = TOK.exec(s))) {
      var t = m[1];
      if (t.length === 2 && t[1] === '|') it.type = t[0];
      else if (t === '@s') it.sub = true;
      else if (t === '@d') it.dom = true;
      else if (t[0] === '%') { if (t[1] === 'A') it.ga = t[2]; else it.gb = t[2]; }
      else if (t[0] === '#') { if (/\d/.test(t[1])) it.heat = +t[1]; else it.cats.push(t.slice(1)); }
      else if (t[0] === '+') it.items.push(t.slice(1));
      else if (t[0] === '^') { it.min = +t[1]; minSet = true; }
      else if (t === '~s') it.single = true;
      else if (t === '~p') it.paired = true;
      else if (t[0] === '!') it.vibe = t.slice(1);
      s = s.slice(m[0].length);
    }
    it.text = s;
    it.needP = /\{P[}:]/.test(s);
    it.needB = /\{B[}:]/.test(s);
    it.needC = /\{C[}:]/.test(s);
    if (!minSet) {
      if (it.type === 'T' || it.needC || GROUP.test(s)) it.min = 3;
    }
    it.key = hash(raw);
    return it;
  }
  G.parse = parse;

  /* ───────── motor: ¿vale esta carta para este jugador? ───────── */
  function targetsFor(it, A, ctx) {
    var ts = ctx.pairOnly ? ctx.players.filter(function (p) { return p !== A; }) : mates(A, ctx.players);
    if (it.gb) ts = ts.filter(function (p) { return p.g === it.gb; });
    if (it.dom) ts = ts.filter(function (p) { return p.sub; });
    return ts;
  }
  function okFor(it, A, ctx) {
    var n = ctx.players.length;
    if (it.min && n < it.min) return false;
    if (it.needB && n < 2) return false;
    if (it.needC && n < 3) return false;
    if (it.items.length) { for (var i = 0; i < it.items.length; i++) if (S.toys.indexOf(it.items[i]) < 0) return false; }
    if (ctx.cats && it.cats.length && !it.cats.some(function (c) { return ctx.cats.indexOf(c) >= 0; })) return false;
    if (ctx.types && ctx.types.indexOf(it.type) < 0) return false;
    if (ctx.heat && it.heat && (it.heat < ctx.heat[0] || it.heat > ctx.heat[1])) return false;
    if (!A) return !it.needP;
    if (it.ga && A.g !== it.ga) return false;
    if (it.sub && !A.sub) return false;
    if (it.single && partnerOf(A, ctx.players)) return false;
    if (it.paired && !partnerOf(A, ctx.players)) return false;
    if (it.needP && !targetsFor(it, A, ctx).length) return false;
    return true;
  }
  G.okFor = okFor; G.targetsFor = targetsFor;

  /* elige a quién va dirigida, repartiendo para que no sea siempre la misma persona */
  function choose(list, A, ctx, slot) {
    if (!list.length) return null;
    if (list.length === 1) return list[0];
    var memo = ctx.memo || (ctx.memo = {}), key = (A ? A.id : '_') + slot, last = memo[key] || [];
    var fresh = list.filter(function (p) { return last.indexOf(p.id) < 0; });
    var p = pick(fresh.length ? fresh : list);
    last.push(p.id); if (last.length > Math.max(1, list.length - 1)) last.shift();
    memo[key] = last;
    return p;
  }

  function gform(p, opts) {
    var o = opts.split('|');
    if (!p) return o[0];
    if (p.g === 'm') return o[1] != null ? o[1] : o[0];
    if (p.g === 'x' && o[2] != null) return o[2];
    return o[0];
  }
  function timerOf(s) {
    var m = /(\d+)\s*segundos/.exec(s);
    if (m) return +m[1];
    m = /\b(un|dos|tres|cuatro|cinco|diez|\d+)\s+minutos?\b/.exec(s);
    if (m) return ({ un: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, diez: 10 }[m[1]] || +m[1]) * 60;
    return 0;
  }
  G.timerOf = timerOf;

  /* quien no bebe alcohol: cuando la carta le manda beber a él o a ella, sus tragos pasan a sorbos sin alcohol */
  var NOT_ME = /(?:^|[^a-záéíóúñ])(?:quien|quién|quienes|el que|la que|los que|las que|primer[oa]|últim[oa]|otr[oa]|cada un[oa]|tod[oa]s|nadie|resto|perdedor[a]?|ganador[a]?|minoría|mayoría)(?![a-záéíóúñ])/i;
  function noAlcohol(out, who, it) {
    var na = function (k) { return '<b class="sp na">' + sorbosTxt(k === 'S2') + '</b>'; };
    /* 1) con sujeto: «{B} bebe {S}», «{A}, bebe {S}», «{P} se bebe {S}» */
    out = out.replace(/\{([ABCP])\}(,?\s+(?:se\s+)?(?:bebe|bebes|bébete)\s+)\{(S2?)\}/g, function (m, k, mid, s) {
      return who[k] && who[k].noAlc ? '{' + k + '}' + mid + na(s) : m;
    });
    var A = who.A;
    if (!A || !A.noAlc || (it && (it.type === 'T' || it.type === 'D' || it.type === 'Y' || it.type === 'P' || it.type === 'W'))) return out;
    /* 2) a quien tiene la carta: «bebes {S}», «… o bebe {S}», «¿No lo haces? Bebe {S2}» */
    out = out.replace(/([Bb]ebes|[Bb]ébete|[Bb]ebe)(\s+)\{(S2?)\}/g, function (m, v, sp, s, off, str) {
      var before = str.slice(0, off), seg = before.split(/[.!?:;]/).pop();
      if (/\}\s*,?\s*(?:se\s+)?$/.test(before)) return m;
      if (/^[Bb]ebes$|^[Bb]ébete$/.test(v)) return v + sp + na(s);
      var tail = seg.replace(/\s+$/, '');
      if (/(?:^|\s)(?:o|u|y)$/.test(tail) || tail === '' || /,$/.test(tail)) {
        if (NOT_ME.test(seg) || (/,$/.test(tail) && /\{[BCP]\}/.test(seg))) return m;
        return v + sp + na(s);
      }
      return m;
    });
    /* 2b) «chupito o {S2}», «Si no hay, {S2}»: la alternativa también es suya */
    out = out.replace(/((?:\b[Oo]|\(o|\bhay,)\s+)\{(S2?)\}/g, function (m, pre, s) { return pre + na(s); });
    /* 3) «… o chupito», «{A}, chupito», «Si te niegas, chupito»: chupito sin alcohol */
    return out.replace(/((?:\b[OoYy]|[,.;:!?])\s+(?:te toca\s+)?)(chupito)(?![a-záéíóúñ])/g, '$1$2 sin alcohol');
  }
  G.noAlcohol = noAlcohol;

  /* rellena la carta con nombres, concordancias y tragos */
  function render(text, who, it) {
    var out = esc(text);
    if (who) out = noAlcohol(out, who, it);
    out = out.replace(/\{(A|B|C|P):([^}]*)\}/g, function (_, k, o) { return gform(who[k], o); });
    out = out.replace(/\{(A|B|C|P)\}([,.;:!?…»)]*)/g, function (_, k, punct) {
      var p = who[k];
      if (!p) return 'alguien' + punct;
      return '<span class="nw">' + pill(p) + punct + '</span>';
    });
    out = out.replace(/\{S2\}/g, G.sips(true)).replace(/\{S\}/g, G.sips(false));
    return out;
  }
  G.render = render;
  function plain(text, who) {
    return text.replace(/\{(A|B|C|P):([^}]*)\}/g, function (_, k, o) { return gform(who[k], o); })
      .replace(/\{(A|B|C|P)\}/g, function (_, k) { return who[k] ? who[k].name : 'alguien'; })
      .replace(/\{S2\}/g, sipsTxt(true)).replace(/\{S\}/g, sipsTxt(false));
  }
  G.plain = plain;

  function fill(it, A, ctx) {
    var who = { A: A };
    if (it.needP) { who.P = choose(targetsFor(it, A, ctx), A, ctx, 'P'); if (!who.P) return null; }
    if (it.needB || it.needC) {
      var others = ctx.players.filter(function (p) { return p !== A && p !== who.P; });
      if (it.needB) { who.B = choose(others, A, ctx, 'B'); if (!who.B) return null; }
      if (it.needC) { who.C = choose(others.filter(function (p) { return p !== who.B; }), A, ctx, 'C'); if (!who.C) return null; }
    }
    return { it: it, who: who, A: A, P: who.P || null, html: render(it.text, who, it), text: plain(it.text, who), timer: timerOf(it.text) };
  }
  G.fill = fill;

  /* ───────── mazos con memoria: primero salen las cartas que aún no habéis visto ───────── */
  function Deck(id, items) { this.id = id; this.items = items; this.queue = []; this.refill(); }
  Deck.prototype.refill = function () {
    var seen = S.seen[this.id] || [], set = {};
    seen.forEach(function (k) { set[k] = 1; });
    var fresh = this.items.filter(function (it) { return !set[it.key]; });
    if (fresh.length < Math.min(12, Math.ceil(this.items.length * 0.15))) { S.seen[this.id] = []; set = {}; fresh = this.items.slice(); }
    var old = this.items.filter(function (it) { return set[it.key]; });
    this.queue = shuffle(fresh.slice()).concat(shuffle(old));
  };
  Deck.prototype.take = function (test) {
    for (var pass = 0; pass < 2; pass++) {
      for (var i = 0; i < this.queue.length; i++) {
        if (test(this.queue[i])) {
          var it = this.queue.splice(i, 1)[0];
          var seen = S.seen[this.id] || (S.seen[this.id] = []);
          if (seen.indexOf(it.key) < 0) seen.push(it.key);
          save();
          return it;
        }
      }
      this.refill();
    }
    return null;
  };
  Deck.prototype.count = function (test) { return this.items.filter(test).length; };
  G.Deck = Deck;
})();
