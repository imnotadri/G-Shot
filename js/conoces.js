/* G-SHOT · ¿Cuánto me conoces? Juego para parejas: uno contesta en secreto y el otro adivina */
(function () {
  'use strict';
  var G = window.G, $ = G.$, $$ = G.$$, esc = G.esc, pick = G.pick, shuffle = G.shuffle, RUN = G.RUN;
  /* [pregunta para quien contesta, pregunta para quien adivina, opciones, nivel r = romántico / p = picante] */
  var QS = [
    ['¿Qué plan prefieres para una noche juntos?', '¿Qué plan prefiere {A} para una noche juntos?', ['Peli y manta', 'Cena fuera', 'Salir de fiesta', 'Escapada sorpresa'], 'r'],
    ['¿En qué te fijaste primero de {P}?', '¿En qué se fijó primero {A} de ti?', ['En sus ojos', 'En su sonrisa', 'En su cuerpo', 'En cómo hablaba'], 'r'],
    ['¿Qué pides a domicilio si eliges tú?', '¿Qué pide {A} a domicilio si elige?', ['Pizza', 'Sushi', 'Hamburguesa', 'Kebab'], 'r'],
    ['¿Qué haces con un día libre sorpresa?', '¿Qué hace {A} con un día libre sorpresa?', ['Dormir', 'Viajar', 'Quedar con amigos', 'Maratón de series'], 'r'],
    ['¿Tu viaje soñado?', '¿Cuál es el viaje soñado de {A}?', ['Playa paradisíaca', 'Gran ciudad', 'Montaña', 'Ruta en coche'], 'r'],
    ['¿Cómo te gusta hacer las paces?', '¿Cómo le gusta a {A} hacer las paces?', ['Hablándolo', 'Con un abrazo', 'Con humor', 'Dejando pasar el tiempo'], 'r'],
    ['¿Qué te pone de mal humor más rápido?', '¿Qué pone a {A} de mal humor más rápido?', ['Tener hambre', 'Tener sueño', 'Llegar tarde', 'Que le ignoren'], 'r'],
    ['¿Qué detalle te gusta más recibir?', '¿Qué detalle le gusta más recibir a {A}?', ['Una nota bonita', 'Un regalo', 'Un plan sorpresa', 'Un masaje'], 'r'],
    ['¿Cuál es tu momento favorito del día?', '¿Cuál es el momento favorito del día de {A}?', ['La mañana', 'La hora de comer', 'La tarde', 'La noche'], 'r'],
    ['¿Qué papel tienes en tu grupo de amigos?', '¿Qué papel tiene {A} en su grupo de amigos?', ['Quien organiza', 'Quien hace reír', 'Quien escucha', 'Quien la lía'], 'r'],
    ['¿Cuánto tardas en arreglarte para salir?', '¿Cuánto tarda {A} en arreglarse para salir?', ['Menos de 15 minutos', 'Media hora', 'Una hora', 'Más de una hora'], 'r'],
    ['¿Qué te da más celos?', '¿Qué le da más celos a {A}?', ['Que hable mucho con alguien', 'Los likes a otras personas', 'Que salga sin mí', 'Nada'], 'r'],
    ['¿Cómo demuestras más que quieres a alguien?', '¿Cómo demuestra más {A} que quiere a alguien?', ['Con palabras', 'Con gestos', 'Con regalos', 'Pasando tiempo juntos'], 'r'],
    ['¿Tu bebida de fiesta?', '¿Cuál es la bebida de fiesta de {A}?', ['Cerveza', 'Vino', 'Una copa', 'Chupitos'], 'r'],
    ['Si te toca la lotería, ¿qué haces primero?', 'Si a {A} le toca la lotería, ¿qué hace primero?', ['Viajar', 'Comprar casa', 'Dejar el trabajo', 'Invertir'], 'r'],
    ['¿Qué animal serías?', '¿Qué animal sería {A}?', ['Gato', 'Perro', 'León', 'Koala'], 'r'],
    ['¿Cómo te gusta dormir?', '¿Cómo le gusta dormir a {A}?', ['Abrazados', 'Cada uno en su lado', 'Ocupando toda la cama', 'Depende de la noche'], 'r'],
    ['¿Cuál es la peor costumbre de {P}?', 'Según {A}, ¿cuál es tu peor costumbre?', ['El móvil', 'El desorden', 'Llegar tarde', 'Roncar'], 'r'],
    ['¿Qué echarías más de menos de {P}?', '¿Qué echaría más de menos {A} de ti?', ['Los abrazos', 'Las conversaciones', 'Las risas', 'Los besos'], 'r'],
    ['¿Qué prefieres un domingo?', '¿Qué prefiere {A} un domingo?', ['Sofá todo el día', 'Comida familiar', 'Planazo fuera', 'Dormir hasta tarde'], 'r'],
    ['¿Cuál es tu momento favorito para hacerlo?', '¿Cuál es el momento favorito de {A} para hacerlo?', ['Por la mañana', 'En la siesta', 'Por la noche', 'Cuando surja'], 'p'],
    ['¿Qué es lo que más te pone de {P}?', '¿Qué es lo que más le pone a {A} de ti?', ['Su boca', 'Su cuerpo', 'Su voz', 'Su forma de mirar'], 'p'],
    ['Fuera de la cama, ¿dónde te apetece más?', 'Fuera de la cama, ¿dónde le apetece más a {A}?', ['En la ducha', 'En el sofá', 'En la cocina', 'En el coche'], 'p'],
    ['¿Cómo te gusta más?', '¿Cómo le gusta más a {A}?', ['Lento y largo', 'Rápido e intenso', 'Con mucho juego antes', 'Improvisando'], 'p'],
    ['¿Qué ropa de {P} te pone más?', '¿Qué ropa tuya le pone más a {A}?', ['La ropa interior', 'La de salir', 'Ninguna', 'La de estar por casa'], 'p'],
    ['¿Qué te gustaría probar antes?', '¿Qué le gustaría probar antes a {A}?', ['Un juguete', 'Un disfraz', 'Un sitio nuevo', 'Vendar los ojos'], 'p'],
    ['¿Cuántas veces por semana te gustaría?', '¿Cuántas veces por semana le gustaría a {A}?', ['Una o dos', 'Tres o cuatro', 'Todos los días', 'Más de una al día'], 'p'],
    ['¿Dónde te gusta más que te besen?', '¿Dónde le gusta más a {A} que le besen?', ['En el cuello', 'En las orejas', 'En la espalda', 'Más abajo'], 'p'],
    ['¿Te gusta que {P} tome la iniciativa?', '¿Le gusta a {A} que tomes la iniciativa?', ['Siempre', 'A veces', 'Prefiero tomarla yo', 'Según el día'], 'p'],
    ['¿Qué se te da mejor?', '¿Qué se le da mejor a {A}?', ['Besar', 'Los masajes', 'Calentar el ambiente', 'Aguantar'], 'p'],
    ['¿Qué te pone más?', '¿Qué le pone más a {A}?', ['Que me susurren', 'Que me muerdan', 'Que me miren fijamente', 'Que me desnuden despacio'], 'p'],
    ['¿Luz encendida o apagada?', '¿{A} prefiere la luz encendida o apagada?', ['Encendida', 'Apagada', 'Con velas', 'Me da igual'], 'p'],
    ['¿Qué fantasía cumplirías antes?', '¿Qué fantasía cumpliría antes {A}?', ['En un hotel', 'Al aire libre', 'Con disfraz', 'Con los ojos vendados'], 'p'],
    ['¿Ducha juntos?', '¿Qué opina {A} de ducharos juntos?', ['Me encanta', 'De vez en cuando', 'Mejor no', 'Hay que probarlo más'], 'p'],
    ['¿Quién empieza normalmente?', 'Según {A}, ¿quién empieza normalmente?', ['Yo', '{P}', 'A medias', 'Depende del día'], 'p'],
    ['¿Qué parte de tu cuerpo te gusta más?', '¿Qué parte de su cuerpo le gusta más a {A}?', ['Los ojos', 'La boca', 'El culo', 'Las manos'], 'p']
  ];
  G.MODES.conoces = { tab: 'hot', title: '¿Cuánto me conoces?', sub: 'Uno contesta en secreto y el otro adivina', theme: 'pareja', min: 2, hot: true, events: false,
    opts: [{ k: 'nivel', l: 'Preguntas', v: [['r', 'Románticas'], ['mix', 'De todo'], ['p', 'Picantes']], d: 'mix' }] };

  function pair() {
    var act = G.act();
    if (act.length === 2) return Promise.resolve(act);
    return G.pickPlayer('¿Quién juega?', act, 'Elige a la primera persona de la pareja.').then(function (a) {
      if (!a) return null;
      var others = act.filter(function (p) { return p !== a; });
      var mate = others.filter(function (p) { return p.id === a.partner; })[0];
      if (mate) return [a, mate];
      return G.pickPlayer('¿Y con quién?', others).then(function (b) { return b ? [a, b] : null; });
    });
  }

  G.pickPair = pair;
  RUN.conoces = async function () {
    var two = await pair(); if (!two) return;
    var lv = G.cfg('conoces').nivel || 'mix', used = {}, pts = {}, round = 0, t0 = Date.now();
    pts[two[0].id] = 0; pts[two[1].id] = 0;
    var sh = G.shell({ mode: 'conoces', finish: true, title: '¿Cuánto me conoces?', sub: two[0].name + ' y ' + two[1].name, theme: 'pareja', players: false,
      onFinish: end, onGear: function () { G.modeSettings('conoces', function () { lv = G.cfg('conoces').nivel || 'mix'; }); } });
    sh.stage.classList.add('col');
    function score() { return '<div class="cnsc">' + two.map(function (p) { return '<span>' + G.avatar(p) + '<b>' + pts[p.id] + '</b></span>'; }).join('<i>vs</i>') + '</div>'; }
    function ctrls(html, go) { sh.ctrls.innerHTML = '<button type="button" class="btn pri wide">' + html + '</button>'; $('button', sh.ctrls).addEventListener('click', go); }
    function q() {
      var list = QS.filter(function (x) { return (lv === 'mix' || x[3] === lv) && !used[x[0]]; });
      if (!list.length) { used = {}; list = QS.filter(function (x) { return lv === 'mix' || x[3] === lv; }); }
      var x = pick(list); used[x[0]] = 1; return x;
    }
    function fillQ(t, A, P) { return G.render(t, { A: A, P: P }); }
    function turn() {
      var A = two[round % 2], P = two[(round + 1) % 2], x = q(), opts = x[2].map(function (o) { return o.replace('{P}', P.name); }), secret = null;
      var hot = x[3] === 'p';
      sh.stage.innerHTML = score() + '<div class="cnbox"><span class="pyst">Ronda ' + (round + 1) + (hot ? ' · picante' : '') + '</span>' + G.avatar(A, 'huge') + '<h2>Pasa el móvil a ' + esc(A.name) + '</h2><p>' + esc(P.name) + ', no mires: ' + esc(A.name) + ' va a contestar en secreto.</p></div>';
      ctrls(G.ic.eye + 'Soy ' + esc(A.name) + ': contestar', function () {
        sh.stage.innerHTML = score() + '<div class="cnbox q"><span class="pyst">Contesta ' + esc(A.name) + ' en secreto</span><h2>' + fillQ(x[0], A, P) + '</h2><div class="cnopts">' + opts.map(function (o, i) { return '<button type="button" class="opt" data-i="' + i + '"><i>' + 'ABCD'[i] + '</i><span>' + esc(o) + '</span></button>'; }).join('') + '</div></div>';
        sh.ctrls.innerHTML = '';
        $('.cnopts', sh.stage).addEventListener('click', function (e) {
          var b = e.target.closest('.opt'); if (!b) return;
          secret = +b.dataset.i;
          sh.stage.innerHTML = score() + '<div class="cnbox"><span class="pyst">Ahora adivina</span>' + G.avatar(P, 'huge') + '<h2>Pasa el móvil a ' + esc(P.name) + '</h2><p>¿Cuánto conoce a ' + esc(A.name) + '? Vamos a verlo.</p></div>';
          ctrls(G.ic.eye + 'Soy ' + esc(P.name) + ': adivinar', guess);
        });
      });
      function guess() {
        sh.stage.innerHTML = score() + '<div class="cnbox q"><span class="pyst">Adivina ' + esc(P.name) + '</span><h2>' + fillQ(x[1], A, P) + '</h2><div class="cnopts">' + opts.map(function (o, i) { return '<button type="button" class="opt" data-i="' + i + '"><i>' + 'ABCD'[i] + '</i><span>' + esc(o.replace(P.name, 'Tú')) + '</span></button>'; }).join('') + '</div><div class="tres" hidden></div></div>';
        sh.ctrls.innerHTML = '';
        $('.cnopts', sh.stage).addEventListener('click', function (e) {
          var b = e.target.closest('.opt'); if (!b || $('.cnopts', sh.stage).dataset.done) return;
          $('.cnopts', sh.stage).dataset.done = 1;
          var g = +b.dataset.i, ok = g === secret;
          $$('.cnopts .opt', sh.stage).forEach(function (el, i) { el.classList.add(i === secret ? 'ok' : (i === g ? 'ko' : 'off')); });
          var r = $('.tres', sh.stage); r.hidden = false; r.className = 'tres ' + (ok ? 'ok' : 'ko');
          if (ok) { pts[P.id]++; SFX.win && SFX.win(); G.confetti(60, ['#ff2e63', '#ffffff', '#ffc93c']); }
          r.innerHTML = ok
            ? '<b>¡Te conoce!</b> ' + G.render(hot ? '{A} premia a {P}: un beso donde {P} elija.' : '{A} le da un beso a {P}. Y {A} bebe {S}.', { A: A, P: P })
            : '<b>¡Fallo!</b> ' + G.render(hot ? '{P} se quita una prenda o bebe {S2}.' : '{P} bebe {S}.', { A: A, P: P });
          if (G.night) { G.night.seen({ A: P, it: {} }); }
          $('.cnsc', sh.stage).outerHTML = score();
          round++;
          ctrls('Siguiente pregunta' + G.ic.next, turn);
        });
      }
    }
    function end() {
      var a = two[0], b = two[1], w = pts[a.id] === pts[b.id] ? null : (pts[a.id] > pts[b.id] ? a : b);
      G.finishNight({ mode: 'conoces', title: '¿Cuánto me conoces?', players: two, noCalc: true, noVotes: true,
        winner: w ? { p: w, t: ['El que más conoce', 'La que más conoce', 'Quien más conoce'], line: pts[w.id] + ' aciertos de ' + Math.ceil(round / 2) } : null,
        awards: w ? [] : [{ ic: 'heart', t: 'Empate: os conocéis igual', who: two, line: pts[a.id] + ' aciertos cada uno' }],
        nums: [[round, 'preguntas'], [pts[a.id], a.name], [pts[b.id], b.name], [Math.max(1, Math.round((Date.now() - t0) / 60000)) + ' min', 'jugando']] });
    }
    turn();
  };
})();
