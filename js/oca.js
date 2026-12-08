/* G-SHOT · La Oca: tablero 3D con cámara que sigue a cada jugador, dado físico y casillas que cambian cada ronda */
(function () {
  'use strict';
  var G = window.G, S = G.S, GS = window.GS, $ = G.$, $$ = G.$$, esc = G.esc, rnd = G.rnd, pick = G.pick;
  var MODES = G.MODES;
  MODES.oca.events = false;

  /* ── reglas clásicas ── */
  var OCAS = [5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54, 59];
  var SPECIAL = {
    0: { k: 'salida', label: 'Salida' },
    6: { k: 'puente', label: 'Puente' }, 12: { k: 'puente', label: 'Puente' },
    19: { k: 'posada', label: 'Posada' }, 26: { k: 'dados', label: 'Dados' }, 53: { k: 'dados', label: 'Dados' },
    31: { k: 'pozo', label: 'Pozo' }, 42: { k: 'laberinto', label: 'Laberinto' }, 52: { k: 'carcel', label: 'Cárcel' },
    58: { k: 'calavera', label: 'Calavera' }, 63: { k: 'jardin', label: 'Meta' }
  };
  OCAS.forEach(function (i) { SPECIAL[i] = { k: 'oca', label: 'Oca' }; });
  var BAD = [19, 31, 42, 52, 58];
  var COLORS = {
    salida: '#f3efe6', oca: '#3fbf6f', puente: '#3d7bff', posada: '#b9773b', dados: '#8b5cf6', pozo: '#1e3a8a', laberinto: '#0f9e8e', carcel: '#64748b', calavera: '#1a1a1f', jardin: '#ffc93c',
    reto: '#ff2e63', trago: '#ffb020', duelo: '#ef4444', pareja: '#ec4899', turbo: '#06b6d4', cambio: '#a855f7', escudo: '#84cc16', libre: '#efe6d2'
  };
  var DARK = { pozo: 1, calavera: 1, carcel: 1, dados: 1, puente: 1, laberinto: 1, reto: 1, duelo: 1, pareja: 1, cambio: 1, oca: 1 };
  var NAMES = { reto: 'Reto', trago: 'Trago', duelo: 'Duelo', pareja: 'Pareja', turbo: 'Turbo', cambio: 'Cambio', escudo: 'Escudo', libre: '' };

  /* ── iconos de las casillas (se pintan en la lámina del tablero) ── */
  function svg(body) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' + body + '</svg>'; }
  var ICONS = {
    oca: svg('<ellipse cx="30" cy="44" rx="20" ry="11" fill="#fff"/><path d="M38 41c4-6 2-14 3-20 1-5 6-7 9-4 2 2 2 6-1 8-2 2-4 4-3 10" fill="#fff"/><path d="M49 19l9 3-9 3z" fill="#ff9f1c"/><circle cx="47" cy="18.5" r="1.6" fill="#16121b"/><path d="M14 42c6 2 14 2 20-2" stroke="#d9d3c7" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M22 55v5M34 55v5" stroke="#ff9f1c" stroke-width="3" stroke-linecap="round"/>'),
    puente: svg('<path d="M4 40h56v6H4z" fill="#fff"/><path d="M8 46c0-12 10-20 24-20s24 8 24 20" fill="none" stroke="#fff" stroke-width="5"/><path d="M16 40V30M24 40V27M32 40V26M40 40V27M48 40V30" stroke="#fff" stroke-width="3"/><path d="M4 54c6-3 10 3 16 0s10 3 16 0 10 3 16 0 8 2 8 2" stroke="#bfe0ff" stroke-width="3" fill="none"/>'),
    posada: svg('<path d="M10 30 32 12l22 18v24H10z" fill="#fff"/><path d="M6 31 32 9l26 22" stroke="#7c3f12" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="26" y="38" width="12" height="16" rx="2" fill="#7c3f12"/><rect x="40" y="40" width="10" height="13" rx="2" fill="#ffc93c"/><path d="M50 43h3a3 3 0 0 1 0 6h-3" stroke="#ffc93c" stroke-width="2" fill="none"/>'),
    dados: svg('<rect x="6" y="18" width="26" height="26" rx="6" fill="#fff" transform="rotate(-10 19 31)"/><rect x="32" y="22" width="26" height="26" rx="6" fill="#fff" transform="rotate(12 45 35)"/><circle cx="13" cy="25" r="2.6" fill="#8b5cf6"/><circle cx="19" cy="31" r="2.6" fill="#8b5cf6"/><circle cx="25" cy="37" r="2.6" fill="#8b5cf6"/><circle cx="40" cy="29" r="2.6" fill="#8b5cf6"/><circle cx="51" cy="31" r="2.6" fill="#8b5cf6"/><circle cx="38" cy="40" r="2.6" fill="#8b5cf6"/><circle cx="49" cy="43" r="2.6" fill="#8b5cf6"/>'),
    pozo: svg('<ellipse cx="32" cy="24" rx="22" ry="7" fill="#93c5fd"/><path d="M10 24v20c0 4 10 8 22 8s22-4 22-8V24" fill="#fff"/><path d="M10 33c6 3 16 4 22 4s16-1 22-4" stroke="#cbd5e1" stroke-width="2" fill="none"/><path d="M14 22V8h36v14M10 8h44" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M32 8v12" stroke="#fff" stroke-width="2"/><rect x="28" y="18" width="8" height="7" rx="1" fill="#ffc93c"/>'),
    laberinto: svg('<rect x="8" y="8" width="48" height="48" rx="6" fill="none" stroke="#fff" stroke-width="4"/><path d="M8 20h30M26 20v14M18 32h8M18 32v16M30 44h14M44 20v24M32 8v6M56 32H44" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="51" cy="51" r="3" fill="#ffc93c"/>'),
    carcel: svg('<rect x="8" y="10" width="48" height="44" rx="4" fill="none" stroke="#fff" stroke-width="4"/><path d="M18 10v44M28 10v44M38 10v44M48 10v44" stroke="#fff" stroke-width="4"/><rect x="24" y="28" width="16" height="10" rx="2" fill="#ffc93c"/>'),
    calavera: svg('<path d="M32 8C19 8 11 17 11 28c0 7 3 12 8 15v9h26v-9c5-3 8-8 8-15C53 17 45 8 32 8Z" fill="#fff"/><circle cx="24" cy="29" r="6" fill="#1a1a1f"/><circle cx="40" cy="29" r="6" fill="#1a1a1f"/><path d="M32 36l-4 6h8z" fill="#1a1a1f"/><path d="M26 47v6M32 47v6M38 47v6" stroke="#1a1a1f" stroke-width="2.5"/>'),
    jardin: svg('<path d="M18 12h28v8c0 10-6 17-14 18-8-1-14-8-14-18z" fill="#fff"/><path d="M18 16h-7c0 8 4 12 9 12M46 16h7c0 8-4 12-9 12" stroke="#fff" stroke-width="3.5" fill="none"/><path d="M28 38h8v8h-8z" fill="#fff"/><rect x="20" y="46" width="24" height="7" rx="2" fill="#fff"/><path d="M32 18l2.4 5 5.4.6-4 3.8 1.1 5.4-4.9-2.7-4.9 2.7 1.1-5.4-4-3.8 5.4-.6z" fill="#ffc93c"/>'),
    salida: svg('<path d="M16 8v50" stroke="#16121b" stroke-width="4" stroke-linecap="round"/><path d="M18 10h32l-7 9 7 9H18z" fill="#ff2e63"/><path d="M22 14h6v5h-6zM34 14h6v5h-6zM28 19h6v5h-6zM40 19h4v5h-4zM22 24h6v4h-6z" fill="#fff"/>'),
    reto: svg('<path d="M36 6 14 36h14l-4 22 26-32H36z" fill="#fff"/>'),
    trago: svg('<path d="M16 10h32l-5 46H21z" fill="#fff"/><path d="M19 28h26l-3 26H22z" fill="#ffc93c"/><path d="M22 32h20" stroke="#fff" stroke-width="2" opacity=".7"/>'),
    duelo: svg('<path d="M10 10l30 30M54 10 24 40" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M36 44l8 8M28 44l-8 8M40 36l6-6M24 36l-6-6" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'),
    pareja: svg('<path d="M32 54S10 41 10 25a11 11 0 0 1 22-5 11 11 0 0 1 22 5c0 16-22 29-22 29Z" fill="#fff"/>'),
    turbo: svg('<path d="M32 6c9 6 13 16 13 27l7 8-3 11-10-5H25l-10 5-3-11 7-8c0-11 4-21 13-27Z" fill="#fff"/><circle cx="32" cy="27" r="6" fill="#06b6d4"/><path d="M26 50l6 10 6-10" fill="#ffb020"/>'),
    cambio: svg('<path d="M14 24h32l-8-8M50 40H18l8 8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
    escudo: svg('<path d="M32 6 52 14v16c0 13-9 23-20 28C21 53 12 43 12 30V14z" fill="#fff"/><path d="M24 31l6 6 11-13" stroke="#84cc16" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
    libre: svg('<circle cx="32" cy="32" r="6" fill="#c8bba0"/>')
  };
  var LEGEND = [
    ['oca', 'De oca a oca', 'Saltas a la siguiente oca y vuelves a tirar.'],
    ['puente', 'Puente (6 y 12)', 'Te lleva al otro puente y tiras otra vez.'],
    ['dados', 'Dados (26 y 53)', 'De dado a dado y vuelves a tirar.'],
    ['posada', 'Posada (19)', 'Un turno sin jugar… y bebes.'],
    ['pozo', 'Pozo (31)', 'No sales hasta que caiga otro.'],
    ['laberinto', 'Laberinto (42)', 'Te pierdes y vuelves a la 30.'],
    ['carcel', 'Cárcel (52)', 'Dos turnos sin jugar.'],
    ['calavera', 'Calavera (58)', 'Vuelta a empezar.'],
    ['jardin', 'Meta (63)', 'Hay que llegar justo. Si te pasas, rebotas.'],
    ['reto', 'Reto', 'Cumple la carta o bebe.'], ['trago', 'Trago', 'A beber.'], ['duelo', 'Duelo', 'Contra otro jugador.'],
    ['pareja', 'Pareja', 'Algo con tu pareja o alguien compatible.'], ['turbo', 'Turbo', 'Avanzas 3 casillas.'],
    ['cambio', 'Cambio', 'Te cambias de sitio con quien va primero.'], ['escudo', 'Escudo', 'Te libra de la próxima casilla mala.']
  ];
  G.OCA_ICONS = ICONS;

  /* ── preparación: nivel, jugadores y fichas ── */
  G.RUN.oca = async function () {
    var cfg = G.cfg('oca');
    var sh = G.shell({ mode: 'oca', title: 'La Oca', sub: 'Elige estilo y fichas', theme: 'mesa', gear: false, onPlayers: function () { draw(); } });
    function draw() {
      var list = G.act();
      var sel = G.stylesOf('oca').slice();
      sh.stage.innerHTML = '<div class="ocaset"><div class="panel glass"><h3>Estilo <small>marca uno o varios</small></h3><div class="stygrid inl">' + G.styleBtns(MODES.oca.styles, sel) + '</div>' +
        '<p class="shint">' + esc(G.styleLabel(sel)) + '. Las casillas de reto y duelo salen de lo que marques' + (G.anyHot(sel) ? ', y aparecen casillas de pareja' : '') + '. El tablero cambia cada ronda.</p>' +
        '<h3>Fichas <small>toca para cambiarla</small></h3><div class="ocap' + (list.length > 6 ? ' many' : '') + '">' + list.map(function (p) { return '<button type="button" class="opl" data-id="' + p.id + '">' + G.avatar(p, 'big') + '<b>' + esc(p.name) + '</b></button>'; }).join('') + '</div></div></div>';
      sh.ctrls.innerHTML = '<button type="button" class="btn ghostb leg">' + G.ic.help + 'Reglas</button><button type="button" class="btn pri go">Empezar' + G.ic.next + '</button>';
      G.bindStyles($('.stygrid', sh.stage), sel, function () { cfg.styles = sel.slice(); delete cfg.style; G.sess('st.oca', 1); G.save(); draw(); }, draw);
      $$('.opl', sh.stage).forEach(function (b) { b.addEventListener('click', function () { SFX.tap(); G.playerSheet(G.byId(b.dataset.id), { noFocus: true }).then(draw); }); });
      $('.leg', sh.ctrls).addEventListener('click', function () { SFX.tap(); G.helpSheet('oca'); });
      $('.go', sh.ctrls).addEventListener('click', async function () {
        if (!G.enough('oca')) return;
        var st2 = G.stylesOf('oca');
        if (G.anyHot(st2) && !(await G.hotIntro('oca'))) return;
        SFX.good(); play(st2);
      });
    }
    draw();
  };
  function legendHTML() {
    return LEGEND.map(function (l) {
      return '<div class="lg"><span class="lgi" style="background:' + COLORS[l[0]] + '"><img alt="" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(ICONS[l[0]]) + '"></span><div><b>' + l[1] + '</b><small>' + l[2] + '</small></div></div>';
    }).join('');
  }
  G.OCA_LEGEND = legendHTML;
  function legend() {
    return new Promise(function (res) {
      G.sheet('<h2 class="stitle">' + G.ic.map + 'Casillas de la Oca</h2><div class="legend">' + legendHTML() + '</div><div class="acts"><button type="button" class="btn pri ok">Entendido</button></div>', { cls: 'tall', onClose: function () { res(); } });
      $('.ok', G.layer).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
    });
  }
  G.ocaLegend = legend;

  /* ── partida ── */
  function play(styles) {
    var hotSt = styles.filter(G.isHotStyle), level = hotSt.indexOf('xxx') >= 0 ? 'xxx' : hotSt.length ? 'picante' : 'fiesta';
    var list = G.act().map(function (p, i) { return { p: p, id: p.id, pos: 0, skip: 0, well: false, shield: false, slot: i }; });
    var ctx = G.ctxFor('oca', { theme: level === 'fiesta' ? 'previa' : level === 'xxx' ? 'xxx' : 'guarreo', count: 0, styles: styles, ramp: true });
    var turn = 0, round = 1, board = null, busy = false, over = false, cells = [];
    var sh = G.shell({ mode: 'oca', title: 'La Oca', sub: '', theme: 'mesa', confirmExit: true, players: false, onGear: function () { G.modeSettings('oca'); } });
    sh.stage.innerHTML = '<div class="g3host oca"></div><div class="ohud"><div class="ocur"></div><div class="orow"></div></div>';
    sh.ctrls.innerHTML = '<button type="button" class="btn ghostb icon leg" aria-label="Casillas">' + G.ic.map + '</button><button type="button" class="btn ghostb ov" aria-label="Ver tablero">' + G.ic.eye + '</button><button type="button" class="btn pri go">' + G.ic.dice + 'Tirar el dado</button>';
    var host = $('.g3host', sh.stage), btn = $('.go', sh.ctrls);
    $('.leg', sh.ctrls).addEventListener('click', function () { SFX.tap(); legend(); });
    var overview = false;
    $('.ov', sh.ctrls).addEventListener('click', function () { SFX.tap(); if (!board) return; overview = !overview; if (overview) board.overview(); else board.focus(cur().id); });

    function cur() { return list[turn]; }
    function leader() { return list.reduce(function (a, b) { return b.pos > a.pos ? b : a; }); }
    function last() { return list.reduce(function (a, b) { return b.pos < a.pos ? b : a; }); }
    function matesOf(e) { return G.mates(e.p, ctx.players); }

    /* reparto de casillas: se adapta a la ronda y a cómo va cada uno */
    function tier() { var lead = leader().pos; return Math.max(round <= 2 ? 0 : round <= 4 ? 1 : 2, lead < 21 ? 0 : lead < 42 ? 1 : 2); }
    function deal() {
      var t = tier(), lead = leader().pos, back = last().pos;
      var matchShare = level === 'fiesta' ? 0 : list.filter(function (e) { return matesOf(e).length; }).length / list.length;
      cells = [];
      for (var i = 0; i <= 63; i++) {
        if (SPECIAL[i]) { var sp = SPECIAL[i]; cells.push({ k: sp.k, color: COLORS[sp.k], icon: sp.k, big: sp.k === 'oca' || sp.k === 'jardin', dark: !!DARK[sp.k], label: sp.k === 'salida' || sp.k === 'jardin' ? sp.label : '' }); continue; }
        var w = { reto: 5 + t, trago: 3, duelo: list.length > 1 ? 1.4 : 0, pareja: matchShare * (2 + t * 1.5), turbo: 1, cambio: i < lead - 2 ? 0.8 : 0, escudo: 0.8, libre: 2.2 - t * 0.5 };
        if (i <= back + 8 && i >= back) { w.turbo += 2.2; w.escudo += 0.8; }
        if (i >= lead - 2 && i <= lead + 10) { w.trago += 2.5; w.duelo += 1; w.turbo = 0.2; }
        if (i > 55) w.turbo = 0;
        var k = wpick(w);
        cells.push({ k: k, color: COLORS[k], icon: k, dark: !!DARK[k], label: NAMES[k] });
      }
      return cells;
    }
    function wpick(w) { var tot = 0, k; for (k in w) tot += Math.max(0, w[k]); var r = Math.random() * tot; for (k in w) { r -= Math.max(0, w[k]); if (r <= 0) return k; } return 'reto'; }

    function hud() {
      var e = cur();
      $('.ocur', sh.stage).innerHTML = '<span class="olbl">Turno de</span>' + G.pill(e.p) + '<span class="opos">Casilla ' + e.pos + (e.shield ? ' · escudo' : '') + '</span>';
      $('.orow', sh.stage).innerHTML = list.slice().sort(function (a, b) { return b.pos - a.pos; }).map(function (x) { return '<span class="ochip' + (x === e ? ' on' : '') + '">' + G.avatar(x.p, 'xs') + '<b>' + x.pos + '</b>' + (x.skip ? '<i>⏸' + x.skip + '</i>' : '') + (x.well ? '<i>pozo</i>' : '') + '</span>'; }).join('');
      sh.sub('Ronda ' + round + ' · ' + G.styleLabel(styles));
    }

    function nextTurn() {
      if (over) return;
      turn = (turn + 1) % list.length;
      if (turn === 0) {
        round++;
        deal();
        board.setCells(cells, true);
        SFX.chime();
        G.toast('Ronda ' + round + ': el tablero cambia');
      }
      startTurn();
    }
    async function startTurn() {
      var e = cur();
      board.setCurrent(e.id); board.focus(e.id); overview = false;
      hud();
      if (e.well) { await say(e, 'pozo', 'Sigues en el pozo', G.render('{A} no sale hasta que caiga otro. Bebe {S} mientras esperas.', { A: e.p })); return nextTurn(); }
      if (e.skip > 0) { e.skip--; await say(e, 'posada', 'Pierdes el turno', G.render('{A} descansa este turno' + (e.skip ? ' (le queda otro)' : '') + '.', { A: e.p })); return nextTurn(); }
      btn.disabled = false; busy = false;
      if (G.room) G.room.turn(e.p, 'Tirar el dado', function () { btn.click(); });
    }
    btn.addEventListener('click', async function () {
      if (busy || over || !board) return;
      busy = true; btn.disabled = true; SFX.tap();
      if (G.room) G.room.turn(null);
      var e = cur();
      board.focus(e.id); overview = false;
      var v = await board.roll(e.id);
      await G.wait(200);
      await move(e, +v);
    });

    async function walk(e, to, fast) {
      var from = e.pos, dir = to > from ? 1 : -1, n = 0;
      for (var i = from + dir; dir > 0 ? i <= to : i >= to; i += dir) { n++; await board.hop(e.id, i, fast ? 150 : 230, fast ? 0.35 : 0.55); SFX.hop(i); }
      e.pos = to;
      if (n) SFX.land();
    }
    async function jump(e, to) { await board.hop(e.id, to, 650, 1.6); e.pos = to; SFX.land(); }
    async function move(e, steps) {
      var target = e.pos + steps;
      if (target > 63) {
        var over2 = target - 63;
        await walk(e, 63, true);
        G.toast('¡Te pasas! Rebotas ' + over2);
        await walk(e, 63 - over2, true);
      } else await walk(e, target);
      await land(e, steps);
    }
    async function land(e, steps) {
      hud();
      var i = e.pos, c = cells[i];
      board.highlight(i);
      if (i === 63) return win(e);
      if (BAD.indexOf(i) >= 0 && e.shield) { e.shield = false; SFX.bonus(); await say(e, 'escudo', '¡Escudo!', G.render('El escudo libra a {A} de la casilla mala. Se gasta.', { A: e.p })); board.highlight(null); return nextTurn(); }
      var k = c.k;
      if (k === 'oca') {
        var nxt = OCAS.find(function (o) { return o > i; }) || 63;
        SFX.goose();
        await say(e, 'oca', 'De oca a oca…', G.render('…y tiro porque me toca. {A} salta a la ' + (nxt === 63 ? 'meta' : nxt) + ' y vuelve a tirar.', { A: e.p }));
        await jump(e, nxt); board.highlight(null);
        if (nxt === 63) return win(e);
        return again(e);
      }
      if (k === 'puente') { var to = i === 6 ? 12 : 6; SFX.bonus(); await say(e, 'puente', 'De puente a puente…', G.render('…y tiro porque me lleva la corriente. {A} va a la ' + to + '.', { A: e.p })); await jump(e, to); board.highlight(null); return again(e); }
      if (k === 'dados') { var to2 = i === 26 ? 53 : 26; SFX.bonus(); await say(e, 'dados', 'De dado a dado…', G.render('…y tiro porque me ha tocado. {A} va a la ' + to2 + '.', { A: e.p })); await jump(e, to2); board.highlight(null); return again(e); }
      if (k === 'posada') { e.skip = 1; SFX.trap(); await say(e, 'posada', 'La posada', G.render('{A} se queda un turno en la posada… y bebe {S} a la salud de la casa.', { A: e.p })); board.highlight(null); return nextTurn(); }
      if (k === 'pozo') {
        var other = list.find(function (x) { return x !== e && x.well; });
        if (other) other.well = false;
        e.well = true; SFX.trap();
        await say(e, 'pozo', '¡Al pozo!', G.render('{A} no sale hasta que caiga otro.' + (other ? ' Libera a {B}.' : ''), { A: e.p, B: other ? other.p : null }));
        board.highlight(null); return nextTurn();
      }
      if (k === 'laberinto') { SFX.trap(); await say(e, 'laberinto', 'El laberinto', G.render('{A} se pierde y vuelve a la 30. Bebe {S}.', { A: e.p })); await jump(e, 30); board.highlight(null); return nextTurn(); }
      if (k === 'carcel') { e.skip = 2; SFX.trap(); await say(e, 'carcel', 'A la cárcel', G.render('{A} pierde dos turnos. Bebe {S2}.', { A: e.p })); board.highlight(null); return nextTurn(); }
      if (k === 'calavera') { SFX.trap(); await say(e, 'calavera', 'La calavera', G.render('Vuelta a empezar, {A}. Y chupito (o {S2}).', { A: e.p })); await jump(e, 0); board.highlight(null); return nextTurn(); }
      if (k === 'turbo') { SFX.bonus(); await say(e, 'turbo', 'Turbo', G.render('{A} avanza 3 casillas más.', { A: e.p })); var t3 = Math.min(63, e.pos + 3); await walk(e, t3, true); board.highlight(null); if (t3 === 63) return win(e); return land(e, 3); }
      if (k === 'cambio') {
        var L = leader();
        if (L === e || L.pos === e.pos) { await say(e, 'cambio', 'Cambio', G.render('{A} ya va primero: reparte {S}.', { A: e.p })); board.highlight(null); return nextTurn(); }
        var a = e.pos, b = L.pos; SFX.whoosh();
        await say(e, 'cambio', '¡Cambio!', G.render('{A} se cambia de sitio con {B}, que iba primero.', { A: e.p, B: L.p }));
        await Promise.all([board.hop(e.id, b, 700, 1.4), board.hop(L.id, a, 700, 1.4)]);
        e.pos = b; L.pos = a; board.highlight(null); hud();
        return nextTurn();
      }
      if (k === 'escudo') { e.shield = true; SFX.bonus(); await say(e, 'escudo', 'Escudo', G.render('{A} se guarda un escudo para la próxima casilla mala.', { A: e.p })); board.highlight(null); return nextTurn(); }
      if (k === 'libre') { board.highlight(null); return nextTurn(); }
      await challenge(e, k);
      board.highlight(null);
      nextTurn();
    }
    async function again(e) { hud(); board.focus(e.id); btn.disabled = false; busy = false; G.toast('¡Vuelve a tirar, ' + e.p.name + '!'); }

    /* cartas de cada casilla según nivel y ronda */
    function challenge(e, k) {
      var A = e.p, t = tier(), card = null;
      ctx.count++;
      if (k === 'trago') {
        var TR = ['{A}, bebe {S}.', '{A}, bebe {S} y reparte {S}.', '{A}, bebe {S2}.', '{A}, reparte {S2}.', '{A} y quien vaya último bebéis {S}.', '{A}, chupito o {S2}.'];
        var it = G.parse('B| ' + pick(TR.slice(0, 3 + t * 1.5)));
        card = G.toCard(it, A, ctx, { label: 'Trago', theme: 'yonunca' });
      } else if (k === 'duelo') {
        card = G.withStyles(ctx, function (st, strict) {
          if (G.isHotStyle(st)) return G.draw('guarreo', A, Object.assign({}, ctx, { style: null }), function (x) { return x.type === 'D'; });
          return G.draw('previa', A, Object.assign({}, ctx, { style: st, strict: strict }), function (x) { return x.type === 'D'; });
        }) || G.draw('previa', A, Object.assign({}, ctx, { style: null }), function (x) { return x.type === 'D'; });
      } else if (k === 'pareja') {
        var src = level === 'xxx' ? (t >= 1 ? 'xxx' : 'guarreo') : (t >= 1 ? 'guarreo' : 'sutil');
        card = G.draw(src, A, ctx, function (x) { return x.needP; }) || G.draw('sutil', A, ctx, function (x) { return x.needP; });
      } else {
        card = G.withStyles(ctx, function (st, strict) {
          if (G.isHotStyle(st)) {
            var hs = st === 'xxx' ? (t === 0 ? 'guarreo' : 'xxx') : (t === 0 ? 'sutil' : 'guarreo');
            return G.draw(hs, A, Object.assign({}, ctx, { style: null }), function (x) { return x.type === 'R' || x.type === 'Q' || x.type === 'J'; });
          }
          return G.draw(t === 0 ? 'retos' : 'previa', A, Object.assign({}, ctx, { style: st, strict: strict }), function (x) { return x.type === 'R' || x.type === 'Q' || x.type === 'J'; });
        }) || G.draw('retos', A, Object.assign({}, ctx, { style: null }));
      }
      if (!card) card = G.fallbackCard(A, ctx, 'previa');
      card.src = NAMES[k] + ' · casilla ' + e.pos;
      return showCard(card);
    }
    function showCard(card) {
      return new Promise(function (res) {
        var sheet = G.sheet('<div class="cardslot"></div><div class="acts"><button type="button" class="btn pri ok">Hecho</button></div>', { cls: 'cards', locked: true, onClose: function () { G.stopTimer(); res(); } });
        var el = G.cardEl(card); $('.cardslot', sheet).appendChild(el); G.refit(el);
        SFX.flip();
        $('.ok', sheet).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
      });
    }
    function say(e, icon, title, html) {
      return showCard({ kind: 'text', label: title, icon: 'E', theme: 'mesa', html: '<span class="oic" style="background:' + COLORS[icon] + '"><img alt="" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(ICONS[icon]) + '"></span>' + html, foot: '', A: e.p });
    }
    async function win(e) {
      over = true; btn.disabled = true;
      SFX.win(); G.confetti(180);
      board.setCurrent(e.id);
      board.celebrate(63);
      hud();
      await G.wait(1400);
      var v = await G.modal({ icon: G.KIC.E, title: '¡' + esc(e.p.name) + ' gana!', html: '<p>' + G.render('Ha llegado a la meta. Todos los demás beben {S2}.', {}) + '</p>', buttons: [{ label: 'Salir', value: 'out' }, { label: 'Revancha', value: 'again', cls: 'pri' }], locked: true });
      if (v === 'again') play(styles); else G.home();
    }

    /* montar el tablero 3D */
    var ld = G.loader(host, 'Montando el tablero…');
    G.load3D().then(async function (G3D) {
      if (over) return;
      if (!G3D.supported()) throw new Error('sin webgl');
      board = G3D.createOcaBoard(host, { icons: ICONS, count: list.length, onHit: function (k) { SFX.clack(k); } });
      deal();
      await board.setCells(cells, false);
      await Promise.all(list.map(function (e) { var tk = G.TOKENS[e.p.token] ? e.p.token : 'peon'; return board.addPawn({ id: e.id, color: e.p.color, token: tk, tokenSVG: G.TOKENS[tk].d, name: e.p.name }, e.slot); }));
      board.overview(true);
      ld.done();
      await G.wait(700);
      if (over) return;
      turn = rnd(list.length);
      G.toast('Empieza ' + cur().p.name);
      startTurn();
    }).catch(function (err) {
      ld.done();
      if (over) return;
      host.innerHTML = '<p class="nowebgl">No se pudo cargar el tablero 3D en este navegador.</p>';
      console.error(err);
    });
    G.onLeave = function () { over = true; if (board) board.dispose(); board = G.halted(); };
  }
})();
