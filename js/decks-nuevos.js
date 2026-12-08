/* G-SHOT · cartas de los juegos nuevos: El Botín, Cultura chupística y Kings Cup
   Estilos de cada carta: c = chill, f = fiesta, s = salseo, x = +18 */
window.GS = window.GS || {};

/* ───────── SOLO EN CASO DE FIESTA ─────────
   Robas, cumples y te la quedas. Si no, bebes. Gana quien acabe con más cartas. */
GS.encaso = {
  /* acción: retos y confesiones */
  acciones: [
    ['Enseña la última foto de tu galería. Sin pasar ninguna.', 'cs'],
    ['Imita a alguien de la mesa hasta que adivinen quién es.', 'cf'],
    ['Cuenta un chiste. Si nadie se ríe, no vale.', 'c'],
    ['Di tres cosas buenas de quien tienes a tu derecha.', 'c'],
    ['Haz diez sentadillas mientras recitas el abecedario.', 'cf'],
    ['Confiesa quién fue tu primer amor platónico.', 'cs'],
    ['Confiesa lo más tonto por lo que has llorado.', 'c'],
    ['Haz de presentador de telediario y cuenta lo que está pasando en la mesa.', 'cf'],
    ['Di cuál es la peor película que has visto entera… y por qué la acabaste.', 'c'],
    ['Habla diez segundos sin decir ninguna palabra con la letra «e».', 'cf'],
    ['Cuenta tu momento más vergonzoso del colegio o del instituto.', 'c'],
    ['Haz una declaración de amor a tu vaso. Con sentimiento.', 'f'],
    ['Baila diez segundos la canción que elija la mesa.', 'f'],
    ['Manda un audio a tu último chat cantando el estribillo que te pidan.', 'f'],
    ['Brinda con todos y suelta un discurso de diez segundos.', 'f'],
    ['Deja que alguien te dibuje lo que quiera en la mano con un boli.', 'f'],
    ['Ponte la chaqueta de alguien del revés y haz un desfile.', 'f'],
    ['Escribe a alguien «tengo que contarte algo» y no le contestes hasta tu próximo turno.', 'fs'],
    ['Bebe {S} sin usar las manos.', 'f'],
    ['Haz el baile más ridículo que te sepas durante diez segundos.', 'f'],
    ['Llama a alguien y cántale cumpleaños feliz aunque no sea su cumpleaños.', 'f'],
    ['Deja que la mesa te escriba un estado de WhatsApp y déjalo una hora.', 'fs'],
    ['Confiesa a quién de tus contactos no soportas.', 's'],
    ['Enseña tu última conversación de WhatsApp durante cinco segundos.', 's'],
    ['Cuenta la última mentira que has dicho y a quién.', 's'],
    ['Di qué es lo que más te molesta de alguien de esta mesa.', 's'],
    ['Confiesa tu peor cita con todo lujo de detalles.', 's'],
    ['Confiesa a quién has stalkeado en redes por última vez.', 's'],
    ['Cuenta algo que nunca les has contado a tus padres.', 's'],
    ['Enseña tus últimas cinco búsquedas de internet.', 's'],
    ['Di quién de la mesa crees que guarda más secretos y por qué.', 's'],
    ['Confiesa qué es lo peor que has dicho de alguien a sus espaldas.', 's'],
    ['Cuenta el cotilleo más fuerte que sepas (sin nombres, si quieres).', 's'],
    ['Confiesa el sitio más raro en el que lo has hecho.', 'x'],
    ['Di qué es lo que más te pone de alguien en una cita.', 'x'],
    ['Describe tu último sueño erótico sin decir nombres.', 'x'],
    ['Confiesa cuántas personas has besado este año.', 'x'],
    ['Haz tu mejor gemido de película.', 'x'],
    ['Di a quién de la mesa besarías si fuera obligatorio.', 'x'],
    ['Susúrrale algo picante al oído a quien tú elijas.', 'x'],
    ['Cuenta tu mejor o tu peor noche en la cama en treinta segundos.', 'x'],
    ['Elige a alguien: os miráis a los ojos diez segundos a un palmo de distancia.', 'x'],
    ['Confiesa tu fantasía más confesable.', 'x']
  ],
  /* excusas: te las guardas; sirven para librarte de una carta sin beber (un solo uso) */
  excusas: [
    '«Es que me acabo de hacer las uñas.»', '«Mañana madrugo, de verdad.»', '«Mi horóscopo me lo ha prohibido.»', '«Me lo ha desaconsejado mi abogado.»',
    '«Estoy guardando energía para el after.»', '«Tengo una lesión de cuando hacía deporte.»', '«Mi madre me ha dicho que no.»', '«Me da vergüencita, ¿vale?»',
    '«Mercurio está retrógrado.»', '«Me acaban de llamar del trabajo.»', '«Estoy en periodo de prueba de buena persona.»', '«No llevo las gafas y no veo la carta.»',
    '«Eso ya lo hice en 2019.»', '«Me reservo el derecho de admisión.»', '«Prefiero no mojarme.»', '«Lo dejo para la próxima fiesta.»',
    '«Mi psicólogo dice que tengo que aprender a decir que no.»', '«Hoy no, que voy de incógnito.»', '«Eso va contra mis principios (los de hoy).»', '«Tengo que ir al baño. Urgente.»'
  ],
  /* conducta sospechosa: la haces en secreto hasta tu próximo turno; los demás tienen que pillarte */
  sospechas: [
    ['Cada vez que alguien diga tu nombre, tócate la oreja.', 'cfs'],
    ['Termina tus frases con «¿sabes?».', 'cfs'],
    ['Cada vez que alguien se ría, tócate la nariz.', 'cfs'],
    ['Da un golpecito en la mesa cada vez que alguien diga «vale».', 'cfs'],
    ['Mete la palabra «literal» en todo lo que digas.', 'cfs'],
    ['Carraspea cada vez que alguien mire el móvil.', 'cfs'],
    ['Cruza los brazos cada vez que alguien te pregunte algo.', 'cfs'],
    ['Cada vez que alguien diga «sí», contesta «obvio».', 'cfs'],
    ['Tócate el pelo cada vez que alguien te mire.', 'cfs'],
    ['Tararea bajito cada vez que se haga el silencio.', 'cf'],
    ['Cada vez que alguien beba, bebe tú un sorbito.', 'f'],
    ['Levanta un poco el vaso cada vez que alguien diga una palabrota.', 'f'],
    ['Repite la última palabra de quien hable antes que tú, de vez en cuando.', 'cfs'],
    ['Cada vez que alguien hable de otra persona, pon cara de sorpresa.', 's'],
    ['Muérdete el labio cada vez que alguien te hable.', 'x'],
    ['Mira a los labios de quien te esté hablando.', 'x']
  ],
  /* rojas: para todos a la vez */
  rojas: [
    ['Todos los que lleven algo negro beben {S}.', 'cf'],
    ['Quien haya llegado el último a la quedada bebe {S}.', 'cf'],
    ['Todos los que tengan pareja beben {S}. Los que no, brindad por ello.', 'fs'],
    ['El más pequeño de la mesa reparte {S}.', 'cf'],
    ['Quien tenga menos batería en el móvil bebe {S}.', 'c'],
    ['Todos los que hayan dormido menos de seis horas beben {S}.', 'f'],
    ['Quien tenga más cartas bebe {S} por ir sobrado.', 'cf'],
    ['Quien haya ligado este mes bebe {S}.', 's'],
    ['Quien le haya mirado alguna vez el móvil a su pareja bebe {S}.', 's'],
    ['Quien siga teniendo a su ex en redes bebe {S}.', 's'],
    ['Todos los que se hayan liado con alguien del trabajo o de clase beben {S}.', 'x'],
    ['Todos los que lleven ropa interior negra beben {S}.', 'x']
  ],
  /* rojas de carrera: el primero se la queda */
  carreras: [
    ['El primero en tocar algo azul se la queda. El último bebe {S}.', 'cf'],
    ['El primero en poner el móvil boca abajo en la mesa se la queda. El último bebe {S}.', 'cf'],
    ['El primero en levantarse y volver a sentarse se la queda. El último bebe {S}.', 'cf'],
    ['El primero en enseñar una foto de un animal de su móvil se la queda.', 'c'],
    ['El primero en decir cinco marcas de coches sin trabarse se la queda.', 'c'],
    ['El primero en decir tres capitales de Europa se la queda. El último bebe {S}.', 'c'],
    ['El primero en tocarse los pies se la queda. El último bebe {S}.', 'cf'],
    ['El primero en brindar con todos los de la mesa se la queda. El último bebe {S}.', 'f'],
    ['El primero en cantar el estribillo de una canción del verano se la queda.', 'f'],
    ['El primero en nombrar cinco cócteles se la queda. Quien se trabe, bebe {S}.', 'f'],
    ['El primero en poner una canción en su móvil se la queda. El último bebe {S}.', 'f'],
    ['El primero en enseñar su última búsqueda de internet se la queda.', 's'],
    ['El primero en enseñar la foto más fea de su carrete se la queda. El último bebe {S}.', 's'],
    ['El primero en decir cinco palabras guarras sin reírse se la queda.', 'x'],
    ['El primero en decir una postura sexual se la queda. Quien se ponga rojo, bebe {S}.', 'x']
  ],
  /* duelos propios (además de los de La Previa) */
  duelos: [
    ['{A} contra {B}: contad hacia atrás de tres en tres desde 50. Quien falle antes pierde.', 'c'],
    ['{A} contra {B}: quien aguante más a la pata coja gana.', 'cf'],
    ['{A} contra {B}: decid por turnos países. Quien repita o se quede en blanco pierde.', 'c'],
    ['{A} contra {B}: cada uno improvisa un brindis. La mesa vota el mejor.', 'f'],
    ['{A} contra {B}: imitad a un famoso cada uno. La mesa vota.', 'f'],
    ['{A} contra {B}: duelo de baile de diez segundos. La mesa decide.', 'f'],
    ['{A} contra {B}: vuestro mejor cotilleo de la semana. La mesa elige el más jugoso.', 's'],
    ['{A} contra {B}: vuestra peor cita en veinte segundos. Gana la peor.', 's'],
    ['{A} contra {B}: la mesa os pilla en algo y os tenéis que excusar. Gana la mejor excusa.', 's'],
    ['{A} contra {B}: describid vuestro beso perfecto en quince segundos. La mesa vota.', 'x'],
    ['{A} contra {B}: vuestra mejor frase para ligar. La mesa decide cuál funcionaría.', 'x'],
    ['{A} contra {B}: decid por turnos sitios donde lo haríais. Quien repita o se quede en blanco pierde.', 'x']
  ],
  /* en blanco: la inventáis vosotros */
  blancas: [
    'Carta en blanco: entre todos inventad un reto para {A}. Si lo cumple, se la queda.',
    'Carta en blanco: la mesa le hace a {A} la pregunta que quiera. Si contesta, se la queda.'
  ]
};

