/* G-SHOT · El Juego de la Oca
   Reglas clásicas: ocas (de oca a oca y tiro porque me toca), puentes 6↔12, posada 19, dados 26↔53,
   pozo 31, laberinto 42→30, cárcel 52, calavera 58→salida, jardín 63 con tirada exacta (rebote).
   Cada ronda se reparten casillas nuevas (reto, trago, duelo, pareja, turbo, cambio, escudo) según cómo va la partida.
   Tablero en perspectiva con cámara que sigue a la ficha de cada turno. */
window.GSOca = (function () {
  var OCAS = [5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54, 59];
  var BAD = [19, 31, 42, 52, 58];
  var INK = '#16121b';
  var TILT = 46;
  var ICON = {
    oca: '<svg viewBox="0 0 48 48"><path d="M35 11 L43 13.2 L35 15.4 Z" fill="#ff8a1f" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M14 41C6 41 3.5 33 9.5 28.5 14.5 25 21 27 25.5 26 27.5 22 25.5 17 26.5 12.5 27.5 8 33.5 7.5 35.5 11.5 36 16 33.5 20 34 27.5 38.5 31 38.5 41 30 41Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 34c6 3 12 3 16-1" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/><circle cx="31.5" cy="11.8" r="1.6" fill="' + INK + '"/></svg>',
    puente: '<svg viewBox="0 0 48 48"><path d="M4 31H44M8 31v-5c0-9 32-9 32 0v5M15 31v-6M24 31v-8M33 31v-6" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><path d="M6 39c4-3 8 3 12 0s8 3 12 0 8 3 12 0" fill="none" stroke="#2b59ff" stroke-width="3" stroke-linecap="round"/></svg>',
    posada: '<svg viewBox="0 0 48 48"><path d="M7 24 24 10l17 14v17H7Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M20 41V30h8v11" fill="#ff8a1f" stroke="' + INK + '" stroke-width="2.4"/><text x="24" y="26" text-anchor="middle" font-size="8" font-weight="900" fill="' + INK + '">Zz</text></svg>',
    dados: '<svg viewBox="0 0 48 48"><rect x="9" y="9" width="30" height="30" rx="7" fill="#fff" stroke="' + INK + '" stroke-width="2.8"/><circle cx="17" cy="17" r="3" fill="' + INK + '"/><circle cx="24" cy="24" r="3" fill="' + INK + '"/><circle cx="31" cy="31" r="3" fill="' + INK + '"/></svg>',
    pozo: '<svg viewBox="0 0 48 48"><path d="M10 22v16c0 3 28 3 28 0V22" fill="#c9b8a0" stroke="' + INK + '" stroke-width="2.6"/><ellipse cx="24" cy="22" rx="14" ry="4.5" fill="#0d2a66" stroke="' + INK + '" stroke-width="2.6"/><path d="M10 29h28M10 35h28M17 22v7M31 22v7M24 29v6" stroke="' + INK + '" stroke-width="1.8"/><path d="M12 22V9h24v13M24 9v9" fill="none" stroke="' + INK + '" stroke-width="2.6"/></svg>',
    laberinto: '<svg viewBox="0 0 48 48"><rect x="7" y="7" width="34" height="34" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="2.8"/><path d="M14 7v20h10M34 14H20M41 21H30v13M14 34h9v7M24 27v-6" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/></svg>',
    carcel: '<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="32" rx="4" fill="#ffd23f" stroke="' + INK + '" stroke-width="2.8"/><path d="M16 8v32M24 8v32M32 8v32M8 24h32" stroke="' + INK + '" stroke-width="3"/></svg>',
    calavera: '<svg viewBox="0 0 48 48"><path d="M24 6C14 6 8 13 8 21c0 5 2 8 5 10v6h22v-6c3-2 5-5 5-10 0-8-6-15-16-15Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><circle cx="17.5" cy="21" r="4.5" fill="' + INK + '"/><circle cx="30.5" cy="21" r="4.5" fill="' + INK + '"/><path d="M24 26l-2.5 4h5Z" fill="' + INK + '"/><path d="M19 37v4M24 37v4M29 37v4" stroke="' + INK + '" stroke-width="2.4"/></svg>',
    jardin: '<svg viewBox="0 0 48 48"><path d="M8 18l7 6 9-13 9 13 7-6-3 20H11Z" fill="#ffd23f" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><circle cx="8" cy="17" r="3" fill="#ff2e63" stroke="' + INK + '" stroke-width="2"/><circle cx="24" cy="10" r="3" fill="#ff2e63" stroke="' + INK + '" stroke-width="2"/><circle cx="40" cy="17" r="3" fill="#ff2e63" stroke="' + INK + '" stroke-width="2"/></svg>',
    salida: '<svg viewBox="0 0 48 48"><path d="M13 42V7" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><path d="M13 8h24l-5 7 5 7H13Z" fill="#ff2e63" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/></svg>'
  };
  var SPECIAL = {};
  OCAS.forEach(function (n) { SPECIAL[n] = { k: 'oca', c: '#ffd25a', name: 'Oca' }; });
  SPECIAL[6] = SPECIAL[12] = { k: 'puente', c: '#9fd3ff', name: 'Puente' };
  SPECIAL[19] = { k: 'posada', c: '#ffb36b', name: 'Posada' };
  SPECIAL[26] = SPECIAL[53] = { k: 'dados', c: '#c6b2ff', name: 'Dados' };
  SPECIAL[31] = { k: 'pozo', c: '#7fa6ff', name: 'Pozo' };
  SPECIAL[42] = { k: 'laberinto', c: '#d6c6ff', name: 'Laberinto' };
  SPECIAL[52] = { k: 'carcel', c: '#a8a29a', name: 'Cárcel' };
  SPECIAL[58] = { k: 'calavera', c: '#3a2f2c', name: 'Calavera', dark: true };
  SPECIAL[63] = { k: 'jardin', c: '#ff2e63', name: 'Jardín', dark: true };
  SPECIAL[0] = { k: 'salida', c: '#f6ecd6', name: 'Salida' };

  var TYPES = {
    reto:   { c: '#ffc2d6', n: 'Reto', i: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="3" transform="rotate(-8 12 12)" fill="#fff" stroke="' + INK + '" stroke-width="2"/><path d="M12 8v5M12 16.5v.5" stroke="#e3135f" stroke-width="2.6" stroke-linecap="round"/></svg>' },
    trago:  { c: '#ffd7a8', n: 'Trago', i: '<svg viewBox="0 0 24 24"><path d="M5 4h14l-2 16H7Z" fill="#fff" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M6.3 10h11.4l-1.3 10H7.6Z" fill="#ff8a1f" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/></svg>' },
    duelo:  { c: '#e2d8ff', n: 'Duelo', i: '<svg viewBox="0 0 24 24"><path d="M4 4l11 11M20 4L9 15M13 17l4 4M11 17l-4 4M15 13l4 4M9 13l-4 4" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/></svg>' },
    pareja: { c: '#ff8fb3', n: 'Pareja', i: '<svg viewBox="0 0 24 24"><path d="M12 20s-8-4.6-8-10.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.4 12 20 12 20Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/></svg>' },
    turbo:  { c: '#b4f2de', n: 'Turbo', i: '<svg viewBox="0 0 24 24"><path d="M4 6l6 6-6 6M12 6l6 6-6 6" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    cambio: { c: '#bcd0ff', n: 'Cambio', i: '<svg viewBox="0 0 24 24"><path d="M4 8h14l-4-4M20 16H6l4 4" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    escudo: { c: '#ece6da', n: 'Escudo', i: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6Z" fill="#fff" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="#3d7bff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' }
  };

  function spiral(n) {
    var seen = [], out = [], r = n - 1, c = 0, d = 0, D = [[0, 1], [-1, 0], [0, -1], [1, 0]];
    for (var i = 0; i < n; i++) seen.push(new Array(n).fill(false));
    for (var k = 0; k < n * n; k++) {
      out.push({ r: r, c: c }); seen[r][c] = true;
      var nr = r + D[d][0], nc = c + D[d][1];
      if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc]) { d = (d + 1) % 4; nr = r + D[d][0]; nc = c + D[d][1]; }
      r = nr; c = nc;
    }
    return out;
  }
  var COORD = spiral(8);
  var SLOTS = [[.3, .36], [.7, .36], [.3, .74], [.7, .74], [.5, .56], [.16, .56], [.84, .56], [.5, .2]];
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function mount(root, opt) {
    var api = opt.api;
    var players = opt.players.map(function (p) { return { p: p, pos: 0, skip: 0, well: false, shield: false }; });
    var turn = 0, busy = false, done = false, round = 1, kinds = {}, overview = false;

    root.innerHTML =
      '<div class="screen oca">' +
      '<div class="top"><button class="ib" data-x="exit" aria-label="Salir">' + api.icon('back') + '</button><h1 id="otitle">La Oca</h1>' +
      '<button class="ib" data-x="legend" aria-label="Casillas">' + api.icon('help') + '</button>' +
      '<button class="ib" data-x="view" aria-label="Ver todo el tablero">' + api.icon('zoom') + '</button></div>' +
      '<div class="ocab"><div class="bwrap" id="bwrap"><div class="scene"><div class="board" id="board"><div class="edge"></div><div class="in" id="bin"></div></div></div></div>' +
      '<div class="dock"><div id="ocadie"></div><div class="info"><div class="now" id="now"></div><div class="msg" id="msg">Toca el dado para tirar.</div><div class="stand" id="stand"></div></div></div></div>' +
      '</div>';
    var board = root.querySelector('#board'), bin = root.querySelector('#bin');
    var die = GSDice.create({ size: 68 });
    root.querySelector('#ocadie').appendChild(die.el);
    die.show(0);

    var h = '';
    for (var i = 0; i < 64; i++) {
      var co = COORD[i], sp = SPECIAL[i];
      h += '<div class="cell' + (sp && sp.dark ? ' dark' : '') + '" data-i="' + i + '" style="left:' + co.c * 12.5 + '%;top:' + co.r * 12.5 + '%">' +
        '<div class="t" style="--tc:' + (sp ? sp.c : '#f6ecd6') + '">' + (i ? '<span class="n">' + i + '</span>' : '') +
        (sp ? '<span class="ic">' + ICON[sp.k] + '</span>' : '<span class="ty"></span>') + '</div></div>';
    }
    bin.innerHTML = h;
    players.forEach(function (pl, k) {
      var el = document.createElement('div');
      el.className = 'pawn';
      el.innerHTML = '<div class="base" style="--pc:' + pl.p.color + '"></div><div class="stand3"><div class="stem" style="--pc:' + pl.p.color + '"></div>' + api.avatar(pl.p) + '</div>';
      bin.appendChild(el); pl.el = el; pl.slot = k;
      place(pl);
    });

    function place(pl) {
      var co = COORD[pl.pos], s = SLOTS[pl.slot % 8];
      pl.el.style.left = (co.c + s[0]) * 12.5 + '%';
      pl.el.style.top = (co.r + s[1]) * 12.5 + '%';
    }
    /* cámara: lleva la casilla al centro y acerca */
    function cam(i, zoom, fast) {
      var co = COORD[i], W = board.offsetWidth, lim = (W / 2) * (1 - 1 / zoom) * 1.05;
      var cl = function (v) { return Math.max(-lim, Math.min(lim, v)); };
      var cx = cl(((co.c + .5) / 8 - .5) * W * .968), cy = cl(((co.r + .5) / 8 - .5) * W * .968);
      board.style.transition = fast ? 'transform .26s ease-out' : 'transform .85s cubic-bezier(.3,.7,.2,1)';
      board.style.transform = 'translateY(' + (W * .17) + 'px) rotateX(' + TILT + 'deg) scale(' + zoom + ') translate(' + (-cx) + 'px,' + (-cy) + 'px)';
    }
    function camAll() { board.style.transition = 'transform .85s cubic-bezier(.3,.7,.2,1)'; board.style.transform = 'translateY(' + (board.offsetWidth * .07) + 'px) rotateX(' + TILT + 'deg) scale(1) translate(0,0)'; }
    function focus(fast) { if (overview) camAll(); else cam(cur().pos, 1.5, fast); }
    var ro = new ResizeObserver(function () { focus(true); }); ro.observe(root.querySelector('#bwrap'));

    function tier() {
      var lead = Math.max.apply(null, players.map(function (x) { return x.pos; }));
      var byRound = round <= 2 ? 0 : round <= 4 ? 1 : 2, byPos = lead < 21 ? 0 : lead < 42 ? 1 : 2;
      return Math.max(byRound, byPos);
    }
    /* reparto del tablero según la partida */
    function deal(animate) {
      var pos = players.map(function (x) { return x.pos; });
      var lead = Math.max.apply(null, pos), last = Math.min.apply(null, pos);
      var matchShare = players.filter(function (x) { return api.hasMatch(x.p); }).length / players.length;
      var t = tier();
      for (var i = 1; i < 63; i++) {
        if (SPECIAL[i]) continue;
        var w = { reto: 5 + t, trago: 3, duelo: 1.4, pareja: matchShare * (2 + t * 1.5), turbo: 1, cambio: i < lead - 2 ? 0.8 : 0, escudo: 0.8 };
        if (i > last && i <= last + 12 && lead - last > 6) { w.turbo += 2.2; w.escudo += 0.8; }
        if (i > lead && i <= lead + 12) { w.trago += 2.5; w.duelo += 1; w.turbo = 0.2; }
        if (i > 55) w.turbo = 0;
        var tot = 0, k; for (k in w) tot += w[k];
        var r = Math.random() * tot;
        for (k in w) { r -= w[k]; if (r <= 0) break; }
        kinds[i] = k;
      }
      var apply = function () {
        bin.querySelectorAll('.cell').forEach(function (c) {
          var i = +c.dataset.i, ty = c.querySelector('.ty'); if (!ty) return;
          var T = TYPES[kinds[i]]; ty.innerHTML = T.i; c.querySelector('.t').style.setProperty('--tc', T.c);
        });
      };
      if (animate) { board.classList.add('redeal'); setTimeout(function () { apply(); board.classList.remove('redeal'); }, 280); }
      else apply();
    }

    function cur() { return players[turn]; }
    function hl(i) {
      var old = bin.querySelector('.cell.hl'); if (old) old.classList.remove('hl');
      var c = bin.querySelector('.cell[data-i="' + i + '"]'); if (c) c.classList.add('hl');
    }
    function info(msg) {
      var p = cur().p;
      root.querySelector('#otitle').textContent = 'La Oca · ronda ' + round;
      root.querySelector('#now').innerHTML = api.avatar(p) + '<span>Turno de ' + api.esc(p.name) + '</span>';
      if (msg != null) root.querySelector('#msg').textContent = msg;
      root.querySelector('#stand').innerHTML = players.map(function (pl, k) {
        return '<span class="' + (k === turn ? 'cur' : '') + '">' + api.avatar(pl.p) + api.esc(pl.p.name) + ' · ' + pl.pos +
          (pl.shield ? ' · escudo' : '') + (pl.skip ? ' · pierde ' + pl.skip : '') + (pl.well ? ' · pozo' : '') + '</span>';
      }).join('');
      players.forEach(function (pl, k) { pl.el.classList.toggle('cur', k === turn); });
    }

    async function step(pl, to) {
      var dir = to > pl.pos ? 1 : -1;
      while (pl.pos !== to) {
        pl.pos += dir; place(pl);
        pl.el.classList.remove('hop'); void pl.el.offsetWidth; pl.el.classList.add('hop');
        if (!overview) cam(pl.pos, 1.5, true);
        SFX.hop(); await wait(230);
      }
    }
    async function jump(pl, to) {
      pl.el.classList.remove('hop'); void pl.el.offsetWidth; pl.el.classList.add('hop');
      pl.pos = to; place(pl); hl(to); SFX.good();
      if (!overview) cam(to, 1.5);
      await wait(700);
    }

    async function resolve(pl, depth) {
      var i = pl.pos, p = pl.p, S = api.sips;
      hl(i);
      if (i === 63) return { win: true };
      if (BAD.indexOf(i) > -1 && pl.shield) {
        pl.shield = false;
        await api.modal({ icon: TYPES.escudo.i, kind: 'Escudo', color: '#3d7bff', text: api.b(p) + ' usa su escudo y se libra de la casilla ' + i + '. Reparte ' + S(1) + ' por chulo.' });
        return {};
      }
      if (OCAS.indexOf(i) > -1) {
        var nx = i === 59 ? 63 : OCAS[OCAS.indexOf(i) + 1];
        await api.modal({ icon: ICON.oca, kind: 'Oca', color: '#e8a400', text: '¡De oca a oca y tiro porque me toca! ' + api.b(p) + ' salta a la ' + nx + ' y reparte ' + S(1) + '.' });
        await jump(pl, nx);
        return nx === 63 ? { win: true } : { again: true };
      }
      if (i === 6 || i === 12) {
        var to = i === 6 ? 12 : 6;
        await api.modal({ icon: ICON.puente, kind: 'Puente', color: '#3d7bff', text: 'De puente a puente y tiro porque me lleva la corriente. ' + api.b(p) + ' va a la ' + to + '. Brinda con quien quieras y bebed ' + S(1) + '.' });
        await jump(pl, to); return { again: true };
      }
      if (i === 26 || i === 53) {
        var to2 = i === 26 ? 53 : 26;
        await api.modal({ icon: ICON.dados, kind: 'Dados', color: '#8b5cf6', text: 'De dado a dado y tiro porque me ha tocado. ' + api.b(p) + ' va a la ' + to2 + (to2 < i ? ' (¡hacia atrás!) y bebe ' + S(2) : ' y reparte ' + S(2)) + '.' });
        await jump(pl, to2); return { again: true };
      }
      if (i === 19) { pl.skip = 1; await api.modal({ icon: ICON.posada, kind: 'Posada', color: '#ff7a2f', text: api.b(p) + ' se queda en la posada: pierde un turno y bebe ' + S(1) + ' mientras descansa.' }); return {}; }
      if (i === 52) { pl.skip = 2; await api.modal({ icon: ICON.carcel, kind: 'Cárcel', color: '#6b645c', text: api.b(p) + ' va a la cárcel: dos turnos sin tirar y bebe ' + S(2) + '.' }); return {}; }
      if (i === 31) {
        players.forEach(function (o) { if (o !== pl && o.well) { o.well = false; api.toast(o.p.name + ' sale del pozo'); } });
        pl.well = true;
        await api.modal({ icon: ICON.pozo, kind: 'Pozo', color: '#3d5bd9', text: api.b(p) + ' cae al pozo y bebe ' + S(2) + '. No sale hasta que otro caiga.' }); return {};
      }
      if (i === 42) {
        await api.modal({ icon: ICON.laberinto, kind: 'Laberinto', color: '#8b5cf6', text: api.b(p) + ' se pierde en el laberinto: vuelve a la 30 y bebe ' + S(1) + '.' });
        await jump(pl, 30); return {};
      }
      if (i === 58) {
        SFX.bad();
        await api.modal({ icon: ICON.calavera, kind: 'Calavera', color: '#16121b', text: '¡Calavera! ' + api.b(p) + ' vuelve a la salida y se toma un chupito.' });
        await jump(pl, 0); return {};
      }
      var k = kinds[i], T = TYPES[k], c;
      if (k === 'turbo' && (depth || 0) < 2) {
        await api.modal({ icon: T.i, kind: 'Turbo', color: '#14b89a', text: api.b(p) + ' acelera: avanza 3 casillas.' });
        await step(pl, Math.min(62, i + 3)); SFX.land(); return resolve(pl, (depth || 0) + 1);
      }
      if (k === 'cambio') {
        var ahead = players.filter(function (o) { return o !== pl && o.pos > pl.pos; }).sort(function (a, b) { return b.pos - a.pos; })[0];
        if (ahead) {
          await api.modal({ icon: T.i, kind: 'Cambio', color: '#3d7bff', text: api.b(p) + ' se cambia de sitio con ' + api.b(ahead.p) + ', que iba primero. ' + api.b(ahead.p) + ' bebe ' + S(1) + ' para pasar el disgusto.' });
          var mine = pl.pos; await jump(pl, ahead.pos); ahead.pos = mine; place(ahead); return {};
        }
        k = 'reto'; T = TYPES.reto;
      }
      if (k === 'escudo') {
        pl.shield = true;
        await api.modal({ icon: T.i, kind: 'Escudo', color: '#3d7bff', text: api.b(p) + ' gana un escudo: la próxima posada, pozo, laberinto, cárcel o calavera no le afecta.' });
        return {};
      }
      if (k === 'duelo') { c = api.duel(p); await api.modal({ icon: T.i, kind: 'Duelo', color: '#8b5cf6', text: c.html, pass: true, who: p }); return {}; }
      if (k === 'pareja') {
        c = api.pair(p);
        if (c) { await api.modal({ icon: T.i, kind: 'Pareja', color: '#e3135f', text: c.html, pass: true, who: p }); return {}; }
        k = 'reto'; T = TYPES.reto;
      }
      if (k === 'trago') {
        var quick = [
          api.b(p) + ' bebe ' + S(1) + '.', api.b(p) + ' reparte ' + S(2) + '.', 'Todos beben ' + S(1) + ' menos ' + api.b(p) + '.',
          api.b(p) + ' elige compañero: bebéis ' + S(1) + ' los dos.', 'Quien vaya último en el tablero bebe ' + S(1) + '.',
          'Quien vaya primero en el tablero bebe ' + S(2) + '. Eso pasa por ir ganando.', api.b(p) + ' y quien tenga a la derecha bebéis ' + S(1) + '.'
        ];
        await api.modal({ icon: T.i, kind: 'Trago', color: '#ff7a2f', text: quick[Math.floor(Math.random() * quick.length)] });
        return {};
      }
      c = api.card(tier(), p);
      await api.modal({ icon: TYPES.reto.i, kind: c.label, color: c.color, text: c.html, pass: c.pass, who: p });
      return {};
    }

    async function nextTurn() {
      var wrapped = false;
      for (var guard = 0; guard < players.length * 4; guard++) {
        var prev = turn;
        turn = (turn + 1) % players.length;
        if (turn <= prev) wrapped = true;
        var pl = cur();
        if (pl.skip > 0) { pl.skip--; api.toast(pl.p.name + ' pierde el turno'); continue; }
        if (pl.well) { api.toast(pl.p.name + ' sigue en el pozo'); continue; }
        break;
      }
      if (wrapped) {
        var t0 = tier(); round++;
        if (!overview) { camAll(); await wait(700); }
        deal(true); await wait(500);
        api.toast('Ronda ' + round + ': el tablero cambia' + (tier() > t0 ? ' y sube el tono' : ''));
      }
      info('Toca el dado para tirar.');
      focus();
    }

    async function play() {
      if (busy || done) return; busy = true;
      var pl = cur();
      info('');
      if (!overview) cam(pl.pos, 1.5);
      var v = (await die.roll()) + 1;
      info(pl.p.name + ' saca un ' + v + '.');
      var target = pl.pos + v;
      if (target > 63) { await step(pl, 63); await wait(150); await step(pl, 63 - (target - 63)); api.toast('¡Rebote! Hay que entrar justo en la 63'); }
      else await step(pl, target);
      SFX.land(); await wait(250);
      var res = await resolve(pl, 0);
      if (res.win) { done = true; busy = false; return win(pl); }
      info();
      if (res.again) { info('¡Vuelve a tirar ' + pl.p.name + '!'); focus(); busy = false; return; }
      await nextTurn(); busy = false;
    }

    async function win(pl) {
      hl(63); cam(63, 1.9); SFX.win(); api.confetti();
      var again = await api.modal({ icon: ICON.jardin, kind: 'Jardín de la Oca', color: '#ff2e63', gold: true,
        text: api.b(pl.p) + ' gana la partida. Reparte un chupito a quien quiera y quien vaya último bebe ' + api.sips(2) + '.', buttons: [['Salir', 'exit'], ['Revancha', 'again']] });
      if (again === 'again') {
        players.forEach(function (o) { o.pos = 0; o.skip = 0; o.well = false; o.shield = false; place(o); });
        turn = 0; round = 1; done = false; hl(0); deal(true); info('Nueva partida. Toca el dado.'); focus();
      } else { ro.disconnect(); opt.onExit(); }
    }

    function legend() {
      var row = function (ic, col, name, txt) { return '<li><span class="lg" style="background:' + col + '">' + ic + '</span><span><b>' + name + '</b> · ' + txt + '</span></li>'; };
      api.modal({
        kind: 'Casillas', color: '#16121b', buttons: [['Entendido', 'ok']],
        text: '<ul class="legend">' +
          row(TYPES.reto.i, TYPES.reto.c, 'Reto', 'carta que sube de tono con la partida') +
          row(TYPES.trago.i, TYPES.trago.c, 'Trago', 'beber o repartir') +
          row(TYPES.duelo.i, TYPES.duelo.c, 'Duelo', 'contra otro jugador') +
          row(TYPES.pareja.i, TYPES.pareja.c, 'Pareja', 'reto picante con quien te va') +
          row(TYPES.turbo.i, TYPES.turbo.c, 'Turbo', 'avanzas 3; salen más detrás del último') +
          row(TYPES.cambio.i, TYPES.cambio.c, 'Cambio', 'te cambias con el primero') +
          row(TYPES.escudo.i, TYPES.escudo.c, 'Escudo', 'te salva de la próxima casilla mala') +
          row(ICON.oca, '#ffd25a', 'Oca', 'saltas a la siguiente y vuelves a tirar') +
          row(ICON.calavera, '#3a2f2c', 'Calavera', 'vuelta a la salida') +
          '</ul><p class="legend-note">Las casillas de colores se reparten de nuevo en cada ronda.</p>'
      });
    }

    die.el.addEventListener('click', play);
    root.querySelector('[data-x="exit"]').addEventListener('click', function () { ro.disconnect(); opt.onExit(); });
    root.querySelector('[data-x="view"]').addEventListener('click', function () {
      overview = !overview; this.innerHTML = api.icon(overview ? 'target' : 'zoom'); this.setAttribute('aria-label', overview ? 'Seguir la ficha' : 'Ver todo el tablero');
      focus(); SFX.tap();
    });
    root.querySelector('[data-x="legend"]').addEventListener('click', legend);
    document.addEventListener('keydown', function kd(e) {
      if (!document.body.contains(board)) return document.removeEventListener('keydown', kd);
      if ((e.key === ' ' || e.key === 'Enter') && !document.querySelector('.scrim,.event')) { e.preventDefault(); play(); }
    });
    deal(false); hl(0); info();
    camAll(); setTimeout(function () { focus(); }, 650);
  }
  return { mount: mount, ICON: ICON };
})();
