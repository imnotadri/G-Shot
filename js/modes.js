/* G-SHOT · modos de cartas: fuentes, turnos, eventos, ajustes por juego, intro +18 y mezcla */
(function () {
  'use strict';
  var G = window.G, S = G.S, GS = window.GS, $ = G.$, $$ = G.$$, esc = G.esc, rnd = G.rnd, pick = G.pick, shuffle = G.shuffle;

  /* ───────── fuentes de cartas ───────── */
  function P(raw, props) { var it = G.parse(raw); if (props) for (var k in props) it[k] = props[k]; return it; }
  var cache = {};
  var SRC = {
    previa: function () {
      var out = GS.previa.map(function (r) { return P(r); });
      Object.keys(GS.mimica).forEach(function (cat) {
        GS.mimica[cat].forEach(function (w) {
          var it = P('M| #mimica {A}, te toca mímica: ' + cat + '. Sin hablar ni hacer ruidos. Si no lo adivinan en 60 segundos, bebes {S}.');
          it.kind = 'mimic'; it.word = w; it.key = G.hash('mim' + w); out.push(it);
        });
      });
      GS.anecdotas.forEach(function (a) { out.push(P('H| #anecdotas {A}, ' + a + '. Si no tienes ninguna, bebe {S}.')); });
      return out;
    },
    yonunca: function () { return GS.yoNunca.map(function (r) { return P(r, { type: 'Y', cats: ['normal'], min: 0 }); }).concat(GS.yoNunca18.map(function (r) { return P(r, { type: 'Y', cats: ['picante'], min: 0, heat: 2 }); })); },
    verdades: function () { return GS.verdades.suave.map(function (r) { return P('Q| ' + r, { cats: ['suave'] }); }); },
    verdades18: function () { return GS.verdades.picante.map(function (r) { return P('Q| ' + r, { cats: ['picante'], heat: 2 }); }); },
    retos: function () { return GS.retos.suave.map(function (r) { return P(r, { cats: ['suave'] }); }); },
    retos18: function () { return GS.retos.picante.map(function (r) { return P(r, { cats: ['picante'], heat: 2 }); }); },
    probable: function () { return GS.probable.map(function (r) { return P('¿Quién es más probable que ' + r + '?', { type: 'P', cats: ['normal'], min: 0 }); }).concat(GS.probable18.map(function (r) { return P('¿Quién es más probable que ' + r + '?', { type: 'P', cats: ['picante'], min: 0, heat: 2 }); })); },
    salseo: function () { return GS.salseo.map(function (r) { var it = P(r, { type: 'S', min: 0 }); if (!it.cats.length) it.cats = ['salseo']; return it; }); },
    prefieres: function () {
      return GS.prefieres.map(function (x) { var it = P(x[0] + ' / ' + x[1], { type: 'W', kind: 'prefer', a: x[0], b: x[1], cats: ['normal'], min: 0 }); return it; })
        .concat(GS.prefieres18.map(function (x) { return P(x[0] + ' / ' + x[1], { type: 'W', kind: 'prefer', a: x[0], b: x[1], cats: ['picante'], min: 0, heat: 2 }); }));
    },
    trivial: function () {
      var out = [];
      Object.keys(GS.trivial).forEach(function (cat) { GS.trivial[cat].forEach(function (q) { out.push(P(q[0], { type: 'X', kind: 'trivia', cats: [cat], q: q, topic: cat, min: 0 })); }); });
      return out;
    },
    sutil: function () { return GS.sutil.map(function (r) { return P(r, { heat: 1 }); }); },
    guarreo: function () { return GS.guarreo.map(function (r) { return P(r, { heat: 2 }); }); },
    xxx: function () { return GS.xxx.map(function (r) { return P(r, { heat: 3 }); }); },
    bestia: function () { return GS.bestia.map(function (r) { return P(r, { heat: 4 }); }); },
    pareja: function () {
      var out = [];
      [['romantico', 1], ['picante', 2], ['fuego', 3]].forEach(function (lv) {
        GS.pareja[lv[0]].forEach(function (r) {
          var it = P(r);
          it.level = lv[0]; it.heat = lv[1];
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
  var MODES = G.MODES = {
    mezcla: { tab: 'fiesta', title: 'Mezcla', sub: 'Elige modos y se van mezclando', theme: 'mezcla', min: 2, banner: true },
    previa: { tab: 'fiesta', title: 'La Previa', sub: 'Retos, duelos, mímica y más', theme: 'previa', min: 2, cats: GS.catsFiesta.previa },
    yonunca: { tab: 'fiesta', title: 'Yo nunca', sub: 'Quien lo haya hecho, bebe', theme: 'yonunca', min: 2, cats: GS.catsFiesta.yonunca, hotCats: ['picante'] },
    verdad: { tab: 'fiesta', title: 'Verdad o reto', sub: 'Si eliges verdad, luego toca reto', theme: 'verdad', min: 2, levels: [['suave', 'Suave'], ['picante', '+18']] },
    probable: { tab: 'fiesta', title: 'Más probable', sub: 'A la de tres, todos señalan', theme: 'probable', min: 3, cats: GS.catsFiesta.probable, hotCats: ['picante'] },
    salseo: { tab: 'fiesta', title: 'Salseo', sub: 'Preguntas que lían', theme: 'salseo', min: 3, cats: GS.catsFiesta.salseo, hotCats: ['picante'] },
    prefieres: { tab: 'fiesta', title: '¿Qué prefieres?', sub: 'La minoría bebe', theme: 'prefieres', min: 2, cats: GS.catsFiesta.prefieres, hotCats: ['picante'] },
    trivial: { tab: 'fiesta', title: 'Trivial', sub: 'Acierta o bebe', theme: 'trivial', min: 1, cats: Object.keys(GS.trivial).map(function (k) { return [k, k]; }), events: false },
    bomba: { tab: 'fiesta', title: 'La Bomba', sub: 'Que no te explote', theme: 'bomba', min: 2, events: false },
    impostor: { tab: 'fiesta', title: 'Impostor', sub: 'Uno no sabe la palabra', theme: 'impostor', min: 3, events: false },
    oca: { tab: 'mesa', title: 'La Oca', sub: 'De oca a oca y bebo porque me toca', theme: 'mesa', min: 2, banner: true },
    botella: { tab: 'mesa', title: 'La Botella', sub: 'Verdad o reto girando', theme: 'mesa', min: 2, levels: [['suave', 'Suave'], ['picante', '+18']], events: false },
    ruleta: { tab: 'mesa', title: 'La Ruleta', sub: 'Gira y cumple', theme: 'mesa', min: 1, levels: [['fiesta', 'Fiesta'], ['picante', 'Picante'], ['xxx', 'XXX']], events: false },
    dados: { tab: 'mesa', title: 'Dados locos', sub: 'Tira y que decida el dado', theme: 'mesa', min: 1, events: false },
    rusa: { tab: 'mesa', title: 'Ruleta rusa', sub: 'Una bala, seis huecos', theme: 'rusa', min: 2, banner: true, levels: [['fiesta', 'Fiesta'], ['picante', 'Picante']], events: false },
    pareja: { tab: 'hot', title: 'En pareja', sub: 'Para los dos solos', theme: 'pareja', min: 2, banner: true, hot: true, cats: GS.cats.pareja },
    sutil: { tab: 'hot', title: 'Sutil', sub: 'Tensión y caricias', theme: 'sutil', min: 2, hot: true, cats: GS.cats.sutil, heat: [1, 1] },
    guarreo: { tab: 'hot', title: 'Guarreo', sub: 'Besos, roces y prendas', theme: 'guarreo', min: 2, hot: true, cats: GS.cats.guarreo, heat: [1, 2] },
    xxx: { tab: 'hot', title: 'XXX', sub: 'Preliminares y lo que venga', theme: 'xxx', min: 2, hot: true, cats: GS.cats.xxx, heat: [2, 3] },
    bestia: { tab: 'hot', title: 'Bestia', sub: 'Sin frenos', theme: 'bestia', min: 2, hot: true, cats: GS.cats.bestia, heat: [3, 3] },
    dadopicante: { tab: 'hot', title: 'Dado picante', sub: 'Acción, zona y cómo', theme: 'hot', min: 2, hot: true, levels: [['sutil', 'Sutil'], ['guarreo', 'Guarreo'], ['xxx', 'XXX'], ['bestia', 'Bestia']], events: false }
  };

  /* categorías activas de un modo (las +18 apagadas por defecto) */
  function catsOn(mode) {
    var M = MODES[mode], cfg = G.cfg(mode);
    if (!M.cats) return null;
    if (!cfg.off) cfg.off = (M.hotCats || []).slice();
    var on = M.cats.map(function (c) { return c[0]; }).filter(function (c) { return cfg.off.indexOf(c) < 0; });
    if (M.hotCats && !S.adult) on = on.filter(function (c) { return M.hotCats.indexOf(c) < 0; });
    return on.length ? on : [M.cats[0][0]];
  }
  G.catsOn = catsOn;
  function level(mode) { var M = MODES[mode], cfg = G.cfg(mode); var v = cfg.level || M.levels[0][0]; if (M.levels.every(function (l) { return l[0] !== v; })) v = M.levels[0][0]; return v; }
  G.level = level;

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
  function footFor(it, mode, n) {
    var t = it.type;
    if (t === 'Y') return G.render('Quien lo haya hecho, bebe {S}.', {});
    if (t === 'P') return G.render('A la de tres, todos señaláis. El más señalado bebe {S}.', {});
    if (t === 'W') return n <= 2 ? G.render('Elegid a la vez. Si no coincidís, bebéis los dos {S}.', {}) : G.render('Votad a la vez a la de tres. La minoría bebe {S}.', {});
    if (t === 'X' || t === 'T' || t === 'D' || t === 'B' || t === 'M' || t === 'H') return '';
    if (t === 'Q' || t === 'S') return G.render('¿No contestas? Bebe {S2}.', {});
    return G.render('¿No lo haces? Bebe {S2}.', {});
  }
  var LABELS = { Y: 'Yo nunca', P: 'Más probable', S: 'Salseo', W: '¿Qué prefieres?' };
  function toCard(it, A, ctx, meta) {
    meta = meta || {};
    var f = G.fill(it, A, ctx);
    if (!f) return null;
    var theme = meta.theme || ctx.theme || ctx.mode;
    var c = { it: it, A: A, P: f.P, html: f.html, text: f.text, timer: f.timer, theme: theme, kind: it.kind || 'text', icon: it.type, src: meta.src || '' };
    c.label = meta.label || LABELS[it.type] || G.LABEL[it.type] || 'Reto';
    c.foot = meta.foot != null ? meta.foot : footFor(it, ctx.mode, ctx.players.length);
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
    var ok = function (x) { return G.okFor(x, A, ctx) && (!test || test(x)); };
    var it = null;
    var cats = ctx.cats || (G.MODES[id] && G.MODES[id].cats ? G.MODES[id].cats.map(function (c) { return c[0]; }) : null);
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
    var html = '<h2 class="stitle">' + G.ic.gear + 'Ajustes · ' + esc(M.title) + '</h2>';
    if (M.cats) {
      html += '<div class="fsec"><span class="fl">Qué cartas salen</span><div class="chips cats">' + M.cats.map(function (c) {
        var hot = M.hotCats && M.hotCats.indexOf(c[0]) >= 0;
        return '<button type="button" data-c="' + c[0] + '" aria-pressed="' + (on.indexOf(c[0]) >= 0) + '"' + (hot ? ' class="hotc"' : '') + '>' + esc(c[1]) + '</button>';
      }).join('') + '</div></div>';
    }
    if (M.levels) html += '<div class="frow"><span class="fl">Nivel</span>' + G.segHTML('level', M.levels, level(mode)) + '</div>';
    if (M.events !== false) html += '<label class="frow tog"><span class="fl">Eventos sorpresa<small>Cada pocas cartas, nunca seguidos</small></span>' + G.swHTML('evs', cfg.events !== false && S.events !== false) + '</label>';
    html += '<div class="frow"><span class="fl">Tragos</span>' + G.segHTML('drink', [['suave', 'Suave'], ['normal', 'Normal'], ['fuerte', 'Fuerte']], S.drink) + '</div>';
    html += '<label class="frow tog"><span class="fl">Sonido</span>' + G.swHTML('snd', S.sound) + '</label>';
    if (M.hot || mode === 'verdad' || mode === 'botella' || mode === 'ruleta' || mode === 'rusa' || mode === 'oca') html += '<button type="button" class="frow link toys">' + G.ic.toy + '<span class="fl">Juguetes y cosas<small>' + (S.toys.length ? S.toys.length + ' marcados' : 'Nada marcado') + '</small></span>' + G.ic.next + '</button>';
    html += '<div class="acts"><button type="button" class="btn pri ok">Listo</button></div>';
    var changed = !!pre;
    var sh = G.sheet(html, { cls: 'tall', onClose: function () { if (changed && onChange) onChange(); } });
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
    var lv = $('.seg[data-f="level"]', sh);
    if (lv) lv.addEventListener('click', async function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (/picante|xxx|bestia|guarreo/.test(b.dataset.v) && !S.adult) { var ok = await G.adultGate(); if (ok) { cfg.level = b.dataset.v; G.save(); } G.modeSettings(mode, onChange, ok); return; }
      SFX.tap(); cfg.level = b.dataset.v; changed = true; G.save();
      $$('button', lv).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    });
    var dr = $('.seg[data-f="drink"]', sh);
    dr.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; SFX.tap(); S.drink = b.dataset.v; changed = true; G.save(); $$('button', dr).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); });
    if ($('.evs', sh)) $('.evs', sh).addEventListener('change', function (e) { cfg.events = e.target.checked; if (e.target.checked) S.events = true; G.save(); SFX.tap(); });
    $('.snd', sh).addEventListener('change', function (e) { S.sound = e.target.checked; SFX.set(S.sound); G.save(); SFX.tap(); });
    if ($('.toys', sh)) $('.toys', sh).addEventListener('click', function () { SFX.tap(); var oc = onChange; G.toysSheet().then(function () { G.modeSettings(mode, oc, true); }); });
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
      $('.go', sh).addEventListener('click', function () { SFX.good(); done = true; G.closeLayer(); res(true); });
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
    var ctx = ctxFor(mode, { theme: M.theme });
    var turns = Turns(ctx.players);
    function refresh() { ctx.players = G.act(); ctx.memo = {}; turns.set(ctx.players); ctx.cats = catsOn(mode); }
    refresh();
    var game = G.deckGame({
      mode: mode, title: M.title, sub: opt.sub || M.sub, theme: M.theme,
      next: function (ctl) {
        var A = turns.next();
        return opt.next(A, ctx, ctl) || fallbackCard(A, ctx, M.theme);
      },
      event: M.events === false ? null : function () { return opt.event ? opt.event(ctx) : partyEvent(ctx); },
      onGear: function () { G.modeSettings(mode, function () { refresh(); if (opt.onSettings) opt.onSettings(ctx); }); },
      onPlayers: function () { refresh(); if (opt.onSettings) opt.onSettings(ctx); }
    });
    G.onPlayersChanged = function () { refresh(); };
    return game;
  }
  G.cardMode = cardMode;

  var RUN = G.RUN = {};
  RUN.previa = function () { cardMode('previa', { next: function (A, ctx) { return draw('previa', A, ctx); } }); };
  RUN.yonunca = function () { cardMode('yonunca', { next: function (A, ctx) { return draw('yonunca', A, ctx); } }); };
  RUN.probable = function () { cardMode('probable', { next: function (A, ctx) { return draw('probable', A, ctx); } }); };
  RUN.salseo = function () { cardMode('salseo', { next: function (A, ctx) { return draw('salseo', A, ctx); } }); };
  RUN.prefieres = function () { cardMode('prefieres', { next: function (A, ctx) { return draw('prefieres', A, ctx); } }); };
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
  G.vrChoice = function (A, ctx, lv, onPick) {
    var last = lastVR[A.id];
    return {
      kind: 'choice', label: 'Verdad o reto', icon: 'Q', theme: 'verdad', A: A,
      html: G.render('{A}, ¿verdad o reto?', { A: A }),
      foot: last ? (last === 'v' ? 'La última vez elegiste verdad: ahora toca reto.' : 'La última vez elegiste reto: ahora toca verdad.') : 'Elige. La próxima vez te tocará lo contrario.',
      choices: [
        { label: 'Verdad', icon: G.KIC.Q, cls: 'v', disabled: last === 'v', go: function () { lastVR[A.id] = 'v'; onPick(vrCard('v', A, ctx, lv)); } },
        { label: 'Reto', icon: G.KIC.R, cls: 'r', disabled: last === 'r', go: function () { lastVR[A.id] = 'r'; onPick(vrCard('r', A, ctx, lv)); } }
      ]
    };
  };
  function vrCard(k, A, ctx, lv) {
    var hot = lv === 'picante';
    var ids = k === 'v' ? (hot ? ['verdades18', 'verdades'] : ['verdades']) : (hot ? ['retos18', 'retos'] : ['retos']);
    for (var i = 0; i < ids.length; i++) {
      var c = draw(ids[i], A, ctx, null, { verdad: k === 'v', label: k === 'v' ? 'Verdad' : 'Reto', theme: k === 'v' ? 'verdad' : 'reto' });
      if (c) return c;
    }
    return fallbackCard(A, ctx, 'verdad');
  }
  G.vrCard = vrCard;
  RUN.verdad = async function () {
    var lv = level('verdad');
    if (lv === 'picante' && !(await G.hotIntro('verdad'))) return;
    var game = cardMode('verdad', {
      sub: lv === 'picante' ? 'Nivel +18 · alternando verdad y reto' : 'Alternando verdad y reto',
      next: function (A, ctx, ctl) { return G.vrChoice(A, ctx, level('verdad'), function (card) { ctl.replace(card); }); },
      onSettings: function () { game.sh.sub(level('verdad') === 'picante' ? 'Nivel +18 · alternando verdad y reto' : 'Alternando verdad y reto'); }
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
      buttons: [{ label: 'Subiendo poco a poco', value: 'ramp', cls: 'pri' }, { label: 'Romántico', value: 'romantico' }, { label: 'Picante', value: 'picante' }, { label: 'Fuego', value: 'fuego' }], dismiss: null
    });
    if (!lv) return;
    cfg.level = lv; G.save();
    if (!(await G.hotIntro('pareja', { players: couple, pairOnly: true, title: 'Lo que tenéis a mano' }))) return;
    var count = 0;
    var ORDER = ['romantico', 'picante', 'fuego'];
    function curLevel() { if (cfg.level !== 'ramp') return cfg.level; return count < 9 ? 'romantico' : count < 21 ? 'picante' : 'fuego'; }
    var NAMES = { romantico: 'Romántico', picante: 'Picante', fuego: 'Fuego' };
    var ctx = { mode: 'pareja', players: couple.slice(), memo: {}, pairOnly: true, theme: 'pareja' };
    var turns = Turns(ctx.players);
    var game = G.deckGame({
      mode: 'pareja', title: 'En pareja', sub: subLine(), theme: 'pareja',
      next: function () {
        count++;
        var A = turns.next(), L = curLevel();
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

  /* ───────── MEZCLA ───────── */
  var MIX = [
    { id: 'previa', name: 'La Previa', heat: 0 }, { id: 'yonunca', name: 'Yo nunca', heat: 0, cats: ['normal'] },
    { id: 'verdad', name: 'Verdad o reto', heat: 0 }, { id: 'probable', name: 'Más probable', heat: 0, cats: ['normal'], min: 3 },
    { id: 'salseo', name: 'Salseo', heat: 0, cats: ['salseo'], min: 3 }, { id: 'prefieres', name: '¿Qué prefieres?', heat: 0, cats: ['normal'] },
    { id: 'trivial', name: 'Trivial', heat: 0 },
    { id: 'yonunca18', src: 'yonunca', name: 'Yo nunca +18', heat: 2, cats: ['picante'], adult: true },
    { id: 'verdad18', name: 'Verdad o reto +18', heat: 2, adult: true },
    { id: 'probable18', src: 'probable', name: 'Más probable +18', heat: 2, cats: ['picante'], min: 3, adult: true },
    { id: 'prefieres18', src: 'prefieres', name: '¿Qué prefieres? +18', heat: 2, cats: ['picante'], adult: true },
    { id: 'sutil', name: 'Sutil', heat: 1, adult: true, hot: true }, { id: 'guarreo', name: 'Guarreo', heat: 2, adult: true, hot: true },
    { id: 'xxx', name: 'XXX', heat: 3, adult: true, hot: true }, { id: 'bestia', name: 'Bestia', heat: 4, adult: true, hot: true }
  ];
  RUN.mezcla = function () {
    var n = G.act().length;
    var sel = (S.mix.srcs || []).slice();
    function draw0() {
      var html = '<h2 class="stitle">' + G.ic.spark + 'Mezcla a tu gusto</h2><p class="shint">Elige los modos que se van a ir mezclando.</p>' +
        '<div class="chips mixc">' + MIX.map(function (m) {
          var dis = m.min && n < m.min;
          return '<button type="button" data-id="' + m.id + '" aria-pressed="' + (sel.indexOf(m.id) >= 0 && !dis) + '"' + (dis ? ' disabled' : '') + (m.adult ? ' class="hotc"' : '') + '>' + esc(m.name) + (dis ? ' <small>(3+)</small>' : '') + '</button>';
        }).join('') + '</div>' +
        '<label class="frow tog"><span class="fl">Subida progresiva<small>Empieza suave y se va calentando</small></span>' + G.swHTML('ramp', S.mix.ramp) + '</label>' +
        '<div class="acts"><button type="button" class="btn pri go">Empezar</button></div>';
      var sh = G.sheet(html, { cls: 'tall' });
      var box = $('.mixc', sh);
      box.addEventListener('click', async function (e) {
        var b = e.target.closest('button'); if (!b || b.disabled) return;
        var id = b.dataset.id, m = MIX.find(function (x) { return x.id === id; }), i = sel.indexOf(id);
        if (i < 0 && m.adult && !S.adult) { var ok = await G.adultGate(); if (!ok) return; sel.push(id); S.mix.srcs = sel; G.save(); draw0(); return; }
        SFX.tap();
        if (i >= 0) sel.splice(i, 1); else sel.push(id);
        b.setAttribute('aria-pressed', i < 0);
      });
      $('.ramp', sh).addEventListener('change', function (e) { S.mix.ramp = e.target.checked; G.save(); SFX.tap(); });
      $('.go', sh).addEventListener('click', async function () {
        var chosen = MIX.filter(function (m) { return sel.indexOf(m.id) >= 0 && !(m.min && n < m.min) && (!m.adult || S.adult); });
        if (!chosen.length) { G.toast('Elige al menos un modo'); SFX.bad(); return; }
        S.mix.srcs = sel; G.save(); SFX.good(); G.closeLayer(true);
        var needsHot = chosen.some(function (m) { return m.hot || m.id === 'verdad18'; });
        if (needsHot && !(await G.hotIntro('mezcla'))) return;
        playMix(chosen);
      });
    }
    draw0();
  };
  function playMix(chosen) {
    var ctx = ctxFor('mezcla', { theme: 'mezcla' });
    var turns = Turns(ctx.players);
    var count = 0, ramp = S.mix.ramp;
    var heats = chosen.map(function (m) { return m.heat; });
    var minH = Math.min.apply(null, heats), maxH = Math.max.apply(null, heats);
    var lastSrc = null;
    function allowed() { return ramp ? Math.min(maxH, minH + Math.floor(count / 7)) : maxH; }
    var NAMES = {}; MIX.forEach(function (m) { NAMES[m.id] = m.name; });
    var game = G.deckGame({
      mode: 'mezcla', title: 'Mezcla', sub: chosen.map(function (m) { return m.name; }).join(' · '), theme: 'mezcla',
      next: function (ctl) {
        count++;
        var A = turns.next(), h = allowed();
        var pool = chosen.filter(function (m) { return m.heat <= h; });
        var tries = shuffle(pool.slice()).sort(function (a, b) { return (b.heat === h) - (a.heat === h); });
        if (tries.length > 1 && tries[0].id === lastSrc) tries.push(tries.shift());
        if (ramp && Math.random() < 0.45) tries = shuffle(tries);
        for (var i = 0; i < tries.length; i++) {
          var c = mixCard(tries[i], A, ctx, ctl);
          if (c) { lastSrc = tries[i].id; if (ramp && game) game.sh.sub('Nivel ' + (h + 1) + ' · ' + esc(NAMES[tries[i].id])); return c; }
        }
        return fallbackCard(A, ctx, 'mezcla');
      },
      event: function () { var h = allowed(); return h >= 1 ? hotEvent(ctx, [1, Math.min(3, h)]) || partyEvent(ctx) : partyEvent(ctx); },
      onGear: function () { G.modeSettings('mezcla', function () { ctx.players = G.act(); turns.set(ctx.players); }); },
      onPlayers: function () { ctx.players = G.act(); ctx.memo = {}; turns.set(ctx.players); }
    });
  }
  function mixCard(m, A, ctx, ctl) {
    var src = m.src || m.id;
    var c2 = Object.assign({}, ctx, { cats: m.cats || null });
    if (m.id === 'verdad' || m.id === 'verdad18') {
      var lv = m.id === 'verdad18' ? 'picante' : 'suave';
      return G.vrChoice(A, ctx, lv, function (card) { card.src = m.name; ctl.replace(card); });
    }
    var theme = { previa: 'previa', yonunca: 'yonunca', probable: 'probable', salseo: 'salseo', prefieres: 'prefieres', trivial: 'trivial', sutil: 'sutil', guarreo: 'guarreo', xxx: 'xxx', bestia: 'bestia' }[src];
    var c = draw(src, A, c2, null, { theme: theme, src: m.name });
    return c;
  }
  MODES.mezcla.events = true;
})();
