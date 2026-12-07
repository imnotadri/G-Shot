# G-SHOT

El juego de la noche. Web app sin instalación (funciona también sin conexión como PWA), sin dependencias ni compilación: abre `index.html` y a jugar.

## Modos

**Para la previa**
- **Mezcla a tu rollo:** eliges qué mazos se barajan juntos y, si quieres, que suba de tono sola.
- **La Previa:** retos, duelos, normas que se quedan y virus de 3 rondas.
- **Yo nunca:** normal, +18 o las dos.
- **Verdad o reto:** suave, picante y +18.
- **¿Quién es más probable?:** cuenta atrás y todos señalan.
- **Salseo:** preguntas incómodas.
- **La Bomba:** temporizador oculto que se acelera.
- **El Impostor:** palabra secreta, pistas, votación.
- **La Botella 3D:** gira sobre una mesa y elige verdad o reto.

**Tablero**
- **La Oca 3D:** 63 casillas en espiral con todas las reglas clásicas (ocas, puentes, posada, dados, pozo, laberinto, cárcel, calavera, entrada exacta con rebote). En cada ronda el tablero se reparte de nuevo con casillas de reto, trago, duelo, pareja, turbo, cambio y escudo, adaptado a quién juega y a cómo va la partida, y el tono sube según avanza.
- **Dados locos:** dos dados 3D con una regla por tirada (incluido «el Tres»).

**+18**
- **Pareja:** para dos, de romántico a fuego, o subiendo sola.
- **Sutil**, **Guarreo**, **XXX** y **Bestia:** cuatro niveles.
- **Dado picante 3D:** acción + zona (+ cómo), con cronómetro.

## Cómo funcionan las cartas picantes
- Cada jugador marca qué es y qué le va. Las cartas solo emparejan a gente compatible; si no hay nadie, sale otra carta.
- Con pareja marcada, en XXX y Bestia las cartas van a tu pareja (se puede desactivar).
- Las cartas de mandar o dejarse dominar solo le salen a quien lo marque. Por defecto, apagado.
- Todo se puede pasar bebiendo. Palabra para parar: «rojo».

## Archivos
- `index.html`: la página
- `css/app.css`: estilos
- `js/decks-fiesta.js` y `js/decks-picante.js`: todas las cartas (fácil añadir más)
- `js/app.js`: modos y motor de cartas
- `js/oca.js`: el Juego de la Oca 3D
- `js/dice.js`: los dados 3D
- `js/sound.js`: sonidos sintetizados
- `sw.js` y `manifest.webmanifest`: para instalarla en el móvil

Para publicarla con GitHub Pages: *Settings → Pages → Deploy from a branch → main / root*.

Juego solo para mayores de 18. Bebe con cabeza.
