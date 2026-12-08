/* G-SHOT · cómo se juega: guía completa, reglas de cada juego y bienvenida la primera vez */
(function () {
  'use strict';
  var G = window.G, S = G.S, $ = G.$, $$ = G.$$, esc = G.esc;

  /* reglas de cada juego */
  var HELP = {
    mezcla: {
      p: 'El modo de siempre: tú eliges el estilo y qué tipo de cartas salen, y se van mezclando solas.',
      steps: ['Marca uno o varios estilos: Chill, Fiesta, Salseo o +18.', 'Marca qué sale: Yo nunca, Verdad, Reto, Más probable, Mímica, Duelos, Tragos… (con +18 también Sutil, Guarreo, XXX y Bestia).', 'Con varios estilos e «Ir subiendo», empieza tranqui y se va calentando.', 'Cada carta dice a quién le toca. Si no la cumple, bebe lo que pone abajo.'],
      tips: ['Si un estilo no tiene cartas de ese tipo (por ejemplo, mímica de salseo), sale otra de las que hayas marcado.']
    },
    previa: {
      p: 'Un poco de todo para calentar: retos, preguntas, duelos, rondas para todos, rankings, mímica, anécdotas y tragos.',
      steps: ['Cada carta es para quien sale arriba.', 'En los duelos juegan los dos que dice la carta; quien pierde, bebe.', 'En mímica, la palabra solo la ve quien actúa: mantén pulsado para verla y que no miren los demás.', 'En los rankings os ordenáis de verdad, de pie si hace falta.'],
      tips: ['En la rueda de ajustes puedes quitar categorías (por ejemplo, sin mímica).']
    },
    yonunca: {
      p: 'El clásico: alguien lee «Yo nunca…» y quien sí lo haya hecho, bebe.',
      steps: ['Lee en voz alta quien sale arriba («Lee»).', 'Todos los que lo hayan hecho beben lo que pone abajo.', 'Los que no, se libran… esta vez.'],
      tips: ['Si pilláis a alguien mintiendo, que beba el doble.']
    },
    verdad: {
      p: 'A quien le toca elige verdad o reto.',
      steps: ['Toca Verdad o Reto.', 'La próxima vez le tocará lo contrario: si eliges verdad, luego reto sí o sí.', 'Si no contestas o no lo haces, bebes lo que pone abajo.'],
      tips: []
    },
    probable: {
      p: '¿Quién es más probable que…? Se señala sin piedad.',
      steps: ['Se lee la pregunta en voz alta.', 'A la de tres, todos señaláis a la vez a quien creéis.', 'Quien tenga más dedos encima, bebe. Si hay empate, beben los empatados.'],
      tips: ['Hacen falta al menos 3 jugadores.']
    },
    salseo: {
      p: 'Preguntas que lían: a quien le toca responde en voz alta, con nombres de la mesa y sin rodeos.',
      steps: ['Lee la pregunta y contesta de verdad.', 'Si no quieres contestar, bebes el doble.'],
      tips: ['Lo que se dice en la mesa, se queda en la mesa.']
    },
    prefieres: {
      p: 'Dos opciones y hay que mojarse.',
      steps: ['Se leen las dos opciones.', 'A la de tres votáis todos a la vez (un dedo o dos).', 'Bebe quien quede en minoría. Si sois dos y no coincidís, bebéis los dos.'],
      tips: []
    },
    trivial: {
      p: 'Preguntas de cultura general con cuatro respuestas.',
      steps: ['Responde quien sale arriba tocando la opción.', 'Si aciertas, repartes tragos; si fallas, bebes.', 'Arriba se ve quién va ganando.'],
      tips: ['En ajustes puedes quitar temas que no os gusten.']
    },
    bomba: {
      p: 'Una bomba con la mecha encendida y un tema.',
      steps: ['Quien tiene el móvil dice algo del tema (por ejemplo, «marcas de coches») y lo pasa a la derecha.', 'No se puede repetir ni quedarse en blanco.', 'Cuando explota, quien tenga el móvil en la mano bebe.'],
      tips: ['La mecha dura distinto cada vez: nadie sabe cuándo explota.']
    },
    impostor: {
      p: 'Todos saben la palabra secreta menos el impostor… que tiene que disimular.',
      steps: ['Elegid categoría (y con 6 o más, uno o dos impostores).', 'Pasad el móvil: cada uno ve su palabra a escondidas.', 'Por turnos, cada uno dice una palabra relacionada, sin decir la secreta.', 'Cuando queráis, contad hasta tres y señalad al impostor. Luego tocad «Revelar».'],
      tips: ['Si pilláis al impostor, bebe él. Si no, bebéis los demás.']
    },
    oca: {
      p: 'La Oca de toda la vida, en un tablero de verdad y con tragos.',
      steps: ['Cada uno mueve su ficha: la que eligió en su perfil. Toca «Tirar el dado» y el dado rueda por el tablero.', 'Las casillas clásicas funcionan como siempre y hay que llegar justo a la 63; si te pasas, rebotas.', 'Las casillas de reto, trago, duelo, pareja, turbo, cambio y escudo cambian cada ronda según cómo va la partida.', 'Gana quien llega primero a la meta. Los demás beben.'],
      tips: ['Las casillas de reto y duelo salen de los estilos que marques. Con +18 aparecen casillas de pareja.'],
      legend: true
    },
    botella: {
      p: 'Gira la botella y a quien apunte, verdad o reto.',
      steps: ['Toca «Girar la botella».', 'Le toca a quien señale el cuello de la botella.', 'Elige verdad o reto; la próxima vez le toca lo contrario.'],
      tips: []
    },
    ruleta: {
      p: 'Gira la ruleta y cumple lo que salga.',
      steps: ['Toca «Girar».', 'Cumple la casilla donde pare la flecha: beber, repartir, retos, verdades…', 'Luego le toca al siguiente.'],
      tips: ['Con varios estilos marcados, la ruleta mezcla casillas de todos.']
    },
    dados: {
      p: 'Dos dados en una bandeja de verdad.',
      steps: ['El dado blanco dice cuántos tragos.', 'El rojo dice qué hacer: bebe, reparte, todos, salvado, reto o verdad.', 'Luego le toca al siguiente.'],
      tips: []
    },
    rusa: {
      p: 'Una bala y seis huecos. Cada disparo, más riesgo.',
      steps: ['Toca «Cargar y girar».', 'Por turnos, cada uno aprieta el gatillo.', 'A quien le toque la bala, castigo. Después se recarga.'],
      tips: ['Los castigos salen de los estilos que marques.']
    },
    pareja: {
      p: 'Para dos: vuestra pareja o dos personas que se gustan.',
      steps: ['Elegid quiénes jugáis y si empezar romántico, picante, fuego o ir subiendo.', 'Las cartas se escriben para quién es quién y solo con lo que tengáis a mano.', 'Todo se puede pasar bebiendo.'],
      tips: []
    },
    sutil: { p: 'Tensión, miradas y caricias entre quienes sois compatibles.', hot: true },
    guarreo: { p: 'Besos, roces y prendas entre quienes sois compatibles.', hot: true },
    xxx: { p: 'Preliminares y lo que venga, entre quienes sois compatibles.', hot: true },
    bestia: { p: 'Sin frenos. Solo si estáis todos a tope.', hot: true },
    dadopicante: {
      p: 'Acción, zona y cómo: lo dicen los dados.',
      steps: ['Tira los dados: sale una acción y una zona (y en los niveles altos, cómo).', 'Se hace con la pareja o con alguien compatible, con cronómetro.', 'Si no os apetece, bebes.'],
      tips: []
    }
  };
  var HOT_STEPS = ['Las cartas son para quien sale arriba y con quien le toca según los perfiles.', 'Lo sexual siempre es entre dos: quien tiene pareja, solo con su pareja. Nada de tríos.', 'Solo salen cartas con lo que hayáis marcado que tenéis a mano.', 'Todo se puede pasar bebiendo.'];
  G.HELP = HELP;

  /* reglas de un juego */
  G.helpSheet = function (mode) {
    var M = G.MODES[mode] || { title: '' }, h = HELP[mode] || { p: '' };
    var steps = h.hot ? HOT_STEPS : (h.steps || []);
    return new Promise(function (res) {
      var html = '<div class="hlhead"><span class="hlart">' + (window.GA ? GA.get(mode) : '') + '</span><div><small>Cómo se juega</small><h2>' + esc(M.title) + '</h2></div></div>' +
        '<p class="hlp">' + esc(h.p) + '</p>' +
        (steps.length ? '<ol class="hlsteps">' + steps.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' : '') +
        (h.tips && h.tips.length ? h.tips.map(function (t) { return '<p class="hltip">' + G.ic.info + '<span>' + esc(t) + '</span></p>'; }).join('') : '') +
        '<div class="acts">' + (h.legend && G.ocaLegend ? '<button type="button" class="btn ghostb leg">' + G.ic.map + 'Casillas</button>' : '') + '<button type="button" class="btn pri ok">Entendido</button></div>';
      var done = false;
      var sh = G.sheet(html, { cls: 'tall helps', onClose: function () { if (!done) { done = true; res(); } } });
      $('.ok', sh).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
      if ($('.leg', sh)) $('.leg', sh).addEventListener('click', function () { SFX.tap(); done = true; G.ocaLegend().then(function () { G.helpSheet(mode).then(res); }); });
    });
  };

  /* guía completa (botón «?» del inicio) */
  var GUIDE = [
    ['users', 'Jugadores', ['Al abrir la app eliges quién juega hoy: los recientes se marcan con un toque y entran con su perfil guardado.', 'Con «+» creas a alguien nuevo: nombre, si es chico o chica, qué le gusta, su pareja si juega, si le va que le dominen, su ficha y su color.', 'Al cerrar la app del todo, los jugadores salen de la partida y quedan en recientes (el botón del reloj).']],
    ['cards', 'Cartas', ['Arriba sale a quién le toca. Desliza la carta a la derecha para pasar a la siguiente y a la izquierda para volver.', 'Abajo pone lo que se bebe si no se cumple.', 'Las cartas no se repiten hasta que habéis visto el mazo, aunque cambiéis de día.']],
    ['spark', 'Estilos', ['Chill: tranqui, para empezar. Fiesta: desfase y alcohol. Salseo: chisme, secretos y mierda. +18: picante de verdad (y XXX en la Ruleta y la Oca).', 'Puedes marcar uno o varios. Con varios e «Ir subiendo», empieza por lo más suave.', 'Se eligen la primera vez que entras a cada juego en la noche y se cambian en la rueda de ajustes.']],
    ['gear', 'Ajustes', ['En cada juego, la rueda deja cambiar el estilo, quitar categorías, apagar los eventos sorpresa, cambiar los tragos (suave, normal o fuerte) y el sonido.', 'Los eventos sorpresa saltan cada pocas cartas, nunca seguidos.']],
    ['heart', '+18', ['Se desbloquea confirmando que todos sois mayores de edad.', 'La primera vez de la noche marcáis qué tenéis a mano (juguetes, hielo, nata…). Se cambia en la rueda de ajustes.', 'Lo sexual siempre es entre dos personas que se gustan. Quien tiene pareja, solo con su pareja, aunque esté en otra parte. Nada de tríos.']],
    ['home', 'Instalarla', ['En iPhone: Safari → Compartir → «Añadir a pantalla de inicio». Funciona sin conexión.', 'Suena aunque el móvil esté en silencio y la pantalla no se apaga mientras jugáis.']],
    ['info', 'Con cabeza', ['Nadie está obligado a nada: todo se puede pasar bebiendo… o con agua.', 'Bebed agua entre ronda y ronda y que nadie conduzca después.']]
  ];
  var GAMES = ['mezcla', 'previa', 'yonunca', 'verdad', 'probable', 'salseo', 'prefieres', 'trivial', 'bomba', 'impostor', 'oca', 'botella', 'ruleta', 'dados', 'rusa', 'pareja', 'sutil', 'guarreo', 'xxx', 'bestia', 'dadopicante'];
  G.guide = function () {
    var secs = GUIDE.concat([['play', 'Reglas de cada juego', null]]);
    var html = '<h2 class="stitle">' + G.ic.help + 'Cómo se juega</h2>' +
      '<div class="gacc">' + secs.map(function (g, i) { return '<div class="gsec"><button type="button" class="gh" data-i="' + i + '">' + (G.ic[g[0]] || G.ic.dice) + '<b>' + g[1] + '</b>' + G.ic.next + '</button></div>'; }).join('') + '</div>' +
      '<p class="gver">G-SHOT ' + esc(G.VERSION || '') + ' · Solo para mayores de 18. Bebe con cabeza.</p>' +
      '<div class="acts"><button type="button" class="btn ghostb wel">Ver bienvenida</button><button type="button" class="btn pri ok">Listo</button></div>';
    var sh = G.sheet(html, { cls: 'tall guide' });
    $('.gacc', sh).addEventListener('click', function (e) {
      var b = e.target.closest('.gh'); if (!b) return; SFX.tap();
      guideSec(secs, +b.dataset.i);
    });
    $('.wel', sh).addEventListener('click', function () { SFX.tap(); G.welcome(true); });
    $('.ok', sh).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
  };
  /* cada apartado de la guía en su propia hoja (así siempre cabe) */
  function guideSec(secs, i) {
    var g = secs[i];
    var games = GAMES.filter(function (m) { return G.MODES[m] && (!G.MODES[m].hot || S.adult); });
    var body = g[2] ? '<div class="gb">' + g[2].map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' :
      '<p class="shint">Toca un juego para ver sus reglas.</p><div class="chips ggames">' + games.map(function (m) { return '<button type="button" data-m="' + m + '">' + esc(G.MODES[m].title) + '</button>'; }).join('') + '</div>';
    var html = '<h2 class="stitle">' + (G.ic[g[0]] || G.ic.dice) + g[1] + '</h2>' + body + '<div class="acts"><button type="button" class="btn pri back">Volver</button></div>';
    var sh = G.sheet(html, { cls: 'tall guide' });
    if ($('.ggames', sh)) $('.ggames', sh).addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; SFX.tap();
      G.helpSheet(b.dataset.m).then(function () { guideSec(secs, i); });
    });
    $('.back', sh).addEventListener('click', function () { SFX.tap(); G.guide(); });
  }

  /* bienvenida: sale la primera vez que se abre la app */
  var SLIDES = [
    ['mezcla', 'Bienvenidos a G-SHOT', 'Juegos para la previa y lo que venga. Funciona sin conexión y suena aunque el móvil esté en silencio.'],
    ['impostor', 'Primero, quién juega', 'Cread a cada jugador una vez: nombre, si es chico o chica, qué le gusta y su ficha. Las cartas se escriben solas para cada uno.'],
    ['salseo', 'Elige juego y estilo', 'Chill, Fiesta, Salseo o +18. Marca uno o varios, o deja que vaya subiendo solo.'],
    ['previa', 'Desliza y bebe', 'Desliza la carta a la derecha para pasar y a la izquierda para volver. Todo se puede pasar bebiendo. Solo para mayores de 18: bebed con cabeza.']
  ];
  G.welcome = function (again) {
    return new Promise(function (res) {
      var i = 0;
      var html = '<div class="wslides">' + SLIDES.map(function (s, k) { return '<div class="wsl' + (k ? '' : ' on') + '"><span class="wart">' + (window.GA ? GA.get(s[0]) : '') + '</span><h2>' + esc(s[1]).replace('G-SHOT', '<span class="nw">G-SHOT</span>') + '</h2><p>' + esc(s[2]) + '</p></div>'; }).join('') + '</div>' +
        '<div class="wdots">' + SLIDES.map(function (s, k) { return '<i' + (k ? '' : ' class="on"') + '></i>'; }).join('') + '</div>' +
        '<div class="acts"><button type="button" class="btn ghostb skip">Saltar</button><button type="button" class="btn pri go">Siguiente</button></div>';
      var done = false;
      function finish() { if (done) return; done = true; S.welcomed = true; G.save(); res(); }
      var sh = G.sheet(html, { cls: 'welcome', locked: true, onClose: finish });
      function show(k) {
        i = Math.max(0, Math.min(SLIDES.length - 1, k));
        $$('.wsl', sh).forEach(function (x, n) { x.classList.toggle('on', n === i); x.classList.toggle('left', n < i); });
        $$('.wdots i', sh).forEach(function (x, n) { x.classList.toggle('on', n === i); });
        $('.go', sh).textContent = i === SLIDES.length - 1 ? '¡A jugar!' : 'Siguiente';
        $('.skip', sh).style.display = i === SLIDES.length - 1 ? 'none' : '';
      }
      $('.go', sh).addEventListener('click', function () { SFX.tap(); if (i < SLIDES.length - 1) show(i + 1); else G.closeLayer(); });
      $('.skip', sh).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
      var sx = 0, on = false, box = $('.wslides', sh);
      box.addEventListener('pointerdown', function (e) { sx = e.clientX; on = true; });
      box.addEventListener('pointerup', function (e) { if (!on) return; on = false; var dx = e.clientX - sx; if (Math.abs(dx) > 50) { SFX.swipe(); show(i + (dx < 0 ? 1 : -1)); } });
    });
  };
})();
