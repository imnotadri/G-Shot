/* G-SHOT · app */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var sheetRoot = document.getElementById('sheet-root');
  var toastEl = document.getElementById('toast');
  var INK = '#140e0c';
  var PCOLS = ['#ff3b2f', '#2b59ff', '#ffd23f', '#11c4a6', '#b69cff', '#ff8a1f', '#ff86b0', '#8b5a2b', '#5ad1ff', '#c3e85a'];
  var KEY = 'gshot.v2';

  /* ---------- estado ---------- */
  var S = (function () {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    return Object.assign({ players: [], drink: 'normal', sound: true, adult: false, couplesOnly: true, mix: ['previa', 'yonunca', 'salseo', 'retos'], mixRamp: false }, d || {});
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  SFX.set(S.sound);
  var hotSeen = false;

  /* ---------- utilidades ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function uid() { return Math.random().toString(36).slice(2, 9); }
  var tT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(function () { toastEl.classList.remove('on'); }, 2400); }
  function setBg(c, title) { document.body.style.setProperty('--bg', c); document.body.style.setProperty('--title', title || INK); var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = c; }

  /* ---------- jugadores ---------- */
  function players() { return S.players; }
  function byId(id) { return S.players.find(function (p) { return p.id === id; }); }
  function partnerOf(p) { var q = p && p.partner ? byId(p.partner) : null; return q && q.partner === p.id ? q : null; }
  function likesOk(x, y) { if (x.likes === 'h') return y.g === 'h'; if (x.likes === 'm') return y.g === 'm'; return true; }
  function compatible(a, b) { return a && b && a.id !== b.id && likesOk(a, b) && likesOk(b, a); }
  function b(p) { return '<b style="--pc:' + p.color + '">' + esc(p.name) + '</b>'; }
  function sipsN(base) {
    if (S.drink === 'suave') return base;
    if (S.drink === 'saco') return base + 1 + rnd(2);
    return base + rnd(2);
  }
  function sipsTxt(n) { return n === 1 ? '1 trago' : n + ' tragos'; }
  function sips(base) { return '<span class="sips">' + sipsTxt(sipsN(base || 1)) + '</span>'; }
  function addPlayer(name) {
    name = name.trim().slice(0, 18); if (!name) return;
    var used = S.players.map(function (p) { return p.color; });
    var col = PCOLS.find(function (c) { return used.indexOf(c) < 0; }) || pick(PCOLS);
    S.players.push({ id: uid(), name: name, color: col, g: 'x', likes: 't', partner: null, sub: false });
    save();
  }
  function setPartner(p, id) {
    var old = partnerOf(p); if (old) old.partner = null;
    p.partner = null;
    if (id) { var q = byId(id); if (q) { var oq = partnerOf(q); if (oq) oq.partner = null; q.partner = p.id; p.partner = q.id; } }
    save();
  }

  /* ---------- iconos ---------- */
  function icon(n) {
    var st = 'fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"';
    var I = {
      x: '<path d="M6 6l12 12M18 6L6 18"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.4M12 17h.01"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
      prev: '<path d="M15 5l-7 7 7 7"/>',
      next: '<path d="M9 5l7 7-7 7"/>',
      sound: '<path d="M4 9h4l5-4v14l-5-4H4Z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
      mute: '<path d="M4 9h4l5-4v14l-5-4H4Z"/><path d="M17 9l5 5M22 9l-5 5"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      heart: '<path d="M12 20s-8-4.6-8-10.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.4 12 20 12 20Z"/>',
      rules: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'
    };
    return '<svg viewBox="0 0 24 24" ' + st + '>' + (I[n] || '') + '</svg>';
  }
  var W = 'stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"';
  function modeIcon(id) {
    var M = {
      mezcla: '<rect x="8" y="14" width="26" height="36" rx="5" transform="rotate(-14 21 32)" fill="#ff86b0" ' + W + '/><rect x="20" y="12" width="26" height="36" rx="5" fill="#2b59ff" ' + W + '/><rect x="31" y="15" width="26" height="36" rx="5" transform="rotate(12 44 33)" fill="#fffaf2" ' + W + '/><path d="M40 27l6 6-6 6M50 33H35" fill="none" ' + W + '/>',
      previa: '<g transform="rotate(-12 20 34)"><path d="M9 16h22l-4 36H13Z" fill="#fffaf2" ' + W + '/><path d="M11.5 30h17l-2.5 22H13Z" fill="#ff8a1f" ' + W + '/></g><g transform="rotate(12 44 34)"><path d="M33 16h22l-4 36H37Z" fill="#fffaf2" ' + W + '/><path d="M35.5 30h17l-2.5 22H37Z" fill="#ff3b2f" ' + W + '/></g><path d="M30 6v6M22 9l3 4M38 9l-3 4" fill="none" ' + W + '/>',
      yonunca: '<path d="M20 58V34c0-3 6-3 6 0V12c0-3.5 6-3.5 6 0v18-22c0-3.5 6-3.5 6 0v22-16c0-3.5 6-3.5 6 0v26c0 12-6 16-15 16s-15-6-15-12Z" fill="#fffaf2" ' + W + '/><path d="M8 26l6 3M6 16l7 1" fill="none" ' + W + '/>',
      verdad: '<circle cx="21" cy="30" r="16" fill="#fffaf2" ' + W + '/><circle cx="44" cy="36" r="16" fill="#ffd23f" ' + W + '/><text x="21" y="38" text-anchor="middle" font-family="Bowlby One,Arial Black" font-size="22" fill="' + INK + '">?</text><text x="44" y="44" text-anchor="middle" font-family="Bowlby One,Arial Black" font-size="22" fill="' + INK + '">!</text>',
      probable: '<circle cx="14" cy="40" r="8" fill="#fffaf2" ' + W + '/><circle cx="32" cy="34" r="9" fill="#ffd23f" ' + W + '/><circle cx="50" cy="40" r="8" fill="#fffaf2" ' + W + '/><path d="M24 20l4-10 4 6 4-6 4 10Z" fill="#ff3b2f" ' + W + '/><path d="M6 58c1-6 5-9 8-9s7 3 8 9M23 58c1-7 5-11 9-11s8 4 9 11M42 58c1-6 5-9 8-9s7 3 8 9" fill="none" ' + W + '/>',
      salseo: '<path d="M6 12h32v20H20l-8 7v-7H6Z" fill="#fffaf2" ' + W + '/><path d="M26 30h32v18h-6v7l-8-7H26Z" fill="#ff86b0" ' + W + '/><path d="M13 22h18M33 39h18" fill="none" ' + W + '/>',
      bomba: '<circle cx="28" cy="38" r="18" fill="#3a2f2b" ' + W + '/><path d="M38 22l6-6" fill="none" ' + W + '/><path d="M44 16c4-4 8-2 9 2" fill="none" ' + W + '/><path d="M54 12l4-4M56 18h5M52 8l-1-5" fill="none" stroke="#ffd23f" stroke-width="3.2" stroke-linecap="round"/><path d="M19 32a10 10 0 0 1 8-6" fill="none" stroke="#fffaf2" stroke-width="3" stroke-linecap="round"/>',
      impostor: '<path d="M6 24c8-6 18-6 26 0 8-6 18-6 26 0-1 12-8 18-14 18-5 0-8-3-12-6-4 3-7 6-12 6-6 0-13-6-14-18Z" fill="#fffaf2" ' + W + '/><ellipse cx="20" cy="30" rx="5" ry="3.5" fill="' + INK + '"/><ellipse cx="44" cy="30" rx="5" ry="3.5" fill="' + INK + '"/><path d="M32 42v14" fill="none" ' + W + '/>',
      botella: '<g transform="rotate(-35 32 32)"><path d="M26 4h12v8c0 4 6 6 6 14v30c0 3-2 5-5 5H25c-3 0-5-2-5-5V26c0-8 6-10 6-14Z" fill="#2f9e5b" ' + W + '/><path d="M20 32h24v14H20Z" fill="#fffaf2" ' + W + '/><path d="M26 18c-2 2-2 6-2 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>',
      oca: (window.GSOca ? GSOca.ICON.oca.replace('<svg viewBox="0 0 48 48">', '<g transform="scale(1.33)">').replace('</svg>', '</g>') : ''),
      dados: '<rect x="6" y="18" width="26" height="26" rx="6" transform="rotate(-12 19 31)" fill="#fffaf2" ' + W + '/><rect x="30" y="22" width="26" height="26" rx="6" transform="rotate(14 43 35)" fill="#ff3b2f" ' + W + '/><circle cx="14" cy="27" r="2.6" fill="' + INK + '"/><circle cx="20" cy="31" r="2.6" fill="' + INK + '"/><circle cx="25" cy="35" r="2.6" fill="' + INK + '"/><circle cx="39" cy="30" r="2.6" fill="#fff"/><circle cx="47" cy="40" r="2.6" fill="#fff"/>',
      sutil: '<path d="M4 34s11-14 28-14 28 14 28 14-11 14-28 14S4 34 4 34Z" fill="#fffaf2" ' + W + '/><circle cx="32" cy="34" r="8" fill="' + INK + '"/><circle cx="35" cy="31" r="2.5" fill="#fff"/><path d="M14 22l-3-6M24 18l-1-7M40 18l1-7M50 22l3-6" fill="none" ' + W + '/>',
      guarreo: '<path d="M4 32c6-8 12-12 18-12 4 0 7 3 10 3s6-3 10-3c6 0 12 4 18 12-7 9-16 16-28 16S11 41 4 32Z" fill="#ff3b2f" ' + W + '/><path d="M8 32c8 3 16 4 24 4s16-1 24-4" fill="none" ' + W + '/>',
      xxx: '<path d="M32 60c-12 0-20-8-20-19 0-10 7-15 10-24 3 5 4 8 7 9 0-8 5-15 11-20 0 9 12 17 12 33 0 13-8 21-20 21Z" fill="#ff8a1f" ' + W + '/><path d="M32 58c-6 0-10-4-10-10 0-5 4-8 6-12 2 4 4 5 6 6 1-3 3-5 5-6 1 6 3 8 3 13 0 5-4 9-10 9Z" fill="#ffd23f" ' + W + '/>',
      bestia: '<path d="M10 8c2 10 6 16 12 18M54 8c-2 10-6 16-12 18" fill="none" ' + W + '/><path d="M10 8c0 10 2 15 8 19l4-4C17 19 13 14 10 8ZM54 8c0 10-2 15-8 19l-4-4c5-4 9-9 12-15Z" fill="#ff1f3d" ' + W + '/><circle cx="32" cy="38" r="18" fill="#ff1f3d" ' + W + '/><path d="M23 35l6 3M41 35l-6 3M24 46c5 4 11 4 16 0" fill="none" ' + W + '/>',
      dadopicante: '<rect x="10" y="10" width="44" height="44" rx="10" transform="rotate(-8 32 32)" fill="#fffaf2" ' + W + '/><path d="M32 46s-12-7-12-15a6.5 6.5 0 0 1 12-3.5A6.5 6.5 0 0 1 44 31c0 8-12 15-12 15Z" fill="#e3135f" ' + W + '/>',
      pareja: '<path d="M22 50S6 41 6 29a9 9 0 0 1 16-6 9 9 0 0 1 16 6c0 12-16 21-16 21Z" fill="#ff86b0" ' + W + '/><path d="M42 56s-14-8-14-18a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 10-14 18-14 18Z" fill="#e3135f" ' + W + '/>'
    };
    return '<svg class="ic" viewBox="0 0 64 64" aria-hidden="true">' + (M[id] || '') + '</svg>';
  }

  /* ---------- modos ---------- */
  var MODES = [
    { id: 'mezcla', g: 'fiesta', name: 'Mezcla a tu rollo', desc: 'Elige qué modos entran en la baraja y, si quieres, que suba de tono sola.', c: '#5ad1ff', wide: true, min: 2 },
    { id: 'previa', g: 'fiesta', name: 'La Previa', desc: 'Retos, duelos, normas y virus para calentar.', c: '#ffd23f', min: 2 },
    { id: 'yonunca', g: 'fiesta', name: 'Yo nunca', desc: 'Si lo has hecho, bebes. Normal o picante.', c: '#2b59ff', k: '#fffaf2', min: 2 },
    { id: 'verdad', g: 'fiesta', name: 'Verdad o reto', desc: 'Tres niveles: suave, picante y +18.', c: '#ff8a1f', min: 2 },
    { id: 'probable', g: 'fiesta', name: '¿Quién es más probable?', desc: 'A la de tres, todos señaláis.', c: '#b69cff', min: 3 },
    { id: 'salseo', g: 'fiesta', name: 'Salseo', desc: 'Preguntas incómodas. Respondes o bebes.', c: '#11c4a6', min: 2 },
    { id: 'bomba', g: 'fiesta', name: 'La Bomba', desc: 'Di cosas del tema y pasa el móvil antes de que explote.', c: '#140e0c', k: '#fffaf2', min: 0 },
    { id: 'impostor', g: 'fiesta', name: 'El Impostor', desc: 'Todos saben la palabra menos uno.', c: '#fffaf2', min: 3 },
    { id: 'botella', g: 'fiesta', name: 'La Botella 3D', desc: 'Gírala y a quien apunte le toca.', c: '#9fd3ff', min: 2 },
    { id: 'oca', g: 'tablero', name: 'La Oca 3D', desc: 'Tablero 3D que cambia cada ronda, dado y retos que suben de tono.', c: '#ffd23f', wide: true, min: 2 },
    { id: 'dados', g: 'tablero', name: 'Dados locos', desc: 'Dos dados 3D y una regla para cada tirada.', c: '#fffaf2', wide: true, min: 2 },
    { id: 'pareja', g: 'hot', name: 'Pareja', desc: 'Solo vosotros dos. De romántico a fuego, sin cosas de grupo.', c: '#ff86b0', wide: true, heat: 3, min: 2 },
    { id: 'sutil', g: 'hot', name: 'Sutil', desc: 'Miradas, cumplidos y cercanía. Nada de besos en la boca.', c: '#ffc2d6', heat: 1, min: 2 },
    { id: 'guarreo', g: 'hot', name: 'Guarreo', desc: 'Besos, morreos, roces y prendas.', c: '#e3135f', k: '#fffaf2', heat: 2, min: 2 },
    { id: 'xxx', g: 'hot', name: 'XXX', desc: 'Preliminares y sexo. Para parejas o confianza total.', c: '#7d0a2c', k: '#fffaf2', heat: 3, min: 2 },
    { id: 'bestia', g: 'hot', name: 'Bestia', desc: 'Lo más fuerte: atar, mandar, juguetes.', c: '#0a0606', k: '#ff1f3d', heat: 4, min: 2 },
    { id: 'dadopicante', g: 'hot', name: 'Dado picante 3D', desc: 'Acción + zona + cómo, con temporizador.', c: '#fffaf2', wide: true, heat: 2, min: 2 }
  ];
  function mode(id) { return MODES.find(function (m) { return m.id === id; }); }

  var HELP = {
    mezcla: 'Marca los mazos que quieras y se barajan juntos. Con «que suba de tono sola», empieza por lo suave y cada pocas cartas entra lo siguiente.',
    previa: 'Cada carta es para quien tiene el turno. Las normas se quedan arriba hasta que las quitéis; los virus duran tres rondas. Toca la carta o desliza para pasar.',
    yonunca: 'Quien tiene el turno lee la carta en voz alta. Todos los que lo hayan hecho beben.',
    verdad: 'Quien tiene el turno elige verdad o reto. Si no quiere, pasa y bebe.',
    probable: 'Leed la pregunta, contad hasta tres y todos señalan a la vez. Quien tenga más dedos encima bebe. En empate beben todos los empatados.',
    salseo: 'Quien tiene el turno responde con sinceridad o bebe el doble.',
    bomba: 'Enciende la mecha y di algo del tema. Pasa el móvil al siguiente, que dice otra cosa. Quien lo tenga cuando explote, bebe.',
    impostor: 'Pasad el móvil: todos ven la misma palabra menos el impostor. Por turnos, cada uno dice una pista sin decir la palabra. Luego votáis. Si pilláis al impostor, bebe él; si no, bebéis los demás.',
    botella: 'Gira la botella. A quien apunte elige verdad o reto del nivel que hayáis puesto.',
    oca: 'Tira el dado y avanza. Reglas clásicas de la Oca y, en cada ronda, el tablero reparte casillas nuevas: reto, trago, duelo, pareja, turbo, cambio y escudo. Cuanto más avanza la partida, más sube el tono. Se gana entrando justo en la 63.',
    dados: '2 ojos de serpiente: todos beben · 3: te conviertes en «el Tres» (bebe cada vez que salga un 3) · 4: bebe el siguiente · 5: nada · 6: pregunta trampa · 7: el último en tocar la mesa bebe · 8: bebe el anterior · 9: pones una norma · 10: todos beben · 11: eliges compañero de trago · 12: cascada. Con dobles repartes y vuelves a tirar.',
    pareja: 'Para dos. Os vais turnando; las cartas «Juntos» son para los dos. «Subiendo» empieza romántico y va calentando solo.',
    sutil: 'Coqueteo suave: nada que no harías delante de amigos.',
    guarreo: 'Besos y prendas. Las cartas solo os emparejan con quien os va.',
    xxx: 'Preliminares y sexo. Si tenéis pareja marcada, las cartas van a vuestra pareja.',
    bestia: 'El nivel más fuerte. Lo de mandar o dejarse solo sale a quien lo tenga marcado.',
    dadopicante: 'Tira los dados: acción + zona (+ cómo en XXX y Bestia). Se lo haces a quien te toque durante el tiempo que salga.'
  };

  /* ---------- motor de cartas ---------- */
  var KIND = {
    T: ['Todos', '#ffd23f'], N: ['Norma', '#b69cff'], V: ['Virus', '#11c4a6'], D: ['Duelo', '#ff8a1f'],
    Q: ['Pregunta', '#9fd3ff'], J: ['Juntos', '#ff86b0'], R: ['Reto', '#ff6b5e'], Y: ['Yo nunca', '#9fb4ff']
  };
  function parse(raw) {
    var f = { s: false, d: false }, t = raw;
    while (/^@[sd] /.test(t)) { f[t[1]] = true; t = t.slice(3); }
    var m = /^([TNVDQJY])\|/.exec(t), type = 'R';
    if (m) { type = m[1]; t = t.slice(2); }
    return { f: f, type: type, text: t };
  }
  /* item = {raw, heat, src, hot, strict}
     hot: el objetivo tiene que ser compatible · strict: con pareja marcada, solo tu pareja */
  function candidates(A, item, needSub) {
    if (item.couple === '__pair') { var o = pairNow ? pairNow.find(function (p) { return p.id !== A.id; }) : null; return o && (!needSub || o.sub) ? [o] : []; }
    var others = S.players.filter(function (o) { return o.id !== A.id; });
    if (needSub) others = others.filter(function (o) { return o.sub; });
    if (!item.hot) return others;
    var c = others.filter(function (o) { return compatible(A, o); });
    if (item.strict && S.couplesOnly) {
      var pa = partnerOf(A);
      if (pa) return c.filter(function (o) { return o.id === pa.id; });
      return c.filter(function (o) { return !partnerOf(o); });
    }
    return c;
  }
  function fill(item, A) {
    var p = parse(item.raw), t = p.text;
    if (p.f.s && !A.sub) return null;
    var needT = /\{[BCP]\}/.test(t);
    var B = null, P = null, C = null;
    if (needT) {
      var cand = candidates(A, item, p.f.d);
      if (/\{[BP]\}/.test(t)) {
        if (!cand.length) return null;
        var pa = partnerOf(A);
        P = pa && cand.indexOf(pa) > -1 ? pa : pick(cand);
        B = /\{P\}/.test(t) ? P : ((item.hot && pa && cand.indexOf(pa) > -1 && Math.random() < 0.6) ? pa : pick(cand));
        if (/\{P\}/.test(t) && /\{B\}/.test(t)) { var rest = cand.filter(function (o) { return o !== P; }); B = rest.length ? pick(rest) : P; }
      }
      if (/\{C\}/.test(t)) {
        var cc = S.players.filter(function (o) { return o.id !== A.id && o !== B; });
        if (!cc.length) return null; C = pick(cc);
      }
    }
    var html = esc(t)
      .replace(/\{A\}/g, b(A)).replace(/\{B\}/g, B ? b(B) : '').replace(/\{P\}/g, P ? b(P) : '').replace(/\{C\}/g, C ? b(C) : '')
      .replace(/\{S2\}/g, function () { return sips(2); }).replace(/\{S\}/g, function () { return sips(1); });
    var k = KIND[p.type];
    return { type: p.type, label: k[0], color: k[1], html: html, pass: 'RQDJ'.indexOf(p.type) > -1, A: A, B: B || P, src: item.src, text: t };
  }
  function Bag(items) { this.items = items; this.q = []; this.last = null; }
  Bag.prototype.draw = function () {
    if (!this.q.length) { this.q = shuffle(this.items); if (this.q.length > 1 && this.q[this.q.length - 1] === this.last) this.q.unshift(this.q.pop()); }
    this.last = this.q.pop(); return this.last;
  };
  function drawFor(bag, A, tries) {
    for (var i = 0; i < (tries || 80); i++) { var c = fill(bag.draw(), A); if (c) return c; }
    return { type: 'R', label: 'Trago', color: '#ffd23f', html: b(A) + ', no hay carta para ti esta vez: bebe ' + sips(1) + ' y pasa.', pass: false, A: A };
  }

  /* fuentes de cartas */
  function ucfirst(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function withPrefix(raw, pre) { var fl = ''; while (/^@[sd] /.test(raw)) { fl += raw.slice(0, 3); raw = raw.slice(3); } return fl + pre + raw; }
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

  /* ---------- hojas y popups ---------- */
  function openSheet(html, onMount, cls) {
    sheetRoot.innerHTML = '<div class="scrim"><div class="sheet ' + (cls || '') + '" role="dialog" aria-modal="true">' + html + '</div></div>';
    var scrim = sheetRoot.firstChild, sheet = scrim.firstChild;
    scrim.addEventListener('click', function (e) { if (e.target === scrim && !scrim.dataset.lock) closeSheet(); });
    if (onMount) onMount(sheet);
    var f = sheet.querySelector('[autofocus]'); if (f) setTimeout(function () { f.focus(); }, 60);
    return sheet;
  }
  function closeSheet() { sheetRoot.innerHTML = ''; }
  function popup(o) {
    return new Promise(function (res) {
      var btns = o.buttons || (o.pass ? [['Paso · bebo', 'pass'], ['¡Hecho!', 'ok']] : [['Vale', 'ok']]);
      sheetRoot.innerHTML = '<div class="scrim" style="align-items:center"><div class="pop-card" role="dialog" aria-modal="true">' +
        (o.icon ? '<div class="big-ico">' + o.icon + '</div>' : '') +
        '<span class="kind" style="--kc:' + (o.color || '#ffd23f') + '">' + esc(o.kind || '') + '</span><div class="ctext"><div>' + o.text + '</div></div>' +
        '<div class="actions ' + (btns.length === 1 ? 'one' : 'two') + '">' + btns.map(function (x, i) {
          return '<button class="btn ' + (i === btns.length - 1 ? 'ink' : '') + '" data-v="' + x[1] + '">' + esc(x[0]) + '</button>';
        }).join('') + '</div></div></div>';
      SFX.flip();
      sheetRoot.querySelectorAll('[data-v]').forEach(function (el) {
        el.addEventListener('click', function () {
          var v = el.dataset.v; closeSheet();
          if (v === 'pass' && o.who) toast(o.who.name + ' pasa y bebe ' + sipsTxt(sipsN(2)));
          SFX.tap(); res(v);
        });
      });
      var last = sheetRoot.querySelector('[data-v]:last-child'); if (last) last.focus();
    });
  }
  function confetti() {
    var box = document.createElement('div'); box.className = 'confetti';
    var cols = ['#ff3b2f', '#ffd23f', '#2b59ff', '#11c4a6', '#ff86b0', '#fffaf2'];
    for (var i = 0; i < 70; i++) {
      var p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw'; p.style.background = pick(cols);
      p.style.animationDuration = (2 + Math.random() * 2.2) + 's'; p.style.animationDelay = Math.random() * .6 + 's';
      p.style.borderRadius = Math.random() < .4 ? '50%' : '3px';
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 5200);
  }

  /* ---------- puerta +18 ---------- */
  function renderGate() {
    setBg('#ff3b2f');
    app.innerHTML = '<div class="gate"><div class="panel"><h1>+18</h1><p style="font-weight:800;font-size:18px">G-SHOT es un juego para adultos: hay alcohol y hay modos muy picantes.</p>' +
      '<p class="muted">Bebe con cabeza. Nadie tiene que hacer nada que no quiera: cualquier carta se puede pasar.</p>' +
      '<div class="btns" style="display:flex;gap:10px;margin-top:18px"><button class="btn" id="no" style="flex:1">Soy menor</button><button class="btn ink" id="yes" style="flex:1" autofocus>Tengo 18 o más</button></div></div></div>';
    app.querySelector('#yes').onclick = function () { S.adult = true; save(); SFX.unlock(); SFX.good(); renderHome(); };
    app.querySelector('#no').onclick = function () { app.querySelector('.panel').innerHTML = '<h1>Nos vemos</h1><p style="font-weight:800">Vuelve cuando cumplas 18.</p>'; };
  }

  /* ---------- HOME ---------- */
  function tile(m) {
    var heat = m.heat ? '<div class="heat">' + [1, 2, 3, 4].map(function (i) { return '<i class="' + (i <= m.heat ? 'on' : '') + '"></i>'; }).join('') + '</div>' : '';
    return '<button class="tile' + (m.wide ? ' wide' : '') + '" data-mode="' + m.id + '" style="--c:' + m.c + ';--k:' + (m.k || INK) + '">' +
      modeIcon(m.id) + '<h3>' + esc(m.name) + '</h3><p>' + esc(m.desc) + '</p>' + heat + '</button>';
  }
  function playersHTML() {
    if (!S.players.length) return '<p class="muted" style="margin:0 0 12px">Añade a la gente que juega. Toca un nombre para poner pareja y gustos.</p>';
    return '<div class="players">' + S.players.map(function (p) {
      var pa = partnerOf(p);
      return '<button class="chip" data-edit="' + p.id + '"><span class="dot" style="background:' + p.color + '"></span>' + esc(p.name) +
        (pa ? '<span class="heart" title="Pareja de ' + esc(pa.name) + '">' + icon('heart').replace('<svg', '<svg width="15" height="15"') + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  function renderHome() {
    setBg('#ff3b2f');
    var drinkSeg = [['suave', 'Suave'], ['normal', 'Normal'], ['saco', 'A saco']].map(function (d) {
      return '<button data-drink="' + d[0] + '" aria-pressed="' + (S.drink === d[0]) + '">' + d[1] + '</button>';
    }).join('');
    app.innerHTML =
      '<main class="home">' +
      '<header class="hero"><div class="hero-top"><div class="wordmark" aria-label="G-SHOT">G-SH' + glassSVG() + 'T</div>' +
      '<div class="hero-actions"><button class="icon-btn" id="snd" aria-label="Sonido">' + icon(S.sound ? 'sound' : 'mute') + '</button></div></div>' +
      '<div class="tagline">El juego de la noche: <b>' + (S.players.length || 'sin') + ' jugadores</b>, 17 modos y una Oca en 3D.</div></header>' +
      '<section class="panel" aria-label="Jugadores"><div class="panel-head"><h2>Quién juega</h2><span class="muted">' + S.players.length + ' / 16</span></div>' +
      '<div id="plist">' + playersHTML() + '</div>' +
      '<form class="add-row" id="addf"><input id="pname" placeholder="Nombre" maxlength="18" autocomplete="off" aria-label="Nombre del jugador"><button class="btn ink" aria-label="Añadir">' + icon('plus').replace('<svg', '<svg width="22" height="22"') + '</button></form>' +
      '<div class="settings-row"><span><span class="set-label">Tragos</span><span class="seg" role="group">' + drinkSeg + '</span></span></div></section>' +
      '<section class="section"><div class="section-head"><h2>Para la previa</h2></div><div class="grid">' + MODES.filter(function (m) { return m.g === 'fiesta'; }).map(tile).join('') + '</div></section>' +
      '<section class="section"><div class="section-head"><h2>Tablero</h2></div><div class="grid">' + MODES.filter(function (m) { return m.g === 'tablero'; }).map(tile).join('') + '</div></section>' +
      '<div class="hot-band"><section class="section"><div class="section-head"><h2>+18</h2><p>Cuatro niveles de picante. Solo os emparejan con quien os va y todo se puede pasar.</p></div>' +
      '<div class="grid">' + MODES.filter(function (m) { return m.g === 'hot'; }).map(tile).join('') + '</div></section></div>' +
      '<p class="foot">Bebe con cabeza y bebe agua. Palabra para parar cualquier cosa: «rojo».</p>' +
      '</main>';
    bindHome();
  }
  function glassSVG() {
    return '<svg class="glass" viewBox="0 0 40 50" aria-hidden="true"><path d="M3 3h34l-5 44H8Z" fill="#fffaf2" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/><path d="M6.2 17h27.6l-3.6 30H9.8Z" fill="#ffd23f" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/><path d="M12 22l2 18" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></svg>';
  }
  function bindHome() {
    app.querySelector('#addf').addEventListener('submit', function (e) {
      e.preventDefault(); var inp = app.querySelector('#pname');
      if (S.players.length >= 16) return toast('Máximo 16 jugadores');
      if (!inp.value.trim()) return inp.focus();
      addPlayer(inp.value); inp.value = ''; SFX.tap(); refreshPlayers(); inp.focus();
    });
    app.querySelector('#snd').onclick = function () { S.sound = !S.sound; SFX.set(S.sound); save(); this.innerHTML = icon(S.sound ? 'sound' : 'mute'); if (S.sound) SFX.good(); };
    app.querySelectorAll('[data-drink]').forEach(function (el) {
      el.onclick = function () { S.drink = el.dataset.drink; save(); app.querySelectorAll('[data-drink]').forEach(function (x) { x.setAttribute('aria-pressed', x === el); }); SFX.tap(); };
    });
    app.querySelector('#plist').addEventListener('click', function (e) { var c = e.target.closest('[data-edit]'); if (c) editPlayer(byId(c.dataset.edit)); });
    app.querySelectorAll('[data-mode]').forEach(function (el) { el.onclick = function () { SFX.unlock(); SFX.tap(); start(el.dataset.mode); }; });
  }
  function refreshPlayers() {
    var pl = app.querySelector('#plist'); if (pl) pl.innerHTML = playersHTML();
    var c = app.querySelector('.panel-head .muted'); if (c) c.textContent = S.players.length + ' / 16';
    var t = app.querySelector('.tagline b'); if (t) t.textContent = (S.players.length || 'sin') + ' jugadores';
  }
  function seg(name, opts, val) {
    return '<span class="seg" role="group">' + opts.map(function (o) { return '<button type="button" data-' + name + '="' + o[0] + '" aria-pressed="' + (val === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</span>';
  }
  function bindSeg(root, name, cb) {
    root.querySelectorAll('[data-' + name + ']').forEach(function (el) {
      el.addEventListener('click', function () {
        root.querySelectorAll('[data-' + name + ']').forEach(function (x) { x.setAttribute('aria-pressed', x === el); });
        SFX.tap(); cb(el.dataset[name]);
      });
    });
  }
  var G_OPTS = [['h', 'Chico'], ['m', 'Chica'], ['x', 'Otro / no digo']];
  var L_OPTS = [['h', 'Chicos'], ['m', 'Chicas'], ['t', 'De todo']];
  function editPlayer(p) {
    if (!p) return;
    var others = S.players.filter(function (o) { return o.id !== p.id; });
    var pa = partnerOf(p);
    openSheet('<h2>' + esc(p.name) + '</h2>' +
      '<div class="row"><label for="en">Nombre</label><input id="en" value="' + esc(p.name) + '" maxlength="18"></div>' +
      '<div class="row"><label>Color</label><div class="swatches">' + PCOLS.map(function (c) { return '<button type="button" style="background:' + c + '" data-col="' + c + '" aria-pressed="' + (p.color === c) + '" aria-label="Color"></button>'; }).join('') + '</div></div>' +
      '<div class="row"><label>Es</label>' + seg('g', G_OPTS, p.g) + '</div>' +
      '<div class="row"><label>Le van</label>' + seg('l', L_OPTS, p.likes) + '</div>' +
      '<div class="row"><label for="ep">Pareja</label><select id="ep"><option value="">Sin pareja</option>' + others.map(function (o) { return '<option value="' + o.id + '"' + (pa && pa.id === o.id ? ' selected' : '') + '>' + esc(o.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="row"><label class="toggle"><input type="checkbox" id="es"' + (p.sub ? ' checked' : '') + '> Le va que le dominen (atar, obedecer, azotes…)</label><span class="muted">Si está apagado, nunca le sale una carta así.</span></div>' +
      '<div class="btns"><button class="btn" id="del">Quitar</button><button class="btn ink" id="ok">Guardar</button></div>',
      function (sh) {
        var col = p.color, g = p.g, l = p.likes;
        bindSeg(sh, 'g', function (v) { g = v; });
        bindSeg(sh, 'l', function (v) { l = v; });
        sh.querySelectorAll('[data-col]').forEach(function (el) { el.onclick = function () { col = el.dataset.col; sh.querySelectorAll('[data-col]').forEach(function (x) { x.setAttribute('aria-pressed', x === el); }); }; });
        sh.querySelector('#ok').onclick = function () {
          var n = sh.querySelector('#en').value.trim(); if (n) p.name = n.slice(0, 18);
          p.color = col; p.g = g; p.likes = l; p.sub = sh.querySelector('#es').checked;
          setPartner(p, sh.querySelector('#ep').value || null);
          save(); closeSheet(); refreshPlayers();
        };
        sh.querySelector('#del').onclick = function () {
          setPartner(p, null); S.players = S.players.filter(function (o) { return o.id !== p.id; }); save(); closeSheet(); refreshPlayers();
        };
      });
  }

  /* ---------- hoja +18 (gustos y normas) ---------- */
  function hotSheet(list, done) {
    list = list || S.players;
    openSheet('<h2>Antes de calentar</h2>' +
      '<ul><li>Todo es opcional: «Paso» y bebes, sin explicaciones.</li><li>Palabra para parar cualquier cosa: «rojo».</li>' +
      '<li>Las cartas solo os emparejan con quien os va. Lo de mandar o dejarse solo le sale a quien lo marque.</li></ul>' +
      list.map(function (p) {
        return '<div class="row" data-pid="' + p.id + '" style="border-top:2px solid var(--ink);padding-top:12px"><label><span class="dot" style="display:inline-block;width:14px;height:14px;border-radius:50%;border:2px solid var(--ink);background:' + p.color + ';vertical-align:-2px"></span> ' + esc(p.name) + '</label>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px">' + seg('g' + p.id, G_OPTS, p.g) + seg('l' + p.id, L_OPTS, p.likes) + '</div>' +
          '<label class="toggle" style="font-size:14px"><input type="checkbox" data-sub="' + p.id + '"' + (p.sub ? ' checked' : '') + '> Le va que le dominen</label></div>';
      }).join('') +
      '<div class="row"><label class="toggle"><input type="checkbox" id="co"' + (S.couplesOnly ? ' checked' : '') + '> En XXX y Bestia, quien tenga pareja juega solo con su pareja</label></div>' +
      '<div class="btns"><button class="btn ink big" id="go">¡Vamos!</button></div>',
      function (sh) {
        list.forEach(function (p) {
          bindSeg(sh, 'g' + p.id, function (v) { p.g = v; });
          bindSeg(sh, 'l' + p.id, function (v) { p.likes = v; });
        });
        sh.querySelector('#go').onclick = function () {
          list.forEach(function (p) { p.sub = sh.querySelector('[data-sub="' + p.id + '"]').checked; });
          S.couplesOnly = sh.querySelector('#co').checked; save(); hotSeen = true; closeSheet(); done();
        };
      });
  }

  /* ---------- arranque de modos ---------- */
  function start(id) {
    var m = mode(id);
    if (S.players.length < m.min) {
      toast(m.min === 3 ? 'Este modo necesita al menos 3 jugadores' : 'Añade al menos ' + m.min + ' jugadores');
      var inp = app.querySelector('#pname'); if (inp) { inp.focus(); inp.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      return;
    }
    var run = function () { window.scrollTo(0, 0); RUN[id](m); };
    if (m.g === 'hot' && !hotSeen && id !== 'pareja') return hotSheet(null, run);
    run();
  }
  var RUN = {};

  /* pantalla de juego genérica con baraja */
  function gameShell(m, opt) {
    setBg(m.c, m.k || INK);
    app.innerHTML = '<div class="game" style="--cardback:' + (opt.back || INK) + '">' +
      '<div class="bar"><button class="icon-btn" data-a="exit" aria-label="Salir">' + icon('x') + '</button><h1>' + esc(opt.title || m.name) + '</h1>' +
      '<button class="icon-btn" data-a="help" aria-label="Cómo se juega">' + icon('help') + '</button></div>' +
      (opt.levels ? '<div class="levelbar">' + seg('lv', opt.levels, opt.level) + '</div>' : '') +
      '<div class="turn" id="turn"></div><div class="rules" id="rules"></div>' +
      '<div class="stage" id="stage"></div><div id="acts"></div><div class="hint" id="hint"></div></div>';
    app.querySelector('[data-a="exit"]').onclick = function () { cleanup(); renderHome(); };
    app.querySelector('[data-a="help"]').onclick = function () { openSheet('<h2>' + esc(m.name) + '</h2><p>' + esc(HELP[m.id] || '') + '</p><div class="btns"><button class="btn ink" onclick="document.getElementById(\'sheet-root\').innerHTML=\'\'">Entendido</button></div>'); };
    if (opt.levels) bindSeg(app, 'lv', opt.onLevel);
  }
  var cleanups = [];
  function cleanup() { cleanups.forEach(function (f) { try { f(); } catch (e) {} }); cleanups = []; closeSheet(); }
  function onKey(fn) { var h = function (e) { if (!document.querySelector('.scrim')) fn(e); }; document.addEventListener('keydown', h); cleanups.push(function () { document.removeEventListener('keydown', h); }); }
  function cardHTML(c, flipped) {
    return '<div class="card' + (flipped ? ' flipped' : '') + '"><div class="face back"><div class="pattern"></div><div class="mark">G-SHOT</div></div>' +
      '<div class="face front"><span class="kind" style="--kc:' + c.color + '">' + esc(c.label) + '</span><div class="ctext"><div>' + c.html + '</div></div>' +
      '<div class="cfoot"><span>' + esc(c.src || '') + '</span><span class="logo">G·S</span></div></div></div>';
  }
  function turnHTML(p, verb) { return '<span class="who"><i style="background:' + p.color + '"></i>' + (verb || 'Turno de') + ' ' + esc(p.name) + '</span>'; }

  /* baraja con turnos, normas, virus e historial */
  function CardGame(m, cfg) {
    var g = { hist: [], at: -1, turn: rnd(S.players.length), rules: [], drawn: 0 };
    var list = cfg.players || S.players;
    var bag = new Bag(cfg.items());
    gameShell(m, {
      title: cfg.title, back: cfg.back, levels: cfg.levels, level: cfg.level,
      onLevel: function (v) { cfg.setLevel(v); bag = new Bag(cfg.items()); toast('Nivel: ' + cfg.levels.find(function (l) { return l[0] === v; })[1]); next(); }
    });
    var stage = app.querySelector('#stage');
    stage.innerHTML = '<div class="deck" id="deck"><div class="under u2"></div><div class="under u1"></div></div>';
    var deck = stage.firstChild;
    app.querySelector('#acts').innerHTML = '<div class="actions"><button class="icon-btn" data-a="prev" aria-label="Carta anterior" style="width:56px;height:56px">' + icon('prev') + '</button>' +
      '<button class="btn pass" data-a="pass">Paso · bebo</button><button class="btn ink" data-a="next">Siguiente ' + icon('next').replace('<svg', '<svg width="20" height="20"') + '</button></div>';
    app.querySelector('#hint').textContent = 'Toca la carta o desliza para pasar';

    function show(c, dir) {
      var old = deck.querySelector('.card');
      if (old) { old.classList.add('fly'); old.style.transform = 'translateX(' + (dir < 0 ? 130 : -130) + '%) rotate(' + (dir < 0 ? 14 : -14) + 'deg) rotateY(180deg)'; setTimeout(function () { old.remove(); }, 400); }
      deck.insertAdjacentHTML('beforeend', cardHTML(c, false));
      var el = deck.lastElementChild;
      requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('flipped'); }); });
      SFX.flip();
      app.querySelector('#turn').innerHTML = turnHTML(c.A, cfg.verb);
      var pass = app.querySelector('[data-a="pass"]');
      pass.style.visibility = c.pass ? 'visible' : 'hidden';
      app.querySelector('[data-a="prev"]').disabled = g.at <= 0;
      app.querySelector('[data-a="prev"]').style.opacity = g.at <= 0 ? .4 : 1;
      renderRules();
    }
    function renderRules() {
      app.querySelector('#rules').innerHTML = g.rules.map(function (r, i) {
        return '<div class="rule"><b>' + (r.type === 'N' ? 'Norma' : 'Virus ' + Math.ceil(r.left / Math.max(1, list.length))) + '</b><span>' + r.html + '</span><button data-rm="' + i + '" aria-label="Quitar">×</button></div>';
      }).join('');
    }
    function next() {
      if (g.at < g.hist.length - 1) { g.at++; return show(g.hist[g.at], 1); }
      g.turn = (g.turn + 1) % list.length;
      if (cfg.ramp) { var nb = cfg.ramp(g.drawn); if (nb) bag = nb; }
      g.rules.forEach(function (r) { if (r.type === 'V') r.left--; });
      g.rules = g.rules.filter(function (r) { return r.type !== 'V' || r.left > 0; });
      var c = drawFor(bag, list[g.turn]);
      g.drawn++;
      if (c.type === 'N') { g.rules.unshift({ type: 'N', html: c.html }); g.rules = g.rules.filter(function (r, i) { return r.type !== 'N' || i < 3; }); }
      if (c.type === 'V') g.rules.unshift({ type: 'V', html: c.html, left: 3 * list.length });
      g.hist.push(c); if (g.hist.length > 60) g.hist.shift(); g.at = g.hist.length - 1;
      show(c, 1);
    }
    function prev() { if (g.at > 0) { g.at--; show(g.hist[g.at], -1); } }
    app.querySelector('[data-a="next"]').onclick = next;
    app.querySelector('[data-a="prev"]').onclick = prev;
    app.querySelector('[data-a="pass"]').onclick = function () { var c = g.hist[g.at]; toast(c.A.name + ' pasa y bebe ' + sipsTxt(sipsN(2))); SFX.bad(); next(); };
    app.querySelector('#rules').addEventListener('click', function (e) { var r = e.target.closest('[data-rm]'); if (r) { g.rules.splice(+r.dataset.rm, 1); renderRules(); } });
    var sx = null, sy = 0;
    deck.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
    deck.addEventListener('pointerup', function (e) {
      if (sx == null) return; var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) next(); else prev(); }
      else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) next();
    });
    onKey(function (e) { if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); } if (e.key === 'ArrowLeft') prev(); if (e.key === 'Escape') { cleanup(); renderHome(); } });
    next();
    return g;
  }

  RUN.previa = function (m) { CardGame(m, { items: function () { return itemsOf(['previa']); }, back: '#ff3b2f' }); };
  RUN.salseo = function (m) { CardGame(m, { items: function () { return itemsOf(['salseo']); }, back: '#0b8f7a' }); };
  RUN.yonunca = function (m) {
    var lv = 'normal';
    CardGame(m, {
      verb: 'Lee', back: '#140e0c', levels: [['normal', 'Normal'], ['mix', 'Las dos'], ['picante', '+18']], level: lv,
      setLevel: function (v) { lv = v; },
      items: function () { return itemsOf(lv === 'normal' ? ['yonunca'] : lv === 'picante' ? ['yonunca18'] : ['yonunca', 'yonunca18']); }
    });
  };
  ['sutil', 'guarreo', 'xxx', 'bestia'].forEach(function (id) {
    RUN[id] = function (m) {
      var backs = { sutil: '#e3135f', guarreo: '#7d0a2c', xxx: '#e3135f', bestia: '#ff1f3d' };
      CardGame(m, { items: function () { return itemsOf([id]); }, back: backs[id] });
    };
  });

  /* MEZCLA */
  var MIX_LIST = [['previa', 'La Previa'], ['yonunca', 'Yo nunca'], ['salseo', 'Salseo'], ['verdades', 'Verdades'], ['retos', 'Retos'], ['probable', 'Más probable'],
    ['yonunca18', 'Yo nunca +18'], ['verdades18', 'Verdades picantes'], ['retos18', 'Retos picantes'], ['probable18', 'Más probable +18'],
    ['sutil', 'Sutil'], ['guarreo', 'Guarreo'], ['xxx', 'XXX'], ['bestia', 'Bestia']];
  RUN.mezcla = function (m) {
    var sel = S.mix.slice();
    openSheet('<h2>Mezcla a tu rollo</h2><p>Marca los mazos que entran en la baraja.</p>' +
      '<div class="pgrid" id="mixg">' + MIX_LIST.map(function (x) {
        var hot = SOURCES[x[0]].heat > 0;
        return '<button type="button" class="pbtn" data-mx="' + x[0] + '" aria-pressed="' + (sel.indexOf(x[0]) > -1) + '"><i style="background:' + (hot ? ['#ffd23f', '#ffc2d6', '#e3135f', '#7d0a2c', '#ff1f3d'][SOURCES[x[0]].heat] : '#fffaf2') + '"></i>' + x[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="row"><label class="toggle"><input type="checkbox" id="ramp"' + (S.mixRamp ? ' checked' : '') + '> Que suba de tono sola</label><span class="muted">Empieza por lo más suave que hayas marcado y cada 8 cartas entra el siguiente nivel.</span></div>' +
      '<div class="btns"><button class="btn ink big" id="go">Barajar y jugar</button></div>',
      function (sh) {
        sh.querySelectorAll('[data-mx]').forEach(function (el) {
          el.onclick = function () {
            var id = el.dataset.mx, i = sel.indexOf(id);
            if (i > -1) sel.splice(i, 1); else sel.push(id);
            el.setAttribute('aria-pressed', i < 0); SFX.tap();
          };
        });
        sh.querySelector('#go').onclick = function () {
          if (!sel.length) return toast('Marca al menos un mazo');
          S.mix = sel; S.mixRamp = sh.querySelector('#ramp').checked; save(); closeSheet();
          var hot = sel.some(function (id) { return SOURCES[id].heat > 0; });
          var go = function () { playMix(m); };
          if (hot && !hotSeen) hotSheet(null, go); else go();
        };
      });
  };
  function playMix(m) {
    var heats = S.mix.map(function (id) { return SOURCES[id].heat; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
    var level = 0, cur = S.mixRamp ? heats[0] : 99;
    CardGame(m, {
      back: '#2b59ff',
      items: function () { return itemsOf(S.mix, cur); },
      ramp: S.mixRamp ? function (drawn) {
        var want = Math.min(heats.length - 1, Math.floor(drawn / 8));
        if (want !== level) { level = want; cur = heats[want]; toast('Sube el tono: entra nivel ' + (['suave', 'sutil', 'picante', 'XXX', 'Bestia'][cur] || '')); return new Bag(itemsOf(S.mix, cur)); }
        return null;
      } : null
    });
  }

  /* PAREJA */
  RUN.pareja = function (m) {
    var a = S.players.find(function (p) { return partnerOf(p); }) || S.players[0];
    var bb = partnerOf(a) || S.players.find(function (p) { return p !== a; });
    var opts = function (selId) { return S.players.map(function (p) { return '<option value="' + p.id + '"' + (p.id === selId ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join(''); };
    openSheet('<h2>Pareja</h2><p>Solo vosotros dos. Nada de cosas de grupo.</p>' +
      '<div class="row"><label for="pa">Uno</label><select id="pa">' + opts(a.id) + '</select></div>' +
      '<div class="row"><label for="pb">Otro</label><select id="pb">' + opts(bb.id) + '</select></div>' +
      '<div class="row"><label>Nivel</label>' + seg('pl', [['sube', 'Subiendo'], ['romantico', 'Romántico'], ['picante', 'Picante'], ['fuego', 'Fuego']], 'sube') + '</div>' +
      '<div class="row" id="subrow"></div>' +
      '<div class="btns"><button class="btn ink big" id="go">Empezar</button></div>',
      function (sh) {
        var lv = 'sube';
        bindSeg(sh, 'pl', function (v) { lv = v; });
        function subs() {
          var A = byId(sh.querySelector('#pa').value), B = byId(sh.querySelector('#pb').value);
          sh.querySelector('#subrow').innerHTML = [A, B].filter(function (p, i, arr) { return p && arr.indexOf(p) === i; }).map(function (p) {
            return '<label class="toggle" style="font-size:14px"><input type="checkbox" data-sub="' + p.id + '"' + (p.sub ? ' checked' : '') + '> A ' + esc(p.name) + ' le va que le dominen</label>';
          }).join('');
        }
        sh.querySelector('#pa').onchange = subs; sh.querySelector('#pb').onchange = subs; subs();
        sh.querySelector('#go').onclick = function () {
          var A = byId(sh.querySelector('#pa').value), B = byId(sh.querySelector('#pb').value);
          if (!A || !B || A === B) return toast('Elige a dos personas distintas');
          sh.querySelectorAll('[data-sub]').forEach(function (el) { byId(el.dataset.sub).sub = el.checked; });
          save(); closeSheet(); playPareja(m, [A, B], lv);
        };
      });
  };
  var pairNow = null;
  function playPareja(m, two, lv) {
    var tiers = ['romantico', 'picante', 'fuego'], tier = lv === 'sube' ? 0 : tiers.indexOf(lv);
    var mk = function (t) { return GS.pareja[tiers[t]].map(function (raw) { return { raw: raw, src: ['Romántico', 'Picante', 'Fuego'][t], couple: '__pair' }; }); };
    pairNow = two; cleanups.push(function () { pairNow = null; });
    CardGame(m, {
      title: two[0].name + ' y ' + two[1].name, back: '#e3135f', players: two,
      items: function () { return mk(tier); },
      ramp: lv === 'sube' ? function (drawn) {
        var want = Math.min(2, Math.floor(drawn / 12));
        if (want !== tier) { tier = want; toast(tier === 1 ? 'Sube a picante' : 'Nivel fuego'); return new Bag(mk(tier)); }
        return null;
      } : null
    });
  }

  /* VERDAD O RETO */
  function vorPools(lv) {
    if (lv === 'suave') return { v: itemsOf(['verdades']), r: itemsOf(['retos']) };
    if (lv === 'picante') return { v: itemsOf(['verdades18']), r: itemsOf(['retos18']) };
    var v = itemsOf(['verdades18']), r = [];
    ['guarreo', 'xxx'].forEach(function (id) {
      itemsOf([id]).forEach(function (it) { var t = parse(it.raw).type; if (t === 'Q') v.push(it); else if (t === 'R') r.push(it); });
    });
    return { v: v, r: r };
  }
  RUN.verdad = function (m) {
    var lv = 'suave', pools = vorPools(lv), bags = { v: new Bag(pools.v), r: new Bag(pools.r) }, turn = rnd(S.players.length);
    gameShell(m, {
      levels: [['suave', 'Suave'], ['picante', 'Picante'], ['18', '+18']], level: lv, back: '#ff3b2f',
      onLevel: function (v) {
        var go = function () { lv = v; pools = vorPools(lv); bags = { v: new Bag(pools.v), r: new Bag(pools.r) }; choose(); };
        if (v !== 'suave' && !hotSeen) hotSheet(null, go); else go();
      }
    });
    var stage = app.querySelector('#stage'), acts = app.querySelector('#acts');
    function choose() {
      var A = S.players[turn];
      app.querySelector('#turn').innerHTML = turnHTML(A);
      stage.innerHTML = '<div class="choice"><button style="background:#fffaf2" data-c="v">' + modeIcon('salseo') + 'Verdad</button><button style="background:#ffd23f" data-c="r">' + modeIcon('previa') + 'Reto</button></div>';
      acts.innerHTML = ''; app.querySelector('#hint').textContent = 'Elige antes de ver la carta';
      stage.querySelectorAll('[data-c]').forEach(function (el) { el.onclick = function () { reveal(el.dataset.c); }; });
    }
    function reveal(k) {
      var A = S.players[turn], c = drawFor(bags[k], A);
      c.label = k === 'v' ? 'Verdad' : 'Reto'; c.color = k === 'v' ? '#9fd3ff' : '#ff6b5e'; c.src = ['Suave', 'Picante', '+18'][['suave', 'picante', '18'].indexOf(lv)];
      stage.innerHTML = '<div class="deck"><div class="under u2"></div><div class="under u1"></div>' + cardHTML(c, false) + '</div>';
      var el = stage.querySelector('.card'); requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('flipped'); }); }); SFX.flip();
      acts.innerHTML = '<div class="actions two"><button class="btn" data-a="pass">Paso · bebo</button><button class="btn ink" data-a="next">Siguiente</button></div>';
      app.querySelector('#hint').textContent = '';
      acts.querySelector('[data-a="pass"]').onclick = function () { toast(A.name + ' pasa y bebe ' + sipsTxt(sipsN(2))); SFX.bad(); nextP(); };
      acts.querySelector('[data-a="next"]').onclick = nextP;
    }
    function nextP() { turn = (turn + 1) % S.players.length; choose(); }
    onKey(function (e) { if (e.key === 'Escape') { cleanup(); renderHome(); } });
    choose();
  };

  /* MÁS PROBABLE */
  RUN.probable = function (m) {
    var lv = 'normal', bag;
    function mkBag() { bag = new Bag(lv === 'normal' ? GS.masProbable : lv === '18' ? GS.masProbablePicante : GS.masProbable.concat(GS.masProbablePicante)); }
    mkBag();
    gameShell(m, { levels: [['normal', 'Normal'], ['mix', 'Las dos'], ['18', '+18']], level: lv, onLevel: function (v) { lv = v; mkBag(); ask(); } });
    var stage = app.querySelector('#stage'), acts = app.querySelector('#acts');
    app.querySelector('#turn').innerHTML = '';
    function ask() {
      var q = bag.draw();
      stage.innerHTML = '<div class="vote"><div class="q result-pop">' + esc(q) + '</div></div>';
      acts.innerHTML = '<div class="actions one"><button class="btn ink big" data-a="go">¡A la de tres!</button></div>';
      app.querySelector('#hint').textContent = 'Todos señaláis a la vez';
      acts.querySelector('[data-a="go"]').onclick = function () { count(q); };
      SFX.flip();
    }
    async function count(q) {
      acts.innerHTML = '';
      for (var n = 3; n > 0; n--) { stage.innerHTML = '<div class="vote"><div class="count">' + n + '</div></div>'; SFX.tick(n === 1); await wait(650); }
      stage.innerHTML = '<div class="vote"><div class="count" style="font-size:64px">¡Señalad!</div></div>'; SFX.alarm(); await wait(900);
      stage.innerHTML = '<div class="vote"><div class="q" style="font-size:18px">' + esc(q) + '</div><p style="font-weight:900;margin:0;color:var(--title)">¿Quién se ha llevado más dedos? Si hay empate, marca a todos.</p><div class="pgrid">' +
        S.players.map(function (p) { return '<button class="pbtn" data-p="' + p.id + '" aria-pressed="false"><i style="background:' + p.color + '"></i>' + esc(p.name) + '</button>'; }).join('') + '</div></div>';
      acts.innerHTML = '<div class="actions one"><button class="btn ink" data-a="ok">Que beban</button></div>';
      stage.querySelectorAll('[data-p]').forEach(function (el) { el.onclick = function () { el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true'); SFX.tap(); }; });
      acts.querySelector('[data-a="ok"]').onclick = function () {
        var who = Array.prototype.filter.call(stage.querySelectorAll('[data-p]'), function (el) { return el.getAttribute('aria-pressed') === 'true'; }).map(function (el) { return byId(el.dataset.p).name; });
        if (who.length) toast(who.join(', ') + ' bebe' + (who.length > 1 ? 'n ' : ' ') + sipsTxt(sipsN(1)));
        ask();
      };
    }
    onKey(function (e) { if (e.key === 'Escape') { cleanup(); renderHome(); } });
    ask();
  };

  /* BOMBA */
  RUN.bomba = function (m) {
    gameShell(m, {});
    var stage = app.querySelector('#stage'), acts = app.querySelector('#acts'), bag = new Bag(GS.bomba), timer = null, topic = bag.draw();
    app.querySelector('#turn').innerHTML = '';
    cleanups.push(function () { clearTimeout(timer); });
    function bombSVG(lit) {
      return '<svg class="bomb' + (lit ? ' tick' : '') + '" viewBox="0 0 200 200"><circle cx="92" cy="118" r="66" fill="#3a2f2b" stroke="' + '#fffaf2' + '" stroke-width="7"/>' +
        '<rect x="112" y="40" width="34" height="30" rx="6" transform="rotate(35 129 55)" fill="#5a4c46" stroke="#fffaf2" stroke-width="7"/>' +
        '<path d="M140 42c14-16 30-12 34 2" fill="none" stroke="#fffaf2" stroke-width="7" stroke-linecap="round"/>' +
        (lit ? '<g class="spark" style="transform-origin:176px 40px"><path d="M176 22v36M158 40h36M164 28l24 24M188 28l-24 24" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/></g>' : '') +
        '<path d="M58 96c6-14 18-22 30-24" fill="none" stroke="#fffaf2" stroke-width="8" stroke-linecap="round" opacity=".6"/></svg>';
    }
    function idle() {
      stage.innerHTML = '<div class="bomb-wrap">' + bombSVG(false) + '<div class="topic"><small>Tema</small>' + esc(topic) + '</div></div>';
      acts.innerHTML = '<div class="actions two"><button class="btn" data-a="other">Otro tema</button><button class="btn sun big" data-a="go">Encender mecha</button></div>';
      app.querySelector('#hint').textContent = 'Di algo del tema y pasa el móvil';
      acts.querySelector('[data-a="other"]').onclick = function () { topic = bag.draw(); idle(); SFX.tap(); };
      acts.querySelector('[data-a="go"]').onclick = lit;
    }
    function lit() {
      var total = 22000 + rnd(30000), t0 = Date.now();
      stage.innerHTML = '<div class="bomb-wrap">' + bombSVG(true) + '<div class="topic"><small>Tema</small>' + esc(topic) + '</div></div>';
      acts.innerHTML = '<div class="actions one"><button class="btn big" disabled>¡Di algo y pásalo!</button></div>';
      var bomb = stage.querySelector('.bomb');
      (function loop() {
        var el = Date.now() - t0, k = el / total;
        if (k >= 1) return boom();
        var period = Math.max(140, 900 - k * 780);
        bomb.style.setProperty('--t', period * 2 + 'ms');
        SFX.tick(k > .75);
        timer = setTimeout(loop, period);
      })();
    }
    function boom() {
      SFX.boom();
      var ov = document.createElement('div'); ov.className = 'boom'; ov.innerHTML = '<div style="text-align:center"><h2>¡BUM!</h2><p style="font-weight:900;font-size:22px;margin:10px 20px">Quien tenga el móvil bebe ' + sipsTxt(sipsN(2)) + '.</p><button class="btn ink big" style="margin-top:18px">Otra ronda</button></div>';
      document.body.appendChild(ov); app.classList.add('shake'); setTimeout(function () { app.classList.remove('shake'); }, 600);
      ov.querySelector('button').onclick = function () { ov.remove(); topic = bag.draw(); idle(); };
      cleanups.push(function () { ov.remove(); });
    }
    idle();
  };

  /* IMPOSTOR */
  RUN.impostor = function (m) {
    var cats = GS.impostor;
    openSheet('<h2>El Impostor</h2>' +
      '<div class="row"><label>Categoría</label><select id="ic"><option value="-1">Aleatoria</option>' + cats.map(function (c, i) { return '<option value="' + i + '">' + esc(c[0]) + '</option>'; }).join('') + '</select></div>' +
      '<div class="row"><label>Impostores</label>' + seg('in', [['1', 'Uno'], ['2', 'Dos']], '1') + '</div>' +
      '<div class="row"><label class="toggle"><input type="checkbox" id="ih" checked> El impostor ve la categoría como pista</label></div>' +
      '<div class="btns"><button class="btn ink big" id="go">Repartir</button></div>',
      function (sh) {
        var n = 1; bindSeg(sh, 'in', function (v) { n = +v; });
        sh.querySelector('#go').onclick = function () {
          if (n === 2 && S.players.length < 5) return toast('Con dos impostores hacen falta 5 jugadores');
          var ci = +sh.querySelector('#ic').value; if (ci < 0) ci = rnd(cats.length);
          var hint = sh.querySelector('#ih').checked; closeSheet();
          playImpostor(m, cats[ci][0], pick(cats[ci][1]), n, hint);
        };
      });
  };
  function playImpostor(m, cat, word, n, hint) {
    gameShell(m, { back: '#140e0c' });
    var order = shuffle(S.players), imps = shuffle(S.players).slice(0, n).map(function (p) { return p.id; }), i = 0;
    var stage = app.querySelector('#stage'), acts = app.querySelector('#acts'), timer = null;
    cleanups.push(function () { clearInterval(timer); });
    function hand() {
      if (i >= order.length) return talk();
      var p = order[i];
      app.querySelector('#turn').innerHTML = turnHTML(p, 'Pásale el móvil a');
      stage.innerHTML = '<div class="secret">' + modeIcon('impostor') + '<div class="word" style="font-size:30px">Solo ' + esc(p.name) + '</div><p style="font-weight:800;margin:0">Toca para ver tu palabra</p></div>';
      acts.innerHTML = ''; app.querySelector('#hint').textContent = (i + 1) + ' de ' + order.length;
      stage.querySelector('.secret').onclick = function () {
        var imp = imps.indexOf(p.id) > -1;
        this.classList.add('open'); SFX.flip();
        this.innerHTML = imp ? '<div class="word imp">IMPOSTOR</div><p style="font-weight:800;margin:0">' + (hint ? 'Categoría: ' + esc(cat) + '. ' : '') + 'Disimula.</p>'
          : '<p style="font-weight:800;margin:0">' + esc(cat) + '</p><div class="word">' + esc(word) + '</div>';
        acts.innerHTML = '<div class="actions one"><button class="btn ink big">Ocultar y pasar</button></div>';
        acts.querySelector('button').onclick = function () { i++; hand(); };
        this.onclick = null;
      };
    }
    function talk() {
      var first = pick(S.players), left = 120;
      app.querySelector('#turn').innerHTML = turnHTML(first, 'Empieza');
      stage.innerHTML = '<div class="center-col"><div class="timer" id="tm">2:00</div><div class="topic">Por turnos, cada uno dice una pista de una palabra. Sin decirla.</div></div>';
      acts.innerHTML = '<div class="actions one"><button class="btn ink big">Votar ya</button></div>';
      app.querySelector('#hint').textContent = '';
      timer = setInterval(function () {
        left--; var t = app.querySelector('#tm'); if (!t) return clearInterval(timer);
        t.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
        if (left <= 10 && left > 0) SFX.tick(true);
        if (left <= 0) { clearInterval(timer); SFX.alarm(); vote(); }
      }, 1000);
      acts.querySelector('button').onclick = function () { clearInterval(timer); vote(); };
    }
    function vote() {
      app.querySelector('#turn').innerHTML = '';
      stage.innerHTML = '<div class="vote"><div class="q">¿Quién es ' + (n > 1 ? 'impostor? Marca a dos.' : 'el impostor?') + '</div><div class="pgrid">' +
        S.players.map(function (p) { return '<button class="pbtn" data-p="' + p.id + '" aria-pressed="false"><i style="background:' + p.color + '"></i>' + esc(p.name) + '</button>'; }).join('') + '</div></div>';
      acts.innerHTML = '<div class="actions one"><button class="btn ink big">Desvelar</button></div>';
      stage.querySelectorAll('[data-p]').forEach(function (el) { el.onclick = function () { el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true'); SFX.tap(); }; });
      acts.querySelector('button').onclick = function () {
        var chosen = Array.prototype.filter.call(stage.querySelectorAll('[data-p]'), function (el) { return el.getAttribute('aria-pressed') === 'true'; }).map(function (el) { return el.dataset.p; });
        var hit = imps.every(function (id) { return chosen.indexOf(id) > -1; }) && chosen.length === imps.length;
        var names = imps.map(function (id) { return byId(id).name; }).join(' y ');
        if (hit) { SFX.win(); confetti(); } else SFX.bad();
        stage.innerHTML = '<div class="secret open"><p style="font-weight:800;margin:0">La palabra era</p><div class="word">' + esc(word) + '</div><p style="font-weight:900;font-size:20px;margin:0">' +
          (hit ? '¡Pillado! ' + esc(names) + ' bebe ' + sipsTxt(sipsN(2)) + '.' : 'Era ' + esc(names) + '. Todos los demás beben ' + sipsTxt(sipsN(1)) + '.') + '</p></div>';
        acts.innerHTML = '<div class="actions two"><button class="btn" data-a="home">Salir</button><button class="btn ink" data-a="again">Otra ronda</button></div>';
        acts.querySelector('[data-a="home"]').onclick = function () { cleanup(); renderHome(); };
        acts.querySelector('[data-a="again"]').onclick = function () { cleanup(); RUN.impostor(m); };
      };
    }
    hand();
  }

  /* BOTELLA 3D */
  RUN.botella = function (m) {
    var lv = 'suave', rot = 0, spinning = false, pools = vorPools(lv), bags = { v: new Bag(pools.v), r: new Bag(pools.r) };
    gameShell(m, {
      levels: [['suave', 'Suave'], ['picante', 'Picante'], ['18', '+18']], level: lv,
      onLevel: function (v) { var go = function () { lv = v; pools = vorPools(lv); bags = { v: new Bag(pools.v), r: new Bag(pools.r) }; }; if (v !== 'suave' && !hotSeen) hotSheet(null, go); else go(); }
    });
    var stage = app.querySelector('#stage'), acts = app.querySelector('#acts'), n = S.players.length;
    app.querySelector('#turn').innerHTML = '';
    stage.innerHTML = '<div class="table3d"><div class="table-top">' + S.players.map(function (p, k) {
      var a = (-90 + k * 360 / n) * Math.PI / 180;
      return '<div class="seat" data-k="' + k + '" style="left:' + (50 + Math.cos(a) * 41) + '%;top:' + (50 + Math.sin(a) * 41) + '%"><span style="border-color:' + INK + ';box-shadow:2px 2px 0 ' + p.color + ',4px 4px 0 ' + INK + '">' + esc(p.name) + '</span></div>';
    }).join('') +
      '<div class="bottle" id="btl"><svg viewBox="0 0 200 52"><defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ee0a2"/><stop offset=".45" stop-color="#2f9e5b"/><stop offset="1" stop-color="#14532f"/></linearGradient></defs>' +
      '<path d="M8 8h104c14 0 22 8 34 10h34c4 0 6 3 6 8s-2 8-6 8h-34c-12 2-20 10-34 10H8c-4 0-6-3-6-7V15c0-4 2-7 6-7Z" fill="url(#gl)" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<rect x="180" y="16" width="14" height="20" rx="3" fill="#ffd23f" stroke="' + INK + '" stroke-width="3.5"/><rect x="26" y="12" width="56" height="28" rx="4" fill="#fffaf2" stroke="' + INK + '" stroke-width="3"/>' +
      '<text x="54" y="31" text-anchor="middle" font-family="Bowlby One,Arial Black" font-size="13" fill="' + INK + '">G-SHOT</text><path d="M12 14h90" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg></div></div></div>';
    acts.innerHTML = '<div class="actions one"><button class="btn sun big" data-a="spin">Girar la botella</button></div>';
    app.querySelector('#hint').textContent = 'O toca la mesa';
    var btl = stage.querySelector('#btl');
    btl.style.transform = 'rotate(' + rot + 'deg)';
    async function spin() {
      if (spinning) return; spinning = true;
      stage.querySelectorAll('.seat').forEach(function (s) { s.classList.remove('win'); });
      var k = rnd(n), target = -90 + k * 360 / n + (Math.random() - .5) * (300 / n) * .5;
      var curMod = ((rot % 360) + 360) % 360, delta = ((target - curMod) % 360 + 360) % 360;
      rot += 360 * (4 + rnd(3)) + delta;
      btl.style.transform = 'rotate(' + rot + 'deg)'; SFX.spin();
      await wait(4300);
      var seat = stage.querySelector('.seat[data-k="' + k + '"]'); seat.classList.add('win'); SFX.good();
      var A = S.players[k];
      var c = await popup({ kind: 'Le toca a ' + A.name, color: A.color, text: b(A) + ', ¿verdad o reto?', buttons: [['Verdad', 'v'], ['Reto', 'r']] });
      var card = drawFor(bags[c], A);
      await popup({ kind: c === 'v' ? 'Verdad' : 'Reto', color: c === 'v' ? '#9fd3ff' : '#ff6b5e', text: card.html, pass: true, who: A });
      spinning = false;
    }
    acts.querySelector('[data-a="spin"]').onclick = spin;
    stage.querySelector('.table-top').onclick = spin;
    onKey(function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); spin(); } if (e.key === 'Escape') { cleanup(); renderHome(); } });
  };

  /* DADOS LOCOS */
  RUN.dados = function (m) {
    gameShell(m, {});
    setBg('#2b59ff', '#fffaf2');
    var stage = app.querySelector('#stage'), acts = app.querySelector('#acts'), turn = rnd(S.players.length), tres = null, busy = false;
    stage.innerHTML = '<div class="center-col" style="gap:34px"><div class="dice-row" id="dr"></div><div class="dice-result" id="res"><span>Toca los dados o el botón para tirar</span></div></div>';
    var d1 = GSDice.create({ size: 104 }), d2 = GSDice.create({ size: 104, color: '#ff3b2f', dark: '#c4231a', pip: '#fffaf2' });
    stage.querySelector('#dr').append(d1.el, d2.el); d1.show(4); d2.show(1);
    acts.innerHTML = '<div class="actions one"><button class="btn sun big" data-a="roll">Tirar los dados</button></div>';
    function who() { app.querySelector('#turn').innerHTML = turnHTML(S.players[turn], 'Tira') + (tres ? ' <span class="who" style="margin-left:6px"><i style="background:' + tres.color + '"></i>Tres: ' + esc(tres.name) + '</span>' : ''); }
    async function roll() {
      if (busy) return; busy = true;
      var A = S.players[turn], nx = S.players[(turn + 1) % S.players.length], pv = S.players[(turn - 1 + S.players.length) % S.players.length];
      var r = await Promise.all([d1.roll(), d2.roll()]); var a = r[0] + 1, c = r[1] + 1, sum = a + c, dbl = a === c;
      var txt;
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
      var res = stage.querySelector('#res'); res.innerHTML = '<div class="result-pop"><small>' + a + ' + ' + c + ' = ' + sum + '</small>' + txt + '</div>';
      if (!dbl) turn = (turn + 1) % S.players.length;
      who(); busy = false;
    }
    acts.querySelector('[data-a="roll"]').onclick = roll;
    stage.querySelector('#dr').onclick = roll;
    onKey(function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); roll(); } if (e.key === 'Escape') { cleanup(); renderHome(); } });
    who();
  };

  /* DADO PICANTE */
  RUN.dadopicante = function (m) {
    var lv = 'guarreo', turn = rnd(S.players.length), busy = false, timer = null;
    gameShell(m, { levels: [['sutil', 'Sutil'], ['guarreo', 'Guarreo'], ['xxx', 'XXX'], ['bestia', 'Bestia']], level: lv, onLevel: function (v) { lv = v; build(); } });
    var stage = app.querySelector('#stage'), acts = app.querySelector('#acts'), dice = [];
    cleanups.push(function () { clearInterval(timer); });
    var COL = { sutil: ['#ffc2d6', '#ffa3c2'], guarreo: ['#e3135f', '#a80c45'], xxx: ['#7d0a2c', '#560518'], bestia: ['#1a0d0e', '#000'] };
    function build() {
      setBg(lv === 'bestia' ? '#ff1f3d' : '#fffaf2', INK);
      var f = GS.dadoPicante[lv], n = f[2] ? 3 : 2;
      stage.innerHTML = '<div class="center-col" style="gap:30px"><div class="dice-row" id="dr"></div><div class="dice-result" id="res"><span>Tira los dados</span></div></div>';
      dice = [];
      for (var i = 0; i < n; i++) {
        var light = i === 1;
        var d = GSDice.create({ faces: f[i], size: n === 3 ? 92 : 108, color: light ? '#fffaf2' : COL[lv][0], dark: light ? '#e7dcc9' : COL[lv][1], pip: light ? INK : '#fffaf2' });
        d.show(rnd(6)); dice.push(d); stage.querySelector('#dr').appendChild(d.el);
      }
      acts.innerHTML = '<div class="actions one"><button class="btn ink big" data-a="roll">Tirar</button></div>';
      acts.querySelector('[data-a="roll"]').onclick = roll; stage.querySelector('#dr').onclick = roll;
      who();
    }
    function who() { app.querySelector('#turn').innerHTML = turnHTML(S.players[turn], 'Tira'); }
    async function roll() {
      if (busy) return; busy = true; clearInterval(timer);
      var A = S.players[turn], strict = lv === 'xxx' || lv === 'bestia';
      var cand = candidates(A, { hot: true, strict: strict }, false);
      if (!cand.length) { toast('No hay nadie compatible con ' + A.name + '. Pasa turno.'); turn = (turn + 1) % S.players.length; who(); busy = false; return; }
      var pa = partnerOf(A), B = pa && cand.indexOf(pa) > -1 ? pa : pick(cand);
      var f = GS.dadoPicante[lv], r = await Promise.all(dice.map(function (d) { return d.roll(); }));
      var secs = { sutil: [10, 15, 20], guarreo: [15, 20, 30], xxx: [30, 45, 60], bestia: [45, 60, 90] }[lv][rnd(3)];
      var act = esc(f[0][r[0]].toLowerCase()), zone = f[1][r[1]];
      var what = /^donde/.test(zone) ? act + ' a ' + b(B) + ' ' + esc(zone) : act + ' ' + esc(zone) + ' de ' + b(B);
      var txt = b(A) + ': ' + what + (f[2] ? ', ' + esc(f[2][r[2]]) : '') + ', durante <span class="sips">' + secs + ' s</span>.';
      stage.querySelector('#res').innerHTML = '<div class="result-pop">' + txt + '</div>';
      acts.innerHTML = '<div class="actions"><button class="btn" data-a="pass">Paso · bebo</button><button class="btn sun" data-a="t">Cronómetro</button><button class="btn ink" data-a="n">Siguiente</button></div>';
      acts.querySelector('[data-a="pass"]').onclick = function () { toast(A.name + ' pasa y bebe ' + sipsTxt(sipsN(2))); nextT(); };
      acts.querySelector('[data-a="n"]').onclick = nextT;
      acts.querySelector('[data-a="t"]').onclick = function () {
        var left = secs, btn = this; clearInterval(timer); btn.textContent = left + ' s';
        timer = setInterval(function () { left--; btn.textContent = left > 0 ? left + ' s' : '¡Tiempo!'; if (left <= 3 && left > 0) SFX.tick(true); if (left <= 0) { clearInterval(timer); SFX.alarm(); } }, 1000);
      };
      busy = false;
    }
    function nextT() { clearInterval(timer); turn = (turn + 1) % S.players.length; build(); }
    onKey(function (e) { if (e.key === 'Escape') { cleanup(); renderHome(); } });
    build();
  };

  /* OCA */
  RUN.oca = function (m) {
    openSheet('<h2>La Oca 3D</h2><p>El tablero se reparte de nuevo en cada ronda y el tono sube según avanza la partida.</p>' +
      '<div class="row"><label>Nivel de los retos</label>' + seg('ol', [['fiesta', 'Fiesta'], ['picante', 'Picante'], ['xxx', 'XXX']], 'fiesta') + '</div>' +
      '<div class="row"><label>Juegan</label><div class="pgrid" id="og">' + S.players.map(function (p, i) { return '<button type="button" class="pbtn" data-p="' + p.id + '" aria-pressed="' + (i < 8) + '"><i style="background:' + p.color + '"></i>' + esc(p.name) + '</button>'; }).join('') + '</div><span class="muted">Hasta 8 fichas.</span></div>' +
      '<div class="btns"><button class="btn ink big" id="go">Al tablero</button></div>',
      function (sh) {
        var lv = 'fiesta'; bindSeg(sh, 'ol', function (v) { lv = v; });
        sh.querySelectorAll('[data-p]').forEach(function (el) { el.onclick = function () { el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true'); SFX.tap(); }; });
        sh.querySelector('#go').onclick = function () {
          var ps = Array.prototype.filter.call(sh.querySelectorAll('[data-p]'), function (el) { return el.getAttribute('aria-pressed') === 'true'; }).map(function (el) { return byId(el.dataset.p); });
          if (ps.length < 2) return toast('Hacen falta al menos 2 fichas');
          if (ps.length > 8) return toast('Máximo 8 fichas');
          closeSheet();
          var go = function () { playOca(m, ps, lv); };
          if (lv !== 'fiesta' && !hotSeen) hotSheet(ps, go); else go();
        };
      });
  };
  function playOca(m, ps, lv) {
    setBg('#2b59ff', '#fffaf2');
    var TIERS = { fiesta: [['previa'], ['previa', 'retos'], ['previa', 'retos', 'salseo']], picante: [['sutil', 'retos'], ['sutil', 'guarreo'], ['guarreo', 'retos18']], xxx: [['guarreo'], ['guarreo', 'xxx'], ['xxx']] };
    var noRules = function (it) { return 'NV'.indexOf(parse(it.raw).type) < 0; };
    var bags = TIERS[lv].map(function (ids) { return new Bag(itemsOf(ids).filter(noRules)); });
    var duelBag = new Bag(itemsOf(['previa']).filter(function (it) { return parse(it.raw).type === 'D'; }));
    var pairIds = lv === 'fiesta' ? null : (lv === 'picante' ? ['guarreo'] : ['xxx']);
    var pairBag = pairIds ? new Bag(itemsOf(pairIds).filter(function (it) { return /\{[BP]\}/.test(it.raw) && 'TNVQ'.indexOf(parse(it.raw).type) < 0; })) : null;
    GSOca.mount(app, {
      players: ps, level: lv,
      api: {
        icon: icon, esc: esc, b: b, sips: sips, toast: toast, popup: popup, confetti: confetti,
        card: function (tier, p) { var c = drawFor(bags[Math.min(tier, bags.length - 1)], p); c.src = ''; return c; },
        duel: function (p) { return drawFor(duelBag, p); },
        pair: function (p) { if (!pairBag) return null; for (var i = 0; i < 60; i++) { var c = fill(pairBag.draw(), p); if (c) return c; } return null; },
        hasMatch: function (p) { return lv !== 'fiesta' && candidates(p, { hot: true, strict: lv === 'xxx' }, false).some(function (o) { return ps.indexOf(o) > -1; }); }
      },
      onExit: function () { cleanup(); renderHome(); }
    });
    onKey(function () {});
  }

  /* ---------- arranque ---------- */
  function boot() {
    if (!S.adult) renderGate(); else renderHome();
    if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window.self) {
      try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {}
    }
  }
  document.addEventListener('pointerdown', function () { SFX.unlock(); }, { once: true });
  boot();
})();
