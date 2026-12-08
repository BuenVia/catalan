// Practice sentences for the Verbs guide. Same shape as pronouns.js: one list per level, grouped
// by the guide's sections, each sentence [spanish, pattern, alsoAccepted?].
//
// The subject pronoun is optional wherever Spanish leaves it out. The past-tense auxiliaries'
// longer forms (vares, vàrem, vàreu, varen) are accepted alongside vas, vam, vau, van.

const A1 = [
  {
    concept: "The three conjugations",
    heading: "1. The Three Conjugations",
    sentences: [
      ["Me gusta cantar.", "M'agrada cantar."],
      ["Quiero trabajar aquí.", "Vull treballar aquí."],
      ["No quiero perder el tren.", "No vull perdre el tren."],
      ["Quiero beber agua.", "Vull beure aigua."],
      ["Necesito dormir.", "Necessito dormir."],
      ["Me gusta leer.", "M'agrada llegir."],
    ],
  },
  {
    concept: "Present tense",
    heading: "2. Present Indicative",
    sentences: [
      // parlar
      ["Hablo catalán.", "{|Jo }parlo català."],
      ["¿Hablas inglés?", "{|Tu }parles anglès?"],
      ["Ella habla muy bien.", "Ella parla molt bé."],
      ["Hablamos mañana.", "Parlem demà."],
      ["¿Habláis francés?", "{|Vosaltres }parleu francès?"],
      ["Ellos hablan mucho.", "Ells parlen molt."],
      // perdre
      ["Siempre pierdo las llaves.", "Sempre perdo les claus."],
      ["Pierdes el tiempo.", "Perds el temps."],
      ["El equipo pierde.", "L'equip perd."],
      ["Perdemos el autobús.", "Perdem l'autobús."],
      // dormir
      ["Duermo ocho horas.", "Dormo vuit hores."],
      ["¿Duermes bien?", "Dorms bé?"],
      ["El bebé duerme.", "El nadó dorm."],
      ["Dormimos poco.", "Dormim poc."],
      ["Ellos duermen en el hotel.", "Ells dormen a l'hotel."],
      // llegir
      ["Leo un libro.", "Llegeixo un llibre."],
      ["¿Lees el periódico?", "Llegeixes el diari?"],
      ["Ella lee mucho.", "Ella llegeix molt."],
      ["Leemos en clase.", "Llegim a classe."],
      ["¿Qué leéis?", "Què llegiu?"],
      ["Los niños leen cuentos.", "Els nens llegeixen contes."],
      // spelling changes
      ["¿Tocas la guitarra?", "Toques la guitarra?"],
      ["Tocamos el piano.", "Toquem el piano."],
      ["¿Pagas tú?", "Pagues tu?"],
      ["Pagamos la cuenta.", "Paguem el compte."],
      ["¿A qué hora empiezas?", "A quina hora comences?"],
      ["Empezamos a las nueve.", "Comencem a les nou."],
      ["¿Viajas mucho?", "Viatges molt?"],
      ["Viajamos en verano.", "Viatgem a l'estiu."],
    ],
  },
  {
    concept: "Essential irregular verbs",
    heading: "3. Essential Irregular Verbs in the Present",
    sentences: [
      // ser
      ["Soy de Valencia.", "{|Jo }{soc|sóc} de València."],
      ["¿Eres estudiante?", "Ets estudiant?"],
      ["Somos amigos.", "Som amics."],
      ["Ellos son altos.", "Ells són alts."],
      // estar
      ["Estoy bien.", "Estic bé."],
      ["¿Cómo estás?", "Com estàs?"],
      ["Estamos cansados.", "Estem cansats."],
      ["¿Dónde estáis?", "On {sou|esteu}?"],
      // tenir
      ["Tengo dos hermanos.", "Tinc dos germans."],
      ["¿Tienes hambre?", "Tens gana?"],
      ["Ella tiene un gato.", "Ella té un gat."],
      ["Tenemos tiempo.", "Tenim temps."],
      ["Ellos tienen razón.", "Ells tenen raó."],
      // anar
      ["Voy al trabajo.", "Vaig a la feina."],
      ["¿Adónde vas?", "On vas?"],
      ["Vamos a la playa.", "Anem a la platja."],
      ["¿Vais al cine?", "Aneu al {cinema|cine}?"],
      ["Ellos van en tren.", "Ells van en tren."],
      // fer
      ["Hago los deberes.", "Faig els deures."],
      ["¿Qué haces?", "Què fas?"],
      ["Hace calor.", "Fa calor."],
      ["Hacemos la cena.", "Fem el sopar."],
      ["¿Qué hacéis esta noche?", "Què feu aquesta nit?"],
      ["Ellos hacen deporte.", "Ells fan esport."],
    ],
  },
  {
    concept: "Ser and estar",
    heading: "4. Ser vs. Estar",
    sentences: [
      // ser
      ["Soy catalán.", "{|Jo }{soc|sóc} català."],
      ["Mi hermano es médico.", "El meu germà és metge."],
      ["La fiesta es en mi casa.", "La festa és a casa meva.", ["La festa és a la meva casa."]],
      ["El concierto es a las ocho.", "El concert és a les vuit."],
      ["Es lunes.", "És dilluns."],
      // estar
      ["Estoy cansado.", "Estic cansat."],
      ["Estamos contentos.", "Estem contents."],
      ["Hoy estoy enfermo.", "Avui estic malalt."],
      ["El libro está sobre la mesa.", "El llibre {està|és} {sobre|a} la taula."],
    ],
  },
  {
    concept: "Reflexive verbs",
    heading: "5. Reflexive Verbs",
    sentences: [
      ["Me levanto a las siete.", "{Em llevo|M'aixeco} a les set."],
      ["¿Cuándo te levantas?", "Quan {et lleves|t'aixeques}?"],
      ["Él se levanta tarde.", "{|Ell }{es lleva|s'aixeca} tard."],
      ["Nos levantamos pronto.", "{Ens llevem|Ens aixequem} {aviat|d'hora}."],
      ["¿Os levantáis temprano?", "{Us lleveu|Us aixequeu} {d'hora|aviat}?"],
      ["Ellos se llaman Pau y Jan.", "{|Ells }es diuen Pau i Jan."],
      ["Me llamo Laura.", "Em dic Laura."],
    ],
  },
];

