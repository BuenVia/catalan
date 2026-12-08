// Practice sentences for the Pronouns guide, one list per level, each grouped by the guide's
// sections. A concept's `heading` is how its section's heading in the guide starts, ignoring
// emphasis, so the guide can show just that section while it's practised. A sentence is [spanish, pattern, alsoAccepted?]: `pattern` and `alsoAccepted` work as
// in the lessons (see src/utils/answers.js), so {a|b} marks interchangeable wording.
//
// The guide uses the 2017 spellings (soc, vens), so those are the model answers, but the older
// ones (sóc, véns) are accepted too. Where Spanish "su" is ambiguous the prompt says whose it is.

const A1 = [
  {
    concept: "Subject pronouns",
    heading: "1. Subject Pronouns",
    sentences: [
      // jo
      ["Yo soy de Barcelona.", "Jo {soc|sóc} de Barcelona."],
      ["Yo hablo catalán.", "Jo parlo català."],
      ["Yo vivo en Girona.", "Jo visc a Girona."],
      // tu
      ["Tú eres muy simpático.", "Tu ets molt simpàtic."],
      ["¿Tú trabajas aquí?", "Tu treballes aquí?", ["Treballes tu aquí?"]],
      ["Tú tienes un perro.", "Tu tens un gos."],
      // vostè
      ["¿Cómo está usted?", "Com està vostè?"],
      ["Usted habla muy bien.", "Vostè parla molt bé."],
      ["¿Usted es el profesor?", "Vostè és el professor?", ["És vostè el professor?"]],
      // ell
      ["Él es mi hermano.", "Ell és el meu germà."],
      ["Él trabaja en un banco.", "Ell treballa {en|a} un banc."],
      ["Él no come carne.", "Ell no menja carn."],
      // ella
      ["Ella habla francés.", "Ella parla francès."],
      ["Ella vive en Madrid.", "Ella viu a Madrid."],
      ["Él habla catalán, pero ella habla inglés.", "Ell parla català, però ella parla anglès."],
      // nosaltres
      ["Nosotros somos estudiantes.", "Nosaltres som estudiants."],
      ["Nosotros vivimos en Valencia.", "Nosaltres vivim a València."],
      ["Nosotras estamos cansadas.", "Nosaltres estem cansades."],
      // vosaltres
      ["Vosotros sois de Lleida.", "Vosaltres sou de Lleida."],
      ["¿Vosotras habláis catalán?", "Vosaltres parleu català?", ["Parleu català, vosaltres?"]],
      ["Vosotros trabajáis mucho.", "Vosaltres treballeu molt."],
      // vostès
      ["Ustedes son muy amables.", "Vostès són molt amables."],
      ["¿Ustedes quieren un café?", "Vostès volen un cafè?", ["Volen un cafè, vostès?"]],
      // ells
      ["Ellos son mis amigos.", "Ells són els meus amics."],
      ["Ellos viven en el centro.", "Ells viuen al centre."],
      // elles
      ["Ellas son de Tarragona.", "Elles són de Tarragona."],
      ["Ellas estudian medicina.", "Elles estudien medicina."],
    ],
  },
  {
    concept: "Stressed pronouns",
    heading: "2. Stressed Pronouns after Prepositions",
    sentences: [
      // mi
      ["Este regalo es para mí.", "Aquest regal és per a mi."],
      ["¿Vienes conmigo?", "{Vens|Véns} amb mi?"],
      ["Hablan de mí.", "Parlen de mi."],
      // tu
      ["Voy contigo.", "Vaig amb tu."],
      ["Esto es para ti.", "Això és per a tu."],
      ["Pienso en ti.", "Penso en tu."],
      // vostè
      ["Esta carta es para usted.", "Aquesta carta és per a vostè."],
      ["Quiero hablar con usted.", "Vull parlar amb vostè."],
      // ell
      ["Trabajo con él.", "Treballo amb ell."],
      ["El libro es de él.", "El llibre és d'ell."],
      // ella
      ["Ceno con ella.", "Sopo amb ella."],
      ["Las flores son para ella.", "Les flors són per a ella."],
      // si
      ["Siempre piensa en sí mismo.", "Sempre pensa en si mateix."],
      ["Ella habla de sí misma.", "Ella parla de si mateixa."],
      // nosaltres
      ["¿Vienes con nosotros?", "{Vens|Véns} amb nosaltres?"],
      ["La casa es para nosotros.", "La casa és per a nosaltres."],
      // vosaltres
      ["Vamos con vosotros.", "Anem amb vosaltres."],
      ["Este pastel es para vosotras.", "Aquest pastís és per a vosaltres."],
      // vostès
      ["Hablo con ustedes mañana.", "Parlo amb vostès demà."],
      ["Las entradas son para ustedes.", "Les entrades són per a vostès."],
      // ells
      ["Juego con ellos.", "Jugo amb ells."],
      ["Hablamos de ellos.", "Parlem d'ells."],
      // elles
      ["Salgo con ellas.", "Surto amb elles."],
      ["El regalo es para ellas.", "El regal és per a elles."],
    ],
  },
  {
    concept: "Possessives",
    heading: "3. Possessive Pronouns and Determiners",
    sentences: [
      // el meu
      ["Mi coche es rojo.", "El meu cotxe és vermell."],
      ["Mi casa es pequeña.", "La meva casa és petita."],
      ["Mis padres viven en Reus.", "Els meus pares viuen a Reus."],
      ["Mis llaves están aquí.", "Les meves claus {són|estan} aquí."],
      ["Mi madre es de Tarragona.", "La meva mare és de Tarragona.", ["Ma mare és de Tarragona."]],
      // el teu
      ["Tu hermano es muy alto.", "El teu germà és molt alt."],
      ["¿Dónde está tu maleta?", "On {és|està} la teva maleta?"],
      ["Tus amigos son simpáticos.", "Els teus amics són simpàtics."],
      ["Tus gafas son bonitas.", "Les teves ulleres són boniques."],
      // el seu (d'ell, d'ella)
      ["Su hijo (de ella) tiene seis años.", "El seu fill té sis anys."],
      ["Su hermana (de él) es médica.", "La seva germana és metgessa."],
      ["Sus libros (de él) están en la mesa.", "Els seus llibres {són|estan} {a|sobre} la taula."],
      ["Sus manos (de ella) están frías.", "Les seves mans estan fredes."],
      // el nostre
      ["Nuestro piso tiene tres habitaciones.", "El nostre pis té tres habitacions."],
      ["Nuestra ciudad es muy bonita.", "La nostra ciutat és molt bonica."],
      ["Nuestros hijos van a la escuela.", "Els nostres fills van a l'escola."],
      ["Nuestras vecinas son muy amables.", "Les nostres veïnes són molt amables."],
      // el vostre
      ["Vuestro perro es muy grande.", "El vostre gos és molt gran."],
      ["Vuestra profesora es de Vic.", "La vostra professora és de Vic."],
      ["Vuestros padres están en casa.", "Els vostres pares {són|estan} a casa."],
      ["Vuestras bicicletas son nuevas.", "Les vostres bicicletes són noves."],
      // el seu (d'ells, d'elles)
      ["Su casa (de ellos) es muy grande.", "La seva casa és molt gran."],
      ["Su coche (de ellos) es nuevo.", "El seu cotxe és nou."],
      ["Sus hijos (de ellas) estudian en Barcelona.", "Els seus fills estudien a Barcelona."],
      ["Sus maletas (de ellos) están en el coche.", "Les seves maletes {són|estan} al cotxe."],
      // as pronouns: el meu, el teu...
      ["Mi coche es rojo; el tuyo es azul.", "El meu cotxe és vermell; el teu és blau."],
      ["Estas llaves son las nuestras.", "Aquestes claus són les nostres."],
      ["Esta maleta es la mía.", "Aquesta maleta és {la |}meva."],
      ["¿Esta chaqueta es la tuya?", "Aquesta jaqueta és {la |}teva?"],
    ],
  },
  {
    concept: "Demonstratives",
    heading: "4. Demonstrative Pronouns",
    sentences: [
      // aquest
      ["Este jersey es muy caro.", "Aquest jersei és molt car."],
      ["Me gusta este libro.", "M'agrada aquest llibre."],
      // aquesta
      ["Esta casa es muy antigua.", "Aquesta casa és molt antiga."],
      ["Esta tarde voy al cine.", "Aquesta tarda vaig al {cinema|cine}."],
      // aquests
      ["Estos libros son míos.", "Aquests llibres són {meus|els meus}."],
      ["Estos chicos son mis primos.", "Aquests nois són els meus cosins."],
      // aquestes
      ["Estas flores son para ti.", "Aquestes flors són per a tu."],
      ["Estas manzanas están muy buenas.", "Aquestes pomes {són|estan} molt bones."],
      // aquell
      ["Aquel edificio es el ayuntamiento.", "Aquell edifici és l'ajuntament."],
      ["Me gusta este jersey, pero prefiero aquel.", "M'agrada aquest jersei, però prefereixo aquell."],
      ["¿Quién es ese hombre?", "Qui és aquell home?"],
      // aquella
      ["Aquella chica es mi hermana.", "Aquella noia és la meva germana."],
      ["¿Ves aquella montaña?", "Veus aquella muntanya?"],
      // aquells
      ["Aquellos árboles son muy altos.", "Aquells arbres són molt alts."],
      ["Esos niños juegan en el parque.", "Aquells nens juguen al parc."],
      // aquelles
      ["Aquellas casas son muy caras.", "Aquelles cases són molt cares."],
      ["¿Quiénes son esas mujeres?", "Qui són aquelles dones?"],
      // això
      ["¿Qué es esto?", "Què és això?"],
      ["Esto es muy difícil.", "Això és molt difícil."],
      // allò
      ["¿Qué es aquello?", "Què és allò?"],
      ["Aquello es una iglesia.", "Allò és una església."],
    ],
  },
];

