// Practice sentences for the Adverbs guide. Same shape as pronouns.js: one list per level,
// grouped by the guide's sections, each sentence [spanish, pattern, alsoAccepted?].
//
// With mai, ningú and the like before the verb, "no" is optional, so both are accepted.

const A1 = [
  {
    concept: "Adverbs of place",
    heading: "1. Adverbs of Place",
    sentences: [
      ["Ven aquí, por favor.", "Vine aquí, si us plau."],
      ["Espérame aquí.", "Espera'm aquí."],
      ["Mi casa está allí.", "La meva casa {és|està} {allà|allí}."],
      ["¿Qué hay allí?", "Què hi ha {allà|allí}?"],
      ["Los niños están dentro.", "Els nens {són|estan} {a dins|dins}."],
      ["El perro está fuera.", "El gos {és|està} {a fora|fora}."],
      ["Vivo arriba.", "Visc a dalt."],
      ["La cocina está abajo.", "La cuina {és|està} a baix."],
      ["El supermercado está cerca.", "El supermercat {és|està} a prop."],
      ["¿Hay una farmacia cerca?", "Hi ha una farmàcia a prop?"],
      ["Vivo lejos.", "Visc lluny."],
      ["La estación está muy lejos.", "L'estació {és|està} molt lluny."],
    ],
  },
  {
    concept: "Adverbs of time",
    heading: "2. Adverbs of Time",
    sentences: [
      ["Ahora estudio catalán.", "Ara estudio català."],
      ["Hoy no trabajo.", "Avui no treballo."],
      ["Ayer era lunes.", "Ahir era dilluns."],
      ["Mañana trabajo.", "Demà treballo."],
      ["Siempre llego tarde.", "Sempre arribo tard."],
      ["Nunca como carne.", "No menjo mai carn.", ["Mai {no |}menjo carn."]],
      ["Voy a la playa a menudo.", "Vaig a la platja sovint.", ["Sovint vaig a la platja."]],
      ["A veces leo en el parque.", "{A|De} vegades llegeixo al parc."],
      ["Me levanto pronto.", "{M'aixeco|Em llevo} {aviat|d'hora}."],
      ["¡Hasta pronto!", "Fins aviat!"],
      ["Llego tarde al trabajo.", "Arribo tard a la feina."],
    ],
  },
  {
    concept: "Adverbs of quantity",
    heading: "3. Adverbs of Quantity",
    sentences: [
      // invariable as adverbs
      ["Ellos trabajan mucho.", "Ells treballen molt."],
      ["Ellas son muy altas.", "Elles són molt altes."],
      ["Como poco.", "Menjo poc."],
      ["Hablas demasiado.", "Parles massa."],
      ["Es bastante caro.", "És bastant car."],
      ["No está nada cansado.", "No està gens cansat."],
      ["Solo tengo cinco euros.", "Només tinc cinc euros."],
      // agreeing as determiners
      ["Tengo muchos libros.", "Tinc molts llibres."],
      ["Hay muchas personas.", "Hi ha moltes persones."],
      ["Tengo poco tiempo.", "Tinc poc temps."],
      ["Hay demasiada gente.", "Hi ha massa gent."],
      ["Tenemos suficiente dinero.", "Tenim prou diners.", ["Tenim {bastants|prou} diners."]],
    ],
  },
  {
    concept: "Yes, no, also, neither, maybe",
    heading: "4. Affirmation, Negation, and Doubt",
    sentences: [
      ["Sí, quiero un café.", "Sí, vull un cafè."],
      ["No hablo alemán.", "No parlo alemany."],
      ["Yo también quiero café.", "Jo també vull cafè."],
      ["Ella también habla inglés.", "Ella també parla anglès."],
      ["Yo tampoco tengo tiempo.", "Jo tampoc {|no }tinc temps."],
      ["A mí tampoco me gusta.", "A mi tampoc {|no }m'agrada."],
      ["Quizás lloverá mañana.", "Potser plourà demà."],
      ["Quizás viene esta tarde.", "Potser ve aquesta tarda."],
    ],
  },
  {
    concept: "Adverb placement",
    heading: "5. Basic Placement Rules",
    sentences: [
      ["Hablas bien el catalán.", "Parles bé {el |}català."],
      ["Ella canta muy bien.", "Ella canta molt bé."],
      ["Este café está demasiado caliente.", "Aquest cafè {és|està} massa calent."],
      ["Es muy tarde.", "És molt tard."],
      ["Mañana iremos a la playa.", "Demà anirem a la platja.", ["Anirem a la platja demà."]],
    ],
  },
];

