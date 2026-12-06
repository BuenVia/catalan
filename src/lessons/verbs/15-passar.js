const lesson = {
  id: 'ca-verb-lesson-15',
  icon: '⏳',
  title: 'Passar: to pass, to happen, to spend',
  level: 'A1',
  category: 'Regular -ar',
  conjugation: { verb: 'passar', present: ['passo', 'passes', 'passa', 'passem', 'passeu', 'passen'] },
  explanation: `
**Passar** has several everyday meanings: to pass or go by, to spend time, and to happen.

## Present tense
| jo          passo
| tu          passes
| ell/ella    passa
| nosaltres   passem
| vosaltres   passeu
| ells/elles  passen

## Happening
- **Què passa?** What's happening? What's up?
- **Què et passa?** What's wrong with you? (tu)
- **No passa res.** It doesn't matter. Nothing's wrong.
- **Què passa si** arribo tard? What happens if I'm late?

## Spending time
- **Passo** l'estiu al Pirineu. I spend the summer in the Pyrenees.
- **Passa** el dia treballant. She spends the day working.
- **passar-ho bé**: to have a good time. **Passa-ho bé!** Have a good time!

## Going by, passing
- El tren **passa per** Girona. The train goes through Girona.
- **Em passes** la sal? Can you pass me the salt?
- **Passi!** Come in! (vostè)
`,
  exercises: [
    { id: 'ca-verb-211', english: "What's happening?", pattern: 'Què passa?' },
    { id: 'ca-verb-212', english: "What's wrong with you (tu)?", pattern: 'Què et passa?' },
    { id: 'ca-verb-213', english: "It doesn't matter.", pattern: 'No passa res.' },
    { id: 'ca-verb-214', english: 'I spend the summer in the Pyrenees.', pattern: "{|Jo }passo l'estiu {al Pirineu|als Pirineus}." },
    { id: 'ca-verb-215', english: 'Have (tu) a good time!', pattern: 'Passa-ho bé!' },
    { id: 'ca-verb-216', english: "We're having a great time.", pattern: '{|Nosaltres }ens ho passem molt bé.' },
    { id: 'ca-verb-217', english: 'The bus goes past my house.', pattern: "L'autobús passa per davant de {casa meva|la meva casa}." },
    { id: 'ca-verb-218', english: 'Do you (vosaltres) spend Christmas with your family?', pattern: '{|Vosaltres }passeu el Nadal amb {la família|la vostra família}?' },
    { id: 'ca-verb-219', english: 'Time goes by very quickly.', pattern: 'El temps passa molt {de pressa|ràpid}.' },
    { id: 'ca-verb-220', english: 'They spend a lot of time at home.', pattern: '{|Ells |Elles }passen molt de temps a casa.' },
    { id: 'ca-verb-221', english: 'Can you (tu) pass me the salt?', pattern: 'Em passes la sal?' },
    { id: 'ca-verb-222', english: "What happens if I'm late?", pattern: 'Què passa si arribo tard?' },
    { id: 'ca-verb-223', english: 'Come in! (vostè)', pattern: 'Passi!', alsoAccepted: ['Passi, passi!', 'Endavant!'] },
    { id: 'ca-verb-224', english: 'The train goes through Girona.', pattern: 'El tren passa per Girona.' },
    { id: 'ca-verb-225', english: 'She spends the day working.', pattern: '{|Ella }passa el dia treballant.' },
  ],
};

export default lesson;
