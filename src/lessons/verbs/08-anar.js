const lesson = {
  id: 'ca-verb-lesson-08',
  icon: '🚶',
  title: 'Anar: to go',
  level: 'A1',
  category: 'Irregular',
  conjugation: { verb: 'anar', present: ['vaig', 'vas', 'va', 'anem', 'aneu', 'van'] },
  explanation: `
**Anar** means "to go". It's also how Catalan asks how things are going.

## Present tense
| jo          vaig
| tu          vas
| ell/ella    va
| nosaltres   anem
| vosaltres   aneu
| ells/elles  van

## Going somewhere
- **anar a** + place: **Vaig a** la platja. **Anem al** cine. (**al** = a + el)
- **anar a casa**: to go home
- **anar amb** (or **en**) autobús, bicicleta: to go by bus, by bike
- **anar a peu**: to go on foot
- **Anem!** or **Som-hi!** Let's go!

## How things are going
- **Com va?** How's it going?
- **Tot va bé.** Everything's fine.

## Watch out: vaig + infinitive is the past
In English "I'm going to" is the future, but in Catalan **vaig menjar** means "I ate". For plans, use the present: **Demà vaig al mercat.** Tomorrow I'm going to the market.
`,
  exercises: [
    { id: 'ca-verb-106', english: 'I go to work by bus.', pattern: '{|Jo }vaig a treballar {amb|en} autobús.', alsoAccepted: ['{|Jo }vaig a la feina {amb|en} autobús.'] },
    { id: 'ca-verb-107', english: 'Where are you (tu) going?', pattern: 'On vas{| tu}?', alsoAccepted: ['Tu on vas?'] },
    { id: 'ca-verb-108', english: "How's it going?", pattern: 'Com va?' },
    { id: 'ca-verb-109', english: 'She goes to the gym on Mondays.', pattern: '{|Ella }va al gimnàs {els dilluns|el dilluns}.' },
    { id: 'ca-verb-110', english: "We're going to the beach.", pattern: '{|Nosaltres }anem a la platja.' },
    { id: 'ca-verb-111', english: 'Are you (vosaltres) going to the party?', pattern: '{|Vosaltres }aneu a la festa?' },
    { id: 'ca-verb-112', english: 'They go to school on foot.', pattern: "{|Ells |Elles }van a l'escola a peu." },
    { id: 'ca-verb-113', english: "Let's go!", pattern: 'Anem!', alsoAccepted: ['Som-hi!'] },
    { id: 'ca-verb-114', english: 'Shall we go to the cinema?', pattern: 'Anem al {cine|cinema}?' },
    { id: 'ca-verb-115', english: 'I go to the market on Saturdays.', pattern: '{|Jo }vaig al mercat {els dissabtes|el dissabte}.' },
    { id: 'ca-verb-116', english: 'This bus goes to the airport.', pattern: "Aquest autobús va a l'aeroport." },
    { id: 'ca-verb-117', english: "Everything's fine.", pattern: 'Tot va bé.' },
    { id: 'ca-verb-118', english: "I'm going home.", pattern: '{|Jo }vaig a casa.', alsoAccepted: ["Me'n vaig a casa."] },
    { id: 'ca-verb-119', english: 'We go by bike.', pattern: '{|Nosaltres }anem {amb|en} {bicicleta|bici}.' },
    { id: 'ca-verb-120', english: 'How do you (tu) get to work?', pattern: 'Com vas a {la feina|treballar}?' },
  ],
};

export default lesson;
