// Practice sentences for the Nouns and articles guide. Same shape as pronouns.js: one list per
// level, grouped by the guide's sections, each sentence [spanish, pattern, alsoAccepted?].

const A1 = [
  {
    concept: "Gender of nouns",
    heading: "1. Gender of Nouns",
    sentences: [
      // masculine: consonant, -o, -e, -u
      ["El gato es negro.", "El gat és negre."],
      ["El libro está en la mesa.", "El llibre {és|està} {a|sobre} la taula."],
      ["El hierro es un metal.", "El ferro és un metall."],
      // feminine: -a
      ["La gata duerme en el sofá.", "La gata dorm al sofà."],
      ["La casa es muy grande.", "La casa és molt gran."],
      ["La mesa es de madera.", "La taula és de fusta."],
      // exceptions
      ["El día es muy largo.", "El dia és molt llarg."],
      ["Tengo un problema.", "Tinc un problema."],
      ["¿Dónde está el mapa?", "On {és|està} el mapa?"],
      ["Me duele la mano.", "Em fa mal la mà."],
      ["La noche es fría.", "La nit és freda."],
      ["La foto es muy bonita.", "La foto és molt bonica."],
      ["Su moto (de él) es nueva.", "La seva moto és nova."],
    ],
  },
  {
    concept: "Plurals",
    heading: "2. Number: Forming Plurals",
    sentences: [
      // add -s
      ["Tengo dos gatos.", "Tinc dos gats."],
      ["Los libros son nuevos.", "Els llibres són nous."],
      ["Hay tres coches en la calle.", "Hi ha tres cotxes al carrer."],
      ["Las noches son frías.", "Les nits són fredes."],
      // -a to -es
      ["Las casas son blancas.", "Les cases són blanques."],
      ["Las mesas están en la cocina.", "Les taules {són|estan} a la cuina."],
      ["Los días son largos en verano.", "Els dies són llargs a l'estiu."],
      ["Los problemas son difíciles.", "Els problemes són difícils."],
      ["Me gustan los mapas.", "M'agraden els mapes."],
    ],
  },
  {
    concept: "Indefinite articles",
    heading: "3. Indefinite Articles",
    sentences: [
      // un
      ["Tengo un coche.", "Tinc un cotxe."],
      ["Quiero un café.", "Vull un cafè."],
      ["Hay un perro en el jardín.", "Hi ha un gos al jardí."],
      // una
      ["Necesito una silla.", "Necessito una cadira."],
      ["Vivo en una casa pequeña.", "Visc {en|a} una casa petita."],
      ["Tengo una pregunta.", "Tinc una pregunta."],
      // uns
      ["Compro unos libros.", "Compro uns llibres."],
      ["Hay unos niños en el parque.", "Hi ha uns nens al parc."],
      ["Tengo unos amigos en Girona.", "Tinc uns amics a Girona."],
      // unes
      ["Hay unas sillas en la terraza.", "Hi ha unes cadires a la terrassa."],
      ["Compro unas manzanas.", "Compro unes pomes."],
      ["Tengo unas preguntas.", "Tinc unes preguntes."],
    ],
  },
  {
    concept: "Definite articles",
    heading: "4. Definite Articles",
    sentences: [
      // el
      ["El niño juega.", "El nen juga."],
      ["El coche es rojo.", "El cotxe és vermell."],
      // la
      ["La niña lee.", "La nena llegeix."],
      ["La puerta está abierta.", "La porta està oberta."],
      // els
      ["Los niños están en la escuela.", "Els nens {són|estan} a l'escola."],
      ["Los perros duermen.", "Els gossos dormen."],
      // les
      ["Las niñas cantan.", "Les nenes canten."],
      ["Las llaves están aquí.", "Les claus {són|estan} aquí."],
    ],
  },
  {
    concept: "The apostrophe rule",
    heading: "The Apostrophe Rule",
    sentences: [
      // l' before a vowel or h
      ["El hombre es alto.", "L'home és alt."],
      ["El árbol es muy alto.", "L'arbre és molt alt."],
      ["El hotel está en el centro.", "L'hotel {és|està} al centre."],
      ["La escuela está cerca.", "L'escola {és|està} a prop."],
      ["El agua está fría.", "L'aigua està freda."],
      ["La isla es muy bonita.", "L'illa és molt bonica."],
      // la before an unstressed i or u
      ["La historia es interesante.", "La història és interessant."],
      ["La unidad tres es fácil.", "La unitat tres és fàcil."],
      ["La universidad es muy grande.", "La universitat és molt gran."],
      ["La idea es buena.", "La idea és bona."],
    ],
  },
];

