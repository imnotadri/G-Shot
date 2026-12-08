# G-SHOT

El juego de la noche. Web app que se instala en el móvil como una app (PWA), funciona sin conexión y no necesita nada más.

**Jugar:** https://imnotadri.github.io/G-Shot/

> En iPhone: ábrela en Safari → Compartir → «Añadir a pantalla de inicio». Si ya la tenías añadida de antes, bórrala y vuelve a añadirla para que coja la barra de arriba nueva.

## Estilos

Cada juego tiene estilos, como en el G-SHOT clásico, y **se pueden marcar varios** (por ejemplo, solo Chill y Salseo). Con «Ir subiendo», empieza por lo más suave y va metiendo lo demás. Se eligen la primera vez que entras al juego en la noche y se cambian en la rueda de ajustes:
- **Chill:** tranqui, para empezar o con gente nueva.
- **Fiesta:** desfase, alcohol y locuras.
- **Salseo:** chisme, secretos y mierda, sin llegar a +18.
- **+18** (y **XXX** en la Ruleta y la Oca): solo si está desbloqueado.

## Modos

**Fiesta**
- **G-SHOT clásico:** eliges uno o varios estilos y qué sale (Yo nunca, Verdad, Reto, Más probable, ¿Qué prefieres?, Salseo, Mímica, Anécdotas, Duelos, Para todos, Rankings, Tragos, Trivial y, con +18, Sutil, Guarreo, XXX y Bestia). Se va mezclando solo y puede ir subiendo de tono.
- **La Previa:** retos, preguntas, duelos, para todos, rankings, mímica (la palabra solo la ve quien actúa), anécdotas y tragos.
- **Yo nunca:** con todos los estilos.
- **Verdad o reto:** con todos los estilos. Si eliges verdad, la siguiente vez es reto sí o sí (y al revés).
- **Más probable:** a la de tres, todos señalan.
- **Salseo:** preguntas que lían, con todos los estilos.
- **¿Qué prefieres?:** votáis a la vez y bebe la minoría (con dos, si no coincidís).
- **Trivial:** cuatro respuestas, aciertas y repartes o fallas y bebes. Marcador de aciertos.
- **La Bomba:** tema, mecha encendida, tic-tac que se acelera y ¡boom!
- **Impostor:** se pasa el móvil, todos ven la palabra menos uno (o dos).

**Mesa**
- **La Oca (3D):** tablero de madera con cámara que se acerca a la ficha de quien tira, dado físico que rueda y rebota por el tablero. Cada jugador mueve **su ficha elegida en 3D** (corona, corazón, chupito, oca…) con su color, que salta casilla a casilla. Reglas clásicas completas (ocas, puentes, posada, dados, pozo, laberinto, cárcel, calavera, meta exacta con rebote) y casillas de reto, trago, duelo, pareja, turbo, cambio y escudo que **cambian cada ronda** según cómo va la partida.
- **La Botella (3D):** mesa redonda con la botella de cristal girando; verdad o reto alternos, con estilos.
- **La Ruleta:** casillas distintas en Chill, Fiesta, Salseo, +18 y XXX.
- **Dados locos (3D):** un dado de número y otro de acción en una bandeja de verdad.
- **Ruleta rusa:** una bala y seis huecos; cada disparo el riesgo sube. Castigos según el estilo.

**+18**
- **En pareja:** para los dos solos; romántico, picante, fuego o subiendo poco a poco.
- **Sutil**, **Guarreo**, **XXX** y **Bestia:** cuatro niveles con categorías que se pueden quitar.
- **Dado picante (3D):** acción + zona (+ cómo) con cronómetro.

**Eventos sorpresa:** cada 7-13 cartas (nunca dos seguidos) salta un evento a pantalla completa o una ruleta. En los modos +18 solo salen eventos +18.

## Cómo se juega
- La primera vez que se abre la app sale una **bienvenida** de cuatro pantallas.
- El botón **?** del inicio abre la guía: jugadores, cartas, estilos, ajustes, +18, instalarla y reglas de cada juego.
- Dentro de cada juego, el **?** de la rueda de ajustes (y el botón «Cómo se juega» al elegir estilo) enseña sus reglas.

## Jugadores y cartas inteligentes
- Al abrir la app sale **¿Quién juega hoy?**: se marcan con un toque los jugadores recientes (con su perfil guardado) o se crea uno nuevo. Al cerrar la app del todo, los jugadores salen de la partida y quedan en recientes (botón del reloj en el inicio).
- Al darle a **+** se abre la ficha: nombre, si es chico o chica, qué le gusta, pareja, si le va que le dominen, ficha (15, sin repetir entre los que juegan) y color.
- Las cartas se escriben solas para quien le toca: «deja que Adri te meta los dedos» o «métele los dedos a Celia» según quién sea, con las palabras en masculino o femenino.
- Quien tiene pareja jugando, lo sexual solo con su pareja. Los demás, solo con quien se gusten mutuamente. Nada de tríos ni de cosas de grupo.
- Con dos jugadores nunca salen cartas de grupo.
- La primera vez que entráis a algo +18 en la noche sale «Antes de empezar»: con quién le puede tocar a cada uno y qué hay a mano (juguetes, nata, hielo…). Solo salen cartas con eso. Se guarda hasta que cierras la app del todo y se cambia en la rueda de ajustes.
- Quien tiene pareja (aunque hoy no juegue) no recibe cosas sexuales con otra persona.
- Las de mandar o dejarse dominar solo salen a quien lo marque en su ficha.
- Las cartas no se repiten hasta que habéis visto el mazo (se recuerda entre partidas).
- En cada juego, la rueda de ajustes deja quitar categorías, apagar eventos, cambiar los tragos y el sonido.
- Todo se puede pasar bebiendo.

## Archivos
- `index.html` · `css/app.css` · `fonts/` (Unbounded y Figtree, licencia OFL) · `icons/`
- Cartas: `js/decks-fiesta.js`, `js/decks-picante.js`, `js/decks-juegos.js`, `js/decks-eventos.js`, `js/decks-estilos.js` (cartas nuevas de chill, fiesta y salseo)
- App: `js/core.js` (estado y motor de cartas), `js/ui.js` (pantallas), `js/modes.js` (modos de cartas y estilos), `js/games.js` (juegos de mesa), `js/oca.js` (la Oca), `js/help.js` (guía, reglas y bienvenida), `js/home.js` (inicio), `js/art.js` (ilustraciones), `js/sound.js` (sonidos)
- 3D: `js/3d.js` se genera desde `src3d/` (las fichas de la Oca están en `src3d/tokens.js`) con `cd tools && npm install && npm run build` (three.js + cannon-es)
- `sw.js` y `manifest.webmanifest`: para instalarla (cambia la versión en `sw.js` al subir cambios)

### Formato de las cartas
`{A}` quien tiene el turno · `{P}` su pareja o alguien compatible · `{B}` otro jugador · `{C}` un tercero · `{S}`/`{S2}` tragos.
Tipos: `Q|` pregunta · `J|` juntos · `D|` duelo · `T|` para todos · `M|` mímica · `H|` anécdota · `B|` trago · (nada) reto.
Marcas: `!c` chill · `!f` fiesta · `!s` salseo (puede llevar varias: `!cf`) · `#categoria` · `+objeto` · `^3` mínimo de jugadores · `~s` solo si no juega con su pareja · `%Ah`/`%Am` quien tiene el turno es chico/chica · `%Bh`/`%Bm` a quien va dirigida · `@s` le dominan · `@d` domina.
Concordancia: `desnud{A:o|a}`.

Juego solo para mayores de 18. Bebe con cabeza.