/* ───────── CULTURA CHUPÍSTICA: categorías propias (además de las de La Bomba) ───────── */
GS.cultura = [
  ['Marcas de cerveza', 'f'], ['Cócteles', 'f'], ['Canciones para darlo todo en una boda', 'f'], ['Discotecas o bares en los que habéis estado', 'f'],
  ['Juegos para beber', 'f'], ['Cosas que haces de fiesta y no harías sobrio', 'fs'], ['Canciones de reguetón', 'f'], ['Excusas para pedir otra ronda', 'f'],
  ['Cosas que pierdes de fiesta', 'f'], ['Festivales de música', 'f'], ['Cosas que se gritan en un concierto', 'f'], ['Comida para la resaca', 'f'],
  ['Bebidas sin alcohol', 'c'], ['Series que todo el mundo ha visto', 'c'], ['Películas de los noventa', 'c'], ['Dibujos animados de cuando erais pequeños', 'c'],
  ['Personajes de Los Simpson', 'c'], ['Juegos del patio del colegio', 'c'], ['Chuches', 'c'], ['Cosas que hay en casa de tu abuela', 'c'],
  ['Programas de la tele de toda la vida', 'c'], ['Palabras que solo se dicen en tu pueblo', 'c'], ['Cosas que se hacen en verano', 'c'], ['Platos que se comen en Navidad', 'c'],
  ['Excusas para no contestar un mensaje', 's'], ['Señales de alarma en una cita', 's'], ['Cosas que no le dirías nunca a tu ex', 's'], ['Motivos por los que alguien te deja de hablar', 's'],
  ['Mentiras que se dicen en una primera cita', 's'], ['Cosas que miras del perfil de alguien antes de quedar', 's'], ['Cosas que te dan vergüenza ajena', 's'], ['Frases típicas de un cuñado', 's'],
  ['Cosas que harías si nadie se enterara', 's'], ['Motivos para cortar con alguien', 's'], ['Cosas que se cuentan solo a la mejor amiga o al mejor amigo', 's'], ['Excusas para irte pronto de una cena', 's'],
  ['Cotilleos de famosos', 's'], ['Cosas que nunca harías por dinero', 's']
];