const A2 = [
  {
    concept: "Weak pronoun forms",
    heading: "1. How Weak Pronouns Change Shape",
    sentences: [
      // reinforced: before a consonant
      ["Me ducho por la mañana.", "Em dutxo {al|pel} matí."],
      ["¿Cómo te llamas?", "Com et dius?"],
      // elided: before a vowel or h
      ["Me levanto a las siete.", "{M'aixeco|Em llevo} a les set."],
      ["¿A qué hora te levantas?", "A quina hora {t'aixeques|et lleves}?"],
      // full: after a consonant or -u
      ["Tengo que ducharme.", "{He|Haig} de dutxar-me.", ["M'{he|haig} de dutxar."]],
      ["Quiero levantarme temprano.", "Vull {aixecar|llevar}-me d'hora.", ["Em vull {aixecar|llevar} d'hora."]],
      ["¡Siéntate aquí!", "Asseu-te aquí!"],
      // reduced: after a vowel
      ["¡Dúchate ahora!", "Dutxa't ara!"],
      ["¡Levántate!", "{Aixeca't|Lleva't}!"],
      ["¡Lávate las manos!", "Renta't les mans!"],
    ],
  },
  {
    concept: "Reflexive pronouns",
    heading: "2. Reflexive Pronouns",
    sentences: [
      // em
      ["Me llamo Anna.", "Em dic Anna."],
      ["Me visto rápido.", "Em vesteixo {de pressa|ràpid}."],
      // et
      ["¿Te duchas por la noche?", "Et dutxes {a|per} la nit?"],
      ["Te peinas cada mañana.", "Et pentines cada matí."],
      // es
      ["Ella se afeita las piernas.", "Ella s'afaita les cames."],
      ["Él se llama Marc.", "{|Ell }es diu Marc."],
      ["Ellos se levantan tarde.", "{|Ells }{s'aixequen|es lleven} tard."],
      // ens
      ["Nos vemos mañana.", "Ens veiem demà."],
      ["Nos lavamos las manos.", "Ens rentem les mans."],
      // us
      ["¿A qué hora os levantáis?", "A quina hora {us aixequeu|us lleveu}?"],
      ["Tenéis que lavaros las manos.", "Heu de rentar-vos les mans.", ["Us heu de rentar les mans."]],
      ["¡Sentaos aquí!", "Asseieu-vos aquí!"],
    ],
  },
  {
    concept: "Direct object pronouns",
    heading: "3. Direct Object Pronouns",
    sentences: [
      // el, l", -lo, "l
      ["¿Conoces a mi hermano? Sí, lo conozco.", "Coneixes el meu germà? Sí, el conec."],
      ["¿Abres el libro? Sí, lo abro.", "Obres el llibre? Sí, l'obro."],
      ["¿Quieres el libro? Sí, quiero leerlo.", "Vols el llibre? Sí, vull llegir-lo.", ["Vols el llibre? Sí, el vull llegir."]],
      ["¡Cómpralo! (el libro)", "Compra'l!"],
      // la, l"
      ["¿Tienes la llave? Sí, la tengo.", "Tens la clau? Sí, la tinc."],
      ["¿Quieres ver la película? Sí, quiero verla.", "Vols veure la pel·lícula? Sí, vull veure-la.", ["Vols veure la pel·lícula? Sí, la vull veure."]],
      ["¿Utilizas la impresora? Sí, la utilizo.", "Utilitzes la impressora? Sí, la utilitzo."],
      ["¿Abres la ventana? Sí, la abro.", "Obres la finestra? Sí, l'obro."],
      // els, "ls
      ["¿Tienes los billetes? Sí, los tengo.", "Tens els bitllets? Sí, els tinc."],
      ["¡Cómpralos! (los libros)", "Compra'ls!"],
      // les
      ["¿Tienes las llaves? Sí, las tengo.", "Tens les claus? Sí, les tinc."],
      ["¿Quieres ver las fotos? Sí, quiero verlas.", "Vols veure les fotos? Sí, vull veure-les.", ["Vols veure les fotos? Sí, les vull veure."]],
      // em, et, ens, us
      ["Mi madre me llama cada día.", "La meva mare em {truca|telefona} cada dia."],
      ["Te quiero.", "T'estimo."],
      ["Él nos invita a cenar.", "Ell ens convida a sopar."],
      ["Os espero en la estación.", "Us espero a l'estació."],
    ],
  },
  {
    concept: "Indirect object pronouns",
    heading: "4. Indirect Object Pronouns",
    sentences: [
      // li
      ["Le doy el libro a María.", "Li dono el llibre a la Maria."],
      ["Le escribo una carta.", "Li escric una carta."],
      ["¿Le dices la verdad?", "Li dius la veritat?"],
      ["Tengo que decirle algo.", "{He|Haig} de dir-li {una|alguna} cosa.", ["Li {he|haig} de dir {una|alguna} cosa."]],
      // els, -los
      ["Les escribo un correo a mis padres.", "Els escric un correu als meus pares."],
      ["Les doy agua a los niños.", "Els dono aigua als nens."],
      ["Quiero preguntarles algo.", "Vull preguntar-los {una|alguna} cosa.", ["Els vull preguntar {una|alguna} cosa."]],
      // em, et, ens, us
      ["¿Me das tu número?", "Em dones el teu número?"],
      ["Te compro un helado.", "Et compro un gelat."],
      ["Nos explica la lección.", "Ens explica la lliçó."],
      ["Os traigo un regalo.", "Us porto un regal."],
      ["¡Dame el pan!", "{Dona'm|Dóna'm} el pa!"],
    ],
  },
  {
    concept: "Interrogatives and relatives",
    heading: "5. Basic Interrogative & Relative Pronouns",
    sentences: [
      // qui
      ["¿Quién viene a la fiesta?", "Qui ve a la festa?"],
      ["¿Con quién hablas?", "Amb qui parles?"],
      ["La chica con quien hablo es mi prima.", "La noia amb qui parlo és la meva cosina."],
      // què
      ["¿Qué haces?", "Què fas?"],
      ["¿De qué habláis?", "De què parleu?"],
      ["¿Qué quieres comer?", "Què vols menjar?"],
      // que
      ["El libro que leo es muy bueno.", "El llibre que llegeixo és molt bo."],
      ["La chica que vive aquí es médica.", "La noia que viu aquí és metgessa."],
      ["Creo que tienes razón.", "Crec que tens raó."],
      // quin, quina, quins, quines
      ["¿Qué hora es?", "Quina hora és?"],
      ["¿Cuál quieres? (el libro)", "Quin vols?"],
      ["¿Qué libros lees?", "Quins llibres llegeixes?"],
      ["¿Qué flores te gustan?", "Quines flors t'agraden?"],
      ["¿En qué piso vives?", "{En|A} quin pis vius?"],
    ],
  },
];

