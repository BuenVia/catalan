// Practice sentences for the Adjectives guide. Same shape as pronouns.js: one list per level,
// grouped by the guide's sections, each sentence [spanish, pattern, alsoAccepted?].
//
// "Feliç" is one-ending in the standard language (una nena feliç), so that's the model answer,
// though the colloquial "feliça" is accepted too.

const A1 = [
  {
    concept: "Two-ending adjectives",
    heading: "A. Two-Ending Adjectives",
    sentences: [
      ["El chico es alto y la chica también es alta.", "El noi és alt i la noia també és alta."],
      ["Tengo un coche verde.", "Tinc un cotxe verd."],
      ["Vivo en una casa verde.", "Visc {en|a} una casa verda."],
      ["El libro rojo es mío.", "El llibre vermell és {meu|el meu}."],
      ["La mesa roja es nueva.", "La taula vermella és nova."],
      ["Es un hombre guapo.", "És un home {maco|guapo}."],
      ["Es una mujer guapa.", "És una dona {maca|guapa}."],
      ["Es un piso moderno.", "És un pis modern."],
      ["Es una cocina moderna.", "És una cuina moderna."],
      ["Llevo un traje negro.", "Porto un vestit negre."],
      ["Llevo una falda negra.", "Porto una faldilla negra."],
      ["La gata es pequeña.", "La gata és petita."],
      // jove stays the same
      ["La niña es joven.", "La nena és jove."],
    ],
  },
  {
    concept: "One-ending adjectives",
    heading: "B. One-Ending Adjectives",
    sentences: [
      ["Es un problema fácil.", "És un problema fàcil."],
      ["Es una pregunta fácil.", "És una pregunta fàcil."],
      ["Mi hermano es muy inteligente.", "El meu germà és molt intel·ligent."],
      ["Mi hermana es muy inteligente.", "La meva germana és molt intel·ligent."],
      ["Hoy es un día alegre.", "Avui és un dia alegre."],
      ["Es una fiesta alegre.", "És una festa alegre."],
      ["Mi padre es optimista.", "El meu pare és optimista."],
      ["Mi madre es optimista.", "La meva mare és optimista."],
      ["Es una ciudad grande.", "És una ciutat gran."],
      ["Es una película interesante.", "És una pel·lícula interessant."],
      ["La sopa es excelente.", "La sopa és excel·lent."],
    ],
  },
  {
    concept: "Plural adjectives",
    heading: "2. Number Agreement",
    sentences: [
      ["Los chicos son altos.", "Els nois són alts."],
      ["Las chicas son altas.", "Les noies són altes."],
      ["Los ejercicios son fáciles.", "Els exercicis són fàcils."],
      ["Las preguntas son fáciles.", "Les preguntes són fàcils."],
      ["Mis amigos son inteligentes.", "Els meus amics són intel·ligents."],
      ["Las camisas son negras.", "Les camises són negres."],
      ["Mis padres son optimistas.", "Els meus pares són optimistes."],
      ["Mis hermanas son optimistas.", "Les meves germanes són optimistes."],
      ["Los coches son verdes.", "Els cotxes són verds."],
      ["Las casas son modernas.", "Les cases són modernes."],
    ],
  },
  {
    concept: "Adjective placement",
    heading: "3. Basic Adjective Placement",
    sentences: [
      // after the noun
      ["Tengo un coche rojo.", "Tinc un cotxe vermell."],
      ["Barcelona es una ciudad grande.", "Barcelona és una ciutat gran."],
      ["Los estudiantes aplicados aprueban.", "Els estudiants aplicats aproven."],
      ["Tengo una casa pequeña.", "Tinc una casa petita."],
      // bo, mal, petit before the noun
      ["¡Buenos días!", "Bon dia!"],
      ["¡Buenas noches!", "Bona nit!"],
      ["Es un buen amigo.", "És un bon amic."],
      ["Es una buena idea.", "És una bona idea."],
      ["Hace mal tiempo.", "Fa mal temps."],
      ["Vivo en un pequeño pueblo.", "Visc {en|a} un petit poble.", ["Visc {en|a} un poble petit."]],
    ],
  },
];