const A2 = [
  {
    concept: "The periphrastic past",
    heading: "1. The Periphrastic Preterite",
    sentences: [
      ["Ayer fui al cine.", "Ahir vaig anar al {cinema|cine}."],
      ["Ayer trabajé mucho.", "Ahir vaig treballar molt."],
      ["Comí paella.", "Vaig menjar paella."],
      ["¿Hablaste con él?", "{Vas|Vares} parlar amb ell?"],
      ["Ella llegó tarde.", "Ella va arribar tard."],
      ["La semana pasada compramos un coche.", "La setmana passada {vam|vàrem} comprar un cotxe."],
      ["El año pasado vivimos en Londres.", "L'any passat {vam|vàrem} viure a Londres."],
      ["¿Qué hicisteis el sábado?", "Què {vau|vàreu} fer {|el }dissabte?"],
      ["Ellos cenaron en un restaurante.", "Ells {van|varen} sopar {en|a} un restaurant."],
    ],
  },
  {
    concept: "The present perfect",
    heading: "2. The Present Perfect",
    sentences: [
      ["Hoy he trabajado mucho.", "Avui he treballat molt."],
      ["Hoy he dormido bien.", "Avui he dormit bé."],
      ["Esta semana hemos estudiado mucho.", "Aquesta setmana hem estudiat molt."],
      ["¿Has comido?", "Has {dinat|menjat}?"],
      ["¿Has bebido agua?", "Has begut aigua?"],
      ["Este año he perdido las llaves dos veces.", "{Enguany|Aquest any} he perdut les claus dues vegades."],
      ["¿Habéis estado alguna vez en Girona?", "Heu estat {mai|alguna vegada} a Girona?"],
      ["Nunca he visto el mar.", "No he vist mai el mar.", ["Mai {no |}he vist el mar."]],
      // irregular participles
      ["¿Qué has hecho hoy?", "Què has fet avui?"],
      ["Me ha dicho la verdad.", "M'ha dit la veritat."],
      ["Han escrito una carta.", "Han escrit una carta."],
      ["¿Quién ha abierto la ventana?", "Qui ha obert la finestra?"],
      ["Hemos tomado un taxi.", "Hem {pres|agafat} un taxi."],
    ],
  },
  {
    concept: "The imperfect",
    heading: "3. The Imperfect",
    sentences: [
      ["Antes hablaba poco catalán.", "Abans parlava poc català."],
      ["Mis padres trabajaban mucho.", "Els meus pares treballaven molt."],
      ["Siempre perdíamos el autobús.", "Sempre perdíem l'autobús."],
      ["Cuando eras pequeño, dormías mucho.", "Quan eres petit, dormies molt."],
      ["Teníamos un perro.", "Teníem un gos."],
      // irregulars
      ["Cuando era pequeño, vivía en Lleida.", "Quan era petit, vivia a Lleida."],
      ["Éramos muy amigos.", "Érem molt amics."],
      ["¿Dónde estabais?", "On {éreu|estàveu}?"],
      ["Eran las cinco.", "Eren les cinc."],
      ["Desde mi casa veía el mar.", "Des de casa meva veia el mar."],
      ["Mi abuelo siempre decía la verdad.", "El meu avi sempre deia la veritat."],
    ],
  },
  {
    concept: "The future",
    heading: "4. The Simple Future",
    sentences: [
      ["Mañana hablaré con ella.", "Demà parlaré amb ella."],
      ["¿Perderás el tren?", "Perdràs el tren?"],
      ["Mañana lloverá.", "Demà plourà."],
      // irregular stems
      ["Iré a Barcelona.", "Aniré a Barcelona."],
      ["Haré la cena.", "Faré el sopar."],
      ["Tendremos tiempo.", "Tindrem temps."],
      ["¿Vendréis a la fiesta?", "Vindreu a la festa?"],
      ["Podré ayudarte.", "Podré ajudar-te.", ["Et podré ajudar."]],
      ["Querrán venir.", "Voldran venir."],
      ["Lo sabrás mañana.", "Ho sabràs demà."],
      ["Habrá mucha gente.", "Hi haurà molta gent."],
    ],
  },
  {
    concept: "The imperative",
    heading: "5. The Affirmative Imperative",
    sentences: [
      // tu
      ["¡Habla más alto!", "Parla més {fort|alt}!"],
      ["¡Duerme!", "Dorm!"],
      ["¡Abre la puerta!", "Obre la porta!"],
      ["¡Ve a casa!", "{Ves|Vés} a casa!"],
      ["¡Haz los deberes!", "Fes els deures!"],
      ["¡Dime la verdad!", "Digues-me la veritat!"],
      ["¡Sé bueno!", "Sigues bo!"],
      ["¡Ten paciencia!", "Tingues paciència!"],
      ["¡Ven aquí!", "Vine aquí!"],
      // vosaltres
      ["¡Hablad más despacio!", "Parleu més {a poc a poc|lentament}!"],
      ["¡Dormid!", "Dormiu!"],
      ["¡Id a la escuela!", "Aneu a l'escola!"],
      ["¡Haced silencio!", "Feu silenci!"],
      ["¡Decidme la verdad!", "Digueu-me la veritat!"],
      ["¡Venid a cenar!", "Veniu a sopar!"],
      // negative
      ["¡No hables!", "No parlis!"],
    ],
  },
];