const A2 = [
  {
    concept: "Adverbs with -ment",
    heading: "1. Forming Adverbs with -ment",
    sentences: [
      ["Conduce rápidamente.", "Condueix ràpidament."],
      ["Camina lentamente.", "Camina lentament."],
      ["Abre la puerta lentamente.", "Obre la porta lentament."],
      ["Lo he hecho fácilmente.", "Ho he fet fàcilment."],
      ["Vivieron felizmente.", "Van viure feliçment."],
      ["Habla claramente.", "Parla clarament."],
      ["Está locamente enamorado.", "Està bojament enamorat."],
      ["Normalmente como a las dos.", "Normalment {dino|menjo} a les dues."],
      ["Realmente es muy bueno.", "Realment és molt bo."],
      // -ment on both
      ["Habla clara y pausadamente.", "Parla clarament i pausadament."],
      ["Lo explica clara y fácilmente.", "Ho explica clarament i fàcilment."],
    ],
  },
  {
    concept: "Good and well, bad and badly",
    heading: "2. Adjective vs. Adverb Pairs",
    sentences: [
      // bo, bé, ben
      ["Es un buen estudiante.", "És un bon estudiant."],
      ["Canta muy bien.", "Canta molt bé."],
      ["Me encuentro bien.", "Em trobo bé."],
      ["Está bien hecho.", "Està ben fet."],
      ["La paella está muy buena.", "La paella {és|està} molt bona."],
      // mal, dolent, malament
      ["Hace mal tiempo.", "Fa mal temps."],
      ["Es una mala idea.", "És una mala idea."],
      ["Lo has escrito mal.", "Ho has escrit malament."],
      ["Duermo mal.", "Dormo malament."],
      // fort, baix
      ["¡Habla más fuerte!", "Parla més fort!"],
      ["Habla bajo, por favor.", "Parla baix, si us plau."],
    ],
  },
  {
    concept: "Double negatives",
    heading: "3. Double Negatives",
    sentences: [
      ["No veo a nadie.", "No veig ningú."],
      ["No hay nadie en casa.", "No hi ha ningú a casa."],
      ["Nunca voy al cine.", "No vaig mai al {cinema|cine}.", ["Mai {no |}vaig al {cinema|cine}."]],
      ["No tengo nada de hambre.", "No tinc gens de gana."],
      ["No quiero nada.", "No vull res."],
      ["No lo encuentro en ninguna parte.", "No {el|ho} trobo enlloc."],
      ["Nadie lo sabe.", "Ningú {no |}ho sap."],
      ["Nunca llega a la hora.", "Mai {no |}arriba a l'hora.", ["No arriba mai a l'hora."]],
    ],
  },
  {
    concept: "Comparing adverbs",
    heading: "4. Comparatives of Adverbs",
    sentences: [
      ["Ella corre más rápido que yo.", "Ella corre més {ràpidament|ràpid} que jo."],
      ["Vive menos lejos que antes.", "Viu menys lluny que abans."],
      ["Lo haces tan bien como el profesor.", "Ho fas tan bé com el professor."],
      ["Llego más tarde que tú.", "Arribo més tard que tu."],
      ["Habla más despacio, por favor.", "Parla més {a poc a poc|lentament}, si us plau."],
      // millor, pitjor, més, menys
      ["Hoy me encuentro mejor.", "Avui em trobo millor."],
      ["Canto peor que mi hermana.", "Canto pitjor que la meva germana."],
      ["Ahora trabajo más.", "Ara treballo més."],
      ["Come menos que antes.", "Menja menys que abans."],
    ],
  },
];