const A2 = [
  {
    concept: "Spelling changes",
    heading: "1. Orthographic Changes",
    sentences: [
      // groc
      ["El coche es amarillo.", "El cotxe és groc."],
      ["La flor es amarilla.", "La flor és groga."],
      ["Los plátanos son amarillos.", "Els plàtans són grocs."],
      ["Las hojas son amarillas.", "Les fulles són grogues."],
      // blanc
      ["Tengo un perro blanco.", "Tinc un gos blanc."],
      ["La pared es blanca.", "La paret és blanca."],
      ["Las camisas son blancas.", "Les camises són blanques."],
      // boig
      ["Ese hombre está loco.", "Aquell home està boig."],
      ["Mi vecina está loca.", "La meva veïna està boja."],
      ["Mis amigos están locos.", "Els meus amics estan boigs."],
      ["Aquellas chicas están locas.", "Aquelles noies estan boges."],
      // feliç
      ["Mi abuelo es feliz.", "El meu avi és feliç."],
      ["Mi abuela es feliz.", "La meva àvia és {feliç|feliça}."],
      ["Los niños son felices.", "Els nens són feliços."],
      ["Las niñas son felices.", "Les nenes són felices."],
      // antic
      ["Es una ciudad antigua.", "És una ciutat antiga."],
      ["Son libros antiguos.", "Són llibres antics."],
      ["Son casas antiguas.", "Són cases antigues."],
      // gros, baix
      ["Es un hombre gordo.", "És un home gros."],
      ["La gata está gorda.", "La gata està grossa."],
      ["Los gatos están gordos.", "Els gats estan grossos."],
      ["Mi hermano es bajo.", "El meu germà és baix."],
      ["Las sillas son bajas.", "Les cadires són baixes."],
      ["Los muros son bajos.", "Els murs són baixos."],
    ],
  },
  {
    concept: "Consonant shifts",
    heading: "2. Consonant Shifts in Gender",
    sentences: [
      // -u to -va
      ["Tengo un coche nuevo.", "Tinc un cotxe nou."],
      ["Tengo una bicicleta nueva.", "Tinc una bicicleta nova."],
      ["El cielo es azul.", "El cel és blau."],
      ["La camisa es azul.", "La camisa és blava."],
      ["Mi abuelo es muy activo.", "El meu avi és molt actiu."],
      ["Mi abuela es muy activa.", "La meva àvia és molt activa."],
      // -t to -da, -ta
      ["El vaso está vacío.", "El got està buit."],
      ["La botella está vacía.", "L'ampolla està buida."],
      ["El café está frío.", "El cafè està fred."],
      ["La sopa está fría.", "La sopa està freda."],
      ["El té está caliente.", "El te està calent."],
      ["La leche está caliente.", "La llet està calenta."],
      // -n reappears
      ["El vino es bueno.", "El vi és bo."],
      ["La paella es buena.", "La paella és bona."],
      ["Los tomates son buenos.", "Els tomàquets són bons."],
      ["El vaso está lleno.", "El got està ple."],
      ["La sala está llena.", "La sala està plena."],
      ["Mi amigo es catalán.", "El meu amic és català."],
      ["Mi amiga es catalana.", "La meva amiga és catalana."],
      ["Mis amigos son catalanes.", "Els meus amics són catalans."],
      ["La mesa es redonda.", "La taula és rodona."],
    ],
  },
  {
    concept: "Masculine plurals",
    heading: "3. Masculine Plural Irregularities",
    sentences: [
      ["Los gatos son grises.", "Els gats són grisos."],
      ["Los pasteles son dulces.", "Els pastissos són dolços."],
      ["Los platos están llenos.", "Els plats estan plens."],
      ["Los vasos están vacíos.", "Els gots estan buits."],
    ],
  },
  {
    concept: "Comparatives",
    heading: "4. Comparatives",
    sentences: [
      ["Mi hermano es más alto que mi hermana.", "El meu germà és més alt que la meva germana."],
      ["Barcelona es más grande que Girona.", "Barcelona és més gran que Girona."],
      ["El tren es más rápido que el autobús.", "El tren és més ràpid que l'autobús."],
      ["Este coche es menos rápido que el otro.", "Aquest cotxe és menys ràpid que l'altre."],
      ["Esta pregunta es menos difícil que aquella.", "Aquesta pregunta és menys difícil que aquella."],
      ["La película es tan interesante como el libro.", "La pel·lícula és tan interessant com el llibre."],
      ["Mi casa es tan grande como la tuya.", "La meva casa és tan gran com la teva."],
      // millor, pitjor, major, menor
      ["Este vino es mejor que aquel.", "Aquest vi és millor que aquell."],
      ["Hoy el tiempo es peor que ayer.", "Avui el temps és pitjor que ahir."],
      ["Mi hermana mayor vive en Madrid.", "La meva germana {gran|major} viu a Madrid."],
      ["Mi hermano menor tiene diez años.", "El meu germà {petit|menor} té deu anys."],
    ],
  },
];