/* ───────── KINGS CUP ───────── */
GS.kings = {
  A: ['Cascada', '{A} empieza a beber y todos le seguís en orden. Nadie puede parar hasta que pare quien tiene a su derecha.'],
  2: ['Tú', '{A} elige a alguien que bebe {S}.'],
  3: ['Yo', '{A} bebe {S}.'],
  4: ['Suelo', '¡Todos al suelo! El último en tocarlo con la mano bebe {S}.'],
  5: ['Chicos', '%CHICOS'],
  6: ['Chicas', '%CHICAS'],
  7: ['Cielo', '¡Todos al cielo! El último en señalar arriba bebe {S}.'],
  8: ['Brindis', '{A} elige a alguien y brindáis: bebéis {S} los dos.'],
  9: ['Rima', '{A} dice una palabra y, por turnos, cada uno dice otra que rime. Quien falle o repita, bebe {S}.'],
  10: ['Categorías', '{A} empieza con esta categoría: «%CAT». Por turnos, cada uno dice algo. Quien falle o repita, bebe {S}.'],
  J: ['Yo nunca', '%YN'],
  Q: ['Preguntas', '{A} le hace una pregunta a alguien, que contesta con otra pregunta a otra persona, y así. Quien responda sin pregunta o se trabe, bebe {S}.'],
  K: ['Rey', '%REY']
};

/* ───────── EN PAREJA: más morbo para que la cosa no se enfríe ───────── */
(function () {
  var P = GS.pareja;
  if (!P) return;
  P.romantico.push(
    'Q| {A}, ¿qué es lo que más echas de menos de vuestras primeras citas?',
    'Q| {A}, ¿qué plan con {P} te apetece y nunca le has propuesto?',
    'R| {A}, dile a {P} tres cosas que te encantan de su cuerpo. Sin repetir.',
    'J| Mano con mano y a un palmo: aguantaos la mirada treinta segundos sin reíros. Quien se ría, bebe {S}.',
    'R| {A}, organiza ahora mismo vuestra próxima cita en el móvil y enséñasela a {P}.',
    'Q| {A}, ¿cuál ha sido el mejor beso que te ha dado {P}? Descríbelo.'
  );
  P.picante.push(
    'Q| {A}, ¿qué es lo que más te pone de {P} y nunca le has dicho?',
    'Q| {A}, ¿cuál es el sitio más arriesgado donde te gustaría hacerlo con {P}?',
    'Q| {A}, ¿qué fantasía tienes con {P} que todavía no habéis cumplido?',
    'Q| {A}, ¿qué te gustaría que {P} te hiciera más a menudo?',
    'Q| {A}, ¿qué ropa de {P} te vuelve loc{A:o|a}?',
    'Q| {A}, del uno al diez, ¿cuánto te pone ahora mismo {P}? Demuéstralo.',
    'R| {A}, susúrrale a {P} al oído lo que le vas a hacer luego. Con detalle.',
    'R| {A}, quítale a {P} una prenda usando solo la boca.',
    'R| {A}, bésale el cuello a {P} durante veinte segundos.',
    'R| {A}, siéntate encima de {P} hasta la próxima carta.',
    'R| {A}, mándale a {P} un mensaje guarro aunque estéis juntos. Que lo lea en voz alta.',
    'R| {A}, recorre con un dedo la espalda de {P} de arriba abajo, muy despacio.',
    'R| {A}, muérdele el labio a {P}. Suave.',
    'J| Beso de un minuto sin usar las manos. Quien las use primero, bebe {S}.',
    'J| Elegid entre los dos una palabra prohibida. Quien la diga esta noche, se quita una prenda.',
    'J| Cada uno dice una cosa que le gustaría probar. Si coincidís, apuntadla para hoy.',
    'J| Os vendáis los ojos por turnos: el otro te besa en tres sitios y tienes que adivinar dónde.',
    'J| Masaje de dos minutos para {A}. Luego cambiáis.'
  );
  P.fuego.push(
    'R| {A}, desnuda a {P} muy despacio, prenda a prenda, besando cada trozo que descubras.',
    'R| {A}, ponte detrás de {P} y dile al oído cómo vas a empezar. Y empieza.',
    'R| {A}, elige postura: dos minutos a tu manera y luego elige {P}.',
    'R| {A}, usa solo la lengua durante un minuto donde {P} te diga.',
    'R| {A}, haz que {P} pierda la concentración mientras intenta decir el abecedario.',
    'J| Reto de aguante: quien gima primero, pierde y le toca complacer al otro.',
    'J| Cambiad de habitación: el sitio lo elige {A}, cómo lo hacéis lo elige {P}.',
    'J| Cinco minutos a cámara lenta: prohibido ir rápido. Quien acelere, bebe {S}.',
    'J| Probad una postura que no hayáis hecho nunca. Si no sabéis cuál, la elige {A}.',
    'J| Que {A} le cuente a {P} su fantasía más fuerte… y empezad a hacerla realidad.',
    'J| Espejo: hacedlo donde os podáis ver.'
  );
})();

