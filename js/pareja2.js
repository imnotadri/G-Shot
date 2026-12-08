/* G-SHOT · juegos para parejas: Ruleta del cuerpo, Reto contrarreloj y Verdad o atrevimiento en pareja.
   Y la Fiesta automática, que va cambiando de juego sola. */
(function () {
  'use strict';
  var G = window.G, $ = G.$, $$ = G.$$, esc = G.esc, pick = G.pick, shuffle = G.shuffle, RUN = G.RUN, MODES = G.MODES;
  var LV = [['1', 'Suave'], ['2', 'Picante'], ['3', 'Fuego']];
  MODES.cuerpo = { tab: 'hot', title: 'Ruleta del cuerpo', sub: 'Gira y a ver dónde toca', theme: 'pareja', min: 2, hot: true, events: false, opts: [{ k: 'nivel', l: 'Nivel', v: LV, d: '2' }] };
  MODES.contrarreloj = { tab: 'hot', title: 'Reto contrarreloj', sub: 'Cada vez más tiempo y más fuego', theme: 'pareja', min: 2, hot: true, events: false, opts: [{ k: 'sube', l: 'Sube de nivel cada', v: [['3', '3 retos'], ['5', '5 retos'], ['8', '8 retos']], d: '5' }] };
  MODES.vapareja = { tab: 'hot', title: 'Verdad o atrevimiento', sub: 'Solo para los dos', theme: 'pareja', min: 2, hot: true, events: false, opts: [{ k: 'nivel', l: 'Nivel', v: LV, d: '2' }] };
  MODES.auto = { tab: 'fiesta', title: 'Fiesta automática', sub: 'Cambia de juego sola', theme: 'mezcla', min: 2, styles: ['chill', 'fiesta', 'salseo', 'x18'] };

  function pairShell(mode, two, extra) {
    return G.shell(Object.assign({ mode: mode, finish: true, title: MODES[mode].title, sub: two[0].name + ' y ' + two[1].name, theme: 'pareja', players: false }, extra));
  }
  function ctrls(sh, btns) {
    sh.ctrls.innerHTML = '';
    btns.forEach(function (b) { var el = document.createElement('button'); el.type = 'button'; el.className = 'btn ' + (b.cls || 'ghostb'); el.innerHTML = b.html; el.addEventListener('click', b.go); sh.ctrls.appendChild(el); });
  }
  function put(slot, c) {
    G.stopTimer(); slot.innerHTML = '';
    var el = G.cardEl(c); slot.appendChild(el); G.refit(el);
    el.animate([{ transform: 'translateY(22px) scale(.96)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.2,.9,.3,1.15)' });
    if (G.room) G.room.card(c);
    return el;
  }
  function simpleEnd(mode, two, t0, rounds, extra) {
    G.finishNight(Object.assign({ mode: mode, title: MODES[mode].title, players: two, noCalc: true, noVotes: true, nums: [[rounds, 'rondas'], [two[0].name, 'y'], [two[1].name, 'juntos'], [Math.max(1, Math.round((Date.now() - t0) / 60000)) + ' min', 'jugando']] }, extra || {}));
  }

  /* ═════════════ RULETA DEL CUERPO ═════════════ */
  var ZONAS = {
    1: ['la mano', 'la mejilla', 'el cuello', 'la frente', 'el hombro', 'la oreja', 'la espalda', 'los labios'],
    2: ['el cuello', 'los labios', 'la oreja', 'la espalda', 'el abdomen', 'el muslo', 'la clavícula', 'donde quieras'],
    3: ['el pecho', 'el interior del muslo', 'los labios', 'el cuello', 'la espalda baja', 'el abdomen', 'donde diga tu pareja', 'donde quieras']
  };
  /* [en la ruleta, en la carta] */
  var ACCIONES = {
    1: [['Besa', 'Besa'], ['Acaricia', 'Acaricia'], ['Sopla', 'Sopla en'], ['Masaje', 'Masajea'], ['Besitos', 'Da besitos en'], ['Cosquillas', 'Haz cosquillas en']],
    2: [['Besa', 'Besa'], ['Lame', 'Lame'], ['Mordisco', 'Mordisquea'], ['Nariz', 'Acaricia con la nariz'], ['Sopla', 'Sopla en'], ['Masaje', 'Masajea']],
    3: [['Lame', 'Lame'], ['Muerde', 'Muerde suave'], ['Besa lento', 'Besa muy despacio'], ['Boca', 'Recorre con la boca'], ['Lengua', 'Acaricia con la lengua'], ['Masaje', 'Masajea sin ropa']]
  };
  var TIEMPO = { 1: 15, 2: 20, 3: 30 };
  var WC = ['#ff2e63', '#a855f7', '#ff8a00', '#3d7bff', '#22c55e', '#ffc93c', '#ec4899', '#14b8a6'];
  function wheelSVG(items, r0, r1, cls) {
    var n = items.length, h = '', step = 360 / n;
    items.forEach(function (t, i) {
      var a0 = (i * step - 90 - step / 2) * Math.PI / 180, a1 = ((i + 1) * step - 90 - step / 2) * Math.PI / 180;
      var p = function (r, a) { return (200 + r * Math.cos(a)).toFixed(1) + ' ' + (200 + r * Math.sin(a)).toFixed(1); };
      h += '<path d="M' + p(r1, a0) + 'A' + r1 + ' ' + r1 + ' 0 0 1 ' + p(r1, a1) + 'L' + p(r0, a1) + 'A' + r0 + ' ' + r0 + ' 0 0 0 ' + p(r0, a0) + 'Z" fill="' + WC[i % WC.length] + '" stroke="#16121b" stroke-width="3"/>';
      var am = i * step, rm = (r0 + r1) / 2;
      h += '<text transform="rotate(' + am + ' 200 200) translate(200 ' + (200 - rm) + ')" text-anchor="middle" dominant-baseline="middle" font-size="' + (cls === 'in' ? 12 : 12.5) + '" font-weight="800" fill="#fff">' + esc(t.length > 16 ? t.replace(/^(la|el|los|las) /, '') : t) + '</text>';
    });
    return '<g class="cw ' + cls + '">' + h + '</g>';
  }
  RUN.cuerpo = async function () {
    var two = await G.pickPair(); if (!two) return;
    var lv = G.cfg('cuerpo').nivel || '2', round = 0, rot = { out: 0, in: 0 }, t0 = Date.now(), busy = false;
    var sh = pairShell('cuerpo', two, { onFinish: function () { simpleEnd('cuerpo', two, t0, round); }, onGear: function () { G.modeSettings('cuerpo', function () { lv = G.cfg('cuerpo').nivel || '2'; draw(); }); } });
    sh.stage.classList.add('col');
    function draw() {
      var z = ZONAS[lv], a = ACCIONES[lv];
      sh.stage.innerHTML = '<div class="cwturn"></div><div class="cwwrap"><svg viewBox="0 0 400 400" class="cwsvg"><circle cx="200" cy="200" r="196" fill="#16121b"/>' + wheelSVG(z, 112, 192, 'out') + wheelSVG(a.map(function (x) { return x[0]; }), 44, 108, 'in') + '<circle cx="200" cy="200" r="40" fill="#16121b" stroke="#fff" stroke-width="3"/><path d="M200 172l9 16h-18Z" fill="#ff2e63"/><text x="200" y="210" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">GIRA</text></svg><span class="cwptr"></span></div><div class="cardslot cwres"></div>';
      $('.cw.out', sh.stage).style.transform = 'rotate(' + rot.out + 'deg)';
      $('.cw.in', sh.stage).style.transform = 'rotate(' + rot.in + 'deg)';
      turn();
    }
    function who() { return { A: two[round % 2], P: two[(round + 1) % 2] }; }
    function turn() {
      var w = who();
      $('.cwturn', sh.stage).innerHTML = 'Gira ' + G.pill(w.A) + ' <small>para ' + esc(w.P.name) + '</small>';
      ctrls(sh, [{ cls: 'pri wide', html: G.ic.dice + 'Girar la ruleta', go: spin }]);
      if (G.room) G.room.turn(w.A, 'Girar la ruleta', spin);
    }
    async function spin() {
      if (busy) return; busy = true;
      var z = ZONAS[lv], a = ACCIONES[lv], zi = Math.floor(Math.random() * z.length), ai = Math.floor(Math.random() * a.length);
      var so = 360 / z.length, si = 360 / a.length;
      rot.out += 360 * 4 + (360 - ((rot.out % 360) + zi * so) % 360);
      rot.in -= 360 * 3 + ((((rot.in % 360) + 360) % 360) - (360 - ai * si) % 360 + 360) % 360;
      var o = $('.cw.out', sh.stage), n = $('.cw.in', sh.stage);
      o.style.transition = 'transform 3.2s cubic-bezier(.15,.85,.2,1)'; n.style.transition = 'transform 2.6s cubic-bezier(.15,.85,.2,1)';
      o.style.transform = 'rotate(' + rot.out + 'deg)'; n.style.transform = 'rotate(' + rot.in + 'deg)';
      SFX.spin && SFX.spin(3);
      ctrls(sh, [{ cls: 'pri wide', html: 'Girando…', go: function () {} }]);
      await G.wait(3300);
      var w = who(), t = TIEMPO[lv], zone = z[zi].replace('tu pareja', w.P.name);
      SFX.event && SFX.event();
      var res = $('.cwres', sh.stage); res.classList.add('on'); await G.wait(320);
      put(res, { kind: 'text', theme: lv === '3' ? 'xxx' : lv === '2' ? 'guarreo' : 'pareja', label: 'Ruleta del cuerpo', icon: 'J', A: w.A, timer: t,
        html: /^donde/.test(zone)
          ? G.render('{A}: ', w) + '<b class="cwbig">' + esc(a[ai][1].replace(/ en$/, '')) + '</b>' + G.render(' a {P} ', w) + '<b class="cwbig">' + esc(zone) + '</b> durante ' + t + ' segundos.'
          : G.render('{A}: ', w) + '<b class="cwbig">' + esc(a[ai][1]) + ' ' + esc(zone) + '</b>' + G.render(' de {P} durante ' + t + ' segundos.', w),
        foot: G.render(lv === '1' ? 'Si no quieres, bebe {S}.' : 'Si te rajas, bebe {S2} o quítate una prenda.', w) });
      if (G.night) G.night.seen({ A: w.A, it: {} });
      round++; busy = false;
      ctrls(sh, [{ cls: 'pri wide', html: 'Le toca a ' + esc(two[round % 2].name) + G.ic.next, go: function () { var r = $('.cwres', sh.stage); r.innerHTML = ''; r.classList.remove('on'); G.stopTimer(); turn(); } }]);
    }
    draw();
  };

  /* ═════════════ RETO CONTRARRELOJ ═════════════ */
  var RETOS_T = [
    ['{A}, da a {P} tantos besos como puedas sin repetir sitio.', 20, 1], ['{A}, abraza a {P} sin soltarle y dile tres cosas bonitas.', 20, 1],
    ['{A}, haz reír a {P} sin tocarle.', 30, 1], ['{A}, masajea los hombros de {P}.', 30, 1], ['{A}, baila pegado a {P} la canción que elija.', 30, 1],
    ['{A} y {P}: miraos a los ojos sin reír. Quien se ría, pierde.', 30, 1], ['{A}, dibuja con el dedo en la espalda de {P} una palabra. Tiene que adivinarla.', 30, 1],
    ['{A}, besa el cuello de {P} sin parar.', 20, 2], ['{A}, siéntate encima de {P} y no os beséis. Quien bese, pierde.', 30, 2], ['{A}, quítale a {P} una prenda solo con los dientes.', 30, 2],
    ['{A}, susurra a {P} todo lo que te gustaría hacerle esta noche.', 30, 2], ['{A}, recorre a besos el brazo de {P} desde la mano hasta el cuello.', 25, 2],
    ['{A}, haz que a {P} se le erice la piel.', 30, 2], ['{A}, mordisquea la oreja de {P}.', 20, 2], ['{A} y {P}: beso sin manos. Quien las use, pierde.', 40, 2],
    ['{A}, desnuda a {P} de cintura para arriba lo más despacio posible.', 45, 3], ['{A}, besa a {P} por donde quieras menos en la boca.', 40, 3],
    ['{A}, haz que {P} pierda la cuenta mientras cuenta hasta treinta en voz alta.', 30, 3], ['{A}, usa solo la boca donde {P} te diga.', 45, 3],
    ['{A} y {P}: el primero que gima, pierde.', 60, 3], ['{A}, masaje con aceite o crema donde {P} quiera.', 60, 3],
    ['{A}, provoca a {P} sin tocarle: solo palabras y miradas. Si {P} te toca, pierde.', 45, 4], ['{A}, haz lo que {P} te pida al oído.', 60, 4],
    ['{A} y {P}: cambio de sitio. Seguid donde elija {A}.', 60, 4], ['{A}, empieza tú. {P} solo puede mirar.', 60, 4], ['{A} y {P}: una postura nueva, la que elija {P}.', 90, 4]
  ];
  RUN.contrarreloj = async function () {
    var two = await G.pickPair(); if (!two) return;
    var cfg = G.cfg('contrarreloj'), every = +(cfg.sube || 5), round = 0, used = {}, pts = {}, t0 = Date.now();
    pts[two[0].id] = 0; pts[two[1].id] = 0;
    var sh = pairShell('contrarreloj', two, { onFinish: end, onGear: function () { G.modeSettings('contrarreloj', function () { every = +(G.cfg('contrarreloj').sube || 5); }); } });
    sh.stage.classList.add('col');
    sh.stage.innerHTML = '<div class="crlv"></div><div class="cardslot"></div>';
    var slot = $('.cardslot', sh.stage);
    function level() { return Math.min(4, 1 + Math.floor(round / every)); }
    function lvBar() { var l = level(); $('.crlv', sh.stage).innerHTML = '<span>Nivel</span>' + [1, 2, 3, 4].map(function (k) { return '<i class="' + (k <= l ? 'on' : '') + '"></i>'; }).join('') + '<b>' + ['Calentando', 'Subiendo', 'Fuego', 'Sin frenos'][l - 1] + '</b><em>' + two.map(function (p) { return esc(p.name) + ' ' + pts[p.id]; }).join(' · ') + '</em>'; }
    function next() {
      var l = level(), A = two[round % 2], P = two[(round + 1) % 2];
      var list = RETOS_T.filter(function (r) { return r[2] === l && !used[r[0]]; });
      if (!list.length) { RETOS_T.forEach(function (r) { if (r[2] === l) delete used[r[0]]; }); list = RETOS_T.filter(function (r) { return r[2] === l; }); }
      var r = pick(list); used[r[0]] = 1;
      lvBar();
      var c = { kind: 'text', theme: l >= 3 ? 'xxx' : l === 2 ? 'guarreo' : 'pareja', label: 'Reto · ' + r[1] + ' segundos', icon: 'R', A: A, timer: r[1], html: G.render(r[0], { A: A, P: P }), foot: G.render('Toca el reloj para empezar. ¿Lo consigue {A} a tiempo?', { A: A }) };
      put(slot, c);
      if (G.night) G.night.seen({ A: A, it: {} });
      ctrls(sh, [{ html: G.ic.glass + 'No llegó', go: function () { G.toast(G.render(l >= 3 ? '{A} se quita una prenda o bebe {S2}' : '{A} bebe {S2}', { A: A }).replace(/<[^>]+>/g, '')); round++; next(); } },
        { cls: 'pri', html: G.ic.check + '¡Conseguido!', go: function () { pts[A.id]++; G.confetti(50, ['#ff2e63', '#fff']); round++; if (round % every === 0 && level() < 4) G.toast('¡Sube el nivel!'); next(); } }]);
    }
    function end() {
      var a = two[0], b = two[1], w = pts[a.id] === pts[b.id] ? null : (pts[a.id] > pts[b.id] ? a : b);
      simpleEnd('contrarreloj', two, t0, round, { winner: w ? { p: w, t: ['Gana el contrarreloj', 'Gana el contrarreloj', 'Gana el contrarreloj'], line: pts[w.id] + ' retos a tiempo' } : null });
    }
    next();
  };

  /* ═════════════ VERDAD O ATREVIMIENTO EN PAREJA ═════════════ */
  var VP = {
    v: {
      1: ['¿Qué fue lo que más te gustó de {P} la primera vez que os visteis?', '¿Cuál es tu recuerdo favorito con {P}?', '¿Qué es lo que más te hace reír de {P}?', '¿Qué plan te gustaría hacer con {P} este año?', '¿Cuándo supiste que {P} te gustaba de verdad?', '¿Qué manía de {P} te encanta en secreto?', '¿Qué es lo más bonito que te ha dicho {P}?', '¿En qué momento te sientes más a gusto con {P}?', '¿Qué cambiarías de vuestras citas?', '¿Qué canción te recuerda a {P}?'],
      2: ['¿Qué es lo que más te pone de {P}?', '¿Cuál ha sido vuestra mejor noche juntos?', '¿Qué te gustaría que {P} te hiciera más a menudo?', '¿Dónde te gustaría hacerlo que no hayáis probado?', '¿Qué parte del cuerpo de {P} te vuelve loco o loca?', '¿Alguna vez te has puesto con solo pensar en {P} en un sitio poco apropiado? ¿Dónde?', '¿Qué prenda de {P} te gustaría quitarle ahora mismo?', '¿Qué es lo más atrevido que te gustaría probar con {P}?', '¿Qué te dice {P} que te enciende?', '¿Cuál es tu fantasía más confesable con {P}?'],
      3: ['¿Cuál es tu fantasía más fuerte con {P}?', '¿Qué es lo que nunca le has pedido a {P} y te mueres por probar?', '¿Cuál es la postura que más te gusta con {P} y por qué?', '¿Qué es lo que mejor hace {P} en la cama?', '¿Qué juguete te gustaría estrenar con {P}?', '¿Prefieres mandar o que te manden? ¿Y con {P}?', '¿Qué es lo más intenso que habéis hecho juntos?', '¿Qué harías ahora mismo si no hubiera nadie más en el mundo?', '¿Qué te gustaría que {P} te hiciera esta noche, con detalle?', '¿Dónde es el sitio más arriesgado en el que te gustaría hacerlo con {P}?']
    },
    a: {
      1: ['{A}, dale a {P} el beso más lento que sepas.', '{A}, haz un masaje de manos a {P} durante un minuto.', '{A}, baila con {P} sin música treinta segundos.', '{A}, dile a {P} tres cosas que te encanten de su cara mirándole a los ojos.', '{A}, imita a {P} cuando se enfada.', '{A}, escribe a {P} un mensaje bonito aunque esté a tu lado.', '{A}, dale a {P} un abrazo de treinta segundos.', '{A}, besa a {P} en la frente, la nariz y los labios.', '{A}, cuéntale a {P} cómo será vuestra cita perfecta.', '{A}, haz una foto juntos haciendo el tonto.'],
      2: ['{A}, besa el cuello de {P} durante veinte segundos.', '{A}, quítale a {P} una prenda que elijas.', '{A}, susurra a {P} algo que le vayas a hacer luego.', '{A}, siéntate encima de {P} hasta la próxima carta.', '{A}, recorre con un dedo la espalda de {P} por debajo de la ropa.', '{A}, mordisquea suave el labio de {P}.', '{A}, haz a {P} un baile sensual de treinta segundos.', '{A}, venda los ojos a {P} y bésale en tres sitios.', '{A}, quítate una prenda delante de {P} muy despacio.', '{A}, besa a {P} sin usar las manos un minuto.'],
      3: ['{A}, desnuda a {P} de cintura para arriba con calma.', '{A}, usa la boca donde {P} te pida durante un minuto.', '{A}, haz que {P} se quede sin aliento.', '{A}, elige una postura y quedaos así un minuto.', '{A}, venda los ojos a {P} y haz lo que quieras dos minutos.', '{A}, provoca a {P} sin tocarle hasta que no aguante.', '{A}, masaje con aceite a {P} donde más le guste.', '{A}, llévate a {P} a otra habitación y volved en cinco minutos.', '{A}, dile a {P} con detalle cómo vas a empezar… y empieza.', '{A} y {P}: lo que surja, sin prisa. La siguiente carta, cuando acabéis.']
    }
  };
  RUN.vapareja = async function () {
    var two = await G.pickPair(); if (!two) return;
    var lv = G.cfg('vapareja').nivel || '2', round = 0, used = {}, last = {}, t0 = Date.now();
    var sh = pairShell('vapareja', two, { onFinish: function () { simpleEnd('vapareja', two, t0, round); }, onGear: function () { G.modeSettings('vapareja', function () { lv = G.cfg('vapareja').nivel || '2'; }); } });
    sh.stage.classList.add('col');
    sh.stage.innerHTML = '<div class="cardslot"></div>';
    var slot = $('.cardslot', sh.stage);
    function pickOf(k) {
      var list = VP[k][lv].filter(function (t) { return !used[t]; });
      if (!list.length) { VP[k][lv].forEach(function (t) { delete used[t]; }); list = VP[k][lv]; }
      var t = pick(list); used[t] = 1; return t;
    }
    function choose() {
      var A = two[round % 2], P = two[(round + 1) % 2], l = last[A.id];
      put(slot, { kind: 'choice', theme: 'pareja', label: 'Verdad o atrevimiento', icon: 'J', A: A, html: G.render('{A}, ¿verdad o atrevimiento?', { A: A }),
        foot: l ? (l === 'v' ? 'La última fue verdad: ahora atrevimiento.' : 'El último fue atrevimiento: ahora verdad.') : 'La próxima vez toca lo contrario.',
        choices: [
          { label: 'Verdad', icon: G.KIC.Q, cls: 'v', disabled: l === 'v', go: function () { show('v', A, P); } },
          { label: 'Atrevimiento', icon: G.KIC.R, cls: 'r', disabled: l === 'a', go: function () { show('a', A, P); } }
        ] });
      sh.ctrls.innerHTML = '';
    }
    function show(k, A, P) {
      last[A.id] = k;
      put(slot, { kind: 'text', theme: lv === '3' ? 'xxx' : lv === '2' ? 'guarreo' : 'pareja', label: k === 'v' ? 'Verdad' : 'Atrevimiento', icon: k === 'v' ? 'Q' : 'R', A: A, reader: A,
        html: G.render(pickOf(k), { A: A, P: P }), foot: G.render(k === 'v' ? '¿No contestas? Bebe {S2}.' : (lv === '1' ? '¿No lo haces? Bebe {S2}.' : '¿No lo haces? Prenda fuera o {S2}.'), { A: A }) });
      if (G.night) G.night.seen({ A: A, it: {} });
      round++;
      ctrls(sh, [{ cls: 'pri wide', html: 'Le toca a ' + esc(two[round % 2].name) + G.ic.next, go: choose }]);
    }
    choose();
  };

  /* ═════════════ CALENTÓN ═════════════
     Para la pareja, antes de lo bueno: besos, roces y tocamientos por encima de la ropa, subiendo muy poco a poco. */
  MODES.calenton = { tab: 'hot', wide: true, title: 'Calentón', sub: 'Roces y guarreo por encima de la ropa', theme: 'guarreo', min: 2, hot: true, events: false,
    opts: [{ k: 'ritmo', l: 'Sube de nivel cada', s: 'Cuantas más cartas, más despacio se calienta', v: [['6', '6 cartas'], ['10', '10 cartas'], ['15', '15 cartas']], d: '10' }] };
  var CAL = {
    1: ['{A}, besa a {P} despacio en los labios durante 20 segundos sin usar las manos.', '{A}, pégate a {P} y acaríciale el pelo mientras le miras a los ojos 30 segundos.', '{A}, recorre con la punta de los dedos el brazo de {P}, del hombro a la mano, tres veces.',
      '{A}, dale a {P} besitos por toda la cara: frente, mejillas, nariz… y al final la boca.', '{A}, abraza a {P} por detrás y bésale el cuello 15 segundos.', '{A}, susúrrale a {P} al oído qué es lo que más te pone de su cuerpo.',
      '{A}, muérdele suavecito el labio a {P}.', '{A}, masajea los hombros de {P} 40 segundos, despacio.', '{A}, siéntate en las piernas de {P} hasta la próxima carta.',
      '{A}, bésale la mano a {P} y ve subiendo a besos por el brazo hasta el cuello.', '{A}, mira a {P} a los ojos 20 segundos sin reíros. Quien se ría, bebe.', '{A}, pasa la nariz por el cuello de {P} muy despacio, respirando cerca.',
      '{A}, acaricia la espalda de {P} por encima de la ropa 30 segundos.', '{A}, dale a {P} un beso de película, de los largos.', '{A}, dile a {P} qué fue lo primero que te gustó de su cuerpo.',
      '{A}, coge la cara de {P} con las dos manos y bésale como si hiciera un mes que no os veis.', '{A}, bailad pegados 30 segundos, con tus manos en la cintura de {P}.', '{A}, besa a {P} detrás de la oreja y quédate ahí 10 segundos.',
      '{A}, acaríciale la nuca a {P} mientras le besas 20 segundos.', '{A}, dale a {P} un beso en cada sitio donde tenga cosquillas.', '{A}, coge las manos de {P} y ponlas en tu cintura. Besaos 20 segundos sin moveros de ahí.',
      '{A}, cuéntale a {P} al oído un recuerdo vuestro que te ponga.', '{A}, juega con los dedos de {P} y bésale cada uno.', '{A}, túmbate con la cabeza en las piernas de {P} y deja que te acaricie la cara 30 segundos.'],
    2: ['{A}, acaricia los muslos de {P} por encima de la ropa durante 30 segundos.', '{A}, siéntate a horcajadas encima de {P} y besaos 30 segundos.', '{A}, recorre el cuerpo de {P} con las manos por encima de la ropa, de los hombros a las caderas, muy despacio.',
      '{A}, agarra a {P} de la cintura, pégale a ti y bésale el cuello.', '{A}, mete las manos por debajo de la camiseta de {P}, solo por la espalda, 20 segundos.', '{A}, apriétale el culo a {P} mientras le besas.',
      '{A}, ponte detrás de {P} y acaríciale la barriga y las caderas por encima de la ropa.', '{A}, besa a {P} por encima de la ropa: hombro, pecho y barriga.', '{A}, pégate a {P} y moveos lento como si bailarais, 30 segundos.',
      '{A}, acaricia la parte de dentro de los muslos de {P} por encima del pantalón, sin llegar más arriba. 20 segundos.', '{A}, túmbate y deja que {P} se ponga encima un minuto: solo besos y roces con ropa.', '{A}, pon la mano de {P} sobre tu pecho y besaos 20 segundos.',
      '{A}, muerde suave el cuello de {P} y luego sopla.', '{A}, agarra a {P} del pelo con suavidad y bésale con ganas.', '{A}, acaricia el pecho de {P} por encima de la ropa 20 segundos.',
      '{A}, dile a {P} al oído lo que le harías ahora si nadie os interrumpiera, sin tocarle.', '{A}, cierra los ojos y deja que {P} te acaricie donde quiera por encima de la ropa 30 segundos.', '{A}, lleva a {P} contra la pared con cuidado y bésale.',
      '{A}, quítale a {P} una prenda que no sea ropa interior.', '{A}, siéntate entre las piernas de {P}, de espaldas, y deja que te acaricie el cuerpo por encima de la ropa.', '{A}, besa a {P} mientras le desabrochas un botón… y solo uno.',
      '{A}, pasa la lengua por los labios de {P} sin llegar a besarle. Que aguante 10 segundos.', '{A}, acaríciale a {P} la tripa por debajo de la camiseta 20 segundos.', '{A}, ponte encima de {P} sin dejar caer el peso y bésale el cuello hasta que pida más.'],
    3: ['{A}, quítale la camiseta a {P} muy despacio, besando lo que vayas destapando.', '{A}, acaricia a {P} por encima de la ropa interior 20 segundos.', '{A}, besa el pecho y la barriga de {P}, bajando despacio hasta la cintura del pantalón. Ahí paras.',
      '{A}, encima de {P}, moveos como si no llevarais ropa durante 30 segundos.', '{A}, desabrocha el pantalón de {P} con una mano mientras le besas.', '{A}, quédate en ropa interior y deja que {P} te mire 15 segundos.',
      '{A}, frota a {P} por encima del pantalón donde más le guste, 20 segundos.', '{A}, besa el interior de los muslos de {P} por encima de la ropa.', '{A}, contra la pared, acaricia a {P} por todo el cuerpo por debajo de la ropa (la ropa interior no se toca).',
      '{A}, dile a {P} con detalle lo primero que vas a hacerle cuando acabéis de jugar.', '{A}, quítate una prenda de forma sexy para {P}.', '{A}, tumba a {P} y recorre su cuerpo a besos, del cuello al ombligo.',
      '{A}, deja que {P} te toque donde quiera por encima de la ropa interior 20 segundos, sin moverte.', '{A}, provoca a {P} un minuto sin besarle en la boca. Si {P} te besa antes, bebe.', '{A}, muerde a {P} por encima de la ropa donde te dé la gana.',
      '{A}, siéntate encima de {P} en ropa interior y besaos 30 segundos.', '{A}, quítale los pantalones a {P}.', '{A}, acaricia la espalda desnuda de {P} con las uñas, despacio.',
      '{A}, juega con el borde de la ropa interior de {P} con los dedos, sin quitarla. 20 segundos.', '{A}, restriégate contra {P} hasta que uno de los dos diga basta.', '{A}, besa a {P} por encima de la ropa interior… y para justo ahí.',
      '{A}, con los ojos de {P} tapados, elige tú dónde besarle tres veces.', '{A}, coge la mano de {P} y guíala por tu cuerpo por encima de la ropa interior.', '{A}, la última antes de lo bueno: decid a la vez si seguís jugando o lo dejáis para la cama.']
  };
  var CALN = ['Calentando', 'Roces', 'A punto'];
  RUN.calenton = async function () {
    var two = await G.pickPair(); if (!two) return;
    var every = +(G.cfg('calenton').ritmo || 10), round = 0, used = {}, t0 = Date.now();
    var sh = pairShell('calenton', two, { theme: 'guarreo', onFinish: function () { simpleEnd('calenton', two, t0, round); }, onGear: function () { G.modeSettings('calenton', function () { every = +(G.cfg('calenton').ritmo || 10); bar(); }); } });
    sh.stage.classList.add('col');
    sh.stage.innerHTML = '<div class="crlv"></div><div class="cardslot"></div>';
    var slot = $('.cardslot', sh.stage);
    function level() { return Math.min(3, 1 + Math.floor(round / every)); }
    function bar() { var l = level(); $('.crlv', sh.stage).innerHTML = '<span>Nivel</span>' + [1, 2, 3].map(function (k) { return '<i class="' + (k <= l ? 'on' : '') + '"></i>'; }).join('') + '<b>' + CALN[l - 1] + '</b><em>' + Math.min(round % every + 1, every) + ' de ' + every + '</em>'; }
    function next() {
      var l = level(), A = two[round % 2], P = two[(round + 1) % 2];
      var list = CAL[l].filter(function (t) { return !used[t]; });
      if (!list.length) { CAL[l].forEach(function (t) { delete used[t]; }); list = CAL[l]; }
      var t = pick(list); used[t] = 1;
      var m = /(\d+) segundos/.exec(t), secs = m ? +m[1] : (/un minuto/.test(t) ? 60 : 0);
      bar();
      var c = { kind: 'text', theme: l === 3 ? 'xxx' : l === 2 ? 'guarreo' : 'pareja', label: CALN[l - 1], icon: l === 1 ? 'J' : 'V', A: A, who: A, timer: secs || null,
        html: G.render(t, { A: A, P: P }), foot: G.render(l === 3 ? '¿Te rajas? Prenda fuera o {S2}.' : '¿No lo haces? Bebe {S2}.', { A: A }) };
      c.track = true;
      put(slot, c);
      if (G.night) G.night.seen(c);
      ctrls(sh, [{ cls: 'pri wide', html: 'Le toca a ' + esc(P.name) + G.ic.next, go: function () {
        round++;
        if (round % every === 0 && level() > (round - 1 >= 0 ? Math.min(3, 1 + Math.floor((round - 1) / every)) : 1)) { G.toast('¡Sube el nivel: ' + CALN[level() - 1] + '!'); SFX.event && SFX.event(); }
        next();
      } }]);
    }
    next();
  };

  /* ═════════════ FIESTA AUTOMÁTICA ═════════════
     Va cambiando de juego sola: unas cartas de cada cosa y, entre medias, el cartel de lo que viene. */
  var SEGS = [
    { k: 'yonunca', n: 'Yo nunca', d: 'Quien lo haya hecho, bebe.', theme: 'yonunca', min: 3, max: 5 },
    { k: 'probable', n: '¿Quién es más probable?', d: 'A la de tres, señalad. El más señalado bebe.', theme: 'probable', min: 3, max: 4 },
    { k: 'verdad', n: 'Verdad o reto', d: 'Cada uno el suyo: ¡sin rajarse!', theme: 'verdad', min: 2, max: 4 },
    { k: 'previa', n: 'La Previa', d: 'Retos, duelos y preguntas para todos.', theme: 'previa', min: 3, max: 5 },
    { k: 'salseo', n: 'Salseo', d: 'Chisme del bueno.', theme: 'salseo', min: 2, max: 4, st: 'salseo' },
    { k: 'prefieres', n: '¿Qué prefieres?', d: 'Elegid todos a la vez. Bebe el grupo con menos votos; si empatáis, todos.', theme: 'prefieres', min: 2, max: 3 },
    { k: 'cultura', n: 'Cultura chupística', d: 'Por turnos y sin repetir.', theme: 'cultura', min: 1, max: 2 },
    { k: 'encaso', n: 'Solo en caso de fiesta', d: 'Acciones y confesiones: cúmplela o bebe.', theme: 'encaso', min: 2, max: 4 },
    { k: 'kings', n: 'Normas de la copa', d: 'Como en Kings Cup: lo que salga, se cumple.', theme: 'mesa', min: 2, max: 3 }
  ];
  var KQ = ['A', '2', '3', '4', '7', '8', '9', 'Q'];
  RUN.auto = async function () {
    if (!(await G.ensureStyle('auto'))) return;
    var seg = null, left = 0, lastK = null, used = {};
    var VCH = { chill: 'c', fiesta: 'f', salseo: 's', x18: 'x', xxx: 'x' };
    function styledList(list, ctx) {
      return G.withStyles(ctx, function (st, strict) { var v = VCH[st]; var pool = list.filter(function (e) { return e[1].indexOf(v) >= 0 && !used[e[0]]; }); if (!pool.length && !strict) pool = list.filter(function (e) { return e[1].indexOf(v) >= 0; }); if (!pool.length) return null; var e = pick(pool); used[e[0]] = 1; return { e: e, st: st }; });
    }
    function fromSeg(A, ctx) {
      var k = seg.k;
      if (k === 'verdad') return G.vrCard(Math.random() < 0.5 ? 'v' : 'r', A, ctx);
      if (k === 'cultura') {
        var cats = (GS.bomba || []).map(function (t) { return [t, 'cf']; }).concat(GS.cultura || [], (GS.bomba18 || []).map(function (t) { return [t, 'x']; }));
        var r = styledList(cats, ctx); if (!r) return null;
        return { kind: 'text', theme: 'cultura', label: 'Cultura chupística', icon: 'CU', A: A, st: r.st, timer: 45, html: '<span class="cukick">Nombres de…</span>' + esc(r.e[0]), foot: G.render('Empieza {A} y seguís por la derecha. Quien se quede en blanco o repita, bebe {S2}.', { A: A }) };
      }
      if (k === 'encaso') {
        var ra = styledList(GS.encaso.acciones, ctx); if (!ra) return null;
        return { kind: 'text', theme: 'encaso', label: 'Acción', icon: 'R', A: A, reader: A, readerLabel: 'Para', st: ra.st, track: true, html: G.render(ra.e[0], { A: A }), foot: G.render('¿No lo haces? Bebe {S2}.', { A: A }) };
      }
      if (k === 'kings') {
        var rk = pick(KQ), R = GS.kings[rk];
        return { kind: 'text', theme: 'mesa', label: 'Norma de la copa · ' + R[0], icon: 'KC', A: A, html: G.render(R[1], { A: A }), foot: '' };
      }
      if (k === 'previa') return G.withStyles(ctx, function (st, strict) { return G.draw('previa', A, Object.assign({}, ctx, { style: st, strict: strict })); });
      if (k === 'salseo') { var c2 = Object.assign({}, ctx, { styles: ctx.styles.filter(function (s) { return s === 'salseo' || G.isHotStyle(s); }) }); if (!c2.styles.length) c2.styles = ['salseo']; return G.styledDraw('salseo')(A, c2); }
      return G.styledDraw(k)(A, ctx);
    }
    G.cardMode('auto', {
      next: function (A, ctx) {
        if (!seg || left <= 0) {
          var opts = SEGS.filter(function (s) { return s.k !== lastK && (!s.st || ctx.styles.indexOf(s.st) >= 0 || ctx.styles.some(G.isHotStyle)); });
          seg = pick(opts.length ? opts : SEGS); lastK = seg.k; left = seg.min + Math.floor(Math.random() * (seg.max - seg.min + 1));
          return { kind: 'text', theme: seg.theme, label: 'Ahora toca', icon: 'E', A: A, html: '<span class="aukick">¡Cambio de juego!</span><b class="aubig">' + esc(seg.n) + '</b><span class="audesc">' + esc(seg.d) + '</span>', foot: left + (left === 1 ? ' carta' : ' cartas') + ' de esto y cambiamos', segment: true };
        }
        left--;
        var c = null;
        try { c = fromSeg(A, ctx); } catch (e) { c = null; }
        if (c && /^(yonunca|probable|salseo|prefieres|previa)$/.test(seg.k)) c.theme = seg.theme;
        return c;
      }
    });
  };
})();
