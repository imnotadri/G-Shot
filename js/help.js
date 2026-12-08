/* G-SHOT · cómo se juega: guía completa, reglas de cada juego y bienvenida la primera vez */
(function () {
  'use strict';
  var G = window.G, S = G.S, $ = G.$, $$ = G.$$, esc = G.esc;

  /* reglas de cada juego */
  var HELP = {
    mezcla: {
      p: 'El modo de siempre: tú eliges el estilo y qué tipo de cartas salen, y se van mezclando solas.',
      steps: ['Marca uno o varios estilos: Chill, Fiesta o Salseo.', 'Marca qué sale: Yo nunca, Verdad, Reto, Más probable, Salseo, Mímica, Duelos, Tragos…', 'Con varios estilos e «Ir subiendo», empieza tranqui y se va calentando.', 'Cada carta dice a quién le toca. Si no la cumple, bebe lo que pone abajo.'],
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
      steps: ['Se leen las dos opciones.', 'A la de tres votáis todos a la vez (un dedo o dos).', 'Bebe el grupo con menos votos. Si empatáis (por ejemplo, 2 contra 2), bebéis todos.', 'Si sois dos y no coincidís, bebéis los dos.'],
      tips: []
    },
    trivial: {
      p: 'Tablero redondo con seis radios y seis temas. Consigue quesitos y acierta la pregunta final en el centro.',
      steps: ['Todos empezáis en el centro. Tira el dado y toca una de las casillas que brillan.', 'Te toca una pregunta del color de la casilla. Si aciertas, sigues tirando; si fallas, bebes y pasa el turno.', 'En las casillas grandes del borde está el quesito de ese tema: acierta y te lo llevas (y repartes tragos).', 'Las casillas con un dado son para tirar otra vez.', 'Con los quesitos necesarios, ve al centro: si aciertas la pregunta final, ganas.'],
      tips: ['En la rueda eliges cuántos quesitos hacen falta (3, 4 o 6): con menos, partida más corta.']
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
      tips: ['Las casillas de reto y duelo salen de los estilos que marques.'],
      legend: true
    },
    botella: {
      p: 'Gira la botella y a quien apunte, le toca. Tú eliges qué sale.',
      steps: ['En la rueda de ajustes marca qué queréis que salga: verdad o reto, yo nunca, más probable, retos, qué prefieres, salseo o beso o trago.', 'Toca «Girar la botella». Le toca a quien señale el cuello.', 'Sale una de las cosas que hayáis marcado, sin repetir la misma dos veces seguidas.', 'Si no lo cumple, bebe lo que pone abajo.'],
      tips: ['Con «Verdad o reto», la próxima vez le toca lo contrario de lo que eligió.']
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
      p: 'Una bala y seis huecos. Cada disparo, más riesgo. A quien le toque… ¡pimba!',
      steps: ['Toca «Cargar y girar».', 'Por turnos, cada uno aprieta el gatillo.', 'A quien le toque la bala, bebe. Después se recarga y sigue la ronda.'],
      tips: ['Cuanto más avanza la ronda, más probable es que toque.']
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
  HELP.encaso = {
    p: 'Inspirado en los juegos de cartas de la previa: robas una carta, la cumples y te la quedas. Si no, bebes y se descarta. Cuando se acaba el mazo, gana quien tenga más cartas.',
    steps: ['Acción: retos y confesiones. ¿Cumplida? Te la quedas. ¿No? Bebes.', 'Excusa: te la guardas (cuenta como carta). Úsala cuando quieras para librarte de una carta sin beber; se gasta.', 'Duelo: tú contra otra persona; quien gane se la queda y quien pierda bebe.', 'Roja: para todos a la vez. Si es de carrera, el primero se la queda.', 'Conducta sospechosa: la lees en secreto y la haces hasta tu próximo turno. Si alguien te pilla, bebes y la carta es para quien te pilló. Si no, es tuya.', 'En blanco: el grupo se inventa el reto.'],
    tips: ['En la rueda eliges cuántas cartas tiene el mazo (40, 60 o 90).', 'Arriba ves cuántas cartas lleva cada uno y cuántas excusas guarda.']
  };
  HELP.cultura = {
    p: '«¡Cultura chupística! Nombres de…» Sale una categoría y, por turnos, cada uno dice algo que encaje. Sin repetir y antes de que se acabe el tiempo.',
    steps: ['Toca Empezar: arranca el tiempo de quien empieza.', 'Cuando diga algo válido, toca «¡Dicho!» y pasa el turno al siguiente.', 'Si se le acaba el tiempo, se queda en blanco o repite, bebe.', 'Quien pierde empieza la siguiente categoría.'],
    tips: ['En la rueda cambias los segundos por turno (de 4 a 10).']
  };
  HELP.kingscup = {
    p: 'La copa del rey: las cartas rodean la copa y cada número tiene su norma. Quien saque el cuarto rey se bebe la copa.',
    steps: ['Por turnos, toca «Robar carta»: sale una de las que rodean la copa.', 'Cada carta tiene su norma (las tienes aquí abajo) y se cumple en el momento.', 'Los tres primeros reyes echan un chorrito en la copa del rey.', 'Quien saque el cuarto rey, se bebe la copa. Y se acaba la partida.'],
    tips: ['Las normas se cumplen en el momento: nada de normas que duran toda la partida.', 'Si quien saca el cuarto rey no bebe alcohol, elige quién se bebe la copa.']
  };
  HELP.calenton = {
    p: 'Para la pareja, antes de lo bueno: besos, roces y tocamientos por encima de la ropa. Empieza suave y va subiendo muy poco a poco.',
    steps: ['Elegid quiénes jugáis.', 'Por turnos, cada carta es para uno: lo cumple con el otro. Si lleva tiempo, toca el reloj.', 'Hay tres niveles: Calentando, Roces y A punto. Se sube cada 10 cartas (se cambia en la rueda).', 'Si alguien se raja, bebe (o en el último nivel, prenda fuera).'],
    tips: ['Todo por encima de la ropa hasta el final: la gracia es aguantar.']
  };
  HELP.conoces = {
    p: 'Para parejas: uno contesta en secreto sobre sí mismo y el otro tiene que adivinar qué ha contestado. Se pasa el móvil y se van turnando.',
    steps: ['Pasa el móvil a quien contesta: elige su respuesta sin que el otro mire.', 'Pasa el móvil a quien adivina: elige lo que cree que ha contestado.', 'Si acierta, se lleva el punto y un premio (beso o lo que toque). Si falla, bebe… o en las picantes, se quita una prenda.', 'Al final, Finalizar dice quién conoce más al otro.'],
    tips: ['En la rueda eliges preguntas románticas, picantes o de todo.']
  };
  HELP.cuerpo = {
    p: 'Para parejas: gira la ruleta y sale qué hacer y en qué parte del cuerpo de tu pareja. Por turnos.',
    steps: ['Toca «Girar la ruleta»: el aro de fuera dice dónde y el de dentro, qué.', 'Toca el reloj de la carta y a cumplirlo el tiempo que diga.', 'Luego gira tu pareja.'],
    tips: ['En la rueda eliges el nivel: suave, picante o fuego.', 'Si alguien se raja, bebe o se quita una prenda.']
  };
  HELP.contrarreloj = {
    p: 'Retos para los dos con tiempo límite. Cada pocos retos sube el nivel: de calentando a sin frenos.',
    steps: ['Sale un reto para uno de los dos con su tiempo.', 'Toca el reloj y a por ello.', 'Si lo consigue, punto; si no, bebe (o prenda fuera en los niveles altos).'],
    tips: ['En la rueda eliges cada cuántos retos sube el nivel.']
  };
  HELP.vapareja = {
    p: 'El clásico verdad o atrevimiento, pero solo para vosotros dos: preguntas de la relación y atrevimientos con chispa.',
    steps: ['Le toca a uno: elige verdad o atrevimiento (la siguiente vez, lo contrario).', 'Contesta o cumple. Si no, bebe o prenda fuera.', 'Turno de la pareja.'],
    tips: ['En la rueda eliges el nivel: suave, picante o fuego.']
  };
  HELP.auto = {
    p: 'Para no tener que elegir: la app va cambiando de juego sola. Unas cuantas cartas de Yo nunca, luego Más probable, luego Cultura chupística, normas de la copa…',
    steps: ['Elige los estilos que queráis (y si va subiendo).', 'Pasa cartas como siempre. Cuando cambia de juego, sale un cartel avisando.', 'Finalizar cuando queráis para los premios.'],
    tips: ['Si no marcáis Salseo, no salen rondas de salseo.']
  };

  /* un ejemplo de carta por juego (nombres inventados) */
  var EX = {
    mezcla: ['Reto', '[Nerea], imita a [Dani] hasta que alguien adivine a quién imitas.', 'Si no, bebe 2 tragos'],
    auto: ['¡Cambio de juego!', 'Ahora toca «Yo nunca». 5 cartas de esto y cambiamos.', ''],
    previa: ['Duelo', '[Hugo] contra [Irene]: piedra, papel o tijera al mejor de tres.', 'Quien pierda, bebe 2 tragos'],
    yonunca: ['Yo nunca', 'Yo nunca he dicho «te quiero» por mensaje antes que en persona.', 'Quien lo haya hecho, bebe 1 trago'],
    verdad: ['Verdad', '[Vega], ¿qué es lo más vergonzoso que has buscado en internet?', 'Si no contestas, bebe 2 tragos'],
    probable: ['Más probable', '¿Quién es más probable que acabe la noche cantando en un karaoke?', 'El más señalado bebe 2 tragos'],
    salseo: ['Salseo', '[Leo], ¿con quién de aquí te irías de viaje una semana sin dudar?', 'Si no contestas, bebe 3 tragos'],
    prefieres: ['¿Qué prefieres?', 'Saber siempre cuándo te mienten o que nadie sepa cuándo mientes tú.', 'Bebe el grupo con menos votos. Si empatáis, todos'],
    trivial: ['Quesito', '¿Qué río pasa por Sevilla? Guadalquivir · Guadiana · Tajo · Segura', 'Acierta y te llevas el quesito'],
    cultura: ['Cultura chupística', 'Marcas de coche. Por turnos y en 6 segundos: Seat, Toyota, Kia…', 'Quien se quede en blanco, bebe'],
    bomba: ['La Bomba', 'Tema: cosas que hay en una playa. Di una y pasa el móvil, ¡rápido!', 'A quien le explote, bebe'],
    impostor: ['Impostor', 'Todos ven «Pizza» menos uno, que ve «Eres el impostor».', 'Votad quién es'],
    encaso: ['Acción', '[Irene], habla con acento argentino hasta tu próximo turno.', 'Cúmplela y te la quedas'],
    oca: ['Casilla de reto', '[Dani] cae en un reto: baila 10 segundos sin música.', 'Si no, bebe 2 tragos'],
    botella: ['La botella apunta a…', '[Vega]: ¿verdad o reto?', 'O yo nunca, más probable… lo que marquéis'],
    ruleta: ['Ruleta', 'Ha caído en «Reparte 3»: [Hugo] reparte 3 tragos como quiera.', ''],
    dados: ['Dados', 'Blanco: 4 · Rojo: «Reparte». [Leo] reparte 4 tragos.', ''],
    rusa: ['¡Pimba!', 'Le ha tocado la bala a [Nerea]: bebe 3 tragos.', 'Se recarga y sigue la ronda'],
    pareja: ['Picante', '[Hugo], dale a [Vega] un beso donde más le guste.', 'O bebe 3 tragos'],
    calenton: ['Roces', '[Leo], acaricia los muslos de [Vega] por encima de la ropa durante 30 segundos.', 'Si no, bebe 2 tragos'],
    conoces: ['Pregunta', '¿Qué pediría [Irene] en un restaurante italiano? Pizza · Pasta · Risotto · Ensalada', '[Dani] adivina lo que ha contestado'],
    cuerpo: ['Ruleta del cuerpo', '[Leo]: besa el cuello de [Nerea] durante 15 segundos.', 'Si te rajas, bebe o quítate una prenda'],
    vapareja: ['Atrevimiento', '[Vega], dale a [Hugo] un masaje de hombros de un minuto.', 'Si no, bebe 2 tragos'],
    contrarreloj: ['Reto · 30 segundos', '[Dani], hazle reír a [Irene] sin tocarle.', '¿Lo consigue a tiempo?'],
    sutil: ['Pregunta', '[Nerea], ¿qué es lo primero que te fijas en alguien?', 'Si no, bebe 2 tragos'],
    guarreo: ['Reto', '[Leo], susúrrale al oído a [Vega] algo que te gustaría hacerle.', 'Si no, bebe 3 tragos'],
    xxx: ['Reto', '[Hugo], con los ojos vendados, adivina qué parte del cuerpo de [Irene] estás besando.', 'Si no, bebe 4 tragos'],
    bestia: ['Pregunta', '[Dani], ¿cuál es tu fantasía pendiente?', 'Si no, bebe 4 tragos'],
    dadopicante: ['Dados', 'Besa · Cuello · Despacio', 'Con cronómetro'],
    kingscup: ['10 · Categorías', '[Irene] empieza: «Cosas que hay en una nevera». Por turnos, sin repetir.', 'Quien falle, bebe 2 tragos']
  };
  function exHTML(mode) {
    var e = EX[mode]; if (!e) return '';
    var txt = esc(e[1]).replace(/\[([^\]]+)\]/g, '<b class="hn">$1</b>');
    return '<div class="hlexw"><span class="hlext">' + G.ic.cards + 'Así es una carta</span><div class="hlex m-' + mode + '"><span class="hlexk">' + esc(e[0]) + '</span><p>' + txt + '</p>' + (e[2] ? '<small>' + esc(e[2]).replace(/\[([^\]]+)\]/g, '$1') + '</small>' : '') + '</div></div>';
  }
  function kingsHTML() {
    if (!GS.kings || !G.pokerSVG) return '';
    var R = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], su = 'hscd';
    return '<div class="hlexw"><span class="hlext">' + G.ic.cards + 'Qué hace cada carta</span><div class="hlkc">' + R.map(function (r, i) { return '<div class="hlk">' + G.pokerSVG(r, su[i % 4]) + '<b>' + esc(GS.kings[r][0]) + '</b></div>'; }).join('') + '</div></div>';
  }
  var HOT_STEPS = ['Las cartas son para quien sale arriba y con quien le toca según los perfiles.', 'Lo sexual siempre es entre dos: quien tiene pareja, solo con su pareja. Nada de tríos.', 'Solo salen cartas con lo que hayáis marcado que tenéis a mano.', 'Todo se puede pasar bebiendo.'];
  G.HELP = HELP;

  /* reglas de un juego */
  G.helpSheet = function (mode) {
    var M = G.MODES[mode] || { title: '' }, h = HELP[mode] || { p: '' };
    var steps = h.hot ? HOT_STEPS : (h.steps || []);
    return new Promise(function (res) {
      var pills = '<div class="hlpills"><span>' + G.ic.users + (M.min ? M.min + '+ jugadores' : 'Para todos') + '</span>' + (M.hot || M.tab === 'hot' ? '<span class="hot">' + G.ic.heart + 'Solo +18</span>' : '') + '<span>' + G.ic.gear + 'Se ajusta en la rueda</span></div>';
      var html = '<div class="hlhead"><span class="hlart">' + (window.GA ? GA.get(mode) : '') + '</span><div><small>Cómo se juega</small><h2>' + esc(M.title) + '</h2></div></div>' + pills +
        '<p class="hlp">' + esc(h.p) + '</p>' +
        (steps.length ? '<ol class="hlsteps">' + steps.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' : '') +
        (mode === 'kingscup' ? kingsHTML() : exHTML(mode)) +
        (h.tips && h.tips.length ? h.tips.map(function (t) { return '<p class="hltip">' + G.ic.info + '<span>' + esc(t) + '</span></p>'; }).join('') : '') +
        '<div class="acts">' + (h.legend && G.ocaLegend ? '<button type="button" class="btn ghostb leg">' + G.ic.map + 'Casillas</button>' : '') + '<button type="button" class="btn pri ok">Entendido</button></div>';
      var done = false;
      var sh = G.sheet(html, { cls: 'tall helps', onClose: function () { if (!done) { done = true; res(); } } });
      $('.ok', sh).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
      if ($('.leg', sh)) $('.leg', sh).addEventListener('click', function () { SFX.tap(); done = true; G.ocaLegend().then(function () { G.helpSheet(mode).then(res); }); });
    });
  };

  /* guía completa (botón «?» del inicio) */
  /* guía: cada apartado con su dibujo, una frase corta y pasos con una palabra clave en negrita */
  var GUIDE = [
    { a: 'k_todos', t: 'Jugadores', d: 'Quién juega y su ficha', c: '#ff6b9a', b: [
      ['Elige quién juega', 'Al abrir, toca a los que estáis hoy. Los de otras noches salen en el reloj.'],
      ['Crea a alguien', 'Con «+»: nombre, si es chico o chica y qué le gusta.'],
      ['Pareja', 'Si su pareja juega, márcala: las cartas lo tienen en cuenta.'],
      ['Ficha y color', 'Toca «Ficha y color» y elige en grande la tuya.']] },
    { a: 'k_reto', t: 'Cartas', d: 'Cómo se pasan y se cumplen', c: '#ffb020', b: [
      ['Arriba', 'sale a quién le toca y el dibujito de qué es: reto, verdad, duelo…'],
      ['Desliza', 'a la derecha para la siguiente y a la izquierda para volver.'],
      ['Abajo', 'pone lo que se bebe si no se cumple. Toca «Hecho» o «Bebe».'],
      ['El reloj', 'de algunas cartas se toca para empezar la cuenta atrás.']] },
    { a: 'mezcla', t: 'Estilos', d: 'Chill, Fiesta y Salseo', c: '#8b5cf6', styles: true },
    { a: 'g_trofeo', t: 'Premios', d: 'Podio al acabar la noche', c: '#f59e0b', b: [
      ['Finalizar', 'arriba termina la partida y empiezan los premios.'],
      ['Votad', 'entre todos al alma de la fiesta y más cosas.'],
      ['Premios', 'uno a uno con redoble: el más valiente, el rey del salseo…'],
      ['Podio', 'final con los tres primeros. Se puede compartir por WhatsApp.']] },
    { a: 'g_moviles', t: 'Varios móviles', d: 'Cada uno vota desde el suyo', c: '#3d7bff', b: [
      ['Crea sala', 'con el botón de los dos móviles del inicio.'],
      ['Entrad', 'escaneando el QR o metiendo el código en ese mismo botón.'],
      ['Votad', 'en «Más probable» y en los premios desde cada móvil.']] },
    { a: 'g_agua', t: 'Sin alcohol', d: 'Sorbos sin alcohol', c: '#0ea5e9', b: [
      ['En su ficha', 'marca «Bebe alcohol: No».'],
      ['Sus cartas', 'cambian los tragos por sorbos sin alcohol (salen en azul).']] },
    { a: 'g_ajustes', t: 'Ajustes', d: 'Tragos, sonido y música', c: '#64748b', b: [
      ['Tragos', 'Normal 1-2, Medio 3-4 o Fuerte 5-6.'],
      ['Sonido y música', 'de fondo, suave y bajita, si os apetece.'],
      ['En cada juego', 'la rueda cambia el estilo, quita categorías o apaga los eventos.']] },
    { a: 'pareja', t: '+18', d: 'Solo en su pestaña', c: '#e11d48', b: [
      ['Aparte', 'lo +18 solo sale en su pestaña; el resto es chisme y fiesta.'],
      ['Confirmad', 'que todos sois mayores de edad para abrirla.'],
      ['Entre dos', 'que se gustan. Quien tiene pareja, solo con su pareja.'],
      ['Sube despacio', 'empieza suave y va calentando poco a poco.']] },
    { a: 'g_instalar', t: 'Instalarla', d: 'En la pantalla de inicio', c: '#14b8a6', b: [
      ['Safari', '→ Compartir → «Añadir a pantalla de inicio».'],
      ['Sin conexión', 'funciona igual y se actualiza sola.'],
      ['En silencio', 'también suena, y la pantalla no se apaga mientras jugáis.']] },
    { a: 'g_cabeza', t: 'Con cabeza', d: 'Agua y nadie conduce', c: '#16a34a', b: [
      ['Nadie', 'está obligado a nada: todo se puede pasar bebiendo… o con agua.'],
      ['Agua', 'entre ronda y ronda.'],
      ['Nadie conduce', 'después. Nunca.']] }
  ];
  var GAMES = ['mezcla', 'auto', 'encaso', 'previa', 'yonunca', 'verdad', 'probable', 'salseo', 'prefieres', 'trivial', 'cultura', 'bomba', 'impostor', 'oca', 'botella', 'ruleta', 'dados', 'kingscup', 'rusa', 'pareja', 'calenton', 'sutil', 'guarreo', 'xxx', 'bestia', 'dadopicante', 'conoces', 'cuerpo', 'contrarreloj', 'vapareja'];
  G.guide = function () {
    var html = '<h2 class="stitle">' + G.ic.help + 'Cómo se juega</h2>' +
      '<button type="button" class="gtile gall" data-i="rules"><span class="gta">' + GA.get('dados') + '</span><span class="gtt"><b>Reglas de cada juego</b><small>Con dibujo, pasos y una carta de ejemplo</small></span>' + G.ic.next + '</button>' +
      '<div class="ggrid">' + GUIDE.map(function (g, i) { return '<button type="button" class="gtile" data-i="' + i + '" style="--gc:' + g.c + '"><span class="gta">' + GA.get(g.a) + '</span><b>' + g.t + '</b><small>' + g.d + '</small></button>'; }).join('') + '</div>' +
      '<p class="gver">G-SHOT ' + esc(G.VERSION || '') + ' · Solo para mayores de 18. Bebe con cabeza.</p>' +
      '<div class="acts"><button type="button" class="btn ghostb wel">Ver bienvenida</button><button type="button" class="btn pri ok">Listo</button></div>';
    var sh = G.sheet(html, { cls: 'tall guide' });
    sh.addEventListener('click', function (e) {
      var b = e.target.closest('.gtile'); if (!b) return; SFX.tap();
      if (b.dataset.i === 'rules') rulesList(); else guideSec(+b.dataset.i);
    });
    $('.wel', sh).addEventListener('click', function () { SFX.tap(); G.welcome(true); });
    $('.ok', sh).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
  };
  function guideSec(i) {
    var g = GUIDE[i];
    if (g.styles) { G.styleExamples('mezcla', function () { G.guide(); }); return; }
    var html = '<div class="ghero" style="--gc:' + g.c + '"><span class="gha">' + GA.get(g.a) + '</span><div><small>Cómo se juega</small><h2>' + g.t + '</h2><p>' + g.d + '</p></div></div>' +
      '<ol class="gsteps">' + g.b.map(function (x) { return '<li style="--gc:' + g.c + '"><p><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</p></li>'; }).join('') + '</ol>' +
      '<div class="acts"><button type="button" class="btn pri back">' + G.ic.back + 'Volver</button></div>';
    var sh = G.sheet(html, { cls: 'tall guide' });
    $('.back', sh).addEventListener('click', function () { SFX.tap(); G.guide(); });
  }
  /* todos los juegos con su dibujo, por pestañas */
  function rulesList() {
    var tabs = [['fiesta', 'Fiesta'], ['mesa', 'Mesa'], ['hot', '+18']];
    var html = '<h2 class="stitle">' + G.ic.play + 'Reglas de cada juego</h2>' + tabs.map(function (t) {
      var list = GAMES.filter(function (m) { var M = G.MODES[m]; return M && M.tab === t[0] && (!M.hot || S.adult); });
      if (!list.length) return '';
      return '<span class="gtab">' + t[1] + '</span><div class="grules">' + list.map(function (m) { return '<button type="button" class="grule m-' + m + '" data-m="' + m + '"><span class="gra">' + GA.get(m) + '</span><b>' + esc(G.MODES[m].title) + '</b></button>'; }).join('') + '</div>';
    }).join('') + '<div class="acts"><button type="button" class="btn pri back">' + G.ic.back + 'Volver</button></div>';
    var sh = G.sheet(html, { cls: 'tall guide' });
    sh.addEventListener('click', function (e) { var b = e.target.closest('.grule'); if (!b) return; SFX.tap(); G.helpSheet(b.dataset.m).then(rulesList); });
    $('.back', sh).addEventListener('click', function () { SFX.tap(); G.guide(); });
  }

  /* estilos explicados con cartas de verdad de cada uno */
  var LVTXT = {
    chill: 'Para empezar o con gente que no conocéis tanto. Preguntas y retos tranquilos.',
    fiesta: 'Previa con ganas: más tragos, retos con movimiento y algo de desfase.',
    salseo: 'Chisme, secretos, exes y confesiones. Sin ser +18, pero con mucha chicha.',
    x18: 'Picante de verdad: ligues, sexo y contacto. Solo si todos sois +18 y os apetece.',
    xxx: 'Lo más fuerte. Nunca se activa solo: solo si lo marcas tú.'
  };
  G.styleExamples = function (mode, back) {
    var M = G.MODES[mode] || G.MODES.mezcla, ST = G.STYLES;
    var list = (M.styles || ['chill', 'fiesta', 'salseo']).filter(function (k) { return !G.isHotStyle(k) || S.adult; });
    /* nombres inventados: en los ejemplos nunca salen los vuestros */
    var FAKE = [
      { id: 'ej1', name: 'Nora', g: 'm', likes: 'h', color: '#ff2e63', token: 'corazon', on: true },
      { id: 'ej2', name: 'Hugo', g: 'h', likes: 'm', color: '#3d7bff', token: 'rayo', on: true },
      { id: 'ej3', name: 'Vega', g: 'm', likes: 'h', color: '#22c55e', token: 'estrella', on: true },
      { id: 'ej4', name: 'Teo', g: 'h', likes: 'm', color: '#ff8a00', token: 'corona', on: true }
    ];
    var nEx = Math.floor(Math.random() * 4);
    function ex(st, k) {
      var A = FAKE[nEx++ % 4];
      try {
        var ctx = G.ctxFor('verdad', { theme: 'verdad', count: 0, styles: [st], ramp: false, preview: true, players: FAKE });
        var c = G.vrCard(k, A, ctx);
        return c && c.html ? c.html : '';
      } catch (e) { return ''; }
    }
    var html = '<h2 class="stitle">' + G.ic.spark + 'Estilos: cuál elegir</h2><p class="shint">Puedes marcar varios (por ejemplo, solo Chill y Salseo). Con «Ir subiendo» empieza suave y se va calentando. Los nombres de los ejemplos son inventados.</p><div class="stex">' +
      list.map(function (k) {
        var a = ex(k, 'v'), b = ex(k, 'r');
        return '<div class="stx s-' + k + '" style="--d:' + list.indexOf(k) * 70 + 'ms"><div class="stxh">' + G.styleIcon(k) + '<b>' + esc(ST[k].n) + '</b></div><p>' + esc(LVTXT[k] || ST[k].d) + '</p>' + (a ? '<q>' + a + '</q>' : '') + (b ? '<q>' + b + '</q>' : '') + '</div>';
      }).join('') + '<p class="hltip">' + G.ic.info + '<span>Lo +18 está aparte, en su pestaña: aquí todo es chisme, retos y fiesta.</span></p>' + '</div>' +
      '<div class="acts"><button type="button" class="btn pri back">' + (back ? 'Volver' : 'Entendido') + '</button></div>';
    var sh = G.sheet(html, { cls: 'tall guide' });
    $('.back', sh).addEventListener('click', function () { if (back) back(); else G.closeLayer(); });
  };

  /* bienvenida: sale la primera vez que se abre la app */
  var SLIDES = [
    ['mezcla', 'Bienvenidos a G-SHOT', 'Juegos para la previa y lo que venga. Funciona sin conexión y suena aunque el móvil esté en silencio.'],
    ['impostor', 'Primero, quién juega', 'Cread a cada jugador una vez: nombre, si es chico o chica, qué le gusta y su ficha. Las cartas se escriben solas para cada uno.'],
    ['salseo', 'Elige juego y estilo', 'Chill, Fiesta o Salseo. Marca uno o varios, o deja que vaya subiendo solo. Lo +18, en su pestaña.'],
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
