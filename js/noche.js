/* G-SHOT · la partida: estadísticas, botón de finalizar y entrega de premios */
(function () {
  'use strict';
  var G = window.G, $ = G.$, $$ = G.$$, esc = G.esc, shuffle = G.shuffle;
  var N = null;

  /* ───────── estadísticas de la partida ───────── */
  function stat(p) {
    if (!p || !N) return null;
    return N.per[p.id] || (N.per[p.id] = { p: p, cards: 0, ok: 0, ko: 0, sips: 0, salseo: 0, hot: 0, ment: 0 });
  }
  var night = G.night = {
    start: function (mode) { N = { mode: mode, t0: Date.now(), cards: 0, ok: 0, ko: 0, sips: 0, per: {}, styles: {} }; return N; },
    get: function () { return N; },
    stop: function () { N = null; },
    /* una carta nueva en la mesa */
    seen: function (c) {
      if (!N || !c || c._seen || c.kind === 'choice') return;
      c._seen = 1; N.cards++;
      var a = stat(c.A); if (!a) return;
      a.cards++;
      var it = c.it || {}, st = c.st, M = G.MODES[N.mode] || {};
      if (st) N.styles[st] = (N.styles[st] || 0) + 1;
      if (st === 'salseo' || N.mode === 'salseo' || (!st && it.vibe && it.vibe.indexOf('s') >= 0)) a.salseo++;
      if (st === 'x18' || st === 'xxx' || M.hot || (it.cats && it.cats.indexOf('picante') >= 0)) a.hot++;
      if (c.who) ['B', 'C', 'P'].forEach(function (k) { var q = c.who[k]; if (q && q !== c.A) { var m = stat(q); if (m) m.ment++; } });
    },
    /* «Hecho» o «Bebe» en una carta (se puede cambiar de opinión) */
    mark: function (c, v, n) {
      if (!N || !c || !c.A) return;
      var a = stat(c.A); if (!a || c.mark === v) return;
      if (c.mark === 'ok') { a.ok--; N.ok--; }
      else if (c.mark === 'ko') { a.ko--; N.ko--; a.sips -= c.markN || 0; N.sips -= c.markN || 0; }
      c.mark = v; c.markN = v === 'ko' ? (n || 0) : 0;
      if (v === 'ok') { a.ok++; N.ok++; }
      else if (v === 'ko') { a.ko++; N.ko++; a.sips += c.markN; N.sips += c.markN; }
    },
    add: function (p, k, n) { var a = stat(p); if (a) a[k] = (a[k] || 0) + (n == null ? 1 : n); },
    drink: function (p, n) { var a = stat(p); if (!a || !n) return; a.sips += n; N.sips += n; },
    cardsOf: function (p) { var a = stat(p); return a ? a.cards : 0; }
  };

  /* ───────── premios ───────── */
  function gt(p, t) { if (typeof t === 'string') return t; return p && p.g === 'h' ? t[0] : p && p.g === 'm' ? t[1] : (t[2] || t[0]); }
  var AIC = {
    trophy: '<path d="M8 3.5h8v5.5a4 4 0 0 1-8 0Z"/><path d="M8 5.5H5.2a3 3 0 0 0 3 4.2M16 5.5h2.8a3 3 0 0 1-3 4.2M12 13v4.5M8.5 21h7M9.5 17.5h5"/>',
    bolt: '<path d="M13.5 2 5 13.6h5.6L9.4 22 19 9.8h-5.7Z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    glass: '<path d="M6 3.5h12l-1.8 17H7.8Z"/><path d="M7.2 10h9.6"/>',
    salseo: '<path d="M4 6.5h16v9H9l-5 4Z"/><circle cx="9" cy="11" r=".8" fill="currentColor"/><circle cx="12" cy="11" r=".8" fill="currentColor"/><circle cx="15" cy="11" r=".8" fill="currentColor"/>',
    heart: '<path d="M12 20.5S3.5 15.6 3.5 9.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.6c0 6-8.5 10.9-8.5 10.9Z"/>',
    spark: '<path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2Z"/>',
    crown: '<path d="M4 18h16l1.5-10-5.5 4L12 5l-4 7-5.5-4Z"/><path d="M5 21h14"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6Z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/>',
    vote: '<path d="M4 13.5h16V20H4Z"/><path d="M8 13.5 9.5 4h7l-1.5 9.5"/><path d="M11 8.5h3.5"/>',
    brain: '<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.5A3 3 0 0 0 9 18.5V4.5ZM15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.5 3 3 0 0 1-4.5 5.5V4.5Z"/>',
    eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".9" fill="currentColor"/>',
    mask: '<path d="M3.5 6.5c5 1.6 12 1.6 17 0 0 7-3 11-8.5 11S3.5 13.5 3.5 6.5Z"/><path d="M8 11.2h2M14 11.2h2"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8Z"/>'
  };
  G.AIC = AIC;
  function aic(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (AIC[k] || AIC.trophy) + '</svg>'; }
  G.aic = aic;

  var CALC = [
    { id: 'valiente', k: 'ok', min: 2, ic: 'bolt', t: ['El más valiente', 'La más valiente', 'Valentía de la partida'], line: function (n) { return n + (n === 1 ? ' carta cumplida' : ' cartas cumplidas') + ' sin rechistar'; } },
    { id: 'rajado', k: 'ko', min: 2, ic: 'flag', t: ['El rajado de la partida', 'La rajada de la partida', 'Quien más se ha rajado'], line: function (n) { return 'Se ha rajado ' + n + ' veces'; } },
    { id: 'esponja', k: 'sips', min: 6, ic: 'glass', t: ['La esponja', 'La esponja', 'La esponja'], line: function (n, p) { return n + (p.noAlc ? ' sorbos sin alcohol' : ' tragos') + ' por no cumplir'; } },
    { id: 'salseo', k: 'salseo', min: 2, ic: 'salseo', t: ['El rey del salseo', 'La reina del salseo', 'Realeza del salseo'], line: function (n) { return n + ' cartas de salseo a su nombre'; } },
    { id: 'fuego', k: 'hot', min: 2, ic: 'heart', t: ['El más caliente', 'La más caliente', 'Fuego de la partida'], line: function (n) { return n + ' cartas +18 a su nombre'; } },
    { id: 'prota', k: 'ment', min: 3, ic: 'spark', t: ['El protagonista', 'La protagonista', 'Protagonista de la partida'], line: function (n) { return 'Ha salido en ' + n + ' cartas de los demás'; } }
  ];
  /* en el Trivial los premios hablan de aciertos */
  var TRIVIA = {
    valiente: { ic: 'brain', t: ['El sabelotodo', 'La sabelotodo', 'Sabelotodo de la partida'], line: function (n) { return n + (n === 1 ? ' acierto' : ' aciertos'); } },
    rajado: { ic: 'flag', t: ['El despistado', 'La despistada', 'Despiste de la partida'], line: function (n) { return n + ' fallos'; } }
  };
  var VOTES = [
    { id: 'alma', ic: 'star', q: '¿Quién ha sido el alma de la fiesta?', t: ['El alma de la fiesta', 'El alma de la fiesta', 'El alma de la fiesta'] },
    { id: 'liante', ic: 'bolt', q: '¿Quién la ha liado más?', t: ['El más liante', 'La más liante', 'Quien más la ha liado'] },
    { id: 'respuesta', ic: 'salseo', q: '¿Quién ha dado la mejor respuesta?', t: ['Mejor respuesta', 'Mejor respuesta', 'Mejor respuesta'] },
    { id: 'mentira', ic: 'mask', q: '¿Quién ha mentido más?', t: ['El más mentiroso', 'La más mentirosa', 'Pinocho de la partida'] },
    { id: 'peor', ic: 'glass', q: '¿Quién va a acabar peor esta noche?', t: ['El que peor va a acabar', 'La que peor va a acabar', 'Quien peor va a acabar'] },
    { id: 'amnesia', ic: 'brain', q: '¿Quién no se va a acordar de nada mañana?', t: ['El desmemoriado', 'La desmemoriada', 'Amnesia total'] },
    { id: 'risa', ic: 'spark', q: '¿Quién tiene la risa más contagiosa?', t: ['Risa contagiosa', 'Risa contagiosa', 'Risa contagiosa'] },
    { id: 'actor', ic: 'mask', q: '¿Quién ha hecho la mejor actuación?', t: ['Actor de la partida', 'Actriz de la partida', 'Actuación de la partida'] },
    { id: 'chisme', ic: 'salseo', q: '¿Quién ha soltado el mejor chisme?', t: ['El chismoso de oro', 'La chismosa de oro', 'Chisme de oro'], salseo: true },
    { id: 'ligon', ic: 'heart', q: '¿Quién está ligando más esta noche?', t: ['El ligón', 'La ligona', 'Imán de la noche'], hot: true }
  ];

  function tops(per, k) {
    var best = 0, who = [];
    Object.keys(per).forEach(function (id) { var a = per[id], v = a[k] || 0; if (v > best) { best = v; who = [a.p]; } else if (v === best && v > 0) who.push(a.p); });
    return { n: best, who: who };
  }
  function computed(players) {
    var out = [], per = {}, ids = {};
    players.forEach(function (p) { ids[p.id] = 1; });
    Object.keys(N.per).forEach(function (id) { if (ids[id]) per[id] = N.per[id]; });
    var given = {};
    CALC.forEach(function (a) {
      var tp = tops(per, a.k);
      if (tp.n < a.min || !tp.who.length || tp.who.length > 2) return;
      if (a.id === 'esponja' && given.rajado && given.rajado === tp.who.map(function (p) { return p.id; }).join()) return;
      var def = N.mode === 'trivial' && TRIVIA[a.id] ? TRIVIA[a.id] : a;
      given[a.id] = tp.who.map(function (p) { return p.id; }).join();
      out.push({ id: a.id, ic: def.ic, t: def.t, who: tp.who, line: def.line(tp.n, tp.who[0]) });
    });
    /* sin mancha: quien ha cumplido y no se ha rajado nunca (si no es ya el más valiente) */
    var clean = players.filter(function (p) { var a = per[p.id]; return a && a.ok >= 3 && !a.ko; });
    if (clean.length === 1 && given.valiente !== clean[0].id) out.push({ id: 'limpio', ic: 'shield', t: ['El intachable', 'La intachable', 'Sin mancha'], who: clean, line: 'Ni una vez se ha rajado' });
    return out.slice(0, 5);
  }
  function voteList(n) {
    var hot = N && (Object.keys(N.styles).some(function (k) { return k === 'x18' || k === 'xxx'; }) || (G.MODES[N.mode] && G.MODES[N.mode].hot));
    var sal = N && (N.styles.salseo || N.mode === 'salseo');
    var pool = VOTES.slice(1).filter(function (v) { return (!v.hot || hot) && (!v.salseo || sal); });
    pool = shuffle(pool);
    /* lo picante y el chisme, si tocan, tienen preferencia */
    pool.sort(function (a, b) { return (b.hot || b.salseo ? 1 : 0) - (a.hot || a.salseo ? 1 : 0); });
    return [VOTES[0]].concat(pool.slice(0, n - 1));
  }

  function mins(ms) { var m = Math.max(1, Math.round(ms / 60000)); if (m < 60) return m + ' min'; return Math.floor(m / 60) + ' h ' + (m % 60 ? m % 60 + ' min' : ''); }
  var TROPHY = '<svg viewBox="0 0 120 120" class="awtrophy" aria-hidden="true"><defs><linearGradient id="awtg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffc93c"/><stop offset="1" stop-color="#d97706"/></linearGradient><linearGradient id="awtb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c2d92"/><stop offset="1" stop-color="#3b0f4a"/></linearGradient></defs>' +
    '<ellipse cx="60" cy="111" rx="36" ry="5" fill="#000" opacity=".35"/>' +
    '<path d="M37 33H22c0 15 8 24 20 25M83 33h15c0 15-8 24-20 25" fill="none" stroke="url(#awtg)" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M34 14h52v26c0 17-11.5 30-26 30S34 57 34 40Z" fill="url(#awtg)"/>' +
    '<path d="M42 20v19c0 7 2.6 13 7 17" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="M60 25l3.6 7.6 8.3 1-6.1 5.7 1.6 8.2L60 43.4l-7.4 4.1 1.6-8.2-6.1-5.7 8.3-1Z" fill="#fff"/>' +
    '<path d="M53 69h14l2 12H51Z" fill="#e8a21a"/><path d="M40 81h40l4 12H36Z" fill="url(#awtg)"/>' +
    '<rect x="30" y="93" width="60" height="13" rx="4" fill="url(#awtb)"/><rect x="44" y="97" width="32" height="5" rx="2.5" fill="#ffc93c" opacity=".8"/>' +
    '<path d="M18 16l1.8 4.6 4.6 1.8-4.6 1.8L18 28.8l-1.8-4.6-4.6-1.8 4.6-1.8ZM101 52l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3Z" fill="#fff" opacity=".9"/></svg>';
  G.TROPHY = TROPHY;

  /* ───────── entrega de premios ─────────
     opt: { mode, title, winner: {p, t, line}, awards: [{ic, t, who:[p], line}], nums: [[valor, texto]], noVotes } */
  G.finishNight = function (opt) {
    opt = opt || {};
    if (!N) night.start(opt.mode || 'mezcla');
    var players = (opt.players || G.act()).slice();
    var M = G.MODES[N.mode] || { title: opt.title || 'G-SHOT' };
    return new Promise(function (res) {
      G.stopTimer && G.stopTimer();
      var el = document.createElement('div');
      el.className = 'awo';
      el.innerHTML = '<div class="rays"></div><div class="awc"></div>';
      document.body.appendChild(el);
      requestAnimationFrame(function () { el.classList.add('in'); });
      var box = $('.awc', el), awards = [], voted = [];
      function set(html, cls) {
        box.className = 'awc ' + (cls || '');
        box.innerHTML = html;
        box.animate([{ opacity: 0, transform: 'translateY(16px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.3,1)' });
      }
      function close(v) { el.classList.remove('in'); el.classList.add('out'); setTimeout(function () { el.remove(); res(v); }, 280); }

      /* 1) la partida en números */
      function intro() {
        var nums = opt.nums || [[N.cards, N.cards === 1 ? 'carta' : 'cartas'], [N.ok, 'cumplidas'], [N.ko, 'rajadas'], [mins(Date.now() - N.t0), 'jugando']];
        set('<span class="awart">' + TROPHY + '</span><small class="awk">' + esc(opt.title || M.title) + '</small><h2 class="awh">Premios de la partida</h2>' +
          '<div class="awnums">' + nums.map(function (x) { return '<div><b>' + esc(String(x[0])) + '</b><small>' + esc(x[1]) + '</small></div>'; }).join('') + '</div>' +
          '<div class="acts"><button type="button" class="btn ghostb back">Seguir jugando</button><button type="button" class="btn pri go">Ver premios</button></div>', 'intro');
        SFX.chime();
        $('.back', box).addEventListener('click', function () { SFX.tap(); close('more'); });
        $('.go', box).addEventListener('click', function () { SFX.tap(); awards = (opt.awards || []).concat(opt.noCalc ? [] : computed(players)); votes(0, opt.noVotes || players.length < 2 ? [] : voteList(players.length >= 4 ? 3 : 2)); });
      }
      /* 2) votación rápida: se decide entre todos y se toca la ficha */
      function votes(i, list) {
        if (i >= list.length) { awards = awards.concat(voted); return reveal(0); }
        var v = list[i];
        if (G.room && G.room.on()) return remoteVote(i, list);
        set('<small class="awk">Votación · ' + (i + 1) + ' de ' + list.length + '</small><span class="awi">' + aic(v.ic) + '</span><h2 class="awh">' + esc(v.q) + '</h2><p class="awp">Decididlo entre todos y tocad su ficha.</p>' +
          '<div class="awvote' + (players.length > 8 ? ' many' : '') + '">' + players.map(function (p) { return '<button type="button" data-id="' + p.id + '">' + G.avatar(p, 'big') + '<span>' + esc(p.name) + '</span></button>'; }).join('') + '</div>' +
          '<div class="acts"><button type="button" class="btn ghostb skip">Saltar</button></div>', 'vote');
        $('.awvote', box).addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          var p = players.filter(function (q) { return q.id === b.dataset.id; })[0]; if (!p) return;
          SFX.pop(); b.classList.add('on');
          voted.push({ id: v.id, ic: v.ic, t: v.t, who: [p], line: 'Votado por la mesa', vote: true });
          setTimeout(function () { votes(i + 1, list); }, 260);
        });
        $('.skip', box).addEventListener('click', function () { SFX.tap(); votes(i + 1, list); });
      }
      /* 2b) con sala: cada uno vota desde su móvil; este móvil también puede votar */
      function remoteVote(i, list) {
        var v = list[i], V = G.room.vote({ q: v.q, opts: players, hostVoter: true }), closed = false;
        set('<small class="awk">Votación · ' + (i + 1) + ' de ' + list.length + '</small><span class="awi">' + aic(v.ic) + '</span><h2 class="awh">' + esc(v.q) + '</h2><p class="awp vcnt">Votad desde vuestros móviles</p>' +
          '<div class="awvote' + (players.length > 8 ? ' many' : '') + '">' + players.map(function (p) { return '<button type="button" data-id="' + p.id + '">' + G.avatar(p, 'big') + '<span>' + esc(p.name) + '</span></button>'; }).join('') + '</div>' +
          '<div class="acts"><button type="button" class="btn ghostb skip">Saltar</button><button type="button" class="btn pri cls">Cerrar votación</button></div>', 'vote');
        function count() { var e = $('.vcnt', box); if (e) e.textContent = V.count() + ' de ' + V.voters().length + ' votos · este móvil también vota'; if (!closed && V.count() >= V.voters().length) setTimeout(done, 500); }
        function done() {
          if (closed) return; closed = true; V.close();
          var t = V.tally();
          if (t.length) {
            var top = t.filter(function (x) { return x.n === t[0].n; }), w = top[Math.floor(Math.random() * top.length)];
            voted.push({ id: v.id, ic: v.ic, t: v.t, who: [w.p], vote: true, line: w.n + (w.n === 1 ? ' voto' : ' votos') + (V.anon ? '' : ': ' + w.by.map(G.room.name).join(', ')) + (top.length > 1 ? ' (desempate a suertes)' : '') });
          }
          votes(i + 1, list);
        }
        V.onChange(count); count();
        $('.awvote', box).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; V.cast('host', b.dataset.id); $$('.awvote button', box).forEach(function (x) { x.classList.toggle('on', x === b); }); });
        $('.cls', box).addEventListener('click', done);
        $('.skip', box).addEventListener('click', function () { closed = true; V.close(); votes(i + 1, list); });
      }
      /* 3) se desvelan uno a uno, con redoble */
      function reveal(i) {
        if (i >= awards.length) return final();
        var a = awards[i], neutral = typeof a.t === 'string' ? a.t : (a.t[2] || a.t[0]);
        set('<small class="awk">Premio ' + (i + 1) + ' de ' + awards.length + '</small><span class="awi">' + aic(a.ic) + '</span><h2 class="awh">' + esc(neutral) + '</h2>' +
          '<div class="awwho"><p class="awdrum">Y el premio es para…</p></div>' +
          '<div class="acts"><button type="button" class="btn pri go" disabled>' + (i + 1 < awards.length ? 'Siguiente premio' : 'Ver el resumen') + '</button></div>', 'rev');
        SFX.drum && SFX.drum();
        setTimeout(function () {
          if (!box.isConnected) return;
          var who = a.who, one = who.length === 1;
          $('.awh', box).textContent = one ? gt(who[0], a.t) : neutral;
          $('.awwho', box).innerHTML = '<div class="awpod"><span class="awspot"></span><div class="awwin">' + who.map(function (p) { return G.avatar(p, one ? 'huge' : 'big'); }).join('') + '</div><span class="awped"></span></div><b class="awname">' + who.map(function (p) { return esc(p.name); }).join(' y ') + '</b><p class="awline">' + esc(a.line || '') + '</p>';
          $('.awwho', box).animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,.9,.3,1.25)' });
          SFX.win(); G.confetti(90); rain(10);
          if (G.room) G.room.card({ theme: 'mezcla', label: 'Premio', icon: 'P', html: esc(one ? gt(who[0], a.t) : neutral) + ': ' + who.map(function (p) { return G.pill(p); }).join(' '), foot: a.line || '' });
          $('.go', box).disabled = false;
        }, 1250);
        $('.go', box).addEventListener('click', function () { SFX.tap(); reveal(i + 1); });
      }
      /* 4) quién se lleva la corona y resumen para compartir */
      /* lluvia de trofeos y estrellas (además del confeti) */
      function rain(n) {
        var items = ['<svg viewBox="0 0 120 120" aria-hidden="true">' + TROPHY.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</svg>', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3 7 7.5.7-5.7 5 1.8 7.3L12 17.6l-6.6 3.9 1.8-7.3-5.7-5 7.5-.7Z" fill="#ffd76a" stroke="#b7791f" stroke-width="1"/></svg>'];
        for (var k = 0; k < n; k++) {
          var d = document.createElement('i'); d.className = 'awdrop'; d.innerHTML = items[k % 3 === 0 ? 0 : 1];
          var x = Math.random() * 100, sz = 20 + Math.random() * 26, dur = 1700 + Math.random() * 1400, rot = (Math.random() * 2 - 1) * 260;
          d.style.left = x + '%'; d.style.width = sz + 'px'; d.style.height = sz + 'px';
          el.appendChild(d);
          var an = d.animate([{ transform: 'translateY(-60px) rotate(0deg)', opacity: 1 }, { transform: 'translateY(' + (window.innerHeight + 80) + 'px) rotate(' + rot + 'deg)', opacity: 1 }], { duration: dur, delay: Math.random() * 500, easing: 'cubic-bezier(.4,.1,.7,1)', fill: 'backwards' });
          an.onfinish = (function (x) { return function () { x.remove(); }; })(d);
        }
      }
      function ranking() {
        var count = {};
        awards.forEach(function (a) { if (a.who.length === 1 && a.id !== 'rajado' && a.id !== 'esponja') count[a.who[0].id] = (count[a.who[0].id] || 0) + 1; });
        return players.map(function (p) { var n = count[p.id] || 0, st = N.per[p.id] || {}; return { p: p, n: n, s: n * 100 + (st.ok || 0) * 3 - (st.ko || 0) + (st.cards || 0) * 0.01 }; }).sort(function (a, b) { return b.s - a.s; });
      }
      function podium(w) {
        var r = ranking().filter(function (x) { return x.p !== w.p; }).slice(0, 2), top = [w.p].concat(r.map(function (x) { return x.p; }));
        var order = top.length === 3 ? [1, 0, 2] : top.length === 2 ? [1, 0] : [0];
        return '<div class="awpodium n' + top.length + '">' + order.map(function (k) {
          var p = top[k];
          return '<div class="pst p' + (k + 1) + '"><div class="psa">' + (k === 0 ? '<span class="awcr">' + aic('crown') + '</span>' : '') + G.avatar(p, k === 0 ? 'huge' : 'big') + (k === 0 ? '' : '<b>' + esc(p.name) + '</b>') + '</div><div class="psb"><span>' + (k + 1) + '</span></div></div>';
        }).join('') + '</div>';
      }
      function crown() {
        if (opt.winner) return opt.winner;
        var count = {};
        awards.forEach(function (a) { if (a.who.length === 1 && a.id !== 'rajado' && a.id !== 'esponja') count[a.who[0].id] = (count[a.who[0].id] || 0) + 1; });
        var best = null, bn = 0;
        players.forEach(function (p) {
          var n = count[p.id] || 0, st = N.per[p.id] || {};
          var score = n * 100 + (st.ok || 0) * 3 - (st.ko || 0) + (st.cards || 0) * 0.01;
          if (best === null || score > bn) { best = p; bn = score; }
        });
        return best ? { p: best, t: ['Rey de la partida', 'Reina de la partida', 'Realeza de la partida'], line: count[best.id] ? (count[best.id] === 1 ? '1 premio' : count[best.id] + ' premios') : 'Por cómo ha jugado' } : null;
      }
      function shareText(w) {
        var d = new Date(), lines = ['🏆 Premios G-SHOT · ' + (opt.title || M.title) + ' · ' + d.getDate() + '/' + (d.getMonth() + 1)];
        if (w) lines.push('👑 ' + gt(w.p, w.t) + ': ' + w.p.name);
        awards.forEach(function (a) { lines.push('• ' + (a.who.length === 1 ? gt(a.who[0], a.t) : (typeof a.t === 'string' ? a.t : a.t[2] || a.t[0])) + ': ' + a.who.map(function (p) { return p.name; }).join(' y ') + (a.line && !a.vote ? ' (' + a.line + ')' : '')); });
        lines.push('🃏 ' + N.cards + ' cartas · ⏱️ ' + mins(Date.now() - N.t0));
        return lines.join('\n');
      }
      function final() {
        var w = crown();
        set((w ? (players.length >= 2 ? podium(w) : '<div class="awking"><span class="awcr">' + aic('crown') + '</span>' + G.avatar(w.p, 'huge') + '</div>') + '<small class="awk">' + esc(gt(w.p, w.t)) + '</small><h2 class="awh big">' + esc(w.p.name) + '</h2>' + (w.line ? '<p class="awline">' + esc(w.line) + '</p>' : '') : '<h2 class="awh">Resumen</h2>') +
          (awards.length ? '<div class="awlist">' + awards.map(function (a) {
            var one = a.who.length === 1;
            return '<div class="awrow"><span class="awri">' + aic(a.ic) + '</span><span class="awrt">' + esc(one ? gt(a.who[0], a.t) : (typeof a.t === 'string' ? a.t : a.t[2] || a.t[0])) + '</span><span class="awrw">' + a.who.map(function (p) { return G.pill(p); }).join('') + '</span></div>';
          }).join('') + '</div>' : '<p class="awp">Jugad unas cuantas cartas más para que haya premios.</p>') +
          '<div class="acts"><button type="button" class="btn ghostb shr">' + aic('share') + 'Compartir</button><button type="button" class="btn pri more">Seguir jugando</button></div>' +
          '<button type="button" class="btn ghostb wide out">' + G.ic.home + 'Terminar e ir al inicio</button>', 'fin');
        SFX.win(); G.confetti(170, ['#ffc93c', '#fff3b0', '#ff2e63', '#8b5cf6', '#ffffff']); rain(18);
        $('.shr', box).addEventListener('click', function () {
          SFX.tap();
          var txt = shareText(w);
          if (navigator.share) navigator.share({ title: 'Premios G-SHOT', text: txt }).catch(function () {});
          else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { G.toast('Copiado: pégalo en el grupo'); }).catch(function () { G.toast('No se ha podido copiar'); });
          else G.toast('Tu navegador no deja compartir');
        });
        $('.more', box).addEventListener('click', function () { SFX.tap(); close('more'); });
        $('.out', box).addEventListener('click', function () { SFX.tap(); close('home'); setTimeout(function () { night.stop(); G.home(); }, 120); });
      }
      intro();
    });
  };
  AIC.share = '<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v7.5h14V12"/>';

  /* al salir de una partida con cartas jugadas, ofrece los premios */
  G.leaveGame = function (o) {
    var n = N ? N.cards : 0;
    if (!o.finish || n < 10) return Promise.resolve('few');
    return G.modal({ icon: aic('trophy'), title: '¿Terminamos la partida?', html: '<p>Antes de salir podéis ver los premios: ' + n + ' cartas dan para mucho.</p>', buttons: [{ label: 'Ver premios', value: 'prizes', cls: 'pri' }, { label: 'Salir sin premios', value: 'out' }, { label: 'Seguir jugando', value: false }] });
  };
})();