const B1 = [
  {
    concept: "The pronoun ho",
    heading: "1. The Neutral Pronoun ho",
    sentences: [
      ["¿Sabes que mañana lloverá? Sí, lo sé.", "Saps que demà plourà? Sí, ho sé."],
      ["No lo entiendo.", "No ho entenc."],
      ["¿Quién ha hecho esto? Lo he hecho yo.", "Qui ha fet això? Ho he fet jo."],
      ["¿Estás cansado? Sí, lo estoy.", "Estàs cansat? Sí, ho estic."],
      ["¿Tu hermana es médica? Sí, lo es.", "La teva germana és metgessa? Sí, ho és."],
      ["¿Parece fácil? Sí, lo parece.", "Sembla fàcil? Sí, ho sembla."],
      ["¡Dímelo!", "Digues-m'ho!"],
    ],
  },
  {
    concept: "The pronoun en",
    heading: "2. The Pronoun en",
    sentences: [
      // partitive
      ["¿Tienes hermanos? Sí, tengo dos.", "Tens germans? Sí, en tinc dos."],
      ["¿Quieres café? No, no quiero.", "Vols cafè? No, no en vull."],
      ["¿Cuántas manzanas hay? Hay tres.", "Quantes pomes hi ha? N'hi ha tres."],
      ["¿Compras pan? Sí, compro un poco.", "Compres pa? Sí, en compro {una mica|un poc}."],
      ["¿Tienes muchos amigos? Sí, tengo muchos.", "Tens molts amics? Sí, en tinc molts."],
      // de + place or topic
      ["¿Vienes de Girona? Sí, vengo de allí ahora mismo.", "{Vens|Véns} de Girona? Sí, en vinc ara mateix."],
      ["¿Te acuerdas de aquel día? Sí, me acuerdo.", "Et recordes d'aquell dia? Sí, me'n recordo.", ["Te'n recordes, d'aquell dia? Sí, me'n recordo."]],
      ["¿Hablamos del viaje? Sí, hablamos de ello mañana.", "Parlem del viatge? Sí, en parlem demà."],
      ["¿Salís del cine ahora? Sí, salimos ahora.", "Sortiu del {cinema|cine} ara? Sí, en sortim ara."],
    ],
  },
  {
    concept: "The pronoun hi",
    heading: "3. The Pronoun hi",
    sentences: [
      // places
      ["¿Vas a la playa? Sí, voy cada día.", "Vas a la platja? Sí, hi vaig cada dia."],
      ["¿El libro está en la mesa? Sí, está.", "El llibre {és|està} {a|sobre} la taula? Sí, hi {és|està}."],
      ["¿Vives en Barcelona? Sí, vivo allí.", "Vius a Barcelona? Sí, hi visc."],
      ["¿Hay leche en la nevera? Sí, hay.", "Hi ha llet a la nevera? Sí, n'hi ha."],
      // verbs with a, en, amb
      ["¿Piensas en las vacaciones? Sí, pienso en ellas a menudo.", "Penses en les vacances? Sí, hi penso sovint."],
      ["¿Juegas al tenis? Sí, juego los sábados.", "Jugues {a|al} tennis? Sí, hi jugo els dissabtes."],
      // seeing and hearing
      ["No veo bien sin gafas.", "No hi veig bé sense ulleres."],
      ["Con este ruido no oigo bien.", "Amb aquest soroll no hi sento bé."],
    ],
  },
  {
    concept: "Combining weak pronouns",
    heading: "4. Combining Weak Pronouns",
    sentences: [
      // l'hi, la hi, els hi, les hi
      ["¿Le das el libro a Marta? Sí, se lo doy.", "Dones el llibre a la Marta? Sí, l'hi dono."],
      ["¿Le dejas el coche a tu hermano? Sí, se lo dejo.", "Deixes el cotxe al teu germà? Sí, l'hi deixo."],
      ["¿Le das la llave a Pere? Sí, se la doy.", "Dones la clau al Pere? Sí, la hi dono."],
      ["¿Le enseñas la casa a tu madre? Sí, se la enseño.", "Ensenyes la casa a la teva mare? Sí, la hi ensenyo."],
      ["¿Le das los libros a Marta? Sí, se los doy.", "Dones els llibres a la Marta? Sí, els hi dono."],
      ["¿Les compras los regalos a los niños? Sí, se los compro.", "Compres els regals als nens? Sí, els hi compro."],
      ["¿Le das las llaves a Pere? Sí, se las doy.", "Dones les claus al Pere? Sí, les hi dono."],
      ["¿Les mandas las fotos a tus padres? Sí, se las mando.", "Envies les fotos als teus pares? Sí, les hi envio."],
      // first and second person
      ["¿Me compras el periódico? Sí, te lo compro.", "Em compres el diari? Sí, te'l compro."],
      ["¿Me das los billetes? Sí, te los doy.", "Em dones els bitllets? Sí, te'ls dono."],
      ["¿Me dejas tu bicicleta? Sí, te la dejo.", "Em deixes la teva bicicleta? Sí, te la deixo."],
      ["¿Nos explicas la verdad? Sí, os la explico.", "Ens expliques la veritat? Sí, us l'explico."],
      ["Os lo envío hoy. (el paquete)", "Us l'envio avui."],
      ["Nos las traen mañana. (las sillas)", "Ens les porten demà."],
      ["¿Me lo puedes repetir?", "M'ho pots repetir?", ["Pots repetir-m'ho?"]],
      ["Te lo digo mañana. (eso)", "T'ho dic demà."],
      ["¡Explícamelo! (eso)", "Explica-m'ho!"],
      ["¿Quieres pan? Te doy un poco.", "Vols pa? Te'n dono {una mica|un poc}."],
      ["Tráeme dos. (manzanas)", "Porta-me'n dues."],
    ],
  },
  {
    concept: "Relative pronouns",
    heading: "5. Advanced Relative Pronouns",
    sentences: [
      // el qual, la qual, els quals, les quals
      ["La empresa para la que trabajo es internacional.", "L'empresa {per a|per} la qual treballo és internacional."],
      ["El amigo con el que viajo es de Vic.", "L'amic amb {el qual|qui} viatjo és de Vic."],
      ["Las amigas con las que salgo son muy divertidas.", "Les amigues amb {les quals|qui} surto són molt divertides."],
      ["El parque delante del cual vivo es enorme.", "El parc davant del qual visc és enorme."],
      // el que, la que, els que, les que
      ["Los que quieran venir, que levanten la mano.", "Els que vulguin venir, que aixequin la mà."],
      ["La que lleva gafas es mi hermana.", "La que porta ulleres és la meva germana."],
      ["¿Qué libro quieres? El que está en la mesa.", "Quin llibre vols? El que {és|està} {a|sobre} la taula."],
      // el que: a whole idea
      ["Llegó tarde, lo que me molestó mucho.", "Va arribar tard, {el que|cosa que|la qual cosa} em va molestar molt."],
      ["No entiendo lo que dices.", "No entenc {el que|allò que} dius."],
      // on
      ["El bar donde cenamos ayer es muy acogedor.", "El bar on vam sopar ahir és molt acollidor."],
      ["Esta es la casa donde vivo.", "Aquesta és la casa on visc."],
      ["El pueblo donde nací es pequeño.", "El poble on vaig néixer és petit."],
    ],
  },
];

const practice = { A1, A2, B1 };

export default practice;
