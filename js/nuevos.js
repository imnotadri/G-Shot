/* G-SHOT · juegos nuevos: Solo en caso de fiesta, Cultura chupística, y Kings Cup */
(function () {
  'use strict';
  var G = window.G, S = G.S, $ = G.$, $$ = G.$$, esc = G.esc, pick = G.pick, shuffle = G.shuffle, RUN = G.RUN, MODES = G.MODES;
  var VCH = { chill: 'c', fiesta: 'f', salseo: 's', x18: 'x', xxx: 'x' };
  var ST5 = ['chill', 'fiesta', 'salseo', 'x18'];
  function ico(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  Object.assign(G.KIC, {
    EX: ico('<path d="M4 5.5h16v10H10l-5 4v-4H4Z"/><path d="M12 8.3v3.4M12 13.6v.2"/>'),
    SO: ico('<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
    RO: ico('<path d="M6 18v-5a6 6 0 0 1 12 0v5"/><path d="M4 18h16v3H4ZM12 3v2M4.2 6.2l1.4 1.4M19.8 6.2l-1.4 1.4"/>'),
    BL: ico('<path d="M4 20h4L19 9l-4-4L4 16Z"/><path d="M13.5 6.5l4 4"/>'),
    CU: ico('<path d="M4 5.5C6.5 4.3 9.5 4.3 12 6c2.5-1.7 5.5-1.7 8-.5v13c-2.5-1.2-5.5-1.2-8 .5-2.5-1.7-5.5-1.7-8-.5Z"/><path d="M12 6v13"/>'),
    KC: ico('<path d="M4 18h16l1.5-10-5.5 4L12 5l-4 7-5.5-4Z"/><path d="M5 21h14"/>'),
    PI: ico('<path d="M12 3 21.5 20h-19Z"/><path d="M7.3 12h9.4M4.9 16.2h14.2"/>')
  });

  MODES.encaso = { tab: 'fiesta', wide: true, title: 'Solo en caso de fiesta', sub: 'Cúmplela y te la quedas', theme: 'encaso', min: 2, styles: ST5, events: false,
    opts: [{ k: 'mazo', l: 'Cartas en el mazo', s: 'La partida acaba al vaciarse', v: [['40', '40'], ['60', '60'], ['90', '90']], d: '60' }] };
  MODES.cultura = { tab: 'fiesta', title: 'Cultura chupística', sub: 'Por turnos y a contrarreloj', theme: 'cultura', min: 2, styles: ST5, events: false,
    opts: [{ k: 'secs', l: 'Tiempo por turno', v: [['4', '4 s'], ['6', '6 s'], ['8', '8 s'], ['10', '10 s']], d: '6' }] };
  MODES.kingscup = { tab: 'mesa', wide: true, title: 'Kings Cup', sub: 'Cada carta, una norma', theme: 'kingscup', min: 2, styles: ST5, events: false };
  /* ───────── utilidades ───────── */
  /* elige una entrada [texto, estilos] respetando los estilos marcados */
  function styledPick(list, ctx, used) {
    return G.withStyles(ctx, function (st, strict) {
      var v = VCH[st];
      var pool = list.filter(function (e) { return e[1].indexOf(v) >= 0 && !(used && used[e[0]]); });
      if (!pool.length && !strict) pool = list.filter(function (e) { return e[1].indexOf(v) >= 0; });
      if (!pool.length) return null;
      var e = pick(pool); if (used) used[e[0]] = 1;
      return { e: e, st: st };
    });
  }
  /* hoja para elegir a alguien tocando su ficha */
  function pickPlayer(title, list, sub) {
    return new Promise(function (res) {
      var done = false;
      var sh = G.sheet('<h2 class="stitle">' + esc(title) + '</h2>' + (sub ? '<p class="shint">' + sub + '</p>' : '') +
        '<div class="pgrid' + (list.length > 8 ? ' many' : '') + '">' + list.map(function (p) { return '<button type="button" data-id="' + p.id + '">' + G.avatar(p, 'big') + '<span>' + esc(p.name) + '</span></button>'; }).join('') + '</div>' +
        '<div class="acts"><button type="button" class="btn ghostb no">Cancelar</button></div>', { onClose: function () { if (!done) { done = true; res(null); } } });
      $('.pgrid', sh).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var p = list.filter(function (q) { return q.id === b.dataset.id; })[0];
        done = true; G.closeLayer(); res(p || null);
      });
      $('.no', sh).addEventListener('click', function () { G.closeLayer(); });
    });
  }
  G.pickPlayer = pickPlayer;
  function others(list, p) { return list.filter(function (q) { return q !== p; }); }
  function mins(t0) { var m = Math.max(1, Math.round((Date.now() - t0) / 60000)); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h'; }
  /* la carta vuela hasta la ficha de quien se la queda */
  function fly(from, to) {
    if (!from || !to) return;
    var a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    var f = document.createElement('div'); f.className = 'flyc';
    f.style.left = (a.left + a.width / 2 - 22) + 'px'; f.style.top = (a.top + a.height / 2 - 30) + 'px';
    document.body.appendChild(f);
    var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    f.animate([{ transform: 'scale(1.6) rotate(-8deg)', opacity: 0 }, { transform: 'scale(1.3) rotate(-4deg)', opacity: 1, offset: 0.2 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.45) rotate(12deg)', opacity: 0.9 }], { duration: 620, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = function () {
      f.remove(); to.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,1.6,.5,1)' });
    };
  }
  function slotCard(slot, card) {
    G.stopTimer(); slot.innerHTML = '';
    var el = G.cardEl(card); slot.appendChild(el); G.refit(el);
    if (G.room) G.room.card(card);
    el.animate([{ transform: 'translateY(24px) scale(.96) rotate(-1.5deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.15)' });
    return el;
  }
  function award(t, ic, who, line) { return { ic: ic, t: t, who: who, line: line }; }
  /* premio a quien más tiene de algo */
  function topAward(players, get, min, t, ic, line) {
    var best = 0, who = [];
    players.forEach(function (p) { var v = get(p) || 0; if (v > best) { best = v; who = [p]; } else if (v === best && v > 0) who.push(p); });
    if (best < min || !who.length || who.length > 2) return null;
    return award(t, ic, who, line(best));
  }

  /* ═════════════ SOLO EN CASO DE FIESTA ═════════════
     Robas carta: si la cumples te la quedas; si no, bebes y se descarta.
     Excusas para librarte, duelos, cartas rojas para todos, conductas sospechosas y cartas en blanco.
     Cuando se acaba el mazo, gana quien tenga más cartas. */
  var MIX = [['accion', 48], ['excusa', 12], ['duelo', 15], ['sospecha', 10], ['roja', 10], ['blanca', 5]];
  function buildDeck(n) {
    var out = [];
    MIX.forEach(function (m) { for (var i = 0; i < Math.round(n * m[1] / 100); i++) out.push(m[0]); });
    while (out.length < n) out.push('accion');
    out = shuffle(out.slice(0, n));
    /* que no empiece con una excusa */
    if (out[out.length - 1] === 'excusa') { var k = out.lastIndexOf('accion'); out[out.length - 1] = 'accion'; out[k] = 'excusa'; }
    return out;
  }
  RUN.encaso = async function () {
    if (!(await G.ensureStyle('encaso'))) return;
    var cfg = G.cfg('encaso'), E = GS.encaso;
    var ctx = G.ctxFor('encaso', { theme: 'previa', count: 0, styles: G.stylesOf('encaso'), ramp: G.rampOf('encaso') });
    var turns = G.Turns(ctx.players), A = turns.next(), used = {}, t0 = Date.now();
    var held = {}, exc = {}, sus = {}, st = { used: {}, caught: {}, detect: {}, duel: {} };
    var total = +(cfg.mazo || 60), deck = buildDeck(total);
    function H(p) { return held[p.id] || 0; }
    function add(p, n) { held[p.id] = Math.max(0, H(p) + (n == null ? 1 : n)); }
    function subline() { return G.subOf('encaso', deck.length + (deck.length === 1 ? ' carta' : ' cartas') + ' en el mazo'); }
    var sh = G.shell({ mode: 'encaso', finish: true, title: 'Solo en caso de fiesta', sub: subline(), theme: 'encaso', confirmExit: 'Se perderán las cartas de cada uno.',
      onFinish: function () { end(false); },
      onGear: function () { G.modeSettings('encaso', function () { ctx.styles = G.stylesOf('encaso'); ctx.ramp = G.rampOf('encaso'); sh.sub(subline()); }); },
      onPlayers: function () { ctx.players = G.act(); ctx.memo = {}; turns.set(ctx.players); if (ctx.players.indexOf(A) < 0) A = turns.next(); strip(); } });
    sh.stage.classList.add('col');
    sh.stage.innerHTML = '<div class="scs"></div><div class="cardslot"></div>';
    var stripEl = $('.scs', sh.stage), slot = $('.cardslot', sh.stage), cur = null;
    function strip() {
      var list = ctx.players;
      stripEl.classList.toggle('many', list.length > 7);
      stripEl.innerHTML = list.map(function (p) {
        var e = (exc[p.id] || []).length;
        return '<div class="sc' + (p === A ? ' on' : '') + '" data-id="' + p.id + '">' + G.avatar(p) + '<b>' + H(p) + '</b>' + (e ? '<i class="scx" title="Excusas">' + e + '</i>' : '') + (sus[p.id] ? '<i class="scs2">' + G.KIC.SO + '</i>' : '') + '<span>' + esc(p.name) + '</span></div>';
      }).join('');
    }
    function chip(p) { return $('.sc[data-id="' + p.id + '"]', stripEl); }
    function keep(p) { add(p); strip(); fly(cur, chip(p)); }
    function ctrls(btns) {
      sh.ctrls.innerHTML = '';
      btns.forEach(function (b) {
        var el = document.createElement('button'); el.type = 'button';
        el.className = 'btn ' + (b.cls || 'ghostb'); el.innerHTML = b.html;
        el.addEventListener('click', function () { if (el.disabled) return; $$('button', sh.ctrls).forEach(function (x) { x.disabled = true; }); b.go(); });
        sh.ctrls.appendChild(el);
      });
    }
    function card(o) { return Object.assign({ kind: 'text', theme: 'encaso', foot: '', A: A, reader: A, readerLabel: 'Para' }, o); }
    /* reverso: a quién le toca */
    function back() {
      sh.sub(subline()); strip();
      G.stopTimer(); slot.innerHTML = '';
      var el = document.createElement('article');
      el.className = 'card t-encaso k-back';
      el.innerHTML = '<div class="cbg"></div><div class="cin ecback"><span class="ecart">' + (window.GA ? GA.get('encaso') : '') + '</span><b class="ectl">Solo en caso de fiesta</b><span class="ecturn">Le toca a ' + G.pill(A) + '</span><small>' + deck.length + ' cartas en el mazo · toca para robar</small></div>';
      slot.appendChild(el); cur = el;
      el.addEventListener('click', function () { if (!sh.ctrls.querySelector('button:disabled')) draw(); });
      el.animate([{ transform: 'rotateY(-25deg) scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1.1)' });
      ctrls([{ cls: 'pri wide', html: G.KIC.R + 'Robar carta', go: draw }]);
      if (G.room) G.room.turn(A, 'Robar carta', function () { if (cur === el) draw(); });
    }
    function nextTurn() {
      if (!deck.length) { setTimeout(function () { end(true); }, 650); return; }
      A = turns.next(); strip();
      setTimeout(function () { if (sus[A.id]) suspectCheck(); else back(); }, 420);
    }
    function drinkBtn(c, after) {
      var n = G.sipsN(true);
      return { html: G.ic.glass + (A.noAlc ? n + ' sorbos' : n + ' tragos'), go: function () { G.night.mark(c, 'ko', G.sipsN(true)); after ? after() : nextTurn(); } };
    }
    function excuseBtn(c) {
      var n = (exc[A.id] || []).length;
      if (!n) return null;
      return { cls: 'ghostb icon exb', html: G.KIC.EX + '<i>' + n + '</i>', go: function () {
        var txt = exc[A.id][0];
        G.modal({ icon: G.KIC.EX, title: 'Excusa de ' + A.name, html: '<p class="exbig">' + esc(txt) + '</p><p>Léela en alto con convicción y te libras de esta carta sin beber.</p>', buttons: [{ label: 'Mejor no', value: false }, { label: 'Usar excusa', value: true, cls: 'pri' }] }).then(function (v) {
          if (!v) { act(pending); return; }
          exc[A.id].shift(); add(A, -1); st.used[A.id] = (st.used[A.id] || 0) + 1; G.toast(A.name + ' se libra con una excusa');
          nextTurn();
        });
      } };
    }
    var pending = null;
    function act(c) { pending = c; var b = pending.btns(); ctrls(b.filter(Boolean)); }
    function draw() {
      if (!deck.length) { end(true); return; }
      var kind = deck.pop(); ctx.count++;
      sh.sub(subline());
      var c = null;
      if (kind === 'excusa') {
        var tx = pick(E.excusas);
        c = card({ theme: 'excusa', label: 'Excusa', icon: 'EX', html: G.render('Guárdatela, {A}. Te libra de cualquier carta sin beber, una sola vez:', { A: A }) + '<span class="exq">' + esc(tx) + '</span>' });
        cur = slotCard(slot, c); G.night.seen(c);
        ctrls([{ cls: 'pri wide', html: G.ic.check + 'Me la guardo', go: function () { (exc[A.id] = exc[A.id] || []).push(tx); keep(A); nextTurn(); } }]);
        return;
      }
      if (kind === 'sospecha') {
        var r = styledPick(E.sospechas, ctx, used);
        c = card({ kind: 'mimic', theme: 'sospecha', label: 'Conducta sospechosa', icon: 'SO', word: r.e[0], st: r.st, html: G.render('{A}, léela sin que nadie la vea y hazlo hasta tu próximo turno. Si alguien te pilla, bebes y la carta es suya.', { A: A }) });
        cur = slotCard(slot, c); G.night.seen(c);
        ctrls([{ cls: 'pri wide', html: G.ic.check + 'Entendido, a disimular', go: function () { sus[A.id] = { text: r.e[0], c: c }; strip(); nextTurn(); } }]);
        return;
      }
      if (kind === 'roja') {
        var race = Math.random() < 0.5, rr = styledPick(race ? E.carreras : E.rojas, ctx, used);
        c = card({ theme: 'roja', label: race ? '¡Roja! El primero se la queda' : '¡Roja! Para todos', icon: 'RO', reader: null, st: rr.st, html: G.render(rr.e[0], { A: A }) });
        cur = slotCard(slot, c); G.night.seen(c);
        if (race) act({ btns: function () { return [{ html: 'Nadie', go: nextTurn }, { cls: 'pri', html: G.ic.check + '¿Quién ha ganado?', go: function () { pickPlayer('¿Quién ha sido el primero?', ctx.players).then(function (p) { if (p) { keep(p); nextTurn(); } else act(pending); }); } }]; } });
        else ctrls([{ cls: 'pri wide', html: G.ic.check + 'Hecho', go: nextTurn }]);
        return;
      }
      if (kind === 'duelo') {
        var B = pick(others(ctx.players, A)), dc = null, hot = ctx.styles.some(G.isHotStyle);
        if (!hot || Math.random() < 0.5) dc = G.withStyles(ctx, function (s, strict) { if (G.isHotStyle(s)) return null; var c2 = Object.assign({}, ctx, { style: s, strict: strict }); return G.draw('previa', A, c2, function (it) { return it.type === 'D'; }); });
        if (dc && dc.who && dc.who.B) B = dc.who.B;
        var html;
        if (dc && Math.random() < 0.6) html = dc.html;
        else { var rd = styledPick(E.duelos, ctx, used); html = G.render(rd.e[0], { A: A, B: B }) + ' ' + G.render('Quien pierda bebe {S}.', {}); }
        c = card({ theme: 'duelo', label: 'Duelo', icon: 'D', reader: null, html: html, st: dc ? dc.st : null, who: { B: B } });
        cur = slotCard(slot, c); G.night.seen(c);
        var win = function (p, q) { return { cls: 'duelb', html: G.avatar(p) + '<span>Gana ' + esc(p.name) + '</span>', go: function () { st.duel[p.id] = (st.duel[p.id] || 0) + 1; G.night.drink(q, G.sipsN(false)); keep(p); nextTurn(); } }; };
        ctrls([win(A, B), win(B, A)]);
        return;
      }
      if (kind === 'blanca') {
        c = card({ theme: 'blanca', label: 'Carta en blanco', icon: 'BL', html: G.render(pick(E.blancas), { A: A }) });
      } else {
        /* acción: mitad cartas propias, mitad retos y verdades del estilo */
        if (Math.random() < 0.55) {
          var ra = styledPick(E.acciones, ctx, used);
          c = card({ label: /^Confiesa|^Cuenta|^Di |^Enseña/.test(ra.e[0]) ? 'Confesión' : 'Acción', icon: /^Confiesa|^Cuenta|^Di /.test(ra.e[0]) ? 'Q' : 'R', st: ra.st, html: G.render(ra.e[0], { A: A }) });
        } else {
          c = G.vrCard(Math.random() < 0.5 ? 'r' : 'v', A, ctx);
          c.track = false; c.foot = ''; c.reader = null;
        }
      }
      c.A = A;
      cur = slotCard(slot, c); G.night.seen(c);
      act({ btns: function () { return [excuseBtn(c), drinkBtn(c), { cls: 'pri', html: G.ic.check + '¡Cumplida!', go: function () { G.night.mark(c, 'ok'); keep(A); nextTurn(); } }]; } });
    }
    /* conducta sospechosa: al volver tu turno, ¿te han pillado? */
    function suspectCheck() {
      var s = sus[A.id];
      var c = card({ theme: 'sospecha', label: 'Conducta sospechosa', icon: 'SO', reader: null, html: G.render('¿Alguien ha pillado a {A}? Decid en alto qué hacía y cuándo. Luego desvelad la carta.', { A: A }) });
      cur = slotCard(slot, c);
      ctrls([{ cls: 'pri wide', html: G.ic.eye + 'Desvelar la conducta', go: function () {
        $('.ctext', cur).innerHTML = G.render('La conducta de {A} era:', { A: A }) + '<span class="exq">' + esc(s.text) + '</span>'; G.refit(cur);
        ctrls([{ html: 'Nadie la pilló', go: function () { delete sus[A.id]; keep(A); setTimeout(back, 650); } },
          { cls: 'pri', html: G.ic.eye + '¡La han pillado!', go: function () {
            pickPlayer('¿Quién lo ha adivinado?', others(ctx.players, A), G.render('{A} bebe {S2} y la carta es para quien le pilló.', { A: A })).then(function (p) {
              delete sus[A.id];
              if (p) { st.caught[A.id] = (st.caught[A.id] || 0) + 1; st.detect[p.id] = (st.detect[p.id] || 0) + 1; G.night.drink(A, G.sipsN(true)); keep(p); }
              setTimeout(back, 650);
            });
          } }]);
      } }]);
    }
    function standings() { return ctx.players.slice().sort(function (a, b) { return H(b) - H(a); }); }
    function end(over) {
      var list = standings(), w = list[0], tie = list.filter(function (p) { return H(p) === H(w); });
      var aw = [
        topAward(ctx.players, function (p) { return st.used[p.id]; }, 1, ['El rey de las excusas', 'La reina de las excusas', 'Realeza de las excusas'], 'salseo', function (n) { return n + (n === 1 ? ' excusa usada' : ' excusas usadas'); }),
        topAward(ctx.players, function (p) { return st.detect[p.id]; }, 1, ['El detective', 'La detective', 'Ojo de halcón'], 'eye', function (n) { return 'Ha pillado ' + n + (n === 1 ? ' conducta sospechosa' : ' conductas sospechosas'); }),
        topAward(ctx.players, function (p) { return st.caught[p.id]; }, 1, ['El pillado', 'La pillada', 'Pillada de la partida'], 'mask', function (n) { return 'Le han pillado ' + n + (n === 1 ? ' vez' : ' veces'); }),
        topAward(ctx.players, function (p) { return st.duel[p.id]; }, 2, ['El duelista', 'La duelista', 'Duelista de la partida'], 'bolt', function (n) { return n + ' duelos ganados'; })
      ].filter(Boolean);
      var N = G.night.get() || {};
      if (over) G.toast('¡Se acabó el mazo!');
      G.finishNight({ mode: 'encaso', title: 'Solo en caso de fiesta', players: ctx.players, awards: aw,
        winner: H(w) ? { p: w, t: ['Gana la fiesta', 'Gana la fiesta', 'Gana la fiesta'], line: (tie.length > 1 ? 'Empate a ' : '') + H(w) + (H(w) === 1 ? ' carta' : ' cartas') } : null,
        nums: [[total - deck.length, 'robadas'], [ctx.players.reduce(function (a, p) { return a + H(p); }, 0), 'guardadas'], [N.ko || 0, 'rajadas'], [mins(t0), 'jugando']]
      }).then(function (v) {
        if (v === 'more' && !deck.length) { deck = buildDeck(total); held = {}; exc = {}; sus = {}; G.toast('Mazo nuevo: empieza otra partida'); back(); }
      });
    }
    strip(); back();
  };

  /* ═════════════ CULTURA CHUPÍSTICA ═════════════ */
  function cultCats() {
    return (GS.bomba || []).map(function (t) { return [t, 'cf']; }).concat(GS.cultura || [], (GS.bomba18 || []).map(function (t) { return [t, 'x']; }));
  }
  RUN.cultura = async function () {
    if (!(await G.ensureStyle('cultura'))) return;
    var cfg = G.cfg('cultura'), CATS = cultCats();
    var ctx = G.ctxFor('cultura', { theme: 'cultura', count: 0, styles: G.stylesOf('cultura'), ramp: G.rampOf('cultura') });
    var turns = G.Turns(ctx.players), A = turns.next(), used = {}, t0 = Date.now();
    var raf = 0, tEnd = 0, secs = +(cfg.secs || 6), lastTick = 0, round = 0, ans = 0, stats = { ans: {}, blank: {} }, rounds = 0, totalAns = 0, cat = null, state = 'ready';
    var sh = G.shell({ mode: 'cultura', finish: true, title: 'Cultura chupística', sub: G.subOf('cultura', 'decid por turnos sin repetir'), theme: 'cultura',
      onFinish: finish,
      onGear: function () { stop(); G.modeSettings('cultura', function () { ctx.styles = G.stylesOf('cultura'); ctx.ramp = G.rampOf('cultura'); secs = +(G.cfg('cultura').secs || 6); sh.sub(G.subOf('cultura', 'decid por turnos sin repetir')); }); },
      onPlayers: function () { ctx.players = G.act(); turns.set(ctx.players); if (ctx.players.indexOf(A) < 0) A = turns.next(); } });
    sh.stage.classList.add('col');
    sh.stage.innerHTML = '<div class="cardslot"></div><div class="cubar"><div class="cufill"></div><span class="cuwho"></span><b class="cusec"></b></div>';
    var slot = $('.cardslot', sh.stage), bar = $('.cubar', sh.stage), cur = null;
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    G.onLeave = stop;
    function who() { $('.cuwho', bar).innerHTML = (state === 'run' ? 'Le toca a ' : state === 'ready' ? 'Empieza ' : '') + G.pill(A); }
    function setBar(f, s) { $('.cufill', bar).style.transform = 'scaleX(' + Math.max(0, f) + ')'; $('.cusec', bar).textContent = s; bar.classList.toggle('hurry', state === 'run' && f < 0.35); }
    function ctrls(btns) {
      sh.ctrls.innerHTML = '';
      btns.forEach(function (b) { var el = document.createElement('button'); el.type = 'button'; el.className = 'btn ' + (b.cls || 'ghostb'); el.innerHTML = b.html; el.addEventListener('click', b.go); sh.ctrls.appendChild(el); });
    }
    function newCat() {
      stop(); state = 'ready'; ctx.count++;
      var r = styledPick(CATS, ctx, used) || { e: [pick(GS.bomba), 'c'], st: 'chill' };
      cat = r.e[0];
      var c = { kind: 'text', theme: 'cultura', label: 'Cultura chupística', icon: 'CU', st: r.st, src: G.STYLES[r.st] ? G.STYLES[r.st].n : '', html: '<span class="cukick">Cultura chupística, nombres de…</span>' + esc(cat), foot: G.render('Por turnos, sin repetir. Quien se quede en blanco o repita, bebe {S2}.', {}) };
      cur = slotCard(slot, c);
      round = 0; who(); setBar(1, secs + ' s');
      ctrls([{ html: G.ic.dice + 'Otra', go: newCat }, { cls: 'pri', html: G.ic.play + 'Empezar', go: start }]);
    }
    function start() {
      state = 'run'; rounds++; G.night.seen({ A: A, it: {} });
      ctrls([{ html: 'Fallo o repetida', go: function () { boom(false); } }, { cls: 'pri', html: G.ic.check + '¡Dicho! Siguiente', go: said }]);
      turn();
    }
    function turn() {
      who(); stop(); tEnd = performance.now() + secs * 1000; lastTick = 0;
      var loop = function (now) {
        var left = (tEnd - now) / 1000;
        if (left <= 0) { setBar(0, '0'); boom(true); return; }
        setBar(left / secs, Math.ceil(left) + ' s');
        var s = Math.ceil(left); if (s <= 3 && s !== lastTick) { lastTick = s; SFX.tick && SFX.tick(); }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    function said() {
      if (state !== 'run') return;
      ans++; totalAns++; round++; stats.ans[A.id] = (stats.ans[A.id] || 0) + 1;
      A = turns.next(); turn();
      $('.cubar', sh.stage).animate([{ transform: 'scale(1.03)' }, { transform: 'none' }], { duration: 180 });
    }
    function boom(timeout) {
      if (state !== 'run') return;
      stop(); state = 'boom'; SFX.boom && SFX.boom();
      stats.blank[A.id] = (stats.blank[A.id] || 0) + 1; G.night.drink(A, G.sipsN(true));
      var c = { kind: 'text', theme: 'bomba', label: timeout ? '¡Tiempo!' : '¡Fallo!', icon: 'B', A: A, html: G.render(timeout ? '¡A {A} se le acabó el tiempo! Bebe {S2}.' : '{A} se ha quedado en blanco o ha repetido. Bebe {S2}.', { A: A }), foot: round ? round + (round === 1 ? ' respuesta' : ' respuestas') + ' en esta ronda · «' + esc(cat) + '»' : '«' + esc(cat) + '»' };
      cur = slotCard(slot, c);
      var scr = $('.screen', G.app); if (scr) scr.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(-4px)' }, { transform: 'none' }], { duration: 360 });
      who(); setBar(0, '');
      /* quien pierde empieza la siguiente */
      ctrls([{ cls: 'pri wide', html: G.ic.next + 'Nueva categoría', go: newCat }]);
    }
    function finish() {
      stop();
      var aw = [
        topAward(ctx.players, function (p) { return stats.ans[p.id]; }, 3, ['El enciclopedia', 'La enciclopedia', 'Enciclopedia andante'], 'brain', function (n) { return n + ' respuestas a tiempo'; }),
        topAward(ctx.players, function (p) { return stats.blank[p.id]; }, 2, ['El que se queda en blanco', 'La que se queda en blanco', 'Mente en blanco'], 'flag', function (n) { return 'Se ha quedado en blanco ' + n + ' veces'; })
      ].filter(Boolean);
      G.finishNight({ mode: 'cultura', title: 'Cultura chupística', players: ctx.players, awards: aw, noCalc: true, nums: [[rounds, 'rondas'], [totalAns, 'respuestas'], [Object.keys(stats.blank).reduce(function (a, k) { return a + stats.blank[k]; }, 0), 'en blanco'], [mins(t0), 'jugando']] });
    }
    newCat();
  };

  /* ═════════════ KINGS CUP ═════════════ */
  var SUITP = {
    h: 'M12 21s-8.5-5.2-8.5-11A4.6 4.6 0 0 1 12 7.2 4.6 4.6 0 0 1 20.5 10c0 5.8-8.5 11-8.5 11Z',
    d: 'M12 2.5 19.5 12 12 21.5 4.5 12Z',
    s: 'M12 2.5C9 6.5 3.5 9.5 3.5 13.5a4.2 4.2 0 0 0 7.3 2.8L10 21.5h4l-.8-5.2a4.2 4.2 0 0 0 7.3-2.8C20.5 9.5 15 6.5 12 2.5Z',
    c: 'M12 3.2a3.6 3.6 0 0 0-3.3 5 3.6 3.6 0 1 0 2.6 6.1L10.4 20.5h3.2l-.9-6.2a3.6 3.6 0 1 0 2.6-6.1A3.6 3.6 0 0 0 12 3.2Z'
  };
  var RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  /* cartas de póker como las de verdad: palos colocados como en la baraja y figuras con su retrato */
  var PIPL = {
    2: [[50, 28], [50, 112]], 3: [[50, 28], [50, 70], [50, 112]],
    4: [[31, 28], [69, 28], [31, 112], [69, 112]], 5: [[31, 28], [69, 28], [50, 70], [31, 112], [69, 112]],
    6: [[31, 28], [69, 28], [31, 70], [69, 70], [31, 112], [69, 112]], 7: [[31, 28], [69, 28], [50, 49], [31, 70], [69, 70], [31, 112], [69, 112]],
    8: [[31, 28], [69, 28], [50, 49], [31, 70], [69, 70], [50, 91], [31, 112], [69, 112]],
    9: [[31, 28], [69, 28], [31, 56], [69, 56], [50, 70], [31, 84], [69, 84], [31, 112], [69, 112]],
    10: [[31, 28], [69, 28], [50, 42], [31, 56], [69, 56], [31, 84], [69, 84], [50, 98], [31, 112], [69, 112]]
  };
  function figure(r, red) {
    var robe = red ? '#c81e3a' : '#2b2a52', robe2 = red ? '#1f4fd1' : '#c81e3a', gold = '#f2b21b', skin = '#f7d4b3', hair = r === 'Q' ? '#e0a100' : '#7a4a1d';
    var g = '<path d="M27 70c0-13 9-21 23-21s23 8 23 21Z" fill="' + robe + '"/><path d="M38 70c0-9 5-15 12-15s12 6 12 15Z" fill="' + robe2 + '"/><path d="M50 55v15" stroke="' + gold + '" stroke-width="2.4"/><path d="M36 56c4 4 9 5 14 5s10-1 14-5" stroke="' + gold + '" stroke-width="2.2" fill="none"/>';
    if (r === 'Q') g += '<path d="M39 44c-2 8 0 14 4 17h14c4-3 6-9 4-17Z" fill="' + hair + '"/>';
    g += '<circle cx="50" cy="40" r="8.6" fill="' + skin + '"/><circle cx="46.8" cy="39.5" r="1.1" fill="#2a1d14"/><circle cx="53.2" cy="39.5" r="1.1" fill="#2a1d14"/><path d="M47.5 44.2c1.6 1 3.4 1 5 0" stroke="#b5523b" stroke-width="1.1" fill="none" stroke-linecap="round"/>';
    if (r === 'K') g += '<path d="M43.5 44.5c1 6 4 8 6.5 8s5.5-2 6.5-8c-2 2-4 2.6-6.5 2.6s-4.5-.6-6.5-2.6Z" fill="#8a5a2b"/><path d="M41 33l1.6-9.5 4.2 5.3 3.2-7.4 3.2 7.4 4.2-5.3L59 33Z" fill="' + gold + '" stroke="#9a6a08" stroke-width="1" stroke-linejoin="round"/><circle cx="50" cy="28.6" r="1.4" fill="#e11d48"/>';
    if (r === 'Q') g += '<path d="M41.5 36c0-6 4-9.6 8.5-9.6s8.5 3.6 8.5 9.6c-3-3-5.5-4-8.5-4s-5.5 1-8.5 4Z" fill="' + hair + '"/><path d="M43 30.5l2-5 2.6 3 2.4-4.4 2.4 4.4 2.6-3 2 5Z" fill="' + gold + '" stroke="#9a6a08" stroke-width=".9" stroke-linejoin="round"/>';
    if (r === 'J') g += '<path d="M40.5 36c0-7 4.4-10.5 9.5-10.5s9.5 3.5 9.5 10.5c-3-1.6-6-2.2-9.5-2.2s-6.5.6-9.5 2.2Z" fill="' + robe2 + '"/><path d="M57 30c5-6 10-7 13-5-4 0-8 3-11 7Z" fill="' + gold + '"/>';
    return g;
  }
  function pokerSVG(r, s) {
    var red = s === 'h' || s === 'd', col = red ? '#d61f3c' : '#16121b';
    var sym = function (x, y, k, flip) { return '<path d="' + SUITP[s] + '" transform="translate(' + x + ' ' + y + ') scale(' + k + ')' + (flip ? ' rotate(180)' : '') + ' translate(-12 -12)" fill="' + col + '"/>'; };
    var corner = '<text x="11" y="23" text-anchor="middle" font-size="' + (r === '10' ? 15 : 18) + '" font-weight="700" fill="' + col + '" font-family="Georgia, \'Times New Roman\', serif"' + (r === '10' ? ' letter-spacing="-1.5"' : '') + '>' + r + '</text>' + sym(11, 33, 0.5);
    var face = r === 'J' || r === 'Q' || r === 'K', mid = '';
    if (face) {
      mid = '<rect x="20" y="16" width="60" height="108" rx="5" fill="' + (red ? '#fff3f0' : '#f3f1fa') + '" stroke="' + col + '" stroke-width="1.6"/>' +
        '<clipPath id="pkc' + r + s + '"><rect x="21" y="17" width="58" height="53"/></clipPath>' +
        '<g clip-path="url(#pkc' + r + s + ')">' + figure(r, red) + '</g><g transform="rotate(180 50 70)"><g clip-path="url(#pkc' + r + s + ')">' + figure(r, red) + '</g></g>' +
        '<path d="M21 70h58" stroke="' + col + '" stroke-width="1.2" opacity=".6"/>' + sym(27, 24, 0.42) + sym(73, 116, 0.42, true);
    } else if (r === 'A') {
      mid = sym(50, 70, s === 's' ? 2.6 : 2.2) + (s === 's' ? '<path d="M50 52v26" stroke="#fffdf8" stroke-width="1.4" opacity=".5"/>' : '');
    } else {
      (PIPL[r] || []).forEach(function (p) { mid += sym(p[0], p[1], 0.78, p[1] > 70); });
    }
    return '<svg viewBox="0 0 100 140" class="pk" aria-hidden="true"><rect x="1.5" y="1.5" width="97" height="137" rx="9" fill="#fffdf8" stroke="#ddd5c6" stroke-width="2"/>' + corner + '<g transform="rotate(180 50 70)">' + corner + '</g>' + mid + '</svg>';
  }
  G.pokerSVG = pokerSVG;
  var BACK = '<svg viewBox="0 0 100 140" class="cback" aria-hidden="true"><defs><pattern id="kbp" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#8f1d45"/><path d="M0 5h10M5 0v10" stroke="#b8325f" stroke-width="1.4"/></pattern></defs><rect x="1.5" y="1.5" width="97" height="137" rx="9" fill="#fffdf8" stroke="#ddd5c6" stroke-width="2"/><rect x="7" y="7" width="86" height="126" rx="6" fill="url(#kbp)"/><rect x="11" y="11" width="78" height="118" rx="4" fill="none" stroke="#ffc93c" stroke-width="1.6"/>' +
    '<circle cx="50" cy="70" r="19" fill="#7c1d3f" stroke="#ffc93c" stroke-width="2"/><path d="M38.5 76h23l2-13-7 5-6.5-9-6.5 9-7-5Z" fill="#ffc93c" stroke="#9a6a08" stroke-width="1" stroke-linejoin="round"/></svg>';
  function cupSVG(level) {
    var y = 116 - 58 * Math.min(1, level / 4);
    return '<svg viewBox="0 0 120 150" class="kcup" aria-hidden="true"><defs><linearGradient id="kcg" x1="0" x2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffc93c"/><stop offset="1" stop-color="#c98a10"/></linearGradient><clipPath id="kcc"><path d="M26 50h68l-8 66c-1.4 8-6.2 12-14 12H48c-7.8 0-12.6-4-14-12Z"/></clipPath></defs>' +
      '<ellipse cx="60" cy="143" rx="34" ry="5" fill="#000" opacity=".35"/>' +
      '<path d="M26 50h68l-8 66c-1.4 8-6.2 12-14 12H48c-7.8 0-12.6-4-14-12Z" fill="rgba(255,255,255,.16)" stroke="url(#kcg)" stroke-width="4"/>' +
      '<g clip-path="url(#kcc)"><rect class="kliq" x="20" y="' + y + '" width="80" height="80" fill="#ff8a00" opacity=".9"/><rect x="20" y="' + y + '" width="80" height="5" fill="#ffd166"/></g>' +
      '<path d="M48 128h24l4 10H44Z" fill="url(#kcg)"/>' +
      '<path d="M30 40h60l4-24-16 10-18-20-18 20-16-10Z" fill="url(#kcg)" stroke="#b7791f" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="60" cy="27" r="4" fill="#ff2e63"/><circle cx="42" cy="33" r="3" fill="#3d7bff"/><circle cx="78" cy="33" r="3" fill="#22c55e"/>' +
      '<path d="M36 58v50" stroke="#fff" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"/></svg>';
  }
  RUN.kingscup = async function () {
    if (!(await G.ensureStyle('kingscup'))) return;
    var ctx = G.ctxFor('kingscup', { theme: 'mesa', count: 0, styles: G.stylesOf('kingscup'), ramp: G.rampOf('kingscup') });
    var turns = G.Turns(ctx.players), A = turns.next(), used = {}, t0 = Date.now(), deck, kings, drawn, kstat = {}, cupBy = null, over = false;
    var CATS = cultCats();
    function reset() { deck = []; ['h', 'd', 's', 'c'].forEach(function (s) { RANKS.forEach(function (r) { deck.push([r, s]); }); }); deck = shuffle(deck); kings = 0; drawn = 0; over = false; }
    reset();
    var sh = G.shell({ mode: 'kingscup', finish: true, title: 'Kings Cup', sub: G.subOf('kingscup', 'la copa del rey'), theme: 'kingscup', confirmExit: 'Se perderá la copa del rey.',
      onFinish: finish,
      onGear: function () { G.modeSettings('kingscup', function () { ctx.styles = G.stylesOf('kingscup'); ctx.ramp = G.rampOf('kingscup'); sh.sub(G.subOf('kingscup', 'la copa del rey')); }); },
      onPlayers: function () { ctx.players = G.act(); ctx.memo = {}; turns.set(ctx.players); if (ctx.players.indexOf(A) < 0) A = turns.next(); } });
    sh.stage.classList.add('col');
    sh.stage.innerHTML = '<div class="kcring"><div class="kcards"></div><div class="kcupw"></div><span class="kcount"></span></div><div class="kres"></div>';
    var ring = $('.kcards', sh.stage), cupw = $('.kcupw', sh.stage), res = $('.kres', sh.stage);
    function drawRing() {
      var n = deck.length, h = '';
      for (var i = 0; i < n; i++) { var a = (i / 52) * 360; h += '<span style="--a:' + a.toFixed(1) + 'deg">' + BACK + '</span>'; }
      ring.innerHTML = h;
      cupw.innerHTML = cupSVG(kings);
      $('.kcount', sh.stage).innerHTML = G.KIC.KC + '<b>' + kings + '/4</b>';
    }
    function rule(r, s) {
      var R = GS.kings[r], t = R[1], who = { A: A };
      var boys = ctx.players.filter(function (p) { return p.g === 'h'; }), girls = ctx.players.filter(function (p) { return p.g === 'm'; });
      if (t === '%CHICOS') return { t: R[0], h: boys.length ? G.render('Beben los chicos {S}:', who) + ' ' + boys.map(function (p) { return G.pill(p); }).join(' ') : G.render('No hay chicos jugando: {A} reparte {S}.', who) };
      if (t === '%CHICAS') return { t: R[0], h: girls.length ? G.render('Beben las chicas {S}:', who) + ' ' + girls.map(function (p) { return G.pill(p); }).join(' ') : G.render('No hay chicas jugando: {A} reparte {S}.', who) };
      if (t.indexOf('%CAT') >= 0) { var rc = styledPick(CATS, ctx, used); t = t.replace('%CAT', rc ? rc.e[0] : pick(GS.bomba)); }
      if (t === '%YN') {
        var yn = G.withStyles(ctx, function (st, strict) { var c2 = Object.assign({}, ctx, { style: st, strict: strict }); return G.draw('yonunca', A, c2); });
        return { t: R[0], h: G.render('{A} lee en alto:', who) + '<span class="kyn">' + (yn ? yn.html : 'Yo nunca he hecho un simpa.') + '</span>' + G.render('Quien lo haya hecho, bebe {S}.', {}) };
      }
      if (t === '%REY') {
        kings++; kstat[A.id] = (kstat[A.id] || 0) + 1;
        if (kings < 4) return { t: 'Rey ' + kings + ' de 4', h: G.render(A.noAlc ? '{A} echa un chorrito de lo que esté bebiendo en la copa del rey.' : '{A} echa un chorrito de su bebida en la copa del rey.', who) + ' ' + (kings === 3 ? 'Queda un rey: ¡ojo!' : 'Quien saque el cuarto rey, se la bebe.') };
        over = true; cupBy = A;
        return { t: '¡Cuarto rey!', h: G.render(A.noAlc ? '{A} no bebe alcohol: elige quién se bebe la copa del rey. Se acabó la partida.' : '¡{A} se bebe la copa del rey! Se acabó la partida.', who) };
      }
      return { t: R[0], h: G.render(t, who) };
    }
    function turnLine() { res.innerHTML = '<div class="kwait"><span>Roba ' + G.pill(A) + '</span><small>' + deck.length + ' cartas alrededor de la copa</small></div>'; if (G.room) G.room.turn(A, 'Robar carta', draw); }
    function ctrls(html, go) { sh.ctrls.innerHTML = '<button type="button" class="btn pri wide">' + html + '</button>'; $('button', sh.ctrls).addEventListener('click', go); }
    var busy = false;
    function draw() {
      if (busy || over || !deck.length) return;
      busy = true;
      var c = deck.pop(); drawn++; ctx.count++;
      SFX.flip && SFX.flip();
      G.night.seen({ A: A, it: {} });
      drawRing();
      var R = rule(c[0], c[1]);
      res.innerHTML = '<div class="kflip"><div class="kin"><div class="kf kb">' + BACK + '</div><div class="kf kfr">' + pokerSVG(c[0], c[1]) + '</div></div></div><div class="krule"><small>' + (c[0] === 'K' ? 'Rey' : c[0] === 'Q' ? 'Reina' : c[0] === 'J' ? 'Jota' : c[0] === 'A' ? 'As' : c[0]) + ' · ' + G.pill(A) + '</small><h3>' + esc(R.t) + '</h3><p>' + R.h + '</p></div>';
      requestAnimationFrame(function () { $('.kflip', res).classList.add('on'); });
      if (G.room) G.room.card({ theme: 'mesa', label: R.t, icon: 'KC', html: R.h, A: A });
      if (c[0] === 'K') { cupw.innerHTML = cupSVG(kings); $('.kcount b', sh.stage).textContent = kings + '/4'; cupw.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12) rotate(-4deg)' }, { transform: 'none' }], { duration: 520 }); }
      if (over) { SFX.event && SFX.event(); G.confetti(120); setTimeout(function () { busy = false; ctrls(G.ic.trophy + 'Ver premios', finish); }, 700); return; }
      setTimeout(function () { busy = false; ctrls('Siguiente turno' + G.ic.next, function () { A = turns.next(); turnLine(); ctrls(G.KIC.KC + 'Robar carta', draw); }); }, 450);
    }
    function finish() {
      var aw = [];
      if (cupBy) aw.push(award(['El rey de la copa', 'La reina de la copa', 'Realeza de la copa'], 'crown', [cupBy], cupBy.noAlc ? 'Sacó el cuarto rey' : 'Se bebió la copa del rey'));
      var tk = topAward(ctx.players, function (p) { return kstat[p.id]; }, 2, ['El coleccionista de reyes', 'La coleccionista de reyes', 'Colección de reyes'], 'star', function (n) { return n + ' reyes sacados'; });
      if (tk) aw.push(tk);
      G.finishNight({ mode: 'kingscup', title: 'Kings Cup', players: ctx.players, awards: aw, noCalc: true, nums: [[drawn, 'cartas'], [kings + '/4', 'reyes'], [ctx.players.length, 'jugando'], [mins(t0), 'de partida']] }).then(function (v) {
        if (v === 'more' && over) { reset(); drawRing(); A = turns.next(); turnLine(); ctrls(G.KIC.KC + 'Robar carta', draw); G.toast('Baraja nueva y copa vacía'); }
      });
    }
    ring.addEventListener('click', function () { if (sh.ctrls.textContent.indexOf('Robar') >= 0) draw(); });
    drawRing(); turnLine(); ctrls(G.KIC.KC + 'Robar carta', draw);
  };
})();