const A2 = [
  {
    concept: "Contractions",
    heading: "1. Preposition + Article Contractions",
    sentences: [
      // al, als
      ["Voy al mercado.", "Vaig al mercat."],
      ["Vamos al cine.", "Anem al {cinema|cine}."],
      ["Doy el libro al niño.", "Dono el llibre al nen."],
      ["Escribo a los abuelos.", "Escric als avis."],
      ["Hablo a los alumnos.", "Parlo als alumnes."],
      // del, dels
      ["Es el coche del profesor.", "És el cotxe del professor."],
      ["Vengo del mercado.", "Vinc del mercat."],
      ["Es el libro de los profesores.", "És el llibre dels professors."],
      ["La casa de los vecinos es grande.", "La casa dels veïns és gran."],
      // pel, pels
      ["Paseamos por el parque.", "Passegem pel parc."],
      ["Gracias por el regalo.", "Gràcies pel regal."],
      ["Caminamos por los campos.", "Caminem pels camps."],
      ["Pasamos por los pueblos.", "Passem pels pobles."],
      // no contraction with la, les
      ["Voy a la playa.", "Vaig a la platja."],
      ["Vengo de la playa.", "Vinc de la platja."],
      ["Paseamos por la ciudad.", "Passegem per la ciutat."],
      // the apostrophe wins
      ["Voy al hospital.", "Vaig a l'hospital."],
      ["Es el sombrero del hombre.", "És el barret de l'home."],
      ["Vamos al aeropuerto.", "Anem a l'aeroport."],
      ["Pasamos por el hospital.", "Passem per l'hospital."],
    ],
  },
  {
    concept: "Spelling changes in plurals",
    heading: "2. Spelling Changes in Plurals and Feminines",
    sentences: [
      // -ca to -ques
      ["Las vacas comen hierba.", "Les vaques mengen herba."],
      ["Las barcas están en el puerto.", "Les barques {són|estan} al port."],
      ["Las bibliotecas están cerradas.", "Les biblioteques estan tancades."],
      // -ga to -gues
      ["Mis amigas viven en Girona.", "Les meves amigues viuen a Girona."],
      ["Las mangas son largas.", "Les mànigues són llargues."],
      // -gua to -gües
      ["Las aguas del río están frías.", "Les aigües del riu estan fredes."],
      // -ça to -ces
      ["Las plazas de la ciudad son bonitas.", "Les places de la ciutat són boniques."],
      // -ja to -ges
      ["Las playas están llenas.", "Les platges estan plenes."],
      ["Compro unas naranjas.", "Compro unes taronges."],
    ],
  },
  {
    concept: "More plural rules",
    heading: "3. Additional Plural Rules",
    sentences: [
      // stressed vowel: -ns
      ["Compro dos panes.", "Compro dos pans."],
      ["Los caminos son estrechos.", "Els camins són estrets."],
      ["Los pantalones son azules.", "Els pantalons són blaus."],
      ["Los jardines son bonitos.", "Els jardins són bonics."],
      // -s, -ç, -x, -ix, -tx: -os
      ["Tengo dos perros.", "Tinc dos gossos."],
      ["Me duelen los brazos.", "Em fan mal els braços."],
      ["Hay muchos peces en el río.", "Hi ha molts peixos al riu."],
      ["Los despachos están arriba.", "Els despatxos {són|estan} a dalt."],
      ["Hay doce meses.", "Hi ha dotze mesos."],
      ["Los autobuses llegan tarde.", "Els autobusos arriben tard."],
      // -sc, -st, -xt: -s or -os
      ["Los bosques son verdes.", "Els {boscos|boscs} són verds."],
      ["Leo los textos.", "Llegeixo els {textos|texts}."],
    ],
  },
  {
    concept: "Irregular gender pairs",
    heading: "4. Irregular Gender Pairs",
    sentences: [
      ["El hombre y la mujer hablan.", "L'home i la dona parlen."],
      ["Hay tres mujeres.", "Hi ha tres dones."],
      ["El caballo y la yegua corren.", "El cavall i l'euga corren."],
      ["Mi yerno y mi nuera viven en Reus.", "El meu gendre i la meva {jove|nora} viuen a Reus."],
      ["El actor y la actriz son famosos.", "L'actor i l'actriu són famosos."],
      ["Ella es actriz.", "Ella és actriu."],
      ["El príncipe y la princesa viven en el palacio.", "El príncep i la princesa viuen al palau."],
    ],
  },
];

