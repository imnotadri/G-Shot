/* G-SHOT · Trivial de tablero: rueda con seis radios, quesitos y tragos */
(function () {
  'use strict';
  var G = window.G, $ = G.$, $$ = G.$$, esc = G.esc, pick = G.pick, shuffle = G.shuffle, RUN = G.RUN;
  var CATS = ['Geografía', 'Historia', 'Ciencia', 'Deportes', 'Cine y series', 'Música'];
  var COL = ['#3d7bff', '#ffc93c', '#22c55e', '#ff8a00', '#ff2e63', '#a855f7'];
  var DARK = ['#1c3f99', '#a87a00', '#137a37', '#b35c00', '#a5103a', '#6b21a8'];
  var CX = 500, CY = 500, RING = 42;
  function P(r, a) { var t = (a - 90) * Math.PI / 180; return [CX + r * Math.cos(t), CY + r * Math.sin(t)]; }
  function f1(n) { return Math.round(n * 10) / 10; }
  function sector(r1, r2, a0, a1) {
    var p1 = P(r2, a0), p2 = P(r2, a1), p3 = P(r1, a1), p4 = P(r1, a0);
    return 'M' + f1(p1[0]) + ' ' + f1(p1[1]) + 'A' + r2 + ' ' + r2 + ' 0 0 1 ' + f1(p2[0]) + ' ' + f1(p2[1]) + 'L' + f1(p3[0]) + ' ' + f1(p3[1]) + 'A' + r1 + ' ' + r1 + ' 0 0 0 ' + f1(p4[0]) + ' ' + f1(p4[1]) + 'Z';
  }

  /* ───────── el tablero como grafo ───────── */
  function buildBoard() {
    var N = {}, step = 360 / RING;
    for (var i = 0; i < RING; i++) {
      var k = Math.floor(i / 7), j = i % 7, a = i * step;
      var n = { id: 'r' + i, a: a, adj: [] };
      if (j === 0) { n.hq = true; n.cat = k; }
      else if (j === 4) { n.again = true; }
      else n.cat = (k + j) % 6;
      n.xy = P(n.hq ? 437 : 437, a);
      N[n.id] = n;
    }
    for (i = 0; i < RING; i++) { N['r' + i].adj.push('r' + ((i + 1) % RING), 'r' + ((i + RING - 1) % RING)); }
    for (var s = 0; s < 6; s++) {
      var hq = 'r' + (s * 7), ang = s * 7 * step;
      for (var t = 1; t <= 5; t++) {
        var id = 's' + s + '_' + t, rr = 352 - (t - 1) * 52;
        N[id] = { id: id, a: ang, cat: (s + t + 1) % 6, adj: [], xy: P(rr, ang), spoke: true, r: rr };
        if (t === 1) { N[id].adj.push(hq); N[hq].adj.push(id); }
        else { N[id].adj.push('s' + s + '_' + (t - 1)); N['s' + s + '_' + (t - 1)].adj.push(id); }
      }
      N['s' + s + '_5'].adj.push('h');
    }
    N.h = { id: 'h', hub: true, xy: [CX, CY], adj: ['s0_5', 's1_5', 's2_5', 's3_5', 's4_5', 's5_5'] };
    return N;
  }
  /* destinos a exactamente n pasos sin volver por donde se pasa */
  function targets(N, from, n) {
    var out = {};
    (function go(id, left, path) {
      if (!left) { if (id !== from) out[id] = path; return; }
      N[id].adj.forEach(function (nx) { if (path.indexOf(nx) < 0) go(nx, left - 1, path.concat(nx)); });
    })(from, n, [from]);
    return out;
  }

  function wedgeSVG(have, size) {
    var h = '<svg viewBox="-12 -12 24 24" class="tvw" style="width:' + size + 'px;height:' + size + 'px" aria-hidden="true"><circle r="11.2" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.55)" stroke-width="1"/>';
    for (var k = 0; k < 6; k++) {
      var a0 = (k * 60 - 90) * Math.PI / 180, a1 = ((k + 1) * 60 - 90) * Math.PI / 180, r = 10;
      if (have.indexOf(k) >= 0) h += '<path d="M0 0L' + f1(r * Math.cos(a0)) + ' ' + f1(r * Math.sin(a0)) + 'A' + r + ' ' + r + ' 0 0 1 ' + f1(r * Math.cos(a1)) + ' ' + f1(r * Math.sin(a1)) + 'Z" fill="' + COL[k] + '" stroke="#0d0a10" stroke-width=".7"/>';
    }
    return h + '</svg>';
  }
  G.wedgeSVG = wedgeSVG;

  function boardSVG(N, tex) {
    var step = 360 / RING, g = '';
    g += '<defs><radialGradient id="tvbg" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#2b2140"/><stop offset="1" stop-color="#120d1a"/></radialGradient>' +
      '<radialGradient id="tvsh" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      COL.map(function (c, k) { return '<linearGradient id="tvc' + k + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="' + DARK[k] + '"/></linearGradient>'; }).join('') +
      '<filter id="tvds" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-opacity=".45"/></filter></defs>';
    g += '<circle cx="500" cy="500" r="498" fill="url(#tvbg)"/><circle cx="500" cy="500" r="498" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3"/>';
    g += '<circle cx="500" cy="500" r="384" fill="rgba(0,0,0,.25)"/>';
    /* anillo */
    for (var i = 0; i < RING; i++) {
      var n = N['r' + i], a0 = n.a - step / 2 + 0.9, a1 = n.a + step / 2 - 0.9;
      var r1 = n.hq ? 380 : 396, r2 = n.hq ? 494 : 478;
      var fill = n.again ? '#2a2433' : 'url(#tvc' + n.cat + ')';
      g += '<g class="tvn" data-id="' + n.id + '"><path d="' + sector(r1, r2, a0, a1) + '" fill="' + fill + '" stroke="#0d0a10" stroke-width="3"/>';
      if (n.hq) {
        var c = P(437, n.a);
        g += '<circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="27" fill="rgba(0,0,0,.25)"/><path transform="translate(' + f1(c[0]) + ' ' + f1(c[1]) + ') rotate(' + n.a + ')" d="M0 0L-15 -20A25 25 0 0 1 15 -20Z" fill="#fff" stroke="#0d0a10" stroke-width="2"/>';
      } else if (n.again) {
        var d = P(437, n.a);
        g += '<g transform="translate(' + f1(d[0]) + ' ' + f1(d[1]) + ') rotate(' + n.a + ')"><rect x="-14" y="-14" width="28" height="28" rx="6" fill="#fff"/><circle cx="-6" cy="-6" r="3" fill="#2a2433"/><circle cx="6" cy="6" r="3" fill="#2a2433"/><circle cx="0" cy="0" r="3" fill="#2a2433"/></g>';
      }
      g += '</g>';
    }
    /* radios */
    for (var s = 0; s < 6; s++) {
      for (var t = 1; t <= 5; t++) {
        var m = N['s' + s + '_' + t], q = m.xy;
        g += '<g class="tvn" data-id="' + m.id + '"><rect x="-34" y="-23" width="68" height="46" rx="10" transform="translate(' + f1(q[0]) + ' ' + f1(q[1]) + ') rotate(' + m.a + ')" fill="url(#tvc' + m.cat + ')" stroke="#0d0a10" stroke-width="3"/></g>';
      }
    }
    /* centro */
    g += '<g class="tvn" data-id="h"><circle cx="500" cy="500" r="104" fill="#0d0a10"/>';
    for (var k = 0; k < 6; k++) g += '<path d="' + sector(40, 98, k * 60 - 30 + 1.5, k * 60 + 30 - 1.5) + '" fill="url(#tvc' + k + ')"/>';
    g += '<circle cx="500" cy="500" r="38" fill="#16121b" stroke="rgba(255,255,255,.25)" stroke-width="2"/><text x="500" y="514" text-anchor="middle" font-size="40" font-weight="900" fill="#fff" font-family="Arial, Helvetica, sans-serif" class="tvg">G</text></g>';
    g += '<circle cx="500" cy="500" r="498" fill="url(#tvsh)" pointer-events="none" opacity=".35"/>';
    if (!tex) g += '<g class="tvtg"></g><g class="tvtok"></g>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"' + (tex ? ' width="2048" height="2048"' : ' class="tvb" aria-label="Tablero de Trivial"') + '>' + g + '</svg>';
  }

  var PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  function dieSVG(n) { return '<svg viewBox="-30 -30 60 60" class="tvd" aria-label="Dado: ' + n + '"><rect x="-27" y="-27" width="54" height="54" rx="12" fill="#fff" stroke="#e5e0ea" stroke-width="2"/>' + PIPS[n].map(function (p) { return '<circle cx="' + p[0] * 13 + '" cy="' + p[1] * 13 + '" r="5.6" fill="#16121b"/>'; }).join('') + '</svg>'; }

  RUN.trivial = async function () {
    var cfg = G.cfg('trivial'), meta = +(cfg.meta || 4), players = G.act().slice(), t0 = Date.now();
    var N = buildBoard(), pos = {}, wedges = {}, turns = G.Turns(players), A = turns.next(), used = {}, stats = { ok: {}, ko: {} };
    var pool = CATS.map(function (c, k) { var l = (GS.trivial[c] || []).slice(); if (k === 0 || k === 1) l = l.concat((GS.trivial['España y cultura'] || []).filter(function (_, i) { return i % 2 === k; })); return l; });
    players.forEach(function (p) { pos[p.id] = 'h'; wedges[p.id] = []; });
    var sh = G.shell({ mode: 'trivial', finish: true, title: 'Trivial', sub: 'Gana quien consiga ' + meta + ' quesitos y acierte en el centro', theme: 'trivial', players: false, confirmExit: 'Se perderá cómo va el tablero.',
      onFinish: function () { end(null); },
      onGear: function () { G.modeSettings('trivial', function () { meta = +(G.cfg('trivial').meta || 4); sh.sub('Gana quien consiga ' + meta + ' quesitos y acierte en el centro'); strip(); }); } });
    sh.stage.classList.add('col');
    sh.stage.innerHTML = '<div class="tvwrap"></div><div class="tvpanel"><div class="tvturn"></div><div class="tvdie">' + dieSVG(5) + '</div></div><div class="tvstrip"></div>';
    var wrapEl = $('.tvwrap', sh.stage), turnEl = $('.tvturn', sh.stage), dieEl = $('.tvdie', sh.stage), stripEl = $('.tvstrip', sh.stage);
    var svg = null, tokG = null, tgG = null, b3 = null;
    /* tablero en 3D (como la Oca); si el móvil no puede, en plano */
    var ld = G.loader(wrapEl, 'Montando el tablero…');
    try {
      var G3D = await G.load3D();
      if (!sh.root.isConnected) return;
      if (!G3D.supported() || !G3D.createTrivialBoard) throw new Error('sin 3D');
      var nodes = {}; Object.keys(N).forEach(function (k) { nodes[k] = N[k].xy; });
      b3 = G3D.createTrivialBoard(wrapEl, { nodes: nodes, onHit: function (k) { SFX.clack && SFX.clack(k); } });
      await b3.setSVG(boardSVG(N, true));
      players.forEach(function (p) { b3.addPawn(p, pos[p.id]); });
      wrapEl.classList.add('is3d'); $('.tvdie', sh.stage).style.display = 'none'; G.trivialBoard = b3; G.trivialNodes = N;
      G.onLeave = function () { try { b3.dispose(); } catch (e) {} b3 = G.halted(); };
    } catch (e) {
      b3 = null;
      wrapEl.insertAdjacentHTML('beforeend', boardSVG(N));
      svg = $('.tvb', wrapEl); tokG = $('.tvtok', svg); tgG = $('.tvtg', svg);
      svg.addEventListener('click', function (ev) {
        if (state !== 'move') return;
        var g = ev.target.closest('.tvh, .tvn'); if (!g) return;
        if (opts && opts[g.dataset.id]) move(g.dataset.id);
      });
    }
    ld.done();
    var state = 'roll', busy = false, opts = null;

    function strip() {
      stripEl.innerHTML = players.map(function (p) { return '<span class="tvp' + (p === A ? ' on' : '') + '">' + wedgeSVG(wedges[p.id], 26) + '<b>' + esc(p.name) + '</b><i>' + wedges[p.id].length + '/' + meta + '</i></span>'; }).join('');
    }
    function tokens() {
      if (b3) { b3.setCurrent(A.id); return; }
      var at = {};
      players.forEach(function (p) { (at[pos[p.id]] = at[pos[p.id]] || []).push(p); });
      players.forEach(function (p) {
        var id = pos[p.id], list = at[id], i = list.indexOf(p), n = list.length, xy = N[id].xy;
        var off = n > 1 ? [Math.cos(i / n * 6.283) * 26, Math.sin(i / n * 6.283) * 26] : [0, 0];
        var el = $('.tvt[data-id="' + p.id + '"]', tokG);
        if (!el) {
          el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          el.setAttribute('class', 'tvt'); el.dataset.id = p.id;
          el.innerHTML = '<circle r="27" fill="' + p.color + '" stroke="#fff" stroke-width="6" filter="url(#tvds)"/><text y="10" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">' + esc((p.name || '?').charAt(0).toUpperCase()) + '</text>';
          tokG.appendChild(el);
        }
        el.classList.toggle('on', p === A);
        el.style.transform = 'translate(' + f1(xy[0] + off[0]) + 'px,' + f1(xy[1] + off[1]) + 'px)';
      });
      var cur = $('.tvt[data-id="' + A.id + '"]', tokG); if (cur) tokG.appendChild(cur);
    }
    function ctrls(html, go, dis) { sh.ctrls.innerHTML = '<button type="button" class="btn pri wide">' + html + '</button>'; var b = $('button', sh.ctrls); b.disabled = !!dis; if (go) b.addEventListener('click', go); }
    function turnUI(msg) {
      turnEl.innerHTML = '<span>Turno de ' + G.pill(A) + '</span><small>' + (msg || (wedges[A.id].length >= meta ? '¡Tiene ' + meta + ' quesitos! A por el centro.' : 'Tira el dado y elige casilla.')) + '</small>';
      strip(); tokens();
      ctrls(G.ic.dice + 'Tirar el dado', roll);
      if (G.room) G.room.turn(A, 'Tirar el dado', function () { roll(); });
      state = 'roll';
    }
    async function roll() {
      if (busy || state !== 'roll') return;
      busy = true; ctrls(G.ic.dice + 'Tirando…', null, true);
      if (G.room) G.room.turn(null);
      var n = 1;
      if (b3) { SFX.rattle && SFX.rattle(); n = +(await b3.roll(A.id)) || 1; }
      else {
        SFX.rattle && SFX.rattle();
        for (var i = 0; i < 9; i++) { n = 1 + Math.floor(Math.random() * 6); dieEl.innerHTML = dieSVG(n); dieEl.firstChild.style.transform = 'rotate(' + (i * 37 % 90 - 45) + 'deg) scale(.92)'; await G.wait(55 + i * 12); }
        dieEl.firstChild.style.transform = 'none';
        SFX.clack && SFX.clack(1);
      }
      var T = targets(N, pos[A.id], n), ids = Object.keys(T);
      busy = false;
      if (!ids.length) { turnUI('No hay casilla a ' + n + '. Pasa el turno.'); return next(); }
      state = 'move'; opts = T;
      turnEl.querySelector('small').textContent = 'Ha sacado un ' + n + ': toca la casilla brillante a la que vas.';
      ctrls('Elige casilla en el tablero', null, true);
      if (b3) b3.setTargets(ids.map(function (id) { return { id: id, xy: N[id].xy }; }), function (id) { move(id); });
      else tgG.innerHTML = ids.map(function (id) { var xy = N[id].xy; return '<circle class="tvh" data-id="' + id + '" cx="' + f1(xy[0]) + '" cy="' + f1(xy[1]) + '" r="34"/>'; }).join('');
      if (ids.length === 1) setTimeout(function () { move(ids[0]); }, 600);
    }
    async function move(id) {
      if (state !== 'move') return;
      state = 'busy'; var path = opts[id];
      if (b3) { b3.setTargets([]); b3.focus(A.id); for (var j = 1; j < path.length; j++) { pos[A.id] = path[j]; SFX.hop && SFX.hop(j); await b3.hop(A.id, path[j], 230); } setTimeout(function () { b3.overview(); }, 500); }
      else { tgG.innerHTML = ''; for (var i = 1; i < path.length; i++) { pos[A.id] = path[i]; tokens(); SFX.hop && SFX.hop(i); await G.wait(210); } }
      land(N[id]);
    }
    function land(n) {
      if (n.again) { G.toast('¡Tira otra vez!'); SFX.event && SFX.event(); return turnUI('Casilla de tirar otra vez.'); }
      if (n.hub) {
        if (wedges[A.id].length >= meta) return ask(Math.floor(Math.random() * 6), 'final');
        return ask(Math.floor(Math.random() * 6), 'hub');
      }
      ask(n.cat, n.hq ? 'hq' : 'normal');
    }
    var hard = CATS.map(function (c) { return ((GS.trivialHard || {})[c] || []).slice(); });
    function question(cat, kind) {
      /* en los quesitos y en la final, más difícil */
      var ph = kind === 'final' ? 0.75 : kind === 'hq' ? 0.45 : kind === 'hub' ? 0.3 : 0.1;
      var hl = hard[cat].filter(function (q) { return !used[q[0]]; });
      if (hl.length && Math.random() < ph) { var hq = pick(hl); used[hq[0]] = 1; var ho = shuffle(hq.slice(1)); return { q: hq[0], opts: ho, ok: ho.indexOf(hq[1]), hard: true }; }
      var list = pool[cat], free = list.filter(function (q) { return !used[q[0]]; });
      if (!free.length) { list.forEach(function (q) { delete used[q[0]]; }); free = list; }
      var q = pick(free); used[q[0]] = 1;
      var opt = shuffle(q.slice(1));
      return { q: q[0], opts: opt, ok: opt.indexOf(q[1]) };
    }
    function ask(cat, kind) {
      var Q = question(cat, kind);
      var c = { kind: 'trivia', label: (kind === 'final' ? 'Pregunta final' : kind === 'hq' ? 'Quesito' : 'Pregunta') + (Q.hard ? ' · difícil' : ''), icon: 'T', theme: 'trivial', A: A, reader: A, q: Q.q, opts: Q.opts, ok: Q.ok, foot: '' };
      var res = null;
      c.onAnswer = function (ok) { res = ok; (ok ? stats.ok : stats.ko)[A.id] = ((ok ? stats.ok : stats.ko)[A.id] || 0) + 1; setTimeout(function () { $('.tvgo', sheet).disabled = false; }, 250); };
      var sheet = G.sheet('<div class="tvqh" style="--qc:' + COL[cat] + '"><span class="tvqc"></span><b>' + esc(CATS[cat]) + '</b>' + (kind === 'hq' && wedges[A.id].indexOf(cat) < 0 ? '<small>¡Acierta y te llevas el quesito!</small>' : kind === 'final' ? '<small>Acierta y ganas la partida</small>' : '') + '</div><div class="cardslot"></div><div class="acts"><button type="button" class="btn pri tvgo" disabled>Seguir</button></div>', { cls: 'cards tvq', onClose: function () { after(cat, kind, res); } });
      var el = G.cardEl(c); $('.cardslot', sheet).appendChild(el); G.refit(el);
      if (G.night) G.night.seen(c);
      if (G.room) G.room.card(c);
      $('.tvgo', sheet).addEventListener('click', function () { G.closeLayer(); });
    }
    function after(cat, kind, ok) {
      if (ok == null) return next();
      if (!ok) { G.toast(A.name + ' falla y pasa el turno'); return next(); }
      if (kind === 'final') return end(A);
      if (kind === 'hq' && wedges[A.id].indexOf(cat) < 0) {
        wedges[A.id].push(cat); SFX.win && SFX.win(); G.confetti(70, [COL[cat], '#ffffff']);
        G.toast(A.name + ' gana el quesito de ' + CATS[cat] + ' y reparte ' + G.sipsTxt(true));
      }
      turnUI('¡Acierto! Sigue tirando.');
    }
    function next() { A = turns.next(); setTimeout(function () { turnUI(); }, 350); }
    function end(w) {
      if (G.room) G.room.turn(null);
      var aw = [];
      var best = 0, who = [];
      players.forEach(function (p) { var v = wedges[p.id].length; if (v > best) { best = v; who = [p]; } else if (v === best && v) who.push(p); });
      if (!w && who.length === 1) w = who[0];
      if (best && who.length <= 2) aw.push({ ic: 'star', t: ['El coleccionista de quesitos', 'La coleccionista de quesitos', 'Colección de quesitos'], who: who, line: best + (best === 1 ? ' quesito' : ' quesitos') });
      G.finishNight({ mode: 'trivial', title: 'Trivial', players: players, awards: aw,
        winner: w ? { p: w, t: ['Gana el Trivial', 'Gana el Trivial', 'Gana el Trivial'], line: wedges[w.id].length + ' quesitos' + (best >= meta ? ' y la pregunta final' : '') } : null,
        nums: [[Object.keys(stats.ok).reduce(function (a, k) { return a + stats.ok[k]; }, 0), 'aciertos'], [Object.keys(stats.ko).reduce(function (a, k) { return a + stats.ko[k]; }, 0), 'fallos'], [players.reduce(function (a, p) { return a + wedges[p.id].length; }, 0), 'quesitos'], [Math.max(1, Math.round((Date.now() - t0) / 60000)) + ' min', 'jugando']]
      }).then(function (v) { if (v === 'more' && w) { players.forEach(function (p) { pos[p.id] = 'h'; wedges[p.id] = []; if (b3) b3.place(p.id, 'h'); }); G.toast('Partida nueva: todos al centro'); turnUI(); } });
    }
    turnUI();
  };
})();
