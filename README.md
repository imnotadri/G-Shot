# G-SHOT

El juego de la noche. Web app que se instala en el móvil como una app (PWA), funciona sin conexión y no necesita nada más: abre `index.html` y a jugar.

**Jugar:** https://imnotadri.github.io/G-Shot/

## Qué tiene

**Fiesta**
- **Mezcla a tu rollo:** eliges qué mazos se barajan juntos y, si quieres, que suba de tono sola.
- **La Previa:** retos, duelos, normas que se quedan y virus de 3 rondas.
- **Yo nunca:** normal, +18 o las dos.
- **Verdad o reto:** suave, picante y +18. Si eliges verdad, la siguiente vez es reto sí o sí (y al revés).
- **¿Quién es más probable?:** cuenta atrás y todos señalan.
- **Salseo:** preguntas incómodas.
- **La Bomba:** temporizador oculto que se acelera.
- **El Impostor:** palabra secreta, pistas y votación.

**Mesa**
- **La Oca:** tablero en perspectiva con cámara que se acerca a la ficha de cada jugador. Reglas clásicas completas y, en cada ronda, casillas nuevas (reto, trago, duelo, pareja, turbo, cambio, escudo) según cómo va la partida. El tono sube solo.
- **La Botella:** gira sobre la mesa; verdad o reto alternos por jugador.
- **La Ruleta:** gira y cumple.
- **Dados locos:** dos dados y una regla por tirada (con «el Tres»).

**+18**
- **Pareja:** para dos, de romántico a fuego, o subiendo sola.
- **Sutil**, **Guarreo**, **XXX** y **Bestia:** cuatro niveles.
- **Dado picante:** acción + zona (+ cómo), con cronómetro.

**Eventos sorpresa:** de vez en cuando salta un ¡EVENTO! a pantalla completa con carta dorada, o la ruleta para quien tiene el turno.

## Jugadores
- Al añadir a alguien se abre su ficha: nombre, ficha (15, no se repiten), color, qué es, qué le gusta, pareja y si le va que le dominen.
- Se guardan para la próxima vez. Tocas un nombre para cambiarlo o marcar que hoy no juega.

## Cartas inteligentes
- Solo emparejan a gente compatible según sus gustos; si no hay nadie, sale otra carta.
- Se adaptan a quién le toca y a quién va dirigida (las versiones para chico o chica salen solas, sin dar la vuelta a la carta), y concuerdan el género de las palabras.
- Con pareja marcada, en XXX y Bestia las cartas van a tu pareja (se puede desactivar en Ajustes).
- Las de mandar o dejarse dominar solo salen a quien lo marque.
- Todo se puede pasar bebiendo. Palabra para parar: «rojo».

## Archivos
- `index.html` · `css/app.css` · `fonts/` (Unbounded y Figtree, licencia OFL)
- `js/decks-fiesta.js`, `js/decks-picante.js`, `js/decks-eventos.js`: todas las cartas
- `js/app.js`: modos, jugadores y motor de cartas
- `js/oca.js`: el Juego de la Oca · `js/dice.js`: dados · `js/sound.js`: sonidos
- `sw.js` y `manifest.webmanifest`: para instalarla (cambia la versión en `sw.js` al subir cambios)

### Formato de las cartas
`{A}` quien tiene el turno · `{B}` alguien compatible · `{P}` su pareja (o alguien compatible) · `{C}` otro jugador · `{S}`/`{S2}` tragos.
Prefijos: `T|` todos · `N|` norma · `V|` virus · `D|` duelo · `Q|` pregunta · `J|` juntos.
Condiciones: `%Ah`/`%Am` quien tiene el turno es chico/chica · `%Bh`/`%Bm` a quien va dirigida · `@s` le dominan a él · `@d` domina al otro.
Concordancia: `desnud{A:o|a}`.

Juego solo para mayores de 18. Bebe con cabeza.