const B1 = [
  {
    concept: "The conditional",
    heading: "1. The Conditional",
    sentences: [
      ["Hablaría con él.", "Parlaria amb ell."],
      ["Me gustaría ir al cine.", "M'agradaria anar al {cinema|cine}."],
      ["¿Podrías ayudarme?", "Podries ajudar-me?", ["Em podries ajudar?"]],
      ["Querría un café, por favor.", "Voldria un cafè, si us plau."],
      ["Tendría que estudiar más.", "Hauria d'estudiar més."],
      ["Deberías descansar.", "Hauries de descansar."],
      ["Yo no lo haría.", "Jo no ho faria."],
      ["¿Qué harías tú?", "Què faries tu?"],
      ["Iríamos a la playa.", "Aniríem a la platja."],
      ["Vendrían más tarde.", "Vindrien més tard."],
    ],
  },
  {
    concept: "The present subjunctive",
    heading: "2. The Present Subjunctive",
    sentences: [
      ["Quiero que vengas a la fiesta.", "Vull que vinguis a la festa."],
      ["Cuando tenga dinero, compraré un piso.", "Quan tingui diners, compraré un pis."],
      ["Espero que estés bien.", "Espero que estiguis bé."],
      ["Es necesario que hables con ella.", "Cal que parlis amb ella."],
      ["Dudo que sea verdad.", "Dubto que sigui veritat."],
      ["Quiero que leas este libro.", "Vull que llegeixis aquest llibre."],
      ["Espero que podamos venir.", "Espero que puguem venir."],
      ["No creo que quieran venir.", "No crec que vulguin venir."],
      ["Cuando vayas a Girona, llámame.", "Quan vagis a Girona, truca'm."],
      ["Es posible que lo sepa.", "És possible que ho sàpiga."],
      ["Quiero que durmáis bien.", "Vull que dormiu bé."],
      ["Espero que tengáis suerte.", "Espero que tingueu sort."],
      // negative commands
      ["¡No hagas eso!", "No facis això!"],
      ["¡No pierdas el tren!", "No perdis el tren!"],
      ["¡No hables tan alto!", "No parlis tan {fort|alt}!"],
      ["¡No vayáis solos!", "No aneu sols!"],
    ],
  },
  {
    concept: "The imperfect subjunctive",
    heading: "3. The Imperfect Subjunctive",
    sentences: [
      ["Si fuera rico, no trabajaría.", "Si fos ric, no treballaria."],
      ["Si tuviera tiempo, viajaría más.", "Si tingués temps, viatjaria més."],
      ["Si tuviera tiempo, leería más.", "Si tingués temps, llegiria més."],
      ["Si hablaras catalán, lo entenderías.", "Si parlessis català, ho entendries."],
      ["Si hiciera sol, iríamos a la playa.", "Si fes sol, aniríem a la platja."],
      ["Quería que vinieras.", "Volia que vinguessis."],
      ["Si fuéramos más jóvenes, viajaríamos más.", "Si fóssim més joves, viatjaríem més."],
      ["Si tuvierais coche, podríais venir.", "Si tinguéssiu cotxe, podríeu venir."],
      ["Me pidió que hablara más despacio.", "Em va demanar que parlés més {a poc a poc|lentament}."],
    ],
  },
  {
    concept: "Verbal periphrases",
    heading: "4. Essential Verbal Periphrases",
    sentences: [
      // haver de, caldre
      ["Tienes que estudiar más.", "Has d'estudiar més."],
      ["Tengo que trabajar mañana.", "{He|Haig} de treballar demà."],
      ["Hay que llevar paraguas.", "Cal portar paraigua."],
      ["Es necesario que vengas.", "Cal que vinguis."],
      // acabar de, tornar a
      ["Acabo de llegar.", "Acabo d'arribar."],
      ["Acabamos de comer.", "Acabem de {dinar|menjar}."],
      ["Vuelve a llover.", "Torna a ploure."],
      ["Vuelvo a empezar.", "Torno a començar."],
      // estar + gerund
      ["Estoy leyendo un libro.", "Estic llegint un llibre."],
      ["Estamos comiendo.", "Estem {dinant|menjant}."],
      ["¿Qué estás haciendo?", "Què estàs fent?"],
      // deixar de, posar-se a
      ["Ha dejado de fumar.", "Ha deixat de fumar."],
      ["Dejad de hablar.", "Deixeu de parlar."],
      ["Se puso a llorar.", "Es va posar a plorar."],
      ["Nos pusimos a reír.", "Ens vam posar a riure."],
    ],
  },
  {
    concept: "Past participle agreement",
    heading: "5. Agreement of the Past Participle",
    sentences: [
      ["¿Has visto a María? Sí, la he visto.", "Has vist la Maria? Sí, l'he vista."],
      ["¿Has escrito la carta? Sí, la he escrito.", "Has escrit la carta? Sí, l'he escrita."],
      ["¿Has visto la película? Sí, la he visto dos veces.", "Has vist la pel·lícula? Sí, l'he vista dues vegades."],
      ["¿Has leído el libro? Sí, lo he leído.", "Has llegit el llibre? Sí, l'he llegit."],
      ["¿Has comprado las manzanas? Sí, las he comprado.", "Has comprat les pomes? Sí, les he comprades."],
      ["¿Habéis visto las fotos? Sí, las hemos visto.", "Heu vist les fotos? Sí, les hem vistes."],
      ["¿Has abierto las ventanas? Sí, las he abierto.", "Has obert les finestres? Sí, les he obertes."],
      ["¿Has cogido las llaves? Sí, las he cogido.", "Has agafat les claus? Sí, les he agafades."],
      ["¿Has hecho los deberes? Sí, los he hecho.", "Has fet els deures? Sí, els he {fets|fet}."],
      ["¿Tienes libros? Sí, he leído muchos.", "Tens llibres? Sí, n'he {llegits|llegit} molts."],
    ],
  },
];

const practice = { A1, A2, B1 };

export default practice;
