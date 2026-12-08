/* G-SHOT · modos de cartas: fuentes, turnos, eventos, ajustes por juego, intro +18 y mezcla */
(function () {
  'use strict';
  var G = window.G, S = G.S, GS = window.GS, $ = G.$, $$ = G.$$, esc = G.esc, rnd = G.rnd, pick = G.pick, shuffle = G.shuffle;

  /* ───────── fuentes de cartas ───────── */
  function P(raw, props) { var it = G.parse(raw); if (props) for (var k in props) it[k] = props[k]; return it; }
  /* etiqueta de estilo al principio de una frase suelta («!s se líe con…»): c chill · f fiesta · s salseo */
  function vt(r) { var m = /^!([cfs]{1,3}) /.exec(r); return m ? { v: m[1], t: r.slice(m[0].length) } : { v: '', t: r }; }
  var cache = {};
  var SRC = {
    previa: function () {
      var out = GS.previa.map(function (r) { return P(r); });
      Object.keys(GS.mimica).forEach(function (cat) {
        GS.mimica[cat].forEach(function (w) {
          var it = P('M| !cf #mimica {A}, te toca mímica: ' + cat + '. Sin hablar ni hacer ruidos. Si no lo adivinan en 60 segundos, bebes {S}.');
          it.kind = 'mimic'; it.word = w; it.key = G.hash('mim' + w); out.push(it);
        });
      });
      GS.anecdotas.forEach(function (a) { var x = vt(a); out.push(P('H| #anecdotas {A}, ' + x.t + '. Si no tienes ninguna, bebe {S}.', { vibe: x.v })); });
      return out;
    },
    yonunca: function () { return GS.yoNunca.map(function (r) { return P(r, { type: 'Y', cats: ['normal'], min: 0 }); }).concat(GS.yoNunca18.map(function (r) { return P(r, { type: 'Y', cats: ['picante'], min: 0, heat: 2 }); })); },
    verdades: function () { return GS.verdades.suave.map(function (r) { return P('Q| ' + r, { cats: ['suave'] }); }); },
    verdades18: function () { return GS.verdades.picante.map(function (r) { return P('Q| ' + r, { cats: ['picante'], heat: 2 }); }); },
    retos: function () { return GS.retos.suave.map(function (r) { return P(r, { cats: ['suave'] }); }); },
    retos18: function () { return GS.retos.picante.map(function (r) { return P(r, { cats: ['picante'], heat: 2 }); }); },
    probable: function () { return GS.probable.map(function (r) { var x = vt(r); return P('¿Quién es más probable que ' + x.t + '?', { type: 'P', cats: ['normal'], min: 0, vibe: x.v }); }).concat(GS.probable18.map(function (r) { return P('¿Quién es más probable que ' + r + '?', { type: 'P', cats: ['picante'], min: 0, heat: 2 }); })); },
    salseo: function () { return GS.salseo.map(function (r) { var it = P(r, { type: 'S', min: 0 }); if (!it.cats.length) it.cats = ['salseo']; return it; }); },
    prefieres: function () {
      return GS.prefieres.map(function (x) { return P(x[0] + ' / ' + x[1], { type: 'W', kind: 'prefer', a: x[0], b: x[1], cats: ['normal'], min: 0, vibe: x[2] || '' }); })
        .concat(GS.prefieres18.map(function (x) { return P(x[0] + ' / ' + x[1], { type: 'W', kind: 'prefer', a: x[0], b: x[1], cats: ['picante'], min: 0, heat: 2 }); }));
    },
    trivial: function () {
      var out = [];
      Object.keys(GS.trivial).forEach(function (cat) { GS.trivial[cat].forEach(function (q) { out.push(P(q[0], { type: 'X', kind: 'trivia', cats: [cat], q: q, topic: cat, min: 0 })); }); });
      Object.keys(GS.trivialHard || {}).forEach(function (cat) { GS.trivialHard[cat].forEach(function (q) { out.push(P(q[0], { type: 'X', kind: 'trivia', cats: [cat], q: q, topic: cat, min: 0 })); }); });
      return out;
    },
    sutil: function () { return GS.sutil.map(function (r) { return P(r, { heat: 1 }); }); },
    guarreo: function () { return GS.guarreo.map(function (r) { return P(r, { heat: 2 }); }); },
    xxx: function () { return GS.xxx.map(function (r) { return P(r, { heat: 3 }); }); },
    bestia: function () { return GS.bestia.map(function (r) { return P(r, { heat: 4 }); }); },
    pareja: function () {
      var out = [];
      /* romántico → calentón (por encima de la ropa) → picante (manos, dedos y oral) → fuego (todo) */
      var ORALDEDOS = /(dedo|chúp|chup|cóme|come el|coma el|paja|pajé|tócate|toca[ld]|lengua|cubana|vibrador|succionador|lubricante)/i, FOLLAR = /(f[oó]ll|polvo|postura|69|encima de)/i;
      [['romantico', 1], ['calenton', 2], ['picante', 3], ['fuego', 4]].forEach(function (lv) {
        (GS.pareja[lv[0]] || []).forEach(function (r) {
          var it = P(r);
          var L = lv[0];
          if (L === 'fuego' && it.type !== 'Q' && ORALDEDOS.test(r) && !FOLLAR.test(r)) L = 'picante';
          it.level = L; it.heat = { romantico: 1, calenton: 2, picante: 3, fuego: 4 }[L];
          it.cats = [{ Q: 'preguntas', J: 'juntos' }[it.type] || 'retos'];
          out.push(it);
        });
      });
      return out;
    },
    eventos: function () { return GS.eventos.map(function (r) { return P(r); }); },
    eventosHot: function () { return GS.eventosHot.map(function (r) { return P(r); }); },
    eventosPareja: function () { return GS.eventosPareja.map(function (r) { return P(r, { pair: true }); }); }
  };
  function items(id) { return cache[id] || (cache[id] = SRC[id]()); }
  var decks = {};
  function deck(id) { return decks[id] || (decks[id] = new G.Deck(id, items(id))); }
  G.items = items; G.deck = deck;

  /* ───────── modos ───────── */
  /* el +18 solo vive en la pestaña +18: el resto de juegos van de chill, fiesta y salseo */
  var ST4 = ['chill', 'fiesta', 'salseo'], ST5 = ST4, ST6 = ST4;
  var MODES = G.MODES = {
    mezcla: { tab: 'fiesta', title: 'G-SHOT clásico', sub: 'Eliges estilo y qué sale', theme: 'mezcla', min: 2, wide: true },
    previa: { tab: 'fiesta', title: 'La Previa', sub: 'Retos, duelos, mímica y más', theme: 'previa', min: 2, cats: GS.catsFiesta.previa, styles: ST4 },
    yonunca: { tab: 'fiesta', title: 'Yo nunca', sub: 'Quien lo haya hecho, bebe', theme: 'yonunca', min: 2, styles: ST5 },
    verdad: { tab: 'fiesta', title: 'Verdad o reto', sub: 'Si eliges verdad, luego toca reto', theme: 'verdad', min: 2, styles: ST5 },
    probable: { tab: 'fiesta', title: 'Más probable', sub: 'A la de tres, todos señalan', theme: 'probable', min: 3, styles: ST5 },
    salseo: { tab: 'fiesta', title: 'Salseo', sub: 'Preguntas que lían', theme: 'salseo', min: 3, styles: ST5 },
    prefieres: { tab: 'fiesta', title: '¿Qué prefieres?', sub: 'Los que queden en minoría beben', theme: 'prefieres', min: 2, styles: ST5 },
    trivial: { tab: 'fiesta', title: 'Trivial', sub: 'Tablero, quesitos y tragos', theme: 'trivial', min: 1, events: false, opts: [{ k: 'meta', l: 'Quesitos para ganar', s: 'Menos quesitos, partida más corta', v: [['3', '3'], ['4', '4'], ['6', '6']], d: '4' }] },
    bomba: { tab: 'fiesta', title: 'La Bomba', sub: 'Que no te explote', theme: 'bomba', min: 2, events: false },
    impostor: { tab: 'fiesta', title: 'Impostor', sub: 'Uno no sabe la palabra', theme: 'impostor', min: 3, events: false },
    oca: { tab: 'mesa', title: 'La Oca', sub: 'De oca a oca y bebo porque me toca', theme: 'mesa', min: 2, banner: true, styles: ST6 },
    botella: { tab: 'mesa', title: 'La Botella', sub: 'Gira y al que apunte, le toca', theme: 'mesa', min: 2, styles: ST5, events: false, cats: [['vr', 'Verdad o reto'], ['yonunca', 'Yo nunca'], ['probable', 'Más probable'], ['previa', 'Retos'], ['prefieres', 'Qué prefieres'], ['salseo', 'Salseo'], ['beso', 'Beso o trago']], offCats: ['prefieres', 'salseo', 'beso'] },
    ruleta: { tab: 'mesa', title: 'La Ruleta', sub: 'Gira y cumple', theme: 'mesa', min: 1, styles: ST6, events: false },
    dados: { tab: 'mesa', title: 'Dados locos', sub: 'Tira y que decida el dado', theme: 'mesa', min: 1, styles: ST5, events: false },
    rusa: { tab: 'mesa', title: 'Ruleta rusa', sub: 'Una bala, seis huecos', theme: 'rusa', min: 2, events: false },
    pareja: { tab: 'hot', title: 'En pareja', sub: 'Para los dos solos', theme: 'pareja', min: 2, banner: true, hot: true, cats: GS.cats.pareja },
    sutil: { tab: 'hot', title: 'Sutil', sub: 'Tensión y caricias', theme: 'sutil', min: 2, hot: true, cats: GS.cats.sutil, heat: [1, 1] },
    guarreo: { tab: 'hot', title: 'Guarreo', sub: 'Besos, roces y prendas', theme: 'guarreo', min: 2, hot: true, cats: GS.cats.guarreo, heat: [1, 2] },
    xxx: { tab: 'hot', title: 'XXX', sub: 'Manos, oral y follar', theme: 'xxx', min: 2, hot: true, cats: GS.cats.xxx, heat: [2, 3] },
    bestia: { tab: 'hot', title: 'Bestia', sub: 'Sin frenos', theme: 'bestia', min: 2, hot: true, cats: GS.cats.bestia, heat: [3, 3] },
    dadopicante: { tab: 'hot', title: 'Dado picante', sub: 'Acción, zona y cómo', theme: 'hot', min: 2, hot: true, levels: [['sutil', 'Sutil'], ['guarreo', 'Guarreo'], ['xxx', 'XXX'], ['bestia', 'Bestia']], events: false }
  };

  /* categorías activas de un modo (las +18 apagadas por defecto) */
  function catsOn(mode) {
    var M = MODES[mode], cfg = G.cfg(mode);
    if (!M.cats) return null;
    if (!cfg.off) cfg.off = (M.hotCats || []).concat(M.offCats || []);
    var on = M.cats.map(function (c) { return c[0]; }).filter(function (c) { return cfg.off.indexOf(c) < 0; });
    if (M.hotCats && !S.adult) on = on.filter(function (c) { return M.hotCats.indexOf(c) < 0; });
    return on.length ? on : [M.cats[0][0]];
  }
  G.catsOn = catsOn;
  function level(mode) { var M = MODES[mode], cfg = G.cfg(mode); var v = cfg.level || M.levels[0][0]; if (M.levels.every(function (l) { return l[0] !== v; })) v = M.levels[0][0]; return v; }
  G.level = level;

  /* ───────── estilos de cada juego (como en el G-SHOT clásico): se pueden marcar uno o varios ───────── */
  var STYLES = G.STYLES = {
    todo: { n: 'De todo', d: 'Un poco de cada y va subiendo' },
    chill: { n: 'Chill', d: 'Tranqui, para empezar o con gente nueva' },
    fiesta: { n: 'Fiesta', d: 'Desfase, alcohol y locuras' },
    salseo: { n: 'Salseo', d: 'Chisme, mierda y confesiones picantes' },
    x18: { n: '+18', d: 'Picante de verdad', hot: true },
    xxx: { n: 'XXX', d: 'Lo más fuerte, sin cortarse', hot: true }
  };
  var VIBE = { chill: 'c', fiesta: 'f', salseo: 's' }, LV = { chill: 0, fiesta: 1, salseo: 2, x18: 3, xxx: 4 };
  function isHot(st) { return !!(STYLES[st] && STYLES[st].hot); }
  function sortSt(list) { return list.slice().sort(function (a, b) { return LV[a] - LV[b]; }); }
  /* estilos marcados de un juego (si no hay nada guardado: chill, fiesta y salseo) */
  function stylesOf(mode) {
    var M = MODES[mode], cfg = G.cfg(mode);
    if (!M || !M.styles) return null;
    var list = Array.isArray(cfg.styles) ? cfg.styles.slice() : cfg.style && cfg.style !== 'todo' ? [cfg.style] : null;
    if (!list) list = ['fiesta', 'salseo'];
    list = list.filter(function (k, i) { return M.styles.indexOf(k) >= 0 && list.indexOf(k) === i && (!isHot(k) || S.adult); });
    if (!list.length) list = M.styles.filter(function (k) { return !isHot(k); });
    return sortSt(list);
  }
  function rampOf(mode) { return G.cfg(mode).ramp !== false; }
  G.stylesOf = stylesOf; G.rampOf = rampOf; G.isHotStyle = isHot;
  G.anyHot = function (list) { return (list || []).some(isHot); };
  /* nombre corto de lo marcado: «De todo», «Chill + Salseo», «+18»… */
  function styleLabel(list) {
    if (!list || !list.length) return '';
    var soft = list.filter(function (k) { return !isHot(k); }), hot = list.filter(isHot);
    var parts = soft.length === 3 ? [STYLES.todo.n] : soft.map(function (k) { return STYLES[k].n; });
    return parts.concat(hot.map(function (k) { return STYLES[k].n; })).join(' + ');
  }
  G.styleLabel = styleLabel;
  /* qué estilo toca en esta carta: con «subiendo», empieza por el más suave y va metiendo los demás */
  function pickSt(ctx) {
    var st = ctx.styles;
    if (!st || !st.length) return null;
    if (st.length === 1) return st[0];
    if (!ctx.ramp) return pick(st);
    var top = Math.min(st.length - 1, Math.floor((ctx.count || 0) / 12));
    var pool = st.slice(0, top + 1), w = pool.map(function (k, i) { return i === top ? 1.8 : 1; });
    var tot = w.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * tot;
    for (var i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) return pool[i]; }
    return pool[pool.length - 1];
  }
  G.pickSt = pickSt;
  /* prueba primero con el estilo que toca y luego con los demás marcados; nunca saca de un estilo no marcado si hay alternativa */
  function withStyles(ctx, fn) {
    if (!ctx.styles || !ctx.styles.length) return fn(null, false);
    var first = pickSt(ctx), order = [first].concat(shuffle(ctx.styles.filter(function (k) { return k !== first; })));
    for (var pass = 0; pass < 2; pass++) {
      for (var i = 0; i < order.length; i++) { var c = fn(order[i], pass === 0); if (c) { ctx.lastStyle = order[i]; if (!c.st) c.st = order[i]; return c; } }
    }
    return null;
  }
  G.withStyles = withStyles;
  function vibeOrder(ctx) { return VIBE[ctx.style] ? [VIBE[ctx.style]] : null; }
  G.vibeOrder = vibeOrder;
  var SIC = {
    todo: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.3" fill="currentColor"/>',
    chill: '<path d="M5 7h10v11a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 5 18Z"/><path d="M15 9.5h1.8a2.2 2.2 0 0 1 0 4.4H15M5 7c0-2 1.6-3.5 3.5-3.5 1 0 1.6.4 2.2 1 .5-.4 1.1-.6 1.8-.6A2.5 2.5 0 0 1 15 7"/>',
    fiesta: '<path d="M12 3c-2 3-6 4.5-6 9a6 6 0 0 0 12 0c0-4.5-4-6-6-9Z"/><path d="M12 13c-1 1.4-2.3 2-2.3 3.6a2.3 2.3 0 0 0 4.6 0c0-1.6-1.3-2.2-2.3-3.6Z"/>',
    salseo: '<path d="M4 6.5h16v9H9l-5 4Z"/><path d="M9.5 9.5c.4-1 1.4-1.4 2.5-1.4s2.2.6 2.2 1.7c0 1.4-2.2 1.4-2.2 2.7M12 13.8v.2"/>',
    x18: '<path d="M12 20.5S3.5 15.6 3.5 9.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.6c0 6-8.5 10.9-8.5 10.9Z"/>',
    xxx: '<path d="M13.5 2 5 13.6h5.6L9.4 22 19 9.8h-5.7Z"/>'
  };
  function styleIcon(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (SIC[k] || '') + '</svg>'; }
  G.styleIcon = styleIcon;
  function styleBtns(list, sel) {
    return list.map(function (k) { var st = STYLES[k]; return '<button type="button" class="sty sty-' + k + '" data-v="' + k + '" aria-pressed="' + (sel.indexOf(k) >= 0) + '"><span class="syi">' + styleIcon(k) + '</span><b>' + st.n + '</b><small>' + st.d + '</small><i class="ck">' + G.ic.check + '</i></button>'; }).join('');
  }
  G.styleBtns = styleBtns;
  /* lógica común de las rejillas de estilos: marcar y desmarcar, al menos uno, +18 con confirmación */
  G.bindStyles = function (grid, sel, onChange, onReopen) {
    grid.addEventListener('click', async function (e) {
      var b = e.target.closest('.sty'); if (!b) return;
      var k = b.dataset.v, i = sel.indexOf(k);
      if (i >= 0) {
        if (sel.length <= 1) { G.toast('Deja al menos un estilo'); SFX.bad(); return; }
        sel.splice(i, 1);
      } else {
        if (isHot(k) && !S.adult) { if (!(await G.adultGate())) { if (onReopen) onReopen(); return; } sel.push(k); if (onChange) onChange(sel, true); return; }
        sel.push(k);
      }
      SFX.tap();
      $$('.sty', grid).forEach(function (x) { x.setAttribute('aria-pressed', sel.indexOf(x.dataset.v) >= 0); });
      if (onChange) onChange(sel);
    });
  };
  /* hoja para elegir estilos: sale la primera vez que entras a cada juego en la noche */
  G.pickStyle = function (mode) {
    var M = MODES[mode], cfg = G.cfg(mode);
    var sel = stylesOf(mode).slice(), ramp = rampOf(mode);
    return new Promise(function (res) {
      function open() {
        var done = false;
        var html = '<h2 class="stitle">' + G.ic.spark + '¿Qué estilo?</h2><p class="shint">' + esc(M.title) + ' · marca uno o varios. Se cambia cuando quieras en la rueda de ajustes.</p>' +
          '<div class="stygrid multi">' + styleBtns(M.styles, sel) + '</div>' +
          '<button type="button" class="linkb exs">' + G.ic.eye + 'Ver ejemplos de cada estilo</button>' +
          '<label class="frow tog rampr"' + (sel.length > 1 ? '' : ' hidden') + '><span class="fl">Ir subiendo<small>Empieza por lo más suave y va metiendo lo demás</small></span>' + G.swHTML('ramp', ramp) + '</label>' +
          '<div class="acts"><button type="button" class="btn ghostb help">' + G.ic.help + 'Cómo se juega</button><button type="button" class="btn pri go">Empezar</button></div>';
        var sh = G.sheet(html, { cls: 'tall stys', onClose: function () { if (!done) { done = true; res(null); } } });
        var rr = $('.rampr', sh);
        G.bindStyles($('.stygrid', sh), sel, function (x, fromGate) { if (fromGate) { done = true; open(); return; } rr.hidden = sel.length < 2; }, function () { done = true; open(); });
        $('.ramp', sh).addEventListener('change', function (e) { ramp = e.target.checked; SFX.tap(); });
        $('.help', sh).addEventListener('click', function () { SFX.tap(); done = true; G.helpSheet(mode).then(open); });
        $('.exs', sh).addEventListener('click', function () { done = true; G.styleExamples(mode, open); });
        $('.go', sh).addEventListener('click', function () {
          done = true; SFX.pop();
          cfg.styles = sortSt(sel); cfg.ramp = ramp; delete cfg.style; G.sess('st.' + mode, 1); G.save();
          G.closeLayer(); res(cfg.styles);
        });
      }
      open();
    });
  };
  /* antes de empezar un juego: estilos (una vez por noche) y, si hay +18, la hoja de «Antes de empezar» */
  G.ensureStyle = async function (mode) {
    var M = MODES[mode];
    if (!M || !M.styles) return true;
    var st = stylesOf(mode);
    if (!G.sess('st.' + mode)) { st = await G.pickStyle(mode); if (!st) return false; }
    if (st.some(isHot) && !(await G.hotIntro(mode))) return false;
    return st;
  };
  function subOf(mode, sub) { var st = stylesOf(mode); return st ? styleLabel(st) + ' · ' + sub : sub; }
  G.subOf = subOf;

  /* ───────── turnos ───────── */
  function Turns(list) {
    var i = rnd(Math.max(1, list.length)) - 1;
    return {
      next: function () { i = (i + 1) % list.length; return list[i]; },
      set: function (l) { var cur = list[i]; list = l; i = Math.max(-1, list.indexOf(cur)); },
      get list() { return list; }
    };
  }
  G.Turns = Turns;
  function ctxFor(mode, extra) { var c = { mode: mode, players: G.act(), memo: {} }; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  G.ctxFor = ctxFor;

  /* ───────── convertir una carta en lo que se pinta ───────── */
  var THEME_OF = { verdades: 'verdad', verdades18: 'verdad', retos: 'reto', retos18: 'reto' };
  function footFor(it, mode, n, A) {
    var t = it.type, who = A ? { A: A } : {};
    if (t === 'Y') return G.render('Quien lo haya hecho, bebe {S}.', {});
    if (t === 'P') return G.render('A la de tres, todos señaláis. El más señalado bebe {S}.', {});
    if (t === 'W') return n <= 2 ? G.render('Elegid a la vez. Si no coincidís, bebéis los dos {S}.', {}) : G.render('Votad a la vez a la de tres. Bebe el grupo con menos votos {S}. Si empatáis, bebéis todos.', {});
    if (t === 'X' || t === 'T' || t === 'D' || t === 'B' || t === 'M' || t === 'H') return '';
    if (t === 'Q' || t === 'S') return G.render('¿No contestas? Bebe {S2}.', who);
    return G.render('¿No lo haces? Bebe {S2}.', who);
  }
  var LABELS = { Y: 'Yo nunca', P: 'Más probable', S: 'Salseo', W: '¿Qué prefieres?' };
  function toCard(it, A, ctx, meta) {
    meta = meta || {};
    var f = G.fill(it, A, ctx);
    if (!f) return null;
    var theme = meta.theme || ctx.theme || ctx.mode;
    var c = { it: it, A: A, P: f.P, html: f.html, text: f.text, timer: f.timer, theme: theme, kind: it.kind || 'text', icon: it.type, src: meta.src || '' };
    c.label = meta.label || LABELS[it.type] || G.LABEL[it.type] || 'Reto';
    c.foot = meta.foot != null ? meta.foot : footFor(it, ctx.mode, ctx.players.length, A);
    c.who = f.who;
    /* cartas personales (retos, preguntas…): se puede marcar «Hecho» o «Bebe» para los premios */
    if (meta.foot == null && 'YPWXTDBMH'.indexOf(it.type) < 0 && !it.kind) c.track = true;
    if (meta.st) c.st = meta.st;
    if (it.type === 'Y' || it.type === 'P' || it.type === 'W') c.reader = A;
    if (it.kind === 'mimic') { c.word = it.word; c.timer = 60; }
    if (it.kind === 'prefer') { c.a = it.a; c.b = it.b; }
    if (it.kind === 'trivia') {
      var q = it.q, opts = shuffle(q.slice(1));
      c.q = q[0]; c.opts = opts; c.ok = opts.indexOf(q[1]); c.label = it.topic; c.reader = A; c.readerLabel = 'Para'; c.foot = '';
      if (meta.onAnswer) c.onAnswer = function (ok) { meta.onAnswer(A, ok); };
    }
    if (it.type === 'Q' && (ctx.mode === 'verdad' || meta.verdad)) c.label = 'Verdad';
    return c;
  }
  G.toCard = toCard;
  function fallbackCard(A, ctx, theme) {
    var it = G.parse('B| {A}, esta vez te libras de la carta: reparte {S} y que siga el juego.');
    return toCard(it, A, ctx, { theme: theme || ctx.mode, label: 'Comodín', foot: '' });
  }
  G.fallbackCard = fallbackCard;
  /* reparto equilibrado por categorías (si no, la mímica, con muchas palabras, saldría sin parar) */
  var CAT_W = {
    previa: { retos: 3, preguntas: 2, duelos: 1.6, todos: 1.5, ranking: 0.9, tragos: 1, mimica: 1.2, anecdotas: 1 },
    sutil: { preguntas: 0.8 }, guarreo: { preguntas: 0.8, duelos: 0.7 }, xxx: { preguntas: 0.8 }, bestia: { preguntas: 0.7 }
  };
  function draw(id, A, ctx, test, meta) {
    var d = deck(id);
    var base = function (x) { return G.okFor(x, A, ctx) && (!test || test(x)); };
    var vo = vibeOrder(ctx), tries = [];
    if (vo) vo.forEach(function (v) { tries.push(function (x) { return base(x) && (!x.vibe || x.vibe.indexOf(v) >= 0); }); });
    if (!vo || !ctx.strict) tries.push(base);
    var it = null;
    var cats = ctx.cats || (G.MODES[id] && G.MODES[id].cats ? G.MODES[id].cats.map(function (c) { return c[0]; }) : null);
    for (var t = 0; t < tries.length && !it; t++) {
      var ok = tries[t];
      if (cats && cats.length > 1 && !test) {
        var w = CAT_W[id] || {}, order = [], pool = cats.slice();
        while (pool.length) {
          var tot = pool.reduce(function (a, c) { return a + (w[c] || 1); }, 0), r = Math.random() * tot, k = 0;
          for (; k < pool.length - 1; k++) { r -= (w[pool[k]] || 1); if (r <= 0) break; }
          order.push(pool.splice(k, 1)[0]);
        }
        for (var i = 0; i < order.length && !it; i++) { var cat = order[i]; it = d.take(function (x) { return x.cats.indexOf(cat) >= 0 && ok(x); }); }
      }
      if (!it) it = d.take(ok);
    }
    if (!it) return null;
    return toCard(it, A, ctx, Object.assign({ theme: THEME_OF[id] || ctx.theme || ctx.mode }, meta || {}));
  }
  G.draw = draw;

  /* ───────── eventos ───────── */
  function splitEvent(html) { var i = html.indexOf(' :: '); return i < 0 ? { title: '¡Evento!', html: html } : { title: html.slice(0, i), html: html.slice(i + 4) }; }
  function eventFrom(id, A, ctx) {
    var d = deck(id);
    var it = d.take(function (x) { return G.okFor(x, A, ctx); });
    if (!it) return null;
    var f = G.fill(it, A, ctx);
    if (!f) return null;
    var parts = splitEvent(f.html);
    return { title: parts.title, html: parts.html, timer: f.timer, hot: id !== 'eventos' };
  }
  function resolveSeg(text, A, ctx) {
    if (text[0] === '>') {
      var c = draw(text.slice(1), A, ctx);
      if (c) return { html: c.html, timer: c.timer };
      text = '{A}, bebe {S2}.';
    }
    var it = G.parse(text), f = G.fill(it, A, ctx) || G.fill(G.parse('{A}, bebe {S2}.'), A, ctx);
    return { html: f.html, timer: f.timer };
  }
  function wheelEvent(lv, A, ctx) {
    var segs = GS.ruleta[lv].map(function (s) { return { label: s[0], text: s[1] }; });
    return { wheel: true, hot: lv !== 'fiesta', title: G.render('{A}, gira la ruleta', { A: A }), segs: segs, resolve: function (k) { return resolveSeg(segs[k].text, A, ctx); } };
  }
  G.wheelEvent = wheelEvent; G.resolveSeg = resolveSeg;
  function partyEvent(ctx) {
    var A = pick(ctx.players);
    if (Math.random() < 0.3) return wheelEvent('fiesta', A, ctx);
    return eventFrom('eventos', A, ctx);
  }
  function hotEvent(ctx, heat) {
    var withMates = ctx.players.filter(function (p) { return ctx.pairOnly || G.mates(p, ctx.players).length; });
    if (!withMates.length) return partyEvent(ctx);
    var A = pick(withMates);
    var c2 = Object.assign({}, ctx, { heat: heat });
    if (Math.random() < 0.25) return wheelEvent(heat[1] >= 3 ? 'xxx' : 'picante', A, ctx);
    var duo = ctx.players.length === 2;
    return eventFrom(duo ? 'eventosPareja' : 'eventosHot', A, c2) || eventFrom(duo ? 'eventosHot' : 'eventosPareja', A, c2) || partyEvent(ctx);
  }
  G.partyEvent = partyEvent; G.hotEvent = hotEvent;

  /* ───────── ajustes de cada juego (botón de la rueda) ───────── */
  G.modeSettings = function (mode, onChange, pre) {
    var M = MODES[mode], cfg = G.cfg(mode);
    var on = catsOn(mode);
    var html = '<div class="sthead"><h2 class="stitle">' + G.ic.gear + '<span>Ajustes · ' + esc(M.title) + '</span></h2>' + (G.HELP && G.HELP[mode] ? '<button type="button" class="ib hlp" aria-label="Cómo se juega">' + G.ic.help + '</button>' : '') + '</div>';
    if (M.cats) {
      html += '<div class="fsec"><span class="fl">Qué cartas salen</span><div class="chips cats">' + M.cats.map(function (c) {
        var hot = M.hotCats && M.hotCats.indexOf(c[0]) >= 0;
        return '<button type="button" data-c="' + c[0] + '" aria-pressed="' + (on.indexOf(c[0]) >= 0) + '"' + (hot ? ' class="hotc"' : '') + '>' + esc(c[1]) + '</button>';
      }).join('') + '</div></div>';
    }
    var ssel = M.styles ? stylesOf(mode).slice() : null;
    if (M.styles) html += '<div class="fsec"><span class="fl">Estilo<small>Marca uno o varios</small></span><div class="stygrid inl">' + styleBtns(M.styles, ssel) + '</div></div>' +
      '<label class="frow tog rampr"' + (ssel.length > 1 ? '' : ' hidden') + '><span class="fl">Ir subiendo<small>Empieza por lo más suave y va metiendo lo demás</small></span>' + G.swHTML('ramp', rampOf(mode)) + '</label>';
    if (M.levels) html += '<div class="frow"><span class="fl">Nivel</span>' + G.segHTML('level', M.levels, level(mode)) + '</div>';
    /* opciones propias del juego (tamaño del mazo, segundos por turno…) */
    (M.opts || []).forEach(function (o) { html += '<div class="frow"><span class="fl">' + esc(o.l) + (o.s ? '<small>' + esc(o.s) + '</small>' : '') + '</span>' + G.segHTML('o_' + o.k, o.v, String(cfg[o.k] != null ? cfg[o.k] : o.d)) + '</div>'; });
    if (M.events !== false) html += '<label class="frow tog"><span class="fl">Eventos sorpresa<small>Cada pocas cartas, nunca seguidos</small></span>' + G.swHTML('evs', cfg.events !== false && S.events !== false) + '</label>';
    html += '<div class="frow"><span class="fl">Tragos<small>Normal 1-2 · Medio 3-4 · Fuerte 5-6</small></span>' + G.segHTML('drink', [['suave', 'Normal'], ['normal', 'Medio'], ['fuerte', 'Fuerte']], S.drink) + '</div>';
    html += '<label class="frow tog"><span class="fl">Sonido</span>' + G.swHTML('snd', S.sound) + '</label>';
    html += '<label class="frow tog"><span class="fl">Música de fondo</span>' + G.swHTML('mus', !!S.music && S.sound) + '</label>';
    if (M.hot || (M.styles && stylesOf(mode).some(isHot))) html += '<button type="button" class="frow link toys">' + G.ic.toy + '<span class="fl">Juguetes y cosas<small>' + (S.toys.length ? S.toys.length + ' marcados' : 'Nada marcado') + '</small></span>' + G.ic.next + '</button>';
    html += '<div class="acts"><button type="button" class="btn pri ok">Listo</button></div>';
    var changed = !!pre;
    var sh = G.sheet(html, { cls: 'tall mset', onClose: function () { if (changed && onChange) onChange(); } });
    var cats = $('.cats', sh);
    if (cats) cats.addEventListener('click', async function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var c = b.dataset.c, off = cfg.off || (cfg.off = []), i = off.indexOf(c);
      var turningOn = i >= 0 || b.getAttribute('aria-pressed') === 'false';
      if (!turningOn && $$('button[aria-pressed="true"]', cats).length <= 1) { G.toast('Deja al menos una'); SFX.bad(); return; }
      if (turningOn && M.hotCats && M.hotCats.indexOf(c) >= 0 && !S.adult) {
        var ok = await G.adultGate();
        if (ok && i >= 0) off.splice(i, 1);
        G.save(); G.modeSettings(mode, onChange, true); return;
      }
      SFX.tap();
      if (turningOn) { if (i >= 0) off.splice(i, 1); } else off.push(c);
      b.setAttribute('aria-pressed', turningOn); changed = true; G.save();
    });
    var sg = $('.stygrid', sh);
    if (sg) {
      var rr = $('.rampr', sh);
      G.bindStyles(sg, ssel, async function (x, fromGate) {
        rr.hidden = ssel.length < 2;
        cfg.styles = sortSt(ssel); delete cfg.style; G.sess('st.' + mode, 1); changed = true; G.save();
        if (ssel.some(isHot) && !G.sess('hot')) {
          var ok = await G.hotIntro(mode);
          if (!ok) { cfg.styles = cfg.styles.filter(function (k) { return !isHot(k); }); if (!cfg.styles.length) cfg.styles = ['chill', 'fiesta', 'salseo']; G.save(); }
          G.modeSettings(mode, onChange, true);
        } else if (fromGate) G.modeSettings(mode, onChange, true);
      }, function () { G.modeSettings(mode, onChange, changed); });
      $('.ramp', sh).addEventListener('change', function (e) { cfg.ramp = e.target.checked; changed = true; G.save(); SFX.tap(); });
    }
    var lv = $('.seg[data-f="level"]', sh);
    if (lv) lv.addEventListener('click', async function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (/picante|xxx|bestia|guarreo/.test(b.dataset.v) && !S.adult) { var ok = await G.adultGate(); if (ok) { cfg.level = b.dataset.v; G.save(); } G.modeSettings(mode, onChange, ok); return; }
      SFX.tap(); cfg.level = b.dataset.v; changed = true; G.save();
      $$('button', lv).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    });
    (M.opts || []).forEach(function (o) {
      var sgo = $('.seg[data-f="o_' + o.k + '"]', sh);
      if (sgo) sgo.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; SFX.tap(); cfg[o.k] = b.dataset.v; changed = true; G.save(); $$('button', sgo).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); });
    });
    var dr = $('.seg[data-f="drink"]', sh);
    dr.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; SFX.tap(); S.drink = b.dataset.v; changed = true; G.save(); $$('button', dr).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); });
    if ($('.evs', sh)) $('.evs', sh).addEventListener('change', function (e) { cfg.events = e.target.checked; if (e.target.checked) S.events = true; G.save(); SFX.tap(); });
    $('.snd', sh).addEventListener('change', function (e) { S.sound = e.target.checked; SFX.set(S.sound); $('.mus', sh).checked = S.sound && !!S.music; G.save(); SFX.tap(); });
    $('.mus', sh).addEventListener('change', function (e) { S.music = e.target.checked; if (S.music && !S.sound) { S.sound = true; SFX.set(true); $('.snd', sh).checked = true; } SFX.music(S.music); G.save(); });
    if ($('.toys', sh)) $('.toys', sh).addEventListener('click', function () { SFX.tap(); var oc = onChange; G.toysSheet().then(function () { G.modeSettings(mode, oc, true); }); });
    if ($('.hlp', sh)) $('.hlp', sh).addEventListener('click', function () { SFX.tap(); var oc = onChange, ch = changed; G.helpSheet(mode).then(function () { G.modeSettings(mode, oc, ch); }); });
    $('.ok', sh).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
  };

  /* ───────── +18: confirmación, perfiles y juguetes ───────── */
  G.adultGate = async function () {
    if (S.adult) return true;
    var ok = await G.modal({ icon: G.ic.bolt, title: 'Contenido +18', html: '<p>Hay cartas sexuales y lenguaje fuerte. Solo si <b>todos</b> sois mayores de edad y os apetece. Todo se puede pasar bebiendo.</p>', buttons: [{ label: 'Mejor no', value: false }, { label: 'Somos +18', value: true, cls: 'pri' }] });
    if (ok) { S.adult = true; G.save(); }
    return !!ok;
  };
  function pairLine(p, list, compact) {
    var pa = G.partnerOf(p, list);
    var who = function (q) { return compact ? G.avatar(q, 'xs') : G.pill(q); };
    if (pa) return G.ic.heart + who(pa) + (compact ? '' : ' <em>pareja</em>');
    var away = G.partnerOf(p);
    if (away) return '<em>' + (compact ? 'su pareja no está' : 'su pareja (' + esc(away.name) + ') no juega: solo preguntas') + '</em>';
    var ms = G.mates(p, list);
    if (ms.length) return '<span class="arr">↔</span>' + ms.map(who).join(compact ? '' : ' ');
    return '<em>' + (compact ? 'solo preguntas' : 'preguntas, prendas y tragos') + '</em>';
  }
  G.hotIntro = async function (mode, opt) {
    opt = opt || {};
    if (!(await G.adultGate())) return false;
    for (;;) {
      var list = opt.players || G.act();
      var missing = list.filter(function (p) { return !G.profileOk(p); });
      if (!missing.length) break;
      var go = await G.modal({ icon: G.ic.users, title: 'Falta completar perfiles', html: '<p>Para que las cartas sean para quien toca, necesito saber de cada uno si es chico o chica y qué le gusta:</p><div class="mlist">' + missing.map(function (p) { return '<span>' + G.pill(p) + '</span>'; }).join('') + '</div>', buttons: [{ label: 'Ahora no', value: false }, { label: 'Completar', value: true, cls: 'pri' }] });
      if (!go) return false;
      for (var i = 0; i < missing.length; i++) { var r = await G.playerSheet(missing[i], { noFocus: true }); if (!r) break; }
    }
    /* la hoja de «Antes de empezar» sale una vez por noche; luego se cambia en la rueda de ajustes */
    if (G.sess('hot') && !opt.force) return true;
    return new Promise(function (res) {
      var list = opt.players || G.act();
      var pairOnly = !!opt.pairOnly;
      var anyMate = pairOnly || list.some(function (p) { return G.mates(p, list).length; });
      var html = '<h2 class="stitle">' + G.ic.heart + (opt.title || 'Antes de empezar') + '</h2>' +
        (pairOnly ? '' : '<p class="shint">Con quién le pueden tocar cosas a cada uno:</p><div class="whois' + (list.length > 10 ? ' many three' : list.length > 4 ? ' many' : '') + '">' + list.map(function (p) { return '<div class="wrow">' + G.avatar(p, 'xs') + '<b>' + esc(p.name) + '</b><span class="wm">' + pairLine(p, list, list.length > 4) + '</span></div>'; }).join('') + '</div>') +
        (!anyMate ? '<p class="warn">' + G.ic.info + 'Según los perfiles nadie es compatible con nadie. Revisad gustos y parejas en los perfiles (botón de jugadores).</p>' : '') +
        '<div class="fsec"><span class="fl">¿Qué tenéis a mano?</span><div class="toygrid sm">' + GS.items.map(function (it) { return '<button type="button" class="toy" data-k="' + it[0] + '" aria-pressed="' + (S.toys.indexOf(it[0]) >= 0) + '">' + G.itemIcon(it[0]) + '<span>' + it[1] + '</span></button>'; }).join('') + '</div></div>' +
        '<p class="shint sm">Nada de tríos ni de grupo: lo sexual siempre es entre dos, y quien tiene pareja, solo con su pareja.</p>' +
        '<div class="acts"><button type="button" class="btn ghostb ppl">' + G.ic.users + 'Perfiles</button><button type="button" class="btn pri go">Empezar</button></div>';
      var done = false;
      var sh = G.sheet(html, { cls: 'tall hotin', onClose: function () { if (!done) { done = true; res(false); } } });
      $('.toygrid', sh).addEventListener('click', function (e) {
        var b = e.target.closest('.toy'); if (!b) return; SFX.tap();
        var k = b.dataset.k, i = S.toys.indexOf(k);
        if (i >= 0) S.toys.splice(i, 1); else S.toys.push(k);
        b.setAttribute('aria-pressed', i < 0); G.save();
      });
      $('.ppl', sh).addEventListener('click', function () { SFX.tap(); done = true; G.playersSheet(function () { G.hotIntro(mode, opt).then(res); }); });
      $('.go', sh).addEventListener('click', function () { SFX.good(); done = true; G.sess('hot', 1); G.closeLayer(); res(true); });
    });
  };

  /* comprobación de jugadores antes de cada modo */
  G.enough = function (mode) {
    var M = MODES[mode], n = G.act().length;
    if (n >= M.min) return true;
    G.modal({ icon: G.ic.users, title: M.min === 1 ? 'Añade jugadores' : 'Hacen falta ' + M.min + ' jugadores', html: '<p>' + (n ? 'Ahora mismo jugáis ' + n + '. ' : '') + 'Toca <b>+</b> arriba para añadir gente o activa a quien juegue hoy.</p>', buttons: [{ label: 'Vale', value: true, cls: 'pri' }] });
    return false;
  };

  /* ───────── modos de cartas ───────── */
  function cardMode(mode, opt) {
    var M = MODES[mode];
    var ctx = ctxFor(mode, { theme: M.theme, count: 0 });
    var turns = Turns(ctx.players);
    var sub = function () { return subOf(mode, opt.sub || M.sub); };
    function refresh() { ctx.players = G.act(); ctx.memo = {}; turns.set(ctx.players); ctx.cats = catsOn(mode); ctx.styles = stylesOf(mode); ctx.ramp = rampOf(mode); }
    refresh();
    var game = G.deckGame({
      mode: mode, title: M.title, sub: sub(), theme: M.theme,
      next: function (ctl) {
        ctx.count++;
        var A = turns.next();
        return opt.next(A, ctx, ctl) || fallbackCard(A, ctx, M.theme);
      },
      event: M.events === false ? null : function () { return opt.event ? opt.event(ctx) : isHot(ctx.lastStyle) ? hotEvent(ctx, [1, 2]) : partyEvent(ctx); },
      onGear: function () { G.modeSettings(mode, function () { refresh(); game.sh.sub(sub()); if (opt.onSettings) opt.onSettings(ctx); }); },
      onPlayers: function () { refresh(); if (opt.onSettings) opt.onSettings(ctx); }
    });
    G.onPlayersChanged = function () { refresh(); };
    return game;
  }
  G.cardMode = cardMode;
  G.styledDraw = function (id) { return styled(id); };

  var RUN = G.RUN = {};
  /* según el estilo que toque: cartas +18 o normales (filtradas por chill, fiesta o salseo) */
  var SALSEO_HOT = 0.45;
  function styled(id) {
    return function (A, ctx) {
      return withStyles(ctx, function (st, strict) {
        var hot = isHot(st);
        /* en salseo también salen confesiones picantes (tríos, rollos, nudes…): se cuentan, no se hacen */
        if (st === 'salseo' && Math.random() < SALSEO_HOT) { var cs = draw(id, A, Object.assign({}, ctx, { style: null, cats: null }), function (x) { return x.cats.indexOf('picante') >= 0; }); if (cs) return cs; }
        var c2 = Object.assign({}, ctx, { style: hot ? null : st, strict: strict });
        return draw(id, A, c2, function (x) { return hot ? x.cats.indexOf('picante') >= 0 : x.cats.indexOf('picante') < 0; });
      });
    };
  }
  RUN.previa = async function () {
    if (!(await G.ensureStyle('previa'))) return;
    cardMode('previa', { next: function (A, ctx) { return withStyles(ctx, function (st, strict) { return draw('previa', A, Object.assign({}, ctx, { style: st, strict: strict })); }); } });
  };
  ['yonunca', 'probable', 'salseo', 'prefieres'].forEach(function (m) {
    RUN[m] = async function () { if (!(await G.ensureStyle(m))) return; cardMode(m, { next: styled(m) }); };
  });
  RUN.trivial = function () {
    var score = {};
    var game = cardMode('trivial', {
      next: function (A, ctx) {
        return draw('trivial', A, ctx, null, { onAnswer: function (p, ok) { score[p.id] = (score[p.id] || 0) + (ok ? 1 : 0); var best = ctx.players.slice().sort(function (a, b) { return (score[b.id] || 0) - (score[a.id] || 0); })[0]; if (best && score[best.id]) game.sh.sub('Va ganando ' + esc(best.name) + ' · ' + score[best.id] + (score[best.id] === 1 ? ' acierto' : ' aciertos')); } });
      }
    });
  };

  /* verdad o reto: si eliges verdad, la siguiente vez es reto sí o sí (y al revés) */
  var lastVR = G.lastVR = {};
  G.vrChoice = function (A, ctx, st, onPick) {
    var last = lastVR[A.id];
    return {
      kind: 'choice', label: 'Verdad o reto', icon: 'Q', theme: 'verdad', A: A,
      html: G.render('{A}, ¿verdad o reto?', { A: A }),
      foot: last ? (last === 'v' ? 'La última vez elegiste verdad: ahora toca reto.' : 'La última vez elegiste reto: ahora toca verdad.') : 'Elige. La próxima vez te tocará lo contrario.',
      choices: [
        { label: 'Verdad', icon: G.KIC.Q, cls: 'v', disabled: last === 'v', go: function () { lastVR[A.id] = 'v'; onPick(vrCard('v', A, ctx)); } },
        { label: 'Reto', icon: G.KIC.R, cls: 'r', disabled: last === 'r', go: function () { lastVR[A.id] = 'r'; onPick(vrCard('r', A, ctx)); } }
      ]
    };
  };
  function vrCard(k, A, ctx) {
    var meta = { verdad: k === 'v', label: k === 'v' ? 'Verdad' : 'Reto', theme: k === 'v' ? 'verdad' : 'reto' };
    var c = withStyles(ctx, function (st, strict) {
      if (k === 'v' && st === 'salseo' && Math.random() < SALSEO_HOT) { var cs = draw('verdades18', A, Object.assign({}, ctx, { style: null, cats: null }), null, meta); if (cs) return cs; }
      if (isHot(st)) return draw(k === 'v' ? 'verdades18' : 'retos18', A, Object.assign({}, ctx, { style: null }), null, meta) || (strict ? null : draw(k === 'v' ? 'verdades' : 'retos', A, Object.assign({}, ctx, { style: null }), null, meta));
      return draw(k === 'v' ? 'verdades' : 'retos', A, Object.assign({}, ctx, { style: st, strict: strict }), null, meta);
    });
    return c || fallbackCard(A, ctx, 'verdad');
  }
  G.vrCard = vrCard;
  RUN.verdad = async function () {
    if (!(await G.ensureStyle('verdad'))) return;
    cardMode('verdad', {
      sub: 'alternando verdad y reto',
      next: function (A, ctx, ctl) { return G.vrChoice(A, ctx, null, function (card) { ctl.replace(card); }); }
    });
  };

  /* modos +18 de cartas */
  function hotMode(mode) {
    return async function () {
      if (!(await G.hotIntro(mode))) return;
      var M = MODES[mode];
      cardMode(mode, {
        next: function (A, ctx) { return draw(mode, A, ctx); },
        event: function (ctx) { return hotEvent(ctx, M.heat); }
      });
    };
  }
  ['sutil', 'guarreo', 'xxx', 'bestia'].forEach(function (m) { RUN[m] = hotMode(m); });

  /* en pareja: los dos solos, subiendo de romántico a fuego */
  RUN.pareja = async function () {
    if (!(await G.adultGate())) return;
    var list = G.act();
    var couple = null;
    var couples = [];
    list.forEach(function (p) { var q = G.partnerOf(p, list); if (q && couples.every(function (c) { return c.indexOf(p) < 0; })) couples.push([p, q]); });
    if (list.length === 2) couple = list;
    else if (couples.length === 1) couple = couples[0];
    couple = await chooseCouple(couple, couples);
    if (!couple) return;
    var cfg = G.cfg('pareja');
    var lv = await G.modal({
      icon: G.ic.heart, title: '¿Cómo empezamos?', html: '<p>' + G.pill(couple[0]) + ' y ' + G.pill(couple[1]) + ', elegid el nivel.</p>',
      buttons: [{ label: 'Subiendo poco a poco', value: 'ramp', cls: 'pri' }, { label: 'Romántico', value: 'romantico' }, { label: 'Calentón · por encima de la ropa', value: 'calenton' }, { label: 'Picante · manos, dedos y oral', value: 'picante' }, { label: 'Fuego · todo, también follar', value: 'fuego' }], dismiss: null
    });
    if (!lv) return;
    cfg.level = lv; G.save();
    if (!(await G.hotIntro('pareja', { players: couple, pairOnly: true, title: 'Lo que tenéis a mano' }))) return;
    var count = 0;
    var ORDER = ['romantico', 'calenton', 'picante', 'fuego'];
    /* subiendo: va muy poco a poco */
    function curLevel() { if (cfg.level !== 'ramp') return ORDER.indexOf(cfg.level) >= 0 ? cfg.level : 'romantico'; return count < 12 ? 'romantico' : count < 30 ? 'calenton' : count < 50 ? 'picante' : 'fuego'; }
    var NAMES = { romantico: 'Romántico', calenton: 'Calentón', picante: 'Picante', fuego: 'Fuego' };
    var lastL = curLevel();
    var ctx = { mode: 'pareja', players: couple.slice(), memo: {}, pairOnly: true, theme: 'pareja' };
    var turns = Turns(ctx.players);
    var game = G.deckGame({
      mode: 'pareja', title: 'En pareja', sub: subLine(), theme: 'pareja',
      next: function () {
        count++;
        var A = turns.next(), L = curLevel();
        if (L !== lastL) { lastL = L; G.toast('Sube el nivel: ' + NAMES[L]); }
        ctx.cats = catsOn('pareja');
        var c = draw('pareja', A, ctx, function (x) { return x.level === L; }, { src: NAMES[L] })
          || draw('pareja', A, ctx, function (x) { return ORDER.indexOf(x.level) <= ORDER.indexOf(L); }, { src: NAMES[L] })
          || fallbackCard(A, ctx, 'pareja');
        game && game.sh.sub(subLine());
        return c;
      },
      event: function () { var L = curLevel(), h = ORDER.indexOf(L) + 1; return eventFrom('eventosPareja', pick(ctx.players), Object.assign({}, ctx, { heat: [1, h] })); },
      onGear: function () { G.modeSettings('pareja', function () { game.sh.sub(subLine()); }); },
      onPlayers: function () {}
    });
    function subLine() { var L = curLevel(); return esc(couple[0].name) + ' y ' + esc(couple[1].name) + ' · ' + NAMES[L] + (cfg.level === 'ramp' ? ' · subiendo' : ''); }
  };
  function chooseCouple(couple, couples) {
    if (couple) return Promise.resolve(couple);
    return new Promise(function (res) {
      var list = G.act(), sel = [];
      var html = '<h2 class="stitle">' + G.ic.heart + '¿Quiénes jugáis?</h2>' +
        (couples.length ? '<div class="fsec"><span class="fl">Parejas</span><div class="chips cps">' + couples.map(function (c, i) { return '<button type="button" data-i="' + i + '">' + G.avatar(c[0], 'xs') + esc(c[0].name) + ' y ' + G.avatar(c[1], 'xs') + esc(c[1].name) + '</button>'; }).join('') + '</div></div>' : '') +
        '<div class="fsec"><span class="fl">O elige a dos</span><div class="chips two">' + list.map(function (p) { return '<button type="button" data-id="' + p.id + '" aria-pressed="false">' + G.avatar(p, 'xs') + esc(p.name) + '</button>'; }).join('') + '</div></div>' +
        '<div class="acts"><button type="button" class="btn pri go" disabled>Jugar</button></div>';
      var done = false;
      var sh = G.sheet(html, { cls: 'tall', onClose: function () { if (!done) { done = true; res(null); } } });
      if ($('.cps', sh)) $('.cps', sh).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; done = true; SFX.pop(); G.closeLayer(); res(couples[+b.dataset.i]); });
      var two = $('.two', sh), go = $('.go', sh);
      two.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; SFX.tap();
        var p = G.byId(b.dataset.id), i = sel.indexOf(p);
        if (i >= 0) sel.splice(i, 1); else { sel.push(p); if (sel.length > 2) sel.shift(); }
        $$('button', two).forEach(function (x) { x.setAttribute('aria-pressed', sel.indexOf(G.byId(x.dataset.id)) >= 0); });
        go.disabled = sel.length !== 2;
      });
      go.addEventListener('click', function () { done = true; SFX.good(); G.closeLayer(); res(sel.slice()); });
    });
  }

  /* ───────── G-SHOT CLÁSICO: eliges estilos y qué sale, y se va mezclando (como el original) ───────── */
  var CLASSIC = [
    { id: 'yonunca', name: 'Yo nunca', src: [['yonunca']], hot18: true, theme: 'yonunca' },
    { id: 'verdad', name: 'Verdad', src: [['verdades'], ['previa', 'preguntas']], hot18: 'verdades18', theme: 'verdad', label: 'Verdad', verdad: true },
    { id: 'reto', name: 'Reto', src: [['retos'], ['previa', 'retos']], hot18: 'retos18', theme: 'reto', label: 'Reto' },
    { id: 'probable', name: 'Más probable', src: [['probable']], hot18: true, min: 3, theme: 'probable' },
    { id: 'prefieres', name: '¿Qué prefieres?', src: [['prefieres']], hot18: true, theme: 'prefieres' },
    { id: 'salseo', name: 'Salseo', src: [['salseo']], hot18: true, min: 3, theme: 'salseo' },
    { id: 'mimica', name: 'Mímica', src: [['previa', 'mimica']], theme: 'previa' },
    { id: 'anecdotas', name: 'Anécdotas', src: [['previa', 'anecdotas']], theme: 'previa' },
    { id: 'duelos', name: 'Duelos', src: [['previa', 'duelos']], theme: 'previa' },
    { id: 'todos', name: 'Para todos', src: [['previa', 'todos']], min: 3, theme: 'previa' },
    { id: 'ranking', name: 'Rankings', src: [['previa', 'ranking']], min: 3, theme: 'previa' },
    { id: 'tragos', name: 'Tragos', src: [['previa', 'tragos']], theme: 'previa' },
    { id: 'trivial', name: 'Trivial', src: [['trivial']], noVibe: true, theme: 'trivial' },
    { id: 'sutil', name: 'Sutil', hotOnly: 'sutil', theme: 'sutil' },
    { id: 'guarreo', name: 'Guarreo', hotOnly: 'guarreo', theme: 'guarreo' },
    { id: 'xxx', name: 'XXX', hotOnly: 'xxx', theme: 'xxx' },
    { id: 'bestia', name: 'Bestia', hotOnly: 'bestia', theme: 'bestia' }
  ];
  var CL_STY = ['chill', 'fiesta', 'salseo'], CL_LV = { chill: 0, fiesta: 1, salseo: 2, x18: 3 };
  var CL_DEF = ['yonunca', 'verdad', 'reto', 'probable', 'prefieres', 'salseo', 'mimica', 'duelos', 'todos', 'tragos'];
  G.CLASSIC = CLASSIC;
  function clById(id) { return CLASSIC.find(function (m) { return m.id === id; }); }
  function clFits(m, st) { return st === 'x18' ? !!(m.hot18 || m.hotOnly) : !m.hotOnly; }
  function clOk(m, n, styles) { return !(m.min && n < m.min) && styles.some(function (st) { return clFits(m, st); }); }
  function mixState() {
    var mx = S.mix || (S.mix = {});
    if (!Array.isArray(mx.styles) || !mx.styles.length) mx.styles = ['fiesta', 'salseo'];
    mx.styles = mx.styles.filter(function (st) { return CL_STY.indexOf(st) >= 0; });
    if (!mx.styles.length) mx.styles = ['fiesta', 'salseo'];
    if (!Array.isArray(mx.subs) || !mx.subs.length) mx.subs = CL_DEF.slice();
    mx.subs = mx.subs.filter(function (id) { return !!clById(id); });
    if (mx.ramp == null) mx.ramp = true;
    return mx;
  }
  RUN.mezcla = function () {
    var mx = mixState(), n = G.act().length;
    var sty = mx.styles.slice(), sel = mx.subs.slice();
    if (!S.adult) sty = sty.filter(function (st) { return st !== 'x18'; });
    if (!sty.length) sty = ['fiesta', 'salseo'];
    function draw0() {
      var hot = sty.indexOf('x18') >= 0;
      var html = '<h2 class="stitle">' + G.ic.spark + 'G-SHOT clásico</h2><p class="shint">Elige el estilo y qué cartas salen. Se van mezclando solas.</p>' +
        '<div class="fsec"><span class="fl">Estilo<small>Marca uno o varios</small></span><div class="stygrid cl">' + CL_STY.map(function (k) { var st = STYLES[k]; return '<button type="button" class="sty sty-' + k + '" data-v="' + k + '" aria-pressed="' + (sty.indexOf(k) >= 0) + '"><span class="syi">' + styleIcon(k) + '</span><b>' + st.n + '</b><i class="ck">' + G.ic.check + '</i></button>'; }).join('') + '</div></div>' +
        '<div class="fsec"><span class="fl">Qué sale</span><div class="chips mixc">' + CLASSIC.filter(function (m) { return !m.hotOnly || hot; }).map(function (m) {
          var dis = !clOk(m, n, sty);
          return '<button type="button" data-id="' + m.id + '" aria-pressed="' + (sel.indexOf(m.id) >= 0 && !dis) + '"' + (dis ? ' disabled' : '') + (m.hotOnly ? ' class="hotc"' : '') + '>' + esc(m.name) + (m.min && n < m.min ? ' <small>(3+)</small>' : '') + '</button>';
        }).join('') + '</div></div>' +
        (sty.length > 1 ? '<label class="frow tog"><span class="fl">Ir subiendo<small>Empieza por lo más suave y va metiendo lo demás</small></span>' + G.swHTML('ramp', mx.ramp) + '</label>' : '') +
        '<div class="acts"><button type="button" class="btn ghostb help">' + G.ic.help + 'Cómo se juega</button><button type="button" class="btn pri go">Empezar</button></div>';
      var sh = G.sheet(html, { cls: 'tall clsh' });
      $('.help', sh).addEventListener('click', function () { SFX.tap(); G.helpSheet('mezcla').then(draw0); });
      $('.stygrid', sh).addEventListener('click', async function (e) {
        var b = e.target.closest('.sty'); if (!b) return;
        var k = b.dataset.v, i = sty.indexOf(k);
        if (i >= 0) { if (sty.length <= 1) { G.toast('Deja al menos un estilo'); SFX.bad(); return; } sty.splice(i, 1); SFX.tap(); draw0(); return; }
        if (k === 'x18' && !S.adult) { if (!(await G.adultGate())) { draw0(); return; } }
        SFX.tap(); sty.push(k); draw0();
      });
      $('.mixc', sh).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || b.disabled) return;
        var id = b.dataset.id, i = sel.indexOf(id);
        SFX.tap();
        if (i >= 0) sel.splice(i, 1); else sel.push(id);
        b.setAttribute('aria-pressed', i < 0);
      });
      if ($('.ramp', sh)) $('.ramp', sh).addEventListener('change', function (e) { mx.ramp = e.target.checked; G.save(); SFX.tap(); });
      $('.go', sh).addEventListener('click', async function () {
        var subs = CLASSIC.filter(function (m) { return sel.indexOf(m.id) >= 0 && clOk(m, n, sty) && (!m.hotOnly || sty.indexOf('x18') >= 0); });
        var usable = sty.filter(function (st) { return subs.some(function (m) { return clFits(m, st); }); });
        if (!subs.length || !usable.length) { G.toast('Elige qué cartas salen'); SFX.bad(); return; }
        mx.styles = sty.slice(); mx.subs = sel.slice(); G.save(); SFX.good(); G.closeLayer(true);
        if (usable.indexOf('x18') >= 0 && !(await G.hotIntro('mezcla'))) return;
        playClassic(usable, subs, mx.ramp && usable.length > 1);
      });
    }
    draw0();
  };
  function playClassic(styles, subs, ramp) {
    var ctx = ctxFor('mezcla', { theme: 'mezcla', count: 0 });
    var turns = Turns(ctx.players);
    var lastSub = null, curSt = styles[0];
    styles = styles.slice().sort(function (a, b) { return CL_LV[a] - CL_LV[b]; });
    function names() { return styles.map(function (st) { return STYLES[st].n; }).join(' · '); }
    function pickSt() {
      if (styles.length === 1) return styles[0];
      var top = ramp ? Math.min(styles.length - 1, Math.floor(ctx.count / 12)) : styles.length - 1;
      var pool = styles.slice(0, top + 1), w = pool.map(function (st, i) { return i === top && ramp ? 2.4 : 1; });
      var tot = w.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * tot;
      for (var i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) return pool[i]; }
      return pool[pool.length - 1];
    }
    function subCard(m, st, A, strict) {
      var meta = { theme: m.theme, src: STYLES[st].n, st: st };
      if (m.label) meta.label = m.label;
      if (m.verdad) meta.verdad = true;
      if (st === 'x18') {
        var hc = Object.assign({}, ctx, { style: 'x18', cats: null });
        if (m.hotOnly) return draw(m.hotOnly, A, hc, null, meta);
        if (typeof m.hot18 === 'string') return draw(m.hot18, A, hc, null, meta);
        return draw(m.src[0][0], A, hc, function (x) { return x.cats.indexOf('picante') >= 0; }, meta);
      }
      if (st === 'salseo' && m.hot18 && m.id !== 'reto' && Math.random() < SALSEO_HOT) {
        var sc = Object.assign({}, ctx, { style: null, cats: null });
        var cs = typeof m.hot18 === 'string' ? draw(m.hot18, A, sc, null, meta) : draw(m.src[0][0], A, sc, function (x) { return x.cats.indexOf('picante') >= 0; }, meta);
        if (cs) return cs;
      }
      var c2 = Object.assign({}, ctx, { style: m.noVibe ? null : st, cats: null, strict: !!strict && !m.noVibe });
      var srcs = shuffle(m.src.slice());
      for (var i = 0; i < srcs.length; i++) {
        var cat = srcs[i][1];
        var c = draw(srcs[i][0], A, c2, function (x) { return (!cat || x.cats.indexOf(cat) >= 0) && x.cats.indexOf('picante') < 0; }, meta);
        if (c) return c;
      }
      return null;
    }
    var game = G.deckGame({
      mode: 'mezcla', title: 'G-SHOT clásico', sub: names(), theme: 'mezcla',
      next: function () {
        ctx.count++;
        var A = turns.next(), order = [pickSt()].concat(shuffle(styles.slice()));
        /* primero solo cartas del estilo elegido; si no queda ninguna que valga, cualquiera del mismo tipo */
        for (var pass = 0; pass < 2; pass++) {
          for (var s = 0; s < order.length; s++) {
            var st = order[s];
            var cand = shuffle(subs.filter(function (m) { return clFits(m, st) && !(m.min && ctx.players.length < m.min); }));
            if (cand.length > 1 && cand[0].id === lastSub) cand.push(cand.shift());
            for (var i = 0; i < cand.length; i++) {
              var c = subCard(cand[i], st, A, pass === 0);
              if (c) { lastSub = cand[i].id; curSt = st; if (game) game.sh.sub(ramp ? names() + ' · ahora ' + STYLES[st].n : names()); return c; }
            }
          }
        }
        return fallbackCard(A, ctx, 'mezcla');
      },
      event: function () { return curSt === 'x18' ? hotEvent(ctx, [1, 2]) : partyEvent(ctx); },
      onGear: function () { G.modeSettings('mezcla', function () { ctx.players = G.act(); ctx.memo = {}; turns.set(ctx.players); }); },
      onPlayers: function () { ctx.players = G.act(); ctx.memo = {}; turns.set(ctx.players); }
    });
  }
  MODES.mezcla.events = true;
})();
