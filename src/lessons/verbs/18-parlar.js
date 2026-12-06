const lesson = {
  id: 'ca-verb-lesson-18',
  icon: '🗣️',
  title: 'Parlar: to speak, to talk',
  level: 'A1',
  category: 'Regular -ar',
  conjugation: { verb: 'parlar', present: ['parlo', 'parles', 'parla', 'parlem', 'parleu', 'parlen'] },
  explanation: `
**Parlar** means "to speak" or "to talk". It's the model for regular **-ar** verbs, the biggest group.

## Present tense
| jo          parlo
| tu          parles
| ell/ella    parla
| nosaltres   parlem
| vosaltres   parleu
| ells/elles  parlen
Every regular **-ar** verb works the same way: **treballar** → treballo, treballes, treballa...

## Languages
No article after **parlar**: **Parlo** català. **Parles** anglès?
- **una mica de**: a little. **Parlo una mica de català.**
- **Parli més a poc a poc, si us plau.** Please speak more slowly. (vostè)

## Talking with and about
- **parlar amb** algú: to talk to someone. **Parlo amb** la meva mare cada dia.
- **parlar de** alguna cosa: to talk about something. **De què parleu?**
- **parlar per telèfon**: to talk on the phone

## On the phone
- **Amb qui parlo?** Who am I speaking to?
- **Puc parlar amb** el senyor Puig? Can I speak to Mr Puig?
`,
  exercises: [
    { id: 'ca-verb-256', english: 'I speak a little Catalan.', pattern: '{|Jo }parlo {una mica|un poc} de català.' },
    { id: 'ca-verb-257', english: 'Do you (tu) speak English?', pattern: '{|Tu }parles anglès?' },
    { id: 'ca-verb-258', english: 'She speaks very fast.', pattern: '{|Ella }parla molt {de pressa|ràpid}.' },
    { id: 'ca-verb-259', english: 'We speak Catalan at home.', pattern: '{|Nosaltres }parlem català a casa.', alsoAccepted: ['A casa {|nosaltres }parlem català.'] },
    { id: 'ca-verb-260', english: 'Do you (vosaltres) speak French?', pattern: '{|Vosaltres }parleu francès?' },
    { id: 'ca-verb-261', english: 'They talk about football.', pattern: '{|Ells |Elles }parlen de futbol.' },
    { id: 'ca-verb-262', english: 'Who am I speaking to?', pattern: 'Amb qui parlo?' },
    { id: 'ca-verb-263', english: 'Can I speak to Mr Puig?', pattern: 'Puc parlar amb el senyor Puig?' },
    { id: 'ca-verb-264', english: 'Please speak (vostè) more slowly.', pattern: 'Parli més {a poc a poc|lentament}, si us plau.' },
    { id: 'ca-verb-265', english: 'I talk to my mother every day.', pattern: '{|Jo }parlo amb la meva mare cada dia.' },
    { id: 'ca-verb-266', english: 'What are you (vosaltres) talking about?', pattern: 'De què parleu?' },
    { id: 'ca-verb-267', english: 'My son speaks three languages.', pattern: 'El meu fill parla tres {llengües|idiomes}.' },
    { id: 'ca-verb-268', english: 'Do you (vostè) speak Catalan?', pattern: 'Parla català?', alsoAccepted: ['Vostè parla català?'] },
    { id: 'ca-verb-269', english: "I don't speak German.", pattern: '{|Jo }no parlo alemany.' },
    { id: 'ca-verb-270', english: 'We talk on the phone.', pattern: '{|Nosaltres }parlem per telèfon.' },
  ],
};

export default lesson;