const B1 = [
  {
    concept: "The personal article",
    heading: "1. The Personal Article",
    sentences: [
      // en, l' (masculine)
      ["Marc viene mañana.", "{En|El} Marc ve demà."],
      ["Albert es médico.", "L'Albert és metge."],
      ["Hablo con Jordi.", "Parlo amb {en|el} Jordi."],
      // la, l' (feminine)
      ["María estudia derecho.", "La Maria estudia dret."],
      ["Anna e Isabel son hermanas.", "L'Anna i la Isabel són germanes."],
      ["Esta es la casa de Laura.", "Aquesta és la casa de la Laura."],
      ["Llamo a Núria.", "Truco a la Núria."],
      ["Oriol y Eva están en casa.", "L'Oriol i l'Eva {són|estan} a casa."],
      // no article
      ["¡Hola, Marc!", "Hola, Marc!"],
      ["Ramon Llull escribió muchos libros.", "Ramon Llull va escriure molts llibres."],
    ],
  },
  {
    concept: "The neuter article",
    heading: "2. The Neuter Article",
    sentences: [
      ["Lo mejor de todo es que vendrás.", "El millor de tot és que vindràs."],
      ["No sabes lo que pasó ayer.", "No saps el que va passar ahir."],
      ["Me gusta lo dulce.", "M'agrada el dolç."],
      ["Lo peor es el tiempo.", "El pitjor és el temps."],
      ["Lo importante es participar.", "L'important és participar."],
      ["Lo más difícil es empezar.", "El més difícil és començar."],
    ],
  },
  {
    concept: "Nouns that change meaning with gender",
    heading: "3. Nouns That Change Meaning According to Gender",
    sentences: [
      // el clau, la clau
      ["Necesito un clavo para el cuadro.", "Necessito un clau per al quadre."],
      ["¿Dónde está la llave?", "On {és|està} la clau?"],
      // el llum, la llum
      ["Enciende la lámpara.", "Encén el llum."],
      ["Me gusta la luz del sol.", "M'agrada la llum del sol."],
      // el terra, la terra
      ["El suelo está mojado.", "El terra està mullat."],
      ["La tierra es muy fértil.", "La terra és molt fèrtil."],
      // el son, la salut, la fi
      ["Tengo sueño.", "Tinc son."],
      ["La salud es lo más importante.", "La salut és el més important."],
      ["El final de la película es triste.", "La fi de la pel·lícula és trista.", ["El final de la pel·lícula és trist."]],
      // el pols, la pols
      ["Hay mucho polvo en la mesa.", "Hi ha molta pols a la taula."],
      ["El médico me toma el pulso.", "El metge em pren el pols."],
      // el canal, el cometa, la cometa, la vall
      ["Me gusta este canal de televisión.", "M'agrada aquest canal de televisió."],
      ["Los niños juegan con la cometa.", "Els nens juguen amb la cometa."],
      ["Veo un cometa en el cielo.", "Veig un cometa al cel."],
      ["Vivimos en un valle.", "Vivim {en|a} una vall."],
    ],
  },
  {
    concept: "Ambiguous and epicene nouns",
    heading: "4. Nouns of Ambiguous or Epicene Gender",
    sentences: [
      ["Me gusta mucho el mar.", "M'agrada molt {el|la} mar."],
      ["El azúcar está en el armario.", "El sucre {és|està} a l'armari."],
      ["Él es una buena persona.", "Ell és una bona persona."],
      ["La víctima es un hombre joven.", "La víctima és un home jove."],
      ["Ella es el personaje principal.", "Ella és el personatge principal."],
      ["Hemos visto una ballena macho.", "Hem vist una balena mascle."],
    ],
  },
  {
    concept: "When to omit articles",
    heading: "5. When to Omit Articles",
    sentences: [
      // professions after ser
      ["Soy ingeniero.", "{Soc|Sóc} enginyer."],
      ["Es un buen ingeniero.", "És un bon enginyer."],
      ["Mi madre es profesora.", "La meva mare és professora."],
      ["Ella es una profesora excelente.", "Ella és una professora excel·lent."],
      // uncountable nouns
      ["¿Bebes leche? Sí, bebo.", "Beus llet? Sí, en bec."],
      // transport and manner
      ["Voy en coche.", "Vaig en cotxe."],
      ["Vamos a pie.", "Anem a peu."],
      ["Viajo en tren.", "Viatjo en tren."],
      ["Habla en voz baja.", "Parla en veu baixa."],
      // languages
      ["Hablo catalán e inglés.", "Parlo català i anglès."],
      ["Estudio alemán.", "Estudio alemany."],
      ["El catalán es una lengua románica.", "El català és una llengua romànica."],
      // days, habitually
      ["Los lunes trabajo.", "Els dilluns treballo."],
    ],
  },
];

const practice = { A1, A2, B1 };

export default practice;