const B1 = [
  {
    concept: "Encara and ja",
    heading: "A. Encara vs. Ja",
    sentences: [
      ["Todavía llueve.", "Encara plou."],
      ["Todavía no he terminado.", "Encara no he acabat."],
      ["¿Todavía trabajas allí?", "Encara treballes {allà|allí}?"],
      ["Ya he terminado.", "Ja he acabat."],
      ["¿Ya has comido?", "Ja has {dinat|menjat}?"],
      ["Ya es tarde.", "Ja és tard."],
      ["Ya no vivo en Barcelona.", "Ja no visc a Barcelona."],
      ["Ya no fumo.", "Ja no fumo."],
    ],
  },
  {
    concept: "Aleshores, llavors and després",
    heading: "B. Aleshores / Llavors vs. Després",
    sentences: [
      ["Vivía en Girona; entonces era muy joven.", "Vivia a Girona; {aleshores|llavors} era molt jove."],
      ["Si no vienes, entonces me voy.", "Si no {vens|véns}, {llavors|aleshores} me'n vaig."],
      ["Primero comeremos y después tomaremos un café.", "Primer dinarem i després {farem|prendrem} un cafè."],
      ["Después de cenar, vemos la tele.", "Després de sopar, {mirem|veiem} la {tele|televisió}."],
      ["Lo haré después.", "Ho faré després."],
    ],
  },
  {
    concept: "Només, tan sols and solament",
    heading: "C. Només vs. Tan sols vs. Solament",
    sentences: [
      ["Solo quería ayudar.", "{Només|Tan sols|Solament} volia ajudar."],
      ["Solo hablo un poco de catalán.", "{Només|Tan sols|Solament} parlo una mica de català."],
      ["Tan solo son las ocho.", "{Tan sols|Només} són les vuit."],
    ],
  },
  {
    concept: "Gaire, molt and gens",
    heading: "D. Gaire vs. Molt vs. Gens",
    sentences: [
      ["Es muy fácil.", "És molt fàcil."],
      ["No es nada fácil.", "No és gens fàcil."],
      ["No tengo nada de frío.", "No tinc gens de fred."],
      ["No me gusta mucho.", "No m'agrada gaire."],
      ["No tengo mucho tiempo.", "No tinc gaire temps."],
      ["No está muy lejos.", "No {és|està} gaire lluny."],
      ["¿Esperas mucho rato?", "Que esperes gaire estona?", ["Esperes gaire estona?"]],
    ],
  },
  {
    concept: "Replacing adverbs with hi and en",
    heading: "2. Replacing Adverbs with Pronouns",
    sentences: [
      // hi
      ["¿Vas a menudo a la biblioteca? Sí, voy cada día.", "Vas sovint a la biblioteca? Sí, hi vaig cada dia."],
      ["¿El gato está debajo de la mesa? Sí, está.", "El gat {és|està} sota la taula? Sí, hi {és|està}."],
      ["¿Estás en casa? Sí, estoy.", "Ets a casa? Sí, hi {soc|sóc}.", ["Estàs a casa? Sí, hi estic."]],
      ["¿Comes en el restaurante? Sí, como allí cada día.", "{Menges|Dines} al restaurant? Sí, hi {menjo|dino} cada dia."],
      // en
      ["¿Vienes del trabajo? Sí, vengo ahora mismo.", "{Vens|Véns} de la feina? Sí, en vinc ara mateix."],
      ["¿Sales de casa ahora? Sí, salgo ahora.", "Surts de casa ara? Sí, en surto ara."],
    ],
  },
  {
    concept: "Adverbial phrases",
    heading: "3. Essential B1 Adverbial Phrases",
    sentences: [
      ["¡Ya voy, enseguida!", "Ara vinc, de seguida!"],
      ["Vuelvo enseguida.", "Torno de seguida."],
      ["Nos vemos de vez en cuando.", "Ens veiem de tant en tant."],
      ["Habla despacio, por favor.", "Parla a poc a poc, si us plau."],
      ["Aprendo catalán poco a poco.", "Aprenc català a poc a poc."],
      ["De repente, se apagó la luz.", "De sobte, es va apagar {el|la} llum."],
      ["¿Me lo dices de verdad?", "M'ho dius de debò?"],
      ["Es barato y, además, es bueno.", "És barat i, {a més a més|a més}, és bo."],
      ["A continuación os explicamos la noticia.", "Tot seguit us expliquem la notícia."],
      ["Al menos lo hemos intentado.", "{Almenys|Com a mínim} ho hem intentat."],
      ["Se sabe la canción de memoria.", "Se sap la cançó de memòria."],
      ["Siempre trabaja a conciencia.", "Sempre treballa a consciència.", ["Treballa sempre a consciència."]],
    ],
  },
];

const practice = { A1, A2, B1 };

export default practice;
