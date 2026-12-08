/* G-SHOT · juegos de mesa y minijuegos: bomba, impostor, botella 3D, ruleta, dados 3D, ruleta rusa y dado picante 3D */
(function () {
  'use strict';
  var G = window.G, S = G.S, GS = window.GS, $ = G.$, $$ = G.$$, esc = G.esc, rnd = G.rnd, pick = G.pick, shuffle = G.shuffle;
  var RUN = G.RUN, MODES = G.MODES;
  MODES.bomba.levels = [['normal', 'Normal'], ['picante', '+18']];
  MODES.impostor.levels = null;

  function scene3D(host, make, fallback) {
    var ld = G.loader(host, 'Montando la mesa…');
    return G.load3D().then(function (G3D) {
      if (!G3D.supported()) throw new Error('sin webgl');
      var sc = make(G3D);
      ld.done();
      return sc;
    }).catch(function (e) {
      ld.done();
      if (fallback) return fallback();
      host.innerHTML = '<p class="nowebgl">Este navegador no puede mostrar el 3D.</p>';
      return null;
    });
  }
  function resultPanel(host) {
    var p = document.createElement('div');
    p.className = 'rpanel';
    host.appendChild(p);
    return {
      show: function (card) {
        G.stopTimer();
        if (G.night) G.night.seen(card);
        if (G.room) G.room.card(card);
        p.innerHTML = '';
        var el = G.cardEl(card); el.classList.add('mini');
        p.appendChild(el);
        p.classList.remove('on'); void p.offsetWidth; p.classList.add('on');
        G.refit(el);
      },
      hide: function () { G.stopTimer(); p.classList.remove('on'); },
      el: p
    };
  }
  /* zona libre del 3D por encima de la tarjeta de resultado (para encuadrar los dados) */
  function freeArea(host, panel) {
    return function () {
      var H = host.clientHeight || 1, ph = panel.el.offsetHeight || Math.min(H * 0.58, 340);
      return { top: 56, bottom: H - ph - 6 };
    };
  }
  function textCard(html, o) { return Object.assign({ kind: 'text', label: 'Resultado', icon: 'E', theme: 'mesa', html: html, foot: '' }, o || {}); }

  /* ───────── LA BOMBA ───────── */
  var BOMB_SVG = '<svg viewBox="0 0 200 220" class="bombsvg" aria-hidden="true"><defs>' +
    '<radialGradient id="bb" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#5b5566"/><stop offset=".45" stop-color="#25212c"/><stop offset="1" stop-color="#0a090c"/></radialGradient>' +
    '<linearGradient id="bc" x1="0" x2="1"><stop offset="0" stop-color="#8a8494"/><stop offset=".5" stop-color="#d9d4e0"/><stop offset="1" stop-color="#5f5968"/></linearGradient>' +
    '<radialGradient id="bs" cx="50%" cy="50%"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffe066"/><stop offset=".7" stop-color="#ff7a00" stop-opacity=".8"/><stop offset="1" stop-color="#ff2e00" stop-opacity="0"/></radialGradient></defs>' +
    '<ellipse cx="100" cy="206" rx="62" ry="9" fill="#000" opacity=".35"/>' +
    '<circle cx="100" cy="132" r="72" fill="url(#bb)"/>' +
    '<ellipse cx="74" cy="100" rx="24" ry="15" fill="#fff" opacity=".22" transform="rotate(-35 74 100)"/><circle cx="66" cy="94" r="6" fill="#fff" opacity=".5"/>' +
    '<rect x="80" y="50" width="40" height="24" rx="6" fill="url(#bc)"/><rect x="80" y="50" width="40" height="6" rx="3" fill="#fff" opacity=".35"/>' +
    '<path class="fuse" d="M100 52 C100 30 120 22 132 30 S150 52 166 36" fill="none" stroke="#c9a46b" stroke-width="6" stroke-linecap="round"/>' +
    '<path class="fuse2" d="M100 52 C100 30 120 22 132 30 S150 52 166 36" fill="none" stroke="#7a5a2c" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>' +
    '<g class="spark"><circle r="16" fill="url(#bs)"/><path d="M0-14V14M-14 0H14M-10-10 10 10M10-10-10 10" stroke="#fff3b0" stroke-width="2" stroke-linecap="round"/></g></svg>';
  RUN.bomba = function () {
    var sh = G.shell({ mode: 'bomba', title: 'La Bomba', sub: 'Pasad el móvil antes de que explote', theme: 'bomba', onGear: function () { G.modeSettings('bomba', newTopic); }, onPlayers: function () {} });
    sh.stage.innerHTML = '<div class="bombw"><div class="topic"><small>Tema</small><b></b></div><div class="bomb">' + BOMB_SVG + '</div><p class="bhint">Decid algo del tema y pasad el móvil. A quien le explote, bebe.</p></div>';
    sh.ctrls.innerHTML = '<button type="button" class="btn pri wide go">Encender la mecha</button>';
    var items = GS.bomba.map(function (t) { return G.parse(t, null); });
    var hot = GS.bomba18.map(function (t) { var it = G.parse(t); it.cats = ['picante']; return it; });
    items.forEach(function (it) { it.cats = ['normal']; });
    var deck = new G.Deck('bomba', items.concat(hot));
    var topicEl = $('.topic b', sh.stage), bomb = $('.bomb', sh.stage), btn = $('.go', sh.ctrls), hint = $('.bhint', sh.stage);
    var state = 'idle', timer = 0, raf = 0;
    var fuse = $('.fuse', bomb), fuse2 = $('.fuse2', bomb), spark = $('.spark', bomb);
    var L = fuse.getTotalLength();
    fuse.style.strokeDasharray = L; fuse2.style.opacity = 1;
    function setFuse(k) {
      var burnt = Math.min(0.92, k * 0.92) * L;
      fuse.style.strokeDashoffset = burnt.toFixed(1);
      fuse2.style.strokeDasharray = '3 5'; fuse2.style.clipPath = '';
      var q = fuse.getPointAtLength(Math.max(0, L - burnt));
      spark.setAttribute('transform', 'translate(' + q.x.toFixed(1) + ' ' + q.y.toFixed(1) + ')');
    }
    function newTopic() {
      var lv = G.level('bomba');
      var it = deck.take(function (x) { return lv === 'picante' ? true : x.cats[0] === 'normal'; }) || pick(items);
      topicEl.textContent = it.text;
      topicEl.parentNode.animate([{ transform: 'scale(.9)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.8,.3,1.3)' });
    }
    function reset() { state = 'idle'; bomb.classList.remove('lit', 'boom'); setFuse(0); spark.style.opacity = 0; btn.textContent = 'Encender la mecha'; btn.disabled = false; hint.textContent = 'Decid algo del tema y pasad el móvil. A quien le explote, bebe.'; }
    function light() {
      state = 'lit'; bomb.classList.add('lit'); spark.style.opacity = 1;
      btn.textContent = '¡Pasa el móvil!'; btn.disabled = true;
      hint.textContent = 'Di algo y pasa. ¡Rápido!';
      var dur = 14000 + rnd(26000), t0 = performance.now(), nextTick = 0, tickOn = 0, fizz = 0;
      SFX.fuse(0.5);
      (function f(t) {
        if (state !== 'lit') return;
        var el = t - t0, k = Math.min(1, el / dur);
        setFuse(k);
        var gap = 680 - 520 * Math.pow(k, 1.6);
        if (el >= nextTick) { nextTick = el + gap; (tickOn++ % 2 ? SFX.tock : SFX.tick)(); bomb.classList.remove('beat'); void bomb.offsetWidth; bomb.classList.add('beat'); }
        if (el >= fizz) { fizz = el + 700; SFX.fuse(0.6); }
        if (k >= 1) return boom();
        raf = requestAnimationFrame(f);
      })(t0);
    }
    function boom() {
      state = 'boom'; SFX.boom();
      bomb.classList.remove('lit'); bomb.classList.add('boom');
      var fl = document.createElement('div'); fl.className = 'flash'; document.body.appendChild(fl); setTimeout(function () { fl.remove(); }, 900);
      sh.root.classList.add('shake'); setTimeout(function () { sh.root.classList.remove('shake'); }, 700);
      hint.innerHTML = '<b class="boomt">¡BOOM!</b> ' + G.render('Quien tenga el móvil bebe {S2}.', {});
      btn.textContent = 'Otra ronda'; btn.disabled = false;
    }
    btn.addEventListener('click', function () {
      SFX.tap();
      if (state === 'idle') light();
      else if (state === 'boom') { reset(); newTopic(); }
    });
    G.onLeave = function () { state = 'off'; cancelAnimationFrame(raf); };
    reset(); newTopic();
  };

  /* ───────── IMPOSTOR ───────── */
  RUN.impostor = function () {
    var sh = G.shell({ mode: 'impostor', title: 'Impostor', sub: 'Todos saben la palabra menos uno', theme: 'impostor', gear: false, onPlayers: function () { setup(); } });
    var round = null;
    function setup() {
      var list = G.act(), n = list.length;
      var cats = Object.keys(GS.impostor).concat(S.adult ? Object.keys(GS.impostor18) : []);
      var cfg = G.cfg('impostor');
      if (!cfg.cat) cfg.cat = 'Aleatoria';
      sh.stage.innerHTML = '<div class="impw"><div class="panel glass"><h3>Categoría</h3><div class="chips icat">' + ['Aleatoria'].concat(cats).map(function (c) { return '<button type="button" data-c="' + esc(c) + '" aria-pressed="' + (cfg.cat === c) + '">' + esc(c) + '</button>'; }).join('') + '</div>' +
        (n >= 6 ? '<h3>Impostores</h3>' + G.segHTML('imps', [['1', 'Uno'], ['2', 'Dos']], cfg.imps || '1') : '') +
        '<p class="shint">Se pasa el móvil: cada uno ve su palabra en secreto. El impostor no la sabe… y tiene que disimular.</p></div></div>';
      sh.ctrls.innerHTML = '<button type="button" class="btn pri wide go">Repartir palabras</button>';
      $('.icat', sh.stage).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; SFX.tap(); cfg.cat = b.dataset.c; G.save(); $$('.icat button', sh.stage).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); });
      var sg = $('.seg', sh.stage); if (sg) sg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; SFX.tap(); cfg.imps = b.dataset.v; G.save(); $$('button', sg).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); });
      $('.go', sh.ctrls).addEventListener('click', function () { SFX.good(); start(); });
    }
    function start() {
      var list = G.act(), cfg = G.cfg('impostor');
      if (list.length < 3) { G.enough('impostor'); return; }
      var all = Object.assign({}, GS.impostor, S.adult ? GS.impostor18 : {});
      var cat = cfg.cat === 'Aleatoria' || !all[cfg.cat] ? pick(Object.keys(GS.impostor)) : cfg.cat;
      var word = pick(all[cat]);
      var k = list.length >= 6 && cfg.imps === '2' ? 2 : 1;
      var imps = shuffle(list.slice()).slice(0, k);
      round = { list: shuffle(list.slice()), cat: cat, word: word, imps: imps, i: 0 };
      pass();
    }
    function pass() {
      var p = round.list[round.i];
      sh.stage.innerHTML = '<div class="impw"><div class="pass glass"><div class="bigav">' + G.avatar(p, 'huge') + '</div><h2>Pasa el móvil a<br>' + G.pill(p) + '</h2><p class="shint">Que nadie más mire la pantalla.</p></div></div>';
      sh.ctrls.innerHTML = '<button type="button" class="btn pri wide go">Soy ' + esc(p.name) + ': ver</button>';
      $('.go', sh.ctrls).addEventListener('click', function () { SFX.flip(); reveal(p); });
    }
    function reveal(p) {
      var imp = round.imps.indexOf(p) >= 0;
      sh.stage.innerHTML = '<div class="impw"><div class="secret ' + (imp ? 'imp' : 'ok') + '">' + (imp ? '<small>Eres</small><b>EL IMPOSTOR</b><p>Categoría: <b>' + esc(round.cat) + '</b>. Disimula y adivina la palabra.</p>' : '<small>La palabra es</small><b>' + esc(round.word) + '</b><p>Categoría: ' + esc(round.cat) + '</p>') + '</div></div>';
      sh.ctrls.innerHTML = '<button type="button" class="btn pri wide go">Ocultar y pasar</button>';
      $('.go', sh.ctrls).addEventListener('click', function () {
        SFX.tap(); round.i++;
        if (round.i < round.list.length) pass(); else talk();
      });
    }
    function talk() {
      var first = pick(round.list);
      sh.stage.innerHTML = '<div class="impw"><div class="panel glass talk"><h2>Empieza ' + G.pill(first) + '</h2><p>Por turnos, cada uno dice <b>una palabra</b> relacionada con la palabra secreta. Ni muy obvia ni muy rara.</p><p>Cuando queráis, contad hasta tres y <b>señalad</b> a quien creáis que es el impostor.</p></div></div>';
      sh.ctrls.innerHTML = '<button type="button" class="btn pri wide go">Revelar impostor</button>';
      $('.go', sh.ctrls).addEventListener('click', function () { SFX.event(); end(); });
    }
    function end() {
      sh.stage.innerHTML = '<div class="impw"><div class="panel glass endi"><small>' + (round.imps.length > 1 ? 'Los impostores eran' : 'El impostor era') + '</small><div class="imps">' + round.imps.map(function (p) { return '<div>' + G.avatar(p, 'big') + G.pill(p) + '</div>'; }).join('') + '</div><p>La palabra era <b>' + esc(round.word) + '</b></p><p class="rules">' + G.render('Si le habéis pillado, el impostor bebe {S2}. Si no, bebéis todos los demás {S}. Si el impostor adivina la palabra, se libra.', {}) + '</p></div></div>';
      G.confetti(80);
      sh.ctrls.innerHTML = '<button type="button" class="btn ghostb cfg">Ajustes</button><button type="button" class="btn pri go">Otra ronda</button>';
      $('.go', sh.ctrls).addEventListener('click', function () { SFX.tap(); start(); });
      $('.cfg', sh.ctrls).addEventListener('click', function () { SFX.tap(); setup(); });
    }
    setup();
  };

  /* ───────── LA BOTELLA (3D) ───────── */
  RUN.botella = async function () {
    if (!(await G.ensureStyle('botella'))) return;
    var scene = null, list = G.act(), ctx = G.ctxFor('botella', { theme: 'mesa', count: 0, styles: G.stylesOf('botella'), ramp: G.rampOf('botella') }), spinning = false;
    var sh = G.shell({ mode: 'botella', finish: true, title: 'La Botella', sub: subLine(), theme: 'mesa', onGear: function () { G.modeSettings('botella', function () { ctx.styles = G.stylesOf('botella'); ctx.ramp = G.rampOf('botella'); sh.sub(subLine()); }); }, onPlayers: rebuild });
    var KN = { vr: 'verdad o reto', yonunca: 'yo nunca', probable: 'más probable', previa: 'retos', prefieres: 'qué prefieres', salseo: 'salseo', beso: 'beso o trago' };
    function kinds() { return G.catsOn('botella') || ['vr']; }
    function subLine() { var k = kinds(); return G.subOf('botella', k.length > 2 ? 'de todo un poco' : k.map(function (x) { return KN[x]; }).join(' y ')); }
    sh.stage.innerHTML = '<div class="g3host"></div>';
    sh.ctrls.innerHTML = '<button type="button" class="btn pri wide go">' + G.ic.refresh + 'Girar la botella</button>';
    var host = $('.g3host', sh.stage), btn = $('.go', sh.ctrls);
    function build() {
      if (scene) { scene.dispose(); scene = null; }
      host.innerHTML = '';
      list = G.act(); ctx.players = list; ctx.memo = {};
      return scene3D(host, function (G3D) {
        return G3D.createBottle(host, { players: list.map(function (p) { return { name: p.name, color: p.color, glyph: G.glyphSVG(p) }; }), onTick: function () { SFX.wheelTick(); }, onSpin: function () { SFX.bottle(); } });
      }, function () { return flatBottle(host, list); }).then(function (s) { scene = s; });
    }
    function rebuild() { if (!spinning) build(); }
    btn.addEventListener('click', async function () {
      if (spinning || !scene) return;
      spinning = true; btn.disabled = true; SFX.tap();
      var k = await scene.spin();
      var A = list[k];
      await G.wait(350);
      spinning = false; btn.disabled = false;
      if (A) showVR(A);
    });
    var lastK = null;
    /* lo que sale al que apunta la botella: se alterna entre lo marcado en ajustes */
    function botCard(A) {
      var ks = kinds(), pool = ks.length > 1 ? ks.filter(function (k) { return k !== lastK; }) : ks;
      var k = pool[Math.floor(Math.random() * pool.length)]; lastK = k;
      if (k === 'vr') return null;
      if (k === 'beso') {
        var c = { kind: 'card', label: 'Beso o trago', icon: 'J', theme: 'pareja', A: A, who: A,
          html: G.render(BESOS[Math.floor(Math.random() * BESOS.length)], { A: A }), foot: 'Siempre con ganas de los dos. Si no, se bebe y listo.' };
        c.track = true; return c;
      }
      var c2 = null;
      try { c2 = G.styledDraw(k)(A, Object.assign({}, ctx, { mode: k })); } catch (e) { c2 = null; }
      return c2;
    }
    var BESOS = [
      '{A}, elige a quien quieras y dale un beso en la mejilla. Si no te atreves, bebe {S}.',
      '{A}, un beso a la persona que tengas a tu derecha, donde los dos queráis (mejilla vale). O bebes {S}.',
      '{A}, elige a alguien y dadle un pico. Si alguno de los dos no quiere, bebéis {S} cada uno.',
      '{A}, beso en la mano a quien elijas, en plan caballero. O bebe {S}.',
      '{A}, abrazo de oso de diez segundos a quien elijas. O bebe {S}.',
      '{A}, beso en la frente a la persona que menos te esperas. O bebe {S}.'
    ];
    function showVR(A) {
      ctx.count++;
      var sheet = G.sheet('<div class="cardslot"></div><div class="acts"><button type="button" class="btn pri ok">Seguir</button></div>', { cls: 'cards' });
      var slot = $('.cardslot', sheet);
      function put(card) {
        slot.innerHTML = '';
        if (G.night) G.night.seen(card);
        card.onMarked = function () { setTimeout(function () { if (sheet.isConnected) { G.stopTimer(); G.closeLayer(); } }, 450); };
        var el = G.cardEl(card); slot.appendChild(el); G.refit(el);
      }
      put(botCard(A) || G.vrChoice(A, ctx, null, function (card) { SFX.flip(); put(card); }));
      $('.ok', sheet).addEventListener('click', function () { SFX.tap(); G.stopTimer(); G.closeLayer(); });
    }
    G.onLeave = function () { if (scene) scene.dispose(); scene = null; };
    build();
  };
  /* botella plana por si no hay 3D */
  function flatBottle(host, list) {
    var n = list.length;
    host.innerHTML = '<div class="flatb"><div class="ring">' + list.map(function (p, i) { var a = -90 + i * 360 / n; return '<span style="--a:' + a + 'deg">' + G.avatar(p) + '</span>'; }).join('') + '</div><div class="fbot"></div></div>';
    var rot = 0, b = $('.fbot', host);
    return {
      spin: function () {
        return new Promise(function (res) {
          var k = rnd(n), target = k * 360 / n, cur = rot % 360;
          rot += 360 * 5 + ((target - cur + 360) % 360);
          b.style.transition = 'transform 4s cubic-bezier(.15,.7,.15,1)'; b.style.transform = 'rotate(' + rot + 'deg)';
          SFX.bottle(); setTimeout(function () { res(k); }, 4100);
        });
      },
      dispose: function () {}
    };
  }

  /* ───────── LA RULETA ───────── */
  var RUL_SET = { chill: 'chill', fiesta: 'fiesta', salseo: 'salseo', x18: 'picante', xxx: 'xxx' };
  /* casillas de la ruleta: las del estilo marcado o, si hay varios, repartidas entre ellos */
  function rulSegs(styles) {
    var sets = styles.map(function (k) { return shuffle((GS.ruleta[RUL_SET[k]] || GS.ruleta.fiesta).map(function (x) { return { label: x[0], text: x[1], st: k }; })); });
    if (sets.length === 1) return (GS.ruleta[RUL_SET[styles[0]]] || GS.ruleta.fiesta).map(function (x) { return { label: x[0], text: x[1], st: styles[0] }; });
    var n = styles.length > 2 ? 10 : 8, out = [], seen = {}, i = 0, guard = 0;
    while (out.length < n && guard++ < 200) {
      var set = sets[i++ % sets.length], seg = set.shift();
      if (!seg || seen[seg.label]) continue;
      seen[seg.label] = 1; out.push(seg);
    }
    return shuffle(out);
  }
  RUN.ruleta = async function () {
    if (!(await G.ensureStyle('ruleta'))) return;
    var ctx = G.ctxFor('ruleta', { theme: 'mesa', count: 0 }), turns = G.Turns(ctx.players), A = turns.next();
    var sh = G.shell({ mode: 'ruleta', finish: true, title: 'La Ruleta', sub: '', theme: 'mesa', onGear: function () { G.modeSettings('ruleta', redraw); }, onPlayers: function () { ctx.players = G.act(); ctx.memo = {}; turns.set(ctx.players); redraw(); } });
    var segs, busy = false, panel;
    function redraw() {
      ctx.styles = G.stylesOf('ruleta');
      segs = rulSegs(ctx.styles);
      sh.sub(G.subOf('ruleta', 'gira y cumple'));
      sh.stage.innerHTML = '<div class="rulw"><div class="rturn">Gira ' + G.pill(A) + '</div><div class="wwrap big"><div class="pointer"></div>' + G.wheelSVG(segs) + '</div></div>';
      panel = resultPanel(sh.stage);
    }
    sh.ctrls.innerHTML = '<button type="button" class="btn pri wide go">Girar</button>';
    var btn = $('.go', sh.ctrls);
    btn.addEventListener('click', async function () {
      if (busy) return;
      if (btn.dataset.state === 'next') { SFX.tap(); A = turns.next(); panel.hide(); $('.rturn', sh.stage).innerHTML = 'Gira ' + G.pill(A); btn.textContent = 'Girar'; btn.dataset.state = ''; return; }
      busy = true; btn.disabled = true; SFX.tap();
      var k = rnd(segs.length);
      await G.spinWheel($('.wwrap', sh.stage), segs.length, k);
      ctx.count++;
      var st = segs[k].st;
      var out = G.resolveSeg(segs[k].text, A, Object.assign({}, ctx, { style: G.isHotStyle(st) ? null : st }));
      SFX.chime();
      panel.show(textCard(out.html, { A: A, st: st, label: segs[k].label, icon: 'W', timer: out.timer, theme: st === 'xxx' ? 'xxx' : st === 'x18' ? 'guarreo' : st === 'salseo' ? 'salseo' : 'mesa' }));
      busy = false; btn.disabled = false; btn.textContent = 'Siguiente'; btn.dataset.state = 'next';
    });
    redraw();
  };

  /* ───────── DADOS LOCOS (3D) ───────── */
  RUN.dados = async function () {
    if (!(await G.ensureStyle('dados'))) return;
    var ctx = G.ctxFor('dados', { theme: 'mesa', count: 0, styles: G.stylesOf('dados'), ramp: G.rampOf('dados') }), turns = G.Turns(ctx.players), A = turns.next(), tray = null, busy = false;
    var sh = G.shell({ mode: 'dados', finish: true, title: 'Dados locos', sub: G.subOf('dados', 'tira y que decida el dado'), theme: 'mesa', onGear: function () { G.modeSettings('dados', function () { ctx.styles = G.stylesOf('dados'); ctx.ramp = G.rampOf('dados'); sh.sub(G.subOf('dados', 'tira y que decida el dado')); }); }, onPlayers: function () { ctx.players = G.act(); ctx.memo = {}; turns.set(ctx.players); } });
    sh.stage.innerHTML = '<div class="g3host"></div><div class="dturn"></div>';
    var host = $('.g3host', sh.stage), panel = resultPanel(sh.stage);
    sh.ctrls.innerHTML = '<button type="button" class="btn pri wide go">' + G.ic.dice + 'Tirar los dados</button>';
    var btn = $('.go', sh.ctrls);
    function turnLine() { $('.dturn', sh.stage).innerHTML = 'Tira ' + G.pill(A); if (G.room) G.room.turn(A, 'Tirar los dados', function remote() { if (!tray || busy) return setTimeout(remote, 300); if (btn.dataset.state !== 'next') btn.click(); }); }
    turnLine();
    scene3D(host, function (G3D) {
      return G3D.createTray(host, { frame: freeArea(host, panel), dice: [{ color: '#ffffff', ink: '#16121b' }, { faces: GS.dadosLocos, color: '#ff2e63', ink: '#ffffff' }], onHit: function (k) { SFX.clack(k); } });
    }, function () { return flatDice(host, [null, GS.dadosLocos]); }).then(function (t) { tray = t; });
    btn.addEventListener('click', async function () {
      if (busy || !tray) return;
      if (btn.dataset.state === 'next') { SFX.tap(); panel.hide(); A = turns.next(); turnLine(); btn.innerHTML = G.ic.dice + 'Tirar los dados'; btn.dataset.state = ''; return; }
      busy = true; btn.disabled = true; SFX.rattle(); panel.hide();
      var res = await tray.roll();
      var n = +res[0].label, act = res[1].label;
      var t = { suave: Math.ceil(n / 2), normal: n, fuerte: n + 1 }[S.drink];
      var tt = t === 1 ? '1 trago' : t + ' tragos';
      var out;
      var two = ctx.players.length === 2;
      var rs = function (tpl, mine) { return G.render(tpl, { A: A }).replace('%T', mine && A.noAlc ? '<b class="sp na">' + (t === 1 ? '1 sorbo sin alcohol' : t + ' sorbos sin alcohol') + '</b>' : '<b class="sp">' + tt + '</b>'); };
      if (act === 'Bebe') { out = textCard(rs('{A}, bebe %T.', true), { label: 'Bebe ' + t, icon: 'B', A: A }); if (G.night) G.night.drink(A, t); }
      else if (act === 'Reparte') out = textCard(rs('{A}, reparte %T como quieras.'), { label: 'Reparte ' + t, icon: 'B' });
      else if (act === 'Todos') out = textCard(rs((two ? 'Los dos bebéis' : 'Todos bebéis') + ' %T. ¡Salud!'), { label: 'Todos', icon: 'T' });
      else if (act === 'Salvado') out = textCard(rs('{A}, te libras. Elige quién bebe %T por ti.'), { label: 'Salvado', icon: 'E' });
      else if (act === 'Reto') { ctx.count++; out = G.vrCard('r', A, ctx); }
      else { ctx.count++; out = G.vrCard('v', A, ctx); }
      SFX.pop();
      panel.show(out);
      busy = false; btn.disabled = false; btn.innerHTML = 'Siguiente turno' + G.ic.next; btn.dataset.state = 'next';
    });
    G.onLeave = function () { if (tray) tray.dispose(); tray = null; };
  };
  /* dados planos por si no hay 3D */
  function flatDice(host, faces) {
    host.innerHTML = '<div class="flatd">' + faces.map(function () { return '<div class="fd"><b>?</b></div>'; }).join('') + '</div>';
    return {
      roll: function () {
        return new Promise(function (res) {
          var ds = $$('.fd', host), out = faces.map(function (f) { return f ? pick(f) : 1 + rnd(6); });
          ds.forEach(function (d) { d.classList.remove('roll'); void d.offsetWidth; d.classList.add('roll'); });
          setTimeout(function () { ds.forEach(function (d, i) { $('b', d).textContent = out[i]; }); SFX.clack(0.8); res(out.map(function (v) { return { label: v }; })); }, 900);
        });
      },
      dispose: function () {}
    };
  }

  /* ───────── RULETA RUSA ───────── */
  function cylinderSVG() {
    var holes = '';
    for (var i = 0; i < 6; i++) {
      var a = (i / 6) * Math.PI * 2 - Math.PI / 2, x = 50 * Math.cos(a), y = 50 * Math.sin(a);
      holes += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"><circle r="19" fill="url(#hole)"/><circle r="19" fill="none" stroke="#2a2730" stroke-width="2"/><circle class="bul" data-i="' + i + '" r="12" fill="url(#brass)" opacity="0"/></g>';
    }
    return '<svg viewBox="-110 -110 220 220" class="cylsvg"><defs>' +
      '<radialGradient id="steel" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#e9e6ee"/><stop offset=".35" stop-color="#9a95a3"/><stop offset=".75" stop-color="#4b4752"/><stop offset="1" stop-color="#26232b"/></radialGradient>' +
      '<radialGradient id="hole" cx="40%" cy="35%"><stop offset="0" stop-color="#2b2830"/><stop offset="1" stop-color="#050406"/></radialGradient>' +
      '<radialGradient id="brass" cx="35%" cy="30%"><stop offset="0" stop-color="#fff2b8"/><stop offset=".5" stop-color="#e3a93c"/><stop offset="1" stop-color="#8a5a12"/></radialGradient></defs>' +
      '<circle r="104" fill="#000" opacity=".25" cy="6"/><g class="cyl"><circle r="96" fill="url(#steel)"/>' +
      [0, 1, 2, 3, 4, 5].map(function (i) { var a = (i / 6) * Math.PI * 2; return '<ellipse cx="' + (88 * Math.cos(a)).toFixed(1) + '" cy="' + (88 * Math.sin(a)).toFixed(1) + '" rx="9" ry="5" transform="rotate(' + (i * 60 + 90) + ' ' + (88 * Math.cos(a)).toFixed(1) + ' ' + (88 * Math.sin(a)).toFixed(1) + ')" fill="#3a3640"/>'; }).join('') +
      holes + '<circle r="16" fill="url(#steel)"/><circle r="7" fill="#1d1a21"/></g>' +
      '<path d="M-14 -112 L14 -112 L0 -92 Z" fill="#ff2e63"/></svg>';
  }
  RUN.rusa = async function () {
    var ctx = G.ctxFor('rusa', { theme: 'rusa', count: 0 }), turns = G.Turns(ctx.players), A = turns.next();
    var sh = G.shell({ mode: 'rusa', finish: true, title: 'Ruleta rusa', sub: G.subOf('rusa', 'una bala, seis huecos'), theme: 'rusa', onGear: function () { G.modeSettings('rusa', function () { sh.sub(G.subOf('rusa', 'una bala, seis huecos')); }); }, onPlayers: function () { ctx.players = G.act(); ctx.memo = {}; turns.set(ctx.players); } });
    sh.stage.innerHTML = '<div class="rusaw"><div class="rturn"></div><div class="odds"></div><div class="cylw">' + cylinderSVG() + '</div></div>';
    var panel = resultPanel(sh.stage);
    sh.ctrls.innerHTML = '<button type="button" class="btn pri wide go"></button>';
    var btn = $('.go', sh.ctrls), cyl = $('.cyl', sh.stage), odds = $('.odds', sh.stage), turnEl = $('.rturn', sh.stage);
    var state = 'empty', bullet = 0, shot = 0, rot = 0, busy = false;
    function setRot(r, ms) { cyl.style.transition = ms ? 'transform ' + ms + 'ms cubic-bezier(.2,.7,.2,1)' : 'none'; cyl.style.transform = 'rotate(' + r + 'deg)'; }
    function ui() {
      if (state === 'empty') { turnEl.innerHTML = 'Carga el tambor'; odds.textContent = 'Una bala entre seis huecos'; btn.textContent = 'Cargar y girar'; }
      else if (state === 'ready') { turnEl.innerHTML = 'Dispara ' + G.pill(A); odds.textContent = 'Riesgo: 1 de ' + (6 - shot); btn.textContent = 'Apretar el gatillo'; }
      else { btn.textContent = 'Recargar'; }
    }
    btn.addEventListener('click', async function () {
      if (busy) return;
      busy = true; btn.disabled = true;
      if (state === 'empty' || state === 'dead') {
        panel.hide();
        $$('.bul', cyl).forEach(function (b) { b.setAttribute('opacity', 0); });
        bullet = rnd(6); shot = 0;
        SFX.click(); await G.wait(160);
        var b0 = $('.bul[data-i="' + rnd(6) + '"]', cyl); b0.setAttribute('opacity', 1); await G.wait(380); b0.setAttribute('opacity', 0);
        SFX.cylinder(1.5);
        rot += 360 * 3 + 60 * rnd(6); setRot(rot, 1500);
        await G.wait(1550);
        if (state === 'dead') A = turns.next();
        state = 'ready';
      } else if (state === 'ready') {
        await G.wait(150);
        if (shot === bullet) {
          SFX.bang();
          var fl = document.createElement('div'); fl.className = 'flash red'; document.body.appendChild(fl); setTimeout(function () { fl.remove(); }, 900);
          sh.root.classList.add('shake'); setTimeout(function () { sh.root.classList.remove('shake'); }, 600);
          var top = (((-rot / 60) % 6) + 6) % 6;
          $$('.bul', cyl)[Math.round(top) % 6].setAttribute('opacity', 1);
          var line = pick(['¡Pimba! {A}, bebe {S2}.', '¡Bang! Le ha tocado a {A}: {S2} y sin rechistar.', '¡Pum! {A}, chupito… o {S2}, tú eliges.', '¡Pimba! {A} bebe {S2}. Y quien se ría, {S}.', '¡Bang! {A}, al centro, para dentro: {S2}.']);
          var f = { html: G.render(line, { A: A }), timer: 0 };
          if (G.night) G.night.drink(A, G.sipsN(true));
          panel.show(textCard(f.html, { label: '¡BANG!', icon: 'K', theme: 'rusa', timer: f.timer }));
          turnEl.innerHTML = '¡Le tocó a ' + G.pill(A) + '!';
          odds.textContent = 'Recarga para la siguiente ronda';
          state = 'dead';
        } else {
          SFX.click();
          shot++;
          rot += 60; setRot(rot, 260);
          turnEl.innerHTML = G.pill(A) + ' se salva';
          await G.wait(700);
          A = turns.next();
        }
      }
      ui(); busy = false; btn.disabled = false;
    });
    setRot(0); ui();
  };

  /* ───────── DADO PICANTE (3D) ───────── */
  RUN.dadopicante = async function () {
    if (!(await G.hotIntro('dadopicante'))) return;
    var ctx = G.ctxFor('dadopicante', { theme: 'hot' });
    var tray = null, busy = false, lv = G.level('dadopicante'), A = null, turns = null;
    var sh = G.shell({ mode: 'dadopicante', title: 'Dado picante', sub: '', theme: 'hot', onGear: function () { G.modeSettings('dadopicante', function () { lv = G.level('dadopicante'); build(); }); }, onPlayers: function () { setPlayers(); build(); } });
    sh.stage.innerHTML = '<div class="g3host"></div><div class="dturn"></div>';
    var host = $('.g3host', sh.stage), panel = resultPanel(sh.stage);
    sh.ctrls.innerHTML = '<button type="button" class="btn pri wide go">' + G.ic.dice + 'Tirar</button>';
    var btn = $('.go', sh.ctrls);
    function setPlayers() {
      ctx.players = G.act(); ctx.memo = {};
      var ok = ctx.players.filter(function (p) { return G.mates(p, ctx.players).length; });
      turns = G.Turns(ok); A = ok.length ? turns.next() : null;
      line();
    }
    function line() {
      sh.sub({ sutil: 'Nivel sutil', guarreo: 'Nivel guarreo', xxx: 'Nivel XXX', bestia: 'Nivel bestia' }[lv]);
      $('.dturn', sh.stage).innerHTML = A ? 'Tira ' + G.pill(A) : 'Nadie es compatible según los perfiles';
      btn.disabled = !A;
    }
    var COLS = { sutil: ['#fb7185', '#ffffff'], guarreo: ['#db2777', '#ffffff'], xxx: ['#dc2626', '#ffffff'], bestia: ['#111111', '#e7b85c'] };
    function build() {
      if (tray) { tray.dispose(); tray = null; }
      host.innerHTML = '';
      var d = GS.dadoPicante[lv], c = COLS[lv];
      var specs = d.faces.map(function (f, i) { return { faces: f, color: i === 1 ? '#ffffff' : c[0], ink: i === 1 ? '#16121b' : c[1], heart: false }; });
      scene3D(host, function (G3D) { return G3D.createTray(host, { frame: freeArea(host, panel), dice: specs, felt: '#5b1030', rim: '#3a1d12', size: specs.length > 2 ? 1.35 : 1.5, onHit: function (k) { SFX.clack(k); } }); }, function () { return flatDice(host, d.faces); }).then(function (t) { tray = t; });
      line();
    }
    btn.addEventListener('click', async function () {
      if (busy || !tray || !A) return;
      if (btn.dataset.state === 'next') { SFX.tap(); panel.hide(); A = turns.next(); line(); btn.innerHTML = G.ic.dice + 'Tirar'; btn.dataset.state = ''; return; }
      busy = true; btn.disabled = true; SFX.rattle(); panel.hide();
      var res = await tray.roll();
      var Pp = G.mates(A, ctx.players); var P = pick(Pp);
      var act = res[0].label, zone = res[1].label, how = res[2] ? res[2].label : '';
      var phrase;
      if (/^donde/.test(zone)) phrase = act.replace(/ en$/, '') + ' a {P} ' + zone;
      else phrase = act + ' ' + zone + ' de {P}';
      if (how && how !== 'como quieras') phrase += ', ' + how;
      var secs = GS.dadoPicante[lv].secs;
      var html = G.render('{A}: ' + phrase.charAt(0).toLowerCase() + phrase.slice(1) + '. ' + (secs >= 60 ? 'Un minuto' : secs + ' segundos') + '.', { A: A, P: P });
      SFX.kiss();
      panel.show(textCard(html, { label: act + ' · ' + zone, icon: 'J', theme: lv === 'bestia' ? 'bestia' : lv, timer: secs, foot: G.render('¿No os apetece? Bebe {S2}.', {}) }));
      busy = false; btn.disabled = false; btn.innerHTML = 'Siguiente' + G.ic.next; btn.dataset.state = 'next';
    });
    G.onLeave = function () { if (tray) tray.dispose(); tray = null; };
    setPlayers(); build();
  };
})();
