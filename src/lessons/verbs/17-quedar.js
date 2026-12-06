const lesson = {
  id: 'ca-verb-lesson-17',
  icon: '🤝',
  title: 'Quedar: to meet up, to be left, to stay',
  level: 'A1',
  category: 'Regular -ar',
  conjugation: { verb: 'quedar', present: ['quedo', 'quedes', 'queda', 'quedem', 'quedeu', 'queden'] },
  explanation: `
**Quedar** has several everyday meanings: arranging to meet, what's left, where something is and how clothes fit. **Quedar-se** means "to stay".

## Present tense
| jo          quedo
| tu          quedes
| ell/ella    queda
| nosaltres   quedem
| vosaltres   quedeu
| ells/elles  queden

## Meeting up
- **Quedem** a les sis? Shall we meet at six?
- **On quedem?** Where shall we meet?
- **quedar amb** algú: to meet someone. Avui **quedo amb** l'Anna.

## What's left
- **No queda** llet. There's no milk left.
- **Queden** dos dies. There are two days left.

## Where it is, and how it fits
- **On queda** Correus? Where's the post office?
- **Et queda bé.** It suits you. Les sabates **em queden** petites. The shoes are too small for me.

## Quedar-se: to stay, to keep
| jo          em quedo
| tu          et quedes
| ell/ella    es queda
| nosaltres   ens quedem
| vosaltres   us quedeu
| ells/elles  es queden
- Avui **em quedo** a casa. I'm staying at home today.
- **Me'l quedo.** I'll take it (in a shop).
`,
  exercises: [
    { id: 'ca-verb-241', english: 'Shall we meet at six?', pattern: 'Quedem a les sis?' },
    { id: 'ca-verb-242', english: "I'm meeting Anna today.", pattern: "Avui {|jo }quedo amb {l'Anna|Anna}.", alsoAccepted: ["{|Jo }quedo amb {l'Anna|Anna} avui."] },
    { id: 'ca-verb-243', english: 'Where shall we meet?', pattern: 'On quedem?' },
    { id: 'ca-verb-244', english: "There's no milk left.", pattern: 'No queda llet.' },
    { id: 'ca-verb-245', english: 'There are two days left.', pattern: 'Queden dos dies.' },
    { id: 'ca-verb-246', english: 'This shirt suits you (tu).', pattern: 'Aquesta camisa et queda {bé|molt bé}.' },
    { id: 'ca-verb-247', english: "Where's the post office?", pattern: "On queda {Correus|l'oficina de Correus}?" },
    { id: 'ca-verb-248', english: "I'm staying at home today.", pattern: 'Avui em quedo a casa.', alsoAccepted: ['Em quedo a casa avui.'] },
    { id: 'ca-verb-249', english: 'Are you (vosaltres) staying for dinner?', pattern: '{|Vosaltres }us quedeu a sopar?' },
    { id: 'ca-verb-250', english: "They're staying in a hotel.", pattern: '{|Ells |Elles }es queden {en|a} un hotel.' },
    { id: 'ca-verb-251', english: 'How much is left?', pattern: 'Quant {en |}queda?' },
    { id: 'ca-verb-252', english: 'The shoes are too small for me.', pattern: 'Les sabates em queden petites.' },
    { id: 'ca-verb-253', english: "We're meeting some friends on Saturday.", pattern: '{Dissabte|El dissabte} quedem amb uns amics.', alsoAccepted: ['Quedem amb uns amics {|el }dissabte.'] },
    { id: 'ca-verb-254', english: 'Do you (tu) want to meet up tomorrow?', pattern: 'Vols quedar demà?', alsoAccepted: ['Demà vols quedar?'] },
    { id: 'ca-verb-255', english: "I'll take it. (in a shop)", pattern: "Me'l quedo." },
  ],
};

export default lesson;
