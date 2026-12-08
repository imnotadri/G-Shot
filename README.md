# G-SHOT

El juego de la noche. Web app que se instala en el móvil como una app (PWA), funciona sin conexión y no necesita nada más.

**Jugar:** https://imnotadri.github.io/G-Shot/

> En iPhone: ábrela en Safari → Compartir → «Añadir a pantalla de inicio». Si ya la tenías añadida de antes, bórrala y vuelve a añadirla para que coja la barra de arriba nueva.

## Modos

**Fiesta**
- **Mezcla:** eliges qué modos se barajan juntos (también los +18) y, si quieres, va subiendo de tono sola.
- **La Previa:** retos, preguntas, duelos, para todos, rankings, mímica (la palabra solo la ve quien actúa), anécdotas y tragos.
- **Yo nunca:** normal y +18.
- **Verdad o reto:** suave o +18. Si eliges verdad, la siguiente vez es reto sí o sí (y al revés).
- **Más probable:** a la de tres, todos señalan.
- **Salseo:** preguntas que lían (normal y +18).
- **¿Qué prefieres?:** votáis a la vez y bebe la minoría (con dos, si no coincidís).
- **Trivial:** cuatro respuestas, aciertas y repartes o fallas y bebes. Marcador de aciertos.
- **La Bomba:** tema, mecha encendida, tic-tac que se acelera y ¡boom!
- **Impostor:** se pasa el móvil, todos ven la palabra menos uno (o dos).

**Mesa**
- **La Oca (3D):** tablero de madera con cámara que se acerca a la ficha de quien tira, dado físico que rueda y rebota por el tablero, fichas que saltan casilla a casilla. Reglas clásicas completas (ocas, puentes, posada, dados, pozo, laberinto, cárcel, calavera, meta exacta con rebote) y casillas de reto, trago, duelo, pareja, turbo, cambio y escudo que **cambian cada ronda** según cómo va la partida.
- **La Botella (3D):** mesa redonda con la botella de cristal girando; verdad o reto alternos.
- **La Ruleta:** fiesta, picante o XXX.
- **Dados locos (3D):** un dado de número y otro de acción en una bandeja de verdad.
- **Ruleta rusa:** una bala y seis huecos; cada disparo el riesgo sube.

**+18**
- **En pareja:** para los dos solos; romántico, picante, fuego o subiendo poco a poco.
- **Sutil**, **Guarreo**, **XXX** y **Bestia:** cuatro niveles con categorías que se pueden quitar.
- **Dado picante (3D):** acción + zona (+ cómo) con cronómetro.

**Eventos sorpresa:** cada 7-13 cartas (nunca dos seguidos) salta un evento a pantalla completa o una ruleta. En los modos +18 solo salen eventos +18.

## Jugadores y cartas inteligentes
- Al darle a **+** se abre la ficha: nombre, si es chico o chica, qué le gusta, pareja, si le va que le dominen, ficha (15, sin repetir) y color. Se guarda para la próxima vez.
- Las cartas se escriben solas para quien le toca: «deja que Adri te meta los dedos» o «métele los dedos a Celia» según quién sea, con las palabras en masculino o femenino.
- Quien tiene pareja jugando, lo sexual solo con su pareja. Los demás, solo con quien se gusten mutuamente. Nada de tríos ni de cosas de grupo.
- Con dos jugadores nunca salen cartas de grupo.
- Antes de los modos +18 se marca qué hay a mano (juguetes, nata, hielo…) y solo salen cartas con eso.
- Las de mandar o dejarse dominar solo salen a quien lo marque en su ficha.
- Las cartas no se repiten hasta que habéis visto el mazo (se recuerda entre partidas).
- En cada juego, la rueda de ajustes deja quitar categorías, apagar eventos, cambiar los tragos y el sonido.
- Todo se puede pasar bebiendo.

## Archivos
- `index.html` · `css/app.css` · `fonts/` (Unbounded y Figtree, licencia OFL) · `icons/`
- Cartas: `js/decks-fiesta.js`, `js/decks-picante.js`, `js/decks-juegos.js`, `js/decks-eventos.js`
- App: `js/core.js` (estado y motor de cartas), `js/ui.js` (pantallas), `js/modes.js` (modos de cartas), `js/games.js` (juegos de mesa), `js/oca.js` (la Oca), `js/home.js` (inicio), `js/art.js` (ilustraciones), `js/sound.js` (sonidos)
- 3D: `js/3d.js` se genera desde `src3d/` con `cd tools && npm install && npm run build` (three.js + cannon-es)
- `sw.js` y `manifest.webmanifest`: para instalarla (cambia la versión en `sw.js` al subir cambios)

### Formato de las cartas
`{A}` quien tiene el turno · `{P}` su pareja o alguien compatible · `{B}` otro jugador · `{C}` un tercero · `{S}`/`{S2}` tragos.
Tipos: `Q|` pregunta · `J|` juntos · `D|` duelo · `T|` para todos · `M|` mímica · `H|` anécdota · `B|` trago · (nada) reto.
Marcas: `#categoria` · `+objeto` · `^3` mínimo de jugadores · `~s` solo si no juega con su pareja · `%Ah`/`%Am` quien tiene el turno es chico/chica · `%Bh`/`%Bm` a quien va dirigida · `@s` le dominan · `@d` domina.
Concordancia: `desnud{A:o|a}`.

Juego solo para mayores de 18. Bebe con cabeza.