const B1 = [
  {
    concept: "Position and meaning",
    heading: "1. Meaning Changes Based on Position",
    sentences: [
      // gran
      ["Gaudí fue un gran hombre.", "Gaudí va ser un gran home.", ["Gaudí fou un gran home."]],
      ["Mi abuelo es un hombre mayor.", "El meu avi és un home gran."],
      // pobre
      ["¡Pobre chico! Ha perdido el tren.", "Pobre noi! Ha perdut el tren."],
      ["Es un chico pobre; no tiene dinero.", "És un noi pobre; no té diners."],
      // nou
      ["Mi nuevo coche es de segunda mano.", "El meu nou cotxe és de segona mà."],
      ["Me he comprado un coche nuevo.", "M'he comprat un cotxe nou."],
      // vell
      ["Es un viejo amigo de la familia.", "És un vell amic de la família."],
      ["Es un perro viejo.", "És un gos vell."],
      // mateix, cert, simple
      ["Llegamos el mismo día.", "Vam arribar el mateix dia."],
      ["Siento una cierta tristeza.", "Sento una certa tristesa."],
      ["Es una noticia cierta.", "És una notícia certa."],
      ["Solo soy un simple empleado.", "Només {soc|sóc} un simple empleat."],
      ["Es una persona simple.", "És una persona simple."],
    ],
  },
  {
    concept: "Shortened forms",
    heading: "2. Apocopation",
    sentences: [
      ["Es un buen libro.", "És un bon llibre."],
      ["Ha sido un buen año.", "Ha {estat|sigut} un bon any."],
      ["Es un mal momento.", "És un mal moment."],
      ["Tengo dolor de cabeza.", "Tinc mal de cap."],
      ["El 23 de abril es Sant Jordi.", "El 23 d'abril és Sant Jordi.", ["El vint-i-tres d'abril és Sant Jordi."]],
      ["Vivo cerca de Sant Antoni.", "Visc a prop de Sant Antoni."],
    ],
  },
  {
    concept: "Superlatives",
    heading: "3. Superlatives",
    sentences: [
      // relative
      ["Es la ciudad más bonita del mundo.", "És la ciutat més bonica del món."],
      ["Son los alumnos menos participativos de la clase.", "Són els alumnes menys participatius de la classe."],
      ["Es el edificio más alto de la ciudad.", "És l'edifici més alt de la ciutat."],
      ["Es el mejor restaurante del barrio.", "És el millor restaurant del barri."],
      ["Es la peor película del año.", "És la pitjor pel·lícula de l'any."],
      // absolute
      ["Es una casa muy grande.", "És una casa molt gran."],
      ["El parque es grandísimo.", "El parc és grandíssim."],
      ["Tu hermana es guapísima.", "La teva germana és guapíssima."],
      ["Aquellos señores son riquísimos.", "Aquells senyors són riquíssims."],
      ["El viaje fue larguísimo.", "El viatge va ser llarguíssim."],
      ["Estoy felicísimo.", "Estic felicíssim."],
      ["La sopa está buenísima.", "La sopa {és|està} boníssima."],
    ],
  },
  {
    concept: "Adjectives as nouns",
    heading: "4. Nominalization of Adjectives",
    sentences: [
      ["¿Qué jersey prefieres, el rojo o el azul?", "Quin jersei prefereixes, el vermell o el blau?"],
      ["¿Qué camisa quieres? La blanca.", "Quina camisa vols? La blanca."],
      ["Los ricos y los pobres.", "Els rics i els pobres."],
      ["Los jóvenes salen mucho.", "Els joves surten molt."],
      ["Lo mejor de la vida es la salud.", "El millor de la vida és la salut."],
      ["Me gusta lo dulce.", "M'agrada el dolç."],
      ["Lo difícil es empezar.", "El difícil és començar."],
    ],
  },
  {
    concept: "Invariable adjectives",
    heading: "5. Compound & Invariable Adjectives",
    sentences: [
      ["Llevo unos pantalones naranja.", "Porto uns pantalons taronja."],
      ["Compro unas camisetas naranja.", "Compro unes samarretes taronja."],
      ["Tengo unos zapatos rosa.", "Tinc unes sabates rosa."],
      ["Quiero una camisa azul cielo.", "Vull una camisa blau cel."],
      ["Tiene los ojos verde oliva.", "Té els ulls verd oliva."],
      ["Es una chica de buen corazón.", "És una noia de bona pasta."],
      ["Son productos sin gluten.", "Són productes sense gluten."],
    ],
  },
];

const practice = { A1, A2, B1 };

export default practice;
