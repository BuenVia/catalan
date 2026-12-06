const lesson = {
  id: 'ca-verb-lesson-20',
  icon: '🔍',
  title: 'Trobar: to find',
  level: 'A1',
  category: 'Regular -ar',
  conjugation: { verb: 'trobar', present: ['trobo', 'trobes', 'troba', 'trobem', 'trobeu', 'troben'] },
  explanation: `
**Trobar** means "to find", and also "to think" when you give an opinion. **Trobar-se** means "to meet" or "to feel".

## Present tense
| jo          trobo
| tu          trobes
| ell/ella    troba
| nosaltres   trobem
| vosaltres   trobeu
| ells/elles  troben

## Finding
- **No trobo** les claus. I can't find the keys.
- **On puc trobar** una farmàcia? Where can I find a pharmacy?

## Giving an opinion
- **Trobo que** és una bona idea. I think it's a good idea.
- **Com trobes** el pis? What do you think of the flat?
- **Troben** el pis molt petit. They find the flat very small.

## Trobar-se
- Meeting: **Ens trobem** a l'estació. We're meeting at the station.
- Feeling: **Com es troba?** How are you feeling? (vostè) **No em trobo bé.** I don't feel well.
- Being somewhere (formal): **On es troba** el museu?

## Trobar a faltar: to miss
**Trobo a faltar** la meva família. I miss my family.
`,
  exercises: [
    { id: 'ca-verb-286', english: "I can't find my keys.", pattern: '{|Jo }no trobo {les claus|les meves claus}.' },
    { id: 'ca-verb-287', english: 'Do you (tu) think it is expensive?', pattern: '{|Tu }trobes que és car?' },
    { id: 'ca-verb-288', english: "I think it's a good idea.", pattern: '{|Jo }trobo que és una bona idea.', alsoAccepted: ['{|Jo }crec que és una bona idea.'] },
    { id: 'ca-verb-289', english: "She can't find work.", pattern: '{|Ella }no troba feina.' },
    { id: 'ca-verb-290', english: "We're meeting at the station.", pattern: "{|Nosaltres }ens trobem a l'estació." },
    { id: 'ca-verb-291', english: 'How are you (vostè) feeling?', pattern: 'Com es troba{| vostè}?' },
    { id: 'ca-verb-292', english: "I don't feel well.", pattern: '{|Jo }no em trobo bé.' },
    { id: 'ca-verb-293', english: 'Where is the museum?', pattern: 'On es troba el museu?', alsoAccepted: ['On és el museu?'] },
    { id: 'ca-verb-294', english: 'I miss my family.', pattern: '{|Jo }trobo a faltar la meva família.' },
    { id: 'ca-verb-295', english: 'Do you (vosaltres) miss London?', pattern: '{|Vosaltres }trobeu a faltar Londres?' },
    { id: 'ca-verb-296', english: 'They find the flat very small.', pattern: '{|Ells |Elles }troben el pis molt petit.' },
    { id: 'ca-verb-297', english: 'Where can I find a pharmacy?', pattern: 'On puc trobar una farmàcia?' },
    { id: 'ca-verb-298', english: 'I find Catalan easy.', pattern: '{|Jo }trobo el català fàcil.', alsoAccepted: ['{|Jo }trobo que el català és fàcil.'] },
    { id: 'ca-verb-299', english: 'Shall we meet tomorrow?', pattern: 'Ens trobem demà?', alsoAccepted: ['Demà ens trobem?'] },
    { id: 'ca-verb-300', english: 'What do you (tu) think of the flat?', pattern: 'Com trobes el pis?' },
  ],
};

export default lesson;
