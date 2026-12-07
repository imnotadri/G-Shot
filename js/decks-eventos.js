/* G-SHOT · eventos sorpresa y ruletas
   Los eventos saltan a pantalla completa de vez en cuando. */
window.GS = window.GS || {};

GS.eventos = [
  "T|El suelo es lava: el último en levantar los pies del suelo bebe {S2}.",
  "N|Ley del silencio: nadie habla hasta el próximo evento. Quien hable, bebe {S}.",
  "T|Galería: todos enseñan su última foto. La más aburrida bebe {S}.",
  "T|Todos os cambiáis de sitio. El último en sentarse bebe {S}.",
  "{A} gana inmunidad: se libra del próximo castigo que le toque.",
  "V|Loro: {A} repite todo lo que diga {B} hasta que le vuelva a tocar. Si falla, bebe.",
  "D|Duelo de miradas: {A} contra {B}. Quien parpadee primero bebe {S2}.",
  "N|Prohibido llamar a nadie por su nombre. Quien lo haga, bebe {S}.",
  "T|Selfie de grupo poniendo cara de asco. Quien salga mejor, bebe {S}.",
  "{A} es la Parca: elige a alguien que beba {S2} ahora mismo.",
  "T|Pulgar: el último en poner el pulgar en la mesa bebe {S}.",
  "T|Brindis por quien ha puesto la casa. Todos beben {S}.",
  "{A} es una estatua: cuando se congele, el último en copiar su postura bebe {S}.",
  "N|Sin móvil: quien toque el móvil a partir de ahora bebe {S2}.",
  "N|Mano torpe: todos beben con la mano contraria. Quien falle, bebe doble.",
  "{A} es el rey: puede mandar beber a alguien una vez por turno hasta el próximo evento.",
  "D|Batalla de gallos: {A} contra {B}, sin palabrotas. Quien se ría o se quede en blanco, bebe {S2}.",
  "V|Siameses: {A} y {B} van cogidos de la mano hasta el próximo evento.",
  "T|Baile de TikTok: todos hacen el baile más ridículo que sepan. El grupo vota al peor y bebe {S}.",
  "T|Equilibrista: todos a la pata coja. El primero en apoyar el otro pie bebe {S}.",
  "N|Prohibido decir «sí» o «no». Quien lo diga, bebe {S}.",
  "{A} dice dos verdades y una mentira. Si el grupo la pilla, {A} bebe {S}. Si no, beben todos.",
  "{A} regala su bebida a quien quiera. Esa persona le da un trago.",
  "T|Momia: todos beben {S} sin usar las manos.",
  "T|Apagón: apagad la luz 10 segundos. Quien grite o se ría, bebe {S}.",
  "{A} elige compañero de tragos: cada vez que beba uno, bebe el otro, hasta el próximo evento.",
  "T|Buzón secreto: todos cierran los ojos menos {A}, que pregunta «¿quién ha…?». Quien levante la mano, bebe.",
  "T|Tornado: todos dan 5 vueltas sobre sí mismos. El más mareado bebe {S}.",
  "T|Confesionario: cada uno cuenta algo que nadie sepa o bebe {S2}.",
  "T|Hidratación obligatoria: todos se beben un vaso de agua. Sí, también es un evento."
];

GS.eventosHot = [
  "T|Calentón: todos se quitan una prenda o beben {S2}.",
  "T|Ronda de piropos al oído: cada uno susurra uno a quien le guste.",
  "{A} se sienta encima de {B} hasta el próximo evento.",
  "V|Imanes: {A} y {B} no pueden separarse más de un palmo hasta el próximo evento.",
  "T|Luces fuera 15 segundos. Lo que pase, pasa (con quien quiera).",
  "{A} es el jefe de la noche: elige una carta picante y decide a quién le toca.",
  "N|Quien se ponga rojo, bebe {S}.",
  "T|Todos cuentan su sitio más raro para liarse. El más soso bebe {S}.",
  "{A} y {B}: beso a ciegas. {A} cierra los ojos y adivina dónde le han besado.",
  "T|Las parejas tienen 20 segundos para el beso más de peli. El grupo vota; los perdedores beben {S}.",
  "{A} se libra de la próxima prenda que tenga que quitarse.",
  "V|{A} lleva la camiseta de {B} puesta hasta el próximo evento.",
  "T|Todos los que lleven ropa interior a juego beben {S}.",
  "{A}, elige: morreo de 10 segundos con {B} o chupito.",
  "T|Masaje en cadena: cada uno da un masaje de hombros a quien tenga delante."
];

GS.eventosPareja = [
  "J|Evento: os quitáis una prenda cada uno, ahora.",
  "J|Evento: 30 segundos de besos sin manos.",
  "{A} gana un comodín: puede pedirle a {P} lo que quiera cuando quiera esta noche.",
  "J|Evento: luces fuera un minuto. Sin hablar.",
  "{A} elige la próxima canción y {P} le baila.",
  "J|Evento: cada uno confiesa algo que nunca le ha dicho al otro.",
  "{A} decide dónde le da {P} el próximo beso.",
  "J|Evento: brindad con los brazos entrelazados y bebed {S}."
];

/* Ruletas: [texto corto del gajo, carta] */
GS.ruleta = {
  fiesta: [
    ["Bebe", "{A} bebe {S}."], ["Reparte 3", "{A} reparte 3 tragos."], ["Chupito", "{A} se toma un chupito (o {S2})."], ["Te libras", "{A} se libra. Esta vez."],
    ["Todos", "Todos beben {S} menos {A}."], ["Compi", "{A} elige compañero: bebéis {S} a la vez."], ["Cascada", "Cascada: empieza {A}."], ["Norma", "{A} pone una norma nueva."]
  ],
  picante: [
    ["Prenda", "{A} se quita una prenda."], ["Beso", "{A} da un beso en el cuello a {B}."], ["Te libras", "{A} se libra."], ["Bebe", "{A} bebe {S2}."],
    ["Morreo", "{A} y {B}: morreo de 10 segundos."], ["Masaje", "{A} da a {B} un masaje de 30 segundos."], ["Encima", "{A} se sienta encima de {B} una ronda."], ["Chupito", "{A} bebe un chupito del cuerpo de {B}."]
  ],
  xxx: [
    ["2 prendas", "{A} se quita dos prendas."], ["Boca", "{A} besa a {P} donde {P} elija durante 30 segundos."], ["Te libras", "{A} se libra."], ["Manos", "{A} toca a {P} donde quiera durante 30 segundos."],
    ["Desnudo", "{A} juega desnudo una ronda."], ["Hielo", "{A} pasa un hielo por el cuerpo de {P}."], ["A solas", "{A} y {P}: tres minutos a solas."], ["Bebe", "{A} bebe {S2}."]
  ]
};