/* ───────── TRIVIAL: más preguntas para el tablero ───────── */
(function () {
  var T = GS.trivial; if (!T) return;
  var seen = {};
  function norm(q) { return q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f¿?¡!«»“”"’',.]/g, '').replace(/\s+/g, ' ').trim(); }
  Object.keys(T).forEach(function (k) { T[k].forEach(function (q) { seen[norm(q[0])] = 1; }); });
  function add(k, list) { T[k] = (T[k] || []).concat(list.filter(function (q) { var n = norm(q[0]); if (seen[n]) return false; seen[n] = 1; return true; })); }
  add('Geografía', [
    ['¿Cuál es el país más grande del mundo?', 'Rusia', 'Canadá', 'China', 'Estados Unidos'],
    ['¿Qué océano baña la costa de Portugal?', 'Atlántico', 'Índico', 'Pacífico', 'Ártico'],
    ['¿Cuál es la capital de Canadá?', 'Ottawa', 'Toronto', 'Montreal', 'Vancouver'],
    ['¿En qué continente está Egipto?', 'África', 'Asia', 'Europa', 'Oceanía'],
    ['¿Cuál es la montaña más alta de España?', 'El Teide', 'El Mulhacén', 'El Aneto', 'El Veleta'],
    ['¿Qué río pasa por Sevilla?', 'Guadalquivir', 'Guadiana', 'Tajo', 'Segura'],
    ['¿Cuál es la capital de Noruega?', 'Oslo', 'Estocolmo', 'Copenhague', 'Helsinki'],
    ['¿Qué país tiene forma de bota?', 'Italia', 'Grecia', 'Portugal', 'Croacia'],
    ['¿Cuál es el desierto cálido más grande del mundo?', 'Sáhara', 'Gobi', 'Atacama', 'Kalahari'],
    ['¿Cuántas comunidades autónomas tiene España?', '17', '15', '19', '16'],
    ['¿Cuál es la capital de Marruecos?', 'Rabat', 'Casablanca', 'Marrakech', 'Fez'],
    ['¿Cuál es la isla más grande de las Baleares?', 'Mallorca', 'Menorca', 'Ibiza', 'Formentera'],
    ['¿En qué país está Oporto?', 'Portugal', 'España', 'Brasil', 'Italia'],
    ['¿Cuál es el lago más grande de África?', 'Victoria', 'Tanganica', 'Chad', 'Malaui'],
    ['¿Qué país de Sudamérica tiene más habitantes?', 'Brasil', 'Argentina', 'Colombia', 'Perú']
  ]);
  add('Historia', [
    ['¿En qué año llegó Colón a América?', '1492', '1488', '1500', '1512'],
    ['¿Quién fue el primer presidente de Estados Unidos?', 'George Washington', 'Abraham Lincoln', 'Thomas Jefferson', 'John Adams'],
    ['¿En qué año cayó el Muro de Berlín?', '1989', '1991', '1985', '1979'],
    ['¿Qué civilización construyó Machu Picchu?', 'La inca', 'La azteca', 'La maya', 'La olmeca'],
    ['¿En qué año se aprobó la Constitución española actual?', '1978', '1975', '1982', '1977'],
    ['¿Quién pintó el Guernica?', 'Picasso', 'Dalí', 'Miró', 'Velázquez'],
    ['¿Qué emperador fue derrotado en Waterloo?', 'Napoleón Bonaparte', 'Luis XIV', 'Carlomagno', 'Napoleón III'],
    ['¿En qué año empezó la Segunda Guerra Mundial?', '1939', '1914', '1941', '1936'],
    ['¿Qué reina apoyó el viaje de Colón?', 'Isabel la Católica', 'Juana la Loca', 'Isabel II', 'María Tudor'],
    ['¿Quién fue el primer hombre en pisar la Luna?', 'Neil Armstrong', 'Buzz Aldrin', 'Yuri Gagarin', 'Michael Collins'],
    ['¿En qué año llegó el ser humano a la Luna?', '1969', '1965', '1972', '1961'],
    ['¿Quién construyó el acueducto de Segovia?', 'Los romanos', 'Los árabes', 'Los visigodos', 'Los íberos'],
    ['¿En qué año fueron los Juegos Olímpicos de Barcelona?', '1992', '1988', '1996', '1982'],
    ['¿Quién fue la última reina del Egipto de los faraones?', 'Cleopatra', 'Nefertiti', 'Hatshepsut', 'Isis'],
    ['¿En qué año terminó la Guerra Civil española?', '1939', '1936', '1945', '1940']
  ]);
  add('Ciencia', [
    ['¿Cuál es el símbolo químico del oro?', 'Au', 'Ag', 'Or', 'Go'],
    ['¿Cuántos huesos tiene un adulto?', '206', '180', '250', '312'],
    ['¿Cuál es el planeta más grande del sistema solar?', 'Júpiter', 'Saturno', 'Neptuno', 'La Tierra'],
    ['¿A qué temperatura hierve el agua al nivel del mar?', '100 °C', '90 °C', '120 °C', '80 °C'],
    ['¿Cuál es el órgano más grande del cuerpo humano?', 'La piel', 'El hígado', 'Los pulmones', 'El intestino'],
    ['¿Quién formuló la teoría de la relatividad?', 'Einstein', 'Newton', 'Galileo', 'Tesla'],
    ['¿Cuántos corazones tiene un pulpo?', 'Tres', 'Uno', 'Dos', 'Ocho'],
    ['¿Qué planeta es conocido como el planeta rojo?', 'Marte', 'Venus', 'Mercurio', 'Júpiter'],
    ['¿Cuál es la fórmula del agua?', 'H₂O', 'CO₂', 'O₂', 'H₂O₂'],
    ['¿Qué tipo de animal es la ballena?', 'Mamífero', 'Pez', 'Reptil', 'Anfibio'],
    ['¿Cuánto tarda la luz del Sol en llegar a la Tierra?', 'Unos 8 minutos', 'Unos 8 segundos', 'Una hora', 'Un día'],
    ['¿Qué vitamina fabrica la piel con la luz del sol?', 'Vitamina D', 'Vitamina C', 'Vitamina A', 'Vitamina B12'],
    ['¿Dónde está el ADN dentro de la célula?', 'En el núcleo', 'En la membrana', 'En la pared celular', 'En el agua'],
    ['¿Qué metal es líquido a temperatura ambiente?', 'Mercurio', 'Plomo', 'Estaño', 'Aluminio'],
    ['¿Qué gas absorben las plantas para hacer la fotosíntesis?', 'Dióxido de carbono', 'Oxígeno', 'Nitrógeno', 'Helio']
  ]);
  add('Deportes', [
    ['¿Cuántos jugadores de un equipo de fútbol hay en el campo?', '11', '10', '9', '12'],
    ['¿En qué deporte destaca Rafa Nadal?', 'Tenis', 'Pádel', 'Golf', 'Bádminton'],
    ['¿Cada cuántos años hay un Mundial de fútbol?', '4', '2', '3', '5'],
    ['¿En qué año ganó España su primer Mundial de fútbol masculino?', '2010', '2008', '2014', '2006'],
    ['¿Cuántos puntos vale un triple en baloncesto?', '3', '2', '4', '1'],
    ['¿Cuántos aros tiene el símbolo olímpico?', '5', '4', '6', '7'],
    ['¿Qué piloto español fue dos veces campeón del mundo de Fórmula 1?', 'Fernando Alonso', 'Carlos Sainz', 'Pedro de la Rosa', 'Marc Gené'],
    ['¿Cuánto mide un maratón?', '42,195 km', '40 km', '21,097 km', '45 km'],
    ['¿En qué deporte se habla del «green»?', 'Golf', 'Tenis', 'Críquet', 'Polo'],
    ['¿Qué selección ha ganado más Mundiales de fútbol?', 'Brasil', 'Alemania', 'Italia', 'Argentina'],
    ['¿En qué deporte compite Carolina Marín?', 'Bádminton', 'Tenis', 'Squash', 'Pádel'],
    ['¿Cuántos jugadores de cada equipo hay en una pista de baloncesto?', '5', '6', '7', '4'],
    ['¿Cómo se llama el estadio del Real Madrid?', 'Santiago Bernabéu', 'Mestalla', 'Camp Nou', 'La Cartuja'],
    ['¿Dónde se celebraron los Juegos Olímpicos de 2024?', 'París', 'Tokio', 'Los Ángeles', 'Londres'],
    ['¿En qué deporte se hace un «home run»?', 'Béisbol', 'Rugby', 'Críquet', 'Hockey']
  ]);
  add('Cine y series', [
    ['¿Qué serie española va de un atraco a la Fábrica de Moneda y Timbre?', 'La casa de papel', 'Élite', 'Vis a vis', 'El Ministerio del Tiempo'],
    ['¿Quién dirigió Titanic (1997)?', 'James Cameron', 'Steven Spielberg', 'Ridley Scott', 'Christopher Nolan'],
    ['¿En qué ciudad viven los protagonistas de Friends?', 'Nueva York', 'Los Ángeles', 'Chicago', 'Boston'],
    ['¿Quién dirigió Todo sobre mi madre?', 'Pedro Almodóvar', 'Alejandro Amenábar', 'J. A. Bayona', 'Fernando Trueba'],
    ['¿Qué actor interpreta a Jack Sparrow?', 'Johnny Depp', 'Orlando Bloom', 'Brad Pitt', 'Leonardo DiCaprio'],
    ['¿En qué serie salen Walter White y Jesse Pinkman?', 'Breaking Bad', 'Better Call Saul', 'Ozark', 'Narcos'],
    ['¿Cuántas películas tiene la trilogía original de El Señor de los Anillos?', '3', '2', '4', '6'],
    ['¿De qué país es la serie El juego del calamar?', 'Corea del Sur', 'Japón', 'China', 'Tailandia'],
    ['¿Qué película surcoreana ganó el Óscar a mejor película en 2020?', 'Parásitos', 'Oldboy', 'Minari', 'Burning'],
    ['¿Qué actriz española ganó un Óscar por Vicky Cristina Barcelona?', 'Penélope Cruz', 'Elsa Pataky', 'Paz Vega', 'Maribel Verdú'],
    ['¿Cómo se llama el bar de Los Simpson?', 'El bar de Moe', 'Paddy’s', 'Cheers', 'MacLaren’s'],
    ['¿Qué serie española transcurre en el colegio Las Encinas?', 'Élite', 'Física o Química', 'Merlí', 'Los Serrano'],
    ['¿En qué película un pez payaso busca a su hijo?', 'Buscando a Nemo', 'Bichos', 'Monstruos S. A.', 'Ratatouille'],
    ['¿Quién dirigió Los otros (2001)?', 'Alejandro Amenábar', 'Pedro Almodóvar', 'Álex de la Iglesia', 'Isabel Coixet'],
    ['¿Qué saga tiene como protagonista a Luke Skywalker?', 'Star Wars', 'Star Trek', 'Dune', 'Matrix']
  ]);
  add('Música', [
    ['¿De qué país es el grupo ABBA?', 'Suecia', 'Noruega', 'Dinamarca', 'Finlandia'],
    ['¿Cuántas cuerdas tiene una guitarra española?', '6', '4', '5', '7'],
    ['¿Qué cantante sacó el disco Motomami?', 'Rosalía', 'Aitana', 'Bad Gyal', 'Lola Índigo'],
    ['¿De qué ciudad eran los Beatles?', 'Liverpool', 'Londres', 'Mánchester', 'Birmingham'],
    ['¿Qué compositor siguió componiendo tras quedarse sordo?', 'Beethoven', 'Mozart', 'Bach', 'Chopin'],
    ['¿Qué artista puertorriqueño es conocido como el Conejo Malo?', 'Bad Bunny', 'Daddy Yankee', 'Ozuna', 'Rauw Alejandro'],
    ['¿Cuántas teclas tiene un piano estándar?', '88', '76', '92', '64'],
    ['¿Quién representó a España en Eurovisión 2022?', 'Chanel', 'Blanca Paloma', 'Rosa', 'Edurne'],
    ['¿A quién llaman el Rey del Pop?', 'Michael Jackson', 'Elvis Presley', 'Prince', 'Freddie Mercury'],
    ['¿Qué grupo grabó Bohemian Rhapsody?', 'Queen', 'The Rolling Stones', 'Pink Floyd', 'Led Zeppelin'],
    ['¿Qué instrumento tocaba Paco de Lucía?', 'La guitarra', 'El piano', 'El cajón', 'El violín'],
    ['¿De qué país es Shakira?', 'Colombia', 'México', 'Venezuela', 'Argentina'],
    ['¿Qué festival se celebra cada verano en Benicàssim?', 'FIB', 'Primavera Sound', 'Mad Cool', 'Sónar'],
    ['¿Qué arte andaluz es Patrimonio Inmaterial de la Humanidad?', 'El flamenco', 'La jota', 'El fado', 'El pasodoble'],
    ['¿Qué cantante británica grabó Rolling in the Deep?', 'Adele', 'Amy Winehouse', 'Dua Lipa', 'Rita Ora']
  ]);
})();

/* ───────── TRIVIAL: actualidad (series, música, deporte de ahora) y preguntas difíciles ───────── */
(function () {
  var T = GS.trivial; if (!T) return;
  var seen = {};
  function norm(q) { return q.toLowerCase().normalize('NFD').replace(/[̀-ͯ¿?¡!«»“”"’',.]/g, '').replace(/\s+/g, ' ').trim(); }
  Object.keys(T).forEach(function (k) { T[k].forEach(function (q) { seen[norm(q[0])] = 1; }); });
  function add(k, list) { T[k] = (T[k] || []).concat(list.filter(function (q) { var n = norm(q[0]); if (seen[n]) return false; seen[n] = 1; return true; })); }
  add('Cine y series', [
    ['¿En qué serie aparecen el Profesor, Tokio, Berlín y Nairobi?', 'La casa de papel', 'Élite', 'Vis a vis', 'El Ministerio del Tiempo'],
    ['¿Cómo se llama el colegio pijo de la serie Élite?', 'Las Encinas', 'San Pablo', 'Los Olivos', 'Santa Ana'],
    ['¿Cómo se llama la urbanización de La que se avecina?', 'Mirador de Montepinar', 'Desengaño 21', 'Altos del Pinar', 'Residencial Las Rozas'],
    ['¿En qué calle y número está el edificio de Aquí no hay quien viva?', 'Desengaño 21', 'Montepinar 7', 'Serrano 12', 'Lavapiés 3'],
    ['¿En qué cárcel de mujeres transcurre Vis a vis?', 'Cruz del Sur', 'Alcatraz', 'Soto del Real', 'Santa Clara'],
    ['¿Qué actor interpreta al Profesor en La casa de papel?', 'Álvaro Morte', 'Pedro Alonso', 'Jaime Lorente', 'Miguel Herrán'],
    ['¿Qué actor da vida a Antonio Recio en La que se avecina?', 'Jordi Sánchez', 'José Luis Gil', 'Pablo Chiapella', 'Fernando Tejero'],
    ['¿Cómo se llama el padre de Los Serrano al que interpreta Antonio Resines?', 'Diego', 'Santiago', 'Fiti', 'Marcos'],
    ['¿Qué serie de Los Javis cuenta la vida de Cristina Ortiz?', 'Veneno', 'Paquita Salas', 'La Mesías', 'Arde Madrid'],
    ['¿A qué se dedica Paquita Salas en su serie?', 'Es representante de actores', 'Es cantante', 'Es abogada', 'Es profesora'],
    ['¿Qué serie española va de operadoras de telefónica en los años 20?', 'Las chicas del cable', 'Velvet', 'Gran Hotel', 'Acacias 38'],
    ['¿Qué serie trata de un ministerio secreto que viaja en el tiempo para proteger la historia de España?', 'El Ministerio del Tiempo', 'El internado', 'Águila Roja', 'Física o Química'],
    ['¿Qué serie coreana va de juegos infantiles en los que perder es morir?', 'El juego del calamar', 'Alice in Borderland', 'Kingdom', 'All of Us Are Dead'],
    ['¿Cómo se llama el pueblo de Stranger Things?', 'Hawkins', 'Derry', 'Riverdale', 'Twin Peaks'],
    ['¿A qué academia va Miércoles Addams en su serie?', 'Nevermore', 'Hogwarts', 'Rosewood', 'Blackwood'],
    ['¿Qué familia protagoniza La casa del dragón?', 'Los Targaryen', 'Los Stark', 'Los Lannister', 'Los Baratheon'],
    ['¿Qué película de J. A. Bayona cuenta el accidente de avión en los Andes?', 'La sociedad de la nieve', 'Lo imposible', 'El orfanato', 'Un monstruo viene a verme'],
    ['¿Qué actriz interpreta a Barbie en la película de 2023?', 'Margot Robbie', 'Emma Stone', 'Anne Hathaway', 'Florence Pugh'],
    ['¿Quién presenta El Hormiguero?', 'Pablo Motos', 'David Broncano', 'Jorge Javier Vázquez', 'Andreu Buenafuente'],
    ['¿Cómo se llama el programa de David Broncano en La 1?', 'La Revuelta', 'La Resistencia', 'Late Motiv', 'Ilustres Ignorantes'],
    ['¿Cómo se llaman las hormigas de El Hormiguero?', 'Trancas y Barrancas', 'Zipi y Zape', 'Pin y Pon', 'Tico y Tac'],
    ['¿Qué actor protagoniza Oppenheimer (2023)?', 'Cillian Murphy', 'Matt Damon', 'Robert Downey Jr.', 'Tom Hardy']
  ]);
  add('Música', [
    ['¿Qué cantante española sacó el disco Motomami?', 'Rosalía', 'Aitana', 'Lola Índigo', 'Bad Gyal'],
    ['¿Con qué canción quedó tercera Chanel en Eurovisión 2022?', 'SloMo', 'Zorra', 'Eaea', 'Ay mamá'],
    ['¿Quién cantó Zorra en Eurovisión 2024?', 'Nebulossa', 'Chanel', 'Blanca Paloma', 'Rigoberta Bandini'],
    ['¿Con qué productor argentino hizo Shakira la sesión contra su ex que arrasó en 2023?', 'Bizarrap', 'Tiësto', 'Ovy on the Drums', 'Duki'],
    ['¿Cómo se llama la canción de Quevedo con Bizarrap que fue número uno mundial?', 'Quédate', 'Columbia', 'Punto G', 'Playa del Inglés'],
    ['¿Quién sacó el disco Un verano sin ti?', 'Bad Bunny', 'Daddy Yankee', 'Ozuna', 'Rauw Alejandro'],
    ['¿Cómo se llama la gira de Taylor Swift que batió récords?', 'The Eras Tour', 'Reputation Tour', 'Lover Fest', 'Midnights Tour'],
    ['¿En qué programa se dio a conocer Aitana?', 'Operación Triunfo', 'La Voz', 'Factor X', 'Got Talent'],
    ['¿Qué grupo coreano tiene a Jungkook y Jimin?', 'BTS', 'Blackpink', 'EXO', 'Stray Kids'],
    ['¿Qué artista canta Despechá?', 'Rosalía', 'Karol G', 'Becky G', 'Natti Natasha'],
    ['¿De qué país es Karol G?', 'Colombia', 'México', 'Puerto Rico', 'Venezuela'],
    ['¿Quién canta Flowers, la canción más escuchada de 2023?', 'Miley Cyrus', 'Dua Lipa', 'Selena Gomez', 'Ariana Grande']
  ]);
  add('Deportes', [
    ['¿Qué selección ganó la Eurocopa 2024?', 'España', 'Inglaterra', 'Francia', 'Italia'],
    ['¿Qué jugador del Barça brilló en la Euro 2024 con solo 16 años?', 'Lamine Yamal', 'Pedri', 'Gavi', 'Fermín López'],
    ['¿Qué selección ganó el Mundial femenino de 2023?', 'España', 'Inglaterra', 'Suecia', 'Estados Unidos'],
    ['¿Qué tenista español ganó Wimbledon en 2023 y 2024?', 'Carlos Alcaraz', 'Rafa Nadal', 'Pablo Carreño', 'Alejandro Davidovich'],
    ['¿Qué selección ganó el Mundial de Catar 2022?', 'Argentina', 'Francia', 'Croacia', 'Brasil'],
    ['¿En qué equipo ficha Mbappé en 2024?', 'Real Madrid', 'Liverpool', 'FC Barcelona', 'Manchester City'],
    ['¿Qué española ganó el Balón de Oro en 2021 y 2022?', 'Alexia Putellas', 'Aitana Bonmatí', 'Jenni Hermoso', 'Irene Paredes'],
    ['¿Qué streamer organiza La Velada del Año, con combates de boxeo?', 'Ibai Llanos', 'TheGrefg', 'AuronPlay', 'El Rubius']
  ]);
  add('Ciencia', [
    ['¿Qué empresa creó ChatGPT?', 'OpenAI', 'Google', 'Meta', 'Apple'],
    ['¿Qué telescopio espacial se lanzó en 2021 para mirar más lejos que el Hubble?', 'James Webb', 'Kepler', 'Spitzer', 'Chandra'],
    ['¿Cuántos corazones tiene un pulpo?', '3', '1', '2', '8'],
    ['¿Qué gas hay en mayor cantidad en el aire que respiramos?', 'Nitrógeno', 'Oxígeno', 'Dióxido de carbono', 'Argón']
  ]);
  add('España y cultura', [
    ['¿A qué país se mudaron muchos youtubers españoles, como El Rubius?', 'Andorra', 'Portugal', 'Suiza', 'Mónaco'],
    ['¿Qué lleva la paella valenciana de verdad?', 'Pollo y conejo', 'Gambas y mejillones', 'Chorizo y cebolla', 'Calamar y sepia'],
    ['¿En qué pueblo se celebra la Tomatina?', 'Buñol', 'Xàtiva', 'Pamplona', 'Alzira'],
    ['¿Quién es rey de España desde 2014?', 'Felipe VI', 'Juan Carlos I', 'Alfonso XIII', 'Felipe V']
  ]);

  /* las difíciles: salen sobre todo en los quesitos y en la pregunta final */
  GS.trivialHard = {
    'Geografía': [
      ['¿Cuál es la capital de Kazajistán?', 'Astaná', 'Almaty', 'Taskent', 'Biskek'],
      ['¿Qué país tiene más husos horarios, contando sus territorios?', 'Francia', 'Rusia', 'Estados Unidos', 'China'],
      ['¿Qué río atraviesa más países?', 'Danubio', 'Nilo', 'Rin', 'Amazonas'],
      ['¿Cuál es la provincia más grande de España?', 'Badajoz', 'Cáceres', 'Ciudad Real', 'Toledo'],
      ['¿Dónde está el punto más bajo de la tierra firme?', 'Mar Muerto', 'Valle de la Muerte', 'Lago Assal', 'Depresión de Qattara'],
      ['¿Cuál es la capital de Bután?', 'Timbu', 'Katmandú', 'Daca', 'Naipyidó'],
      ['¿Qué río cruza Praga?', 'Moldava', 'Danubio', 'Elba', 'Vístula'],
      ['¿Qué país africano tiene tres capitales?', 'Sudáfrica', 'Nigeria', 'Kenia', 'Egipto'],
      ['¿Cuál es la capital de Nueva Zelanda?', 'Wellington', 'Auckland', 'Christchurch', 'Queenstown']
    ],
    'Historia': [
      ['¿Qué emperador romano nació en Itálica, cerca de Sevilla?', 'Trajano', 'Nerón', 'Augusto', 'Calígula'],
      ['¿Cuánto duró en realidad la Guerra de los Cien Años?', '116 años', '100 años', '99 años', '130 años'],
      ['¿A qué rey llamaban el Deseado?', 'Fernando VII', 'Carlos IV', 'Felipe V', 'Alfonso XII'],
      ['¿Qué civilización construyó Chichén Itzá?', 'La maya', 'La azteca', 'La inca', 'La olmeca'],
      ['¿En qué año empezaron a circular los billetes de euro?', '2002', '1999', '2000', '2001'],
      ['¿Quién fue el primer presidente del Gobierno elegido en las urnas tras Franco?', 'Adolfo Suárez', 'Felipe González', 'Leopoldo Calvo-Sotelo', 'Manuel Fraga'],
      ['¿En qué año se descubrió la tumba de Tutankamón?', '1922', '1898', '1946', '1911'],
      ['¿Qué dinastía reinó en España antes que los Borbones?', 'Los Austrias', 'Los Trastámara', 'Los Saboya', 'Los Estuardo']
    ],
    'Ciencia': [
      ['¿Cuál es el elemento más abundante del universo?', 'Hidrógeno', 'Helio', 'Oxígeno', 'Carbono'],
      ['¿Cuántos cromosomas tiene una célula humana normal?', '46', '23', '44', '48'],
      ['¿A qué velocidad viaja la luz, más o menos?', '300.000 km/s', '30.000 km/s', '150.000 km/s', '3.000.000 km/s'],
      ['¿En qué planeta dura más un día que un año?', 'Venus', 'Mercurio', 'Marte', 'Neptuno'],
      ['¿Cuál es el metal más abundante en la corteza terrestre?', 'Aluminio', 'Hierro', 'Cobre', 'Calcio'],
      ['¿Quién ganó el Nobel en Física y en Química?', 'Marie Curie', 'Albert Einstein', 'Niels Bohr', 'Linus Pauling'],
      ['¿Qué órgano produce la insulina?', 'El páncreas', 'El hígado', 'El riñón', 'El bazo'],
      ['¿Cuál es el hueso más pequeño del cuerpo humano?', 'El estribo', 'El yunque', 'El martillo', 'El coxis']
    ],
    'Deportes': [
      ['¿Cuántos Roland Garros ganó Rafa Nadal?', '14', '12', '13', '15'],
      ['¿Cuántos jugadores tiene en el campo un equipo de rugby a XV?', '15', '13', '11', '12'],
      ['¿Cuánto mide exactamente una maratón?', '42,195 km', '42 km', '40 km', '41,5 km'],
      ['¿Cuántos Tours de Francia seguidos ganó Miguel Induráin?', '5', '4', '6', '3'],
      ['¿Qué país ha ganado más Mundiales de fútbol masculino?', 'Brasil', 'Alemania', 'Italia', 'Argentina'],
      ['¿En qué ciudad fueron los Juegos Olímpicos de 2024?', 'París', 'Los Ángeles', 'Tokio', 'Londres'],
      ['¿Cuántos puntos vale un drop en rugby?', '3', '2', '5', '1']
    ],
    'Cine y series': [
      ['¿Qué película española ganó el Óscar a mejor película extranjera en 2005?', 'Mar adentro', 'Todo sobre mi madre', 'El laberinto del fauno', 'Volver'],
      ['¿Qué director ha hecho Mujeres al borde de un ataque de nervios?', 'Pedro Almodóvar', 'Alejandro Amenábar', 'Fernando Trueba', 'Icíar Bollaín'],
      ['¿Qué actor español ganó el Óscar por No es país para viejos?', 'Javier Bardem', 'Antonio Banderas', 'Eduardo Noriega', 'Luis Tosar'],
      ['¿Cuántas temporadas tuvo Aquí no hay quien viva?', '5', '3', '7', '9'],
      ['¿En qué ciudad vive Walter White en Breaking Bad?', 'Albuquerque', 'El Paso', 'Phoenix', 'Las Vegas'],
      ['¿Quién dirigió El laberinto del fauno?', 'Guillermo del Toro', 'Alfonso Cuarón', 'J. A. Bayona', 'Alejandro Amenábar']
    ],
    'Música': [
      ['¿Con qué canción ganó Massiel Eurovisión en 1968?', 'La, la, la', 'Vivo cantando', 'Eres tú', 'Bailar pegados'],
      ['¿Cuántas sinfonías compuso Beethoven?', '9', '7', '10', '12'],
      ['¿Cómo se llamaba de verdad Camarón de la Isla?', 'José Monje Cruz', 'José Soto Soto', 'Antonio Flores Ruiz', 'Juan Moneo Lara'],
      ['¿Qué grupo sacó The Dark Side of the Moon?', 'Pink Floyd', 'Led Zeppelin', 'The Who', 'Genesis'],
      ['¿De qué país es el grupo ABBA?', 'Suecia', 'Noruega', 'Dinamarca', 'Países Bajos'],
      ['¿Quién compuso Las cuatro estaciones?', 'Vivaldi', 'Mozart', 'Bach', 'Haydn']
    ]
  };
})();
