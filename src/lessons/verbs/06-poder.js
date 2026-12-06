const lesson = {
  id: 'ca-verb-lesson-06',
  icon: '🔓',
  title: 'Poder: can, to be able to',
  level: 'A1',
  category: 'Irregular',
  conjugation: { verb: 'poder', present: ['puc', 'pots', 'pot', 'podem', 'podeu', 'poden'] },
  explanation: `
**Poder** + infinitive means "can": being able to, being allowed to, and asking for things politely.

## Present tense
| jo          puc
| tu          pots
| ell/ella    pot
| nosaltres   podem
| vosaltres   podeu
| ells/elles  poden

## When to use it
- Permission: **Puc** entrar? **Puc** pagar amb targeta?
- Requests: **Em pots** ajudar? (tu) **Ho pot** repetir? (vostè)
- Being able to: Avui **no puc** venir. **No pot** dormir.
- What's allowed, for anyone: Aquí **no es pot** fumar.
- **No pot ser!** It can't be!

## Poder or saber?
**Saber** is "can" for a skill you've learned: **Sap** nedar. She can swim. **Poder** is "can" for what's possible or allowed: Avui **no pot** nedar. She can't swim today.

## Where pronouns go
A pronoun goes before **poder** or joins the end of the infinitive: **Em pots ajudar?** = **Pots ajudar-me?**
`,
  exercises: [
    { id: 'ca-verb-076', english: 'Can I come in?', pattern: 'Puc entrar?' },
    { id: 'ca-verb-077', english: 'Can you (tu) help me?', pattern: '{|Tu }em pots ajudar?', alsoAccepted: ['{|Tu }pots ajudar-me?'] },
    { id: 'ca-verb-078', english: 'Can you (vostè) repeat it, please?', pattern: 'Ho pot repetir, si us plau?', alsoAccepted: ['Pot repetir-ho, si us plau?'] },
    { id: 'ca-verb-079', english: "I can't come today.", pattern: 'Avui {|jo }no puc venir.', alsoAccepted: ['{|Jo }no puc venir avui.'] },
    { id: 'ca-verb-080', english: 'We can go by bus.', pattern: '{|Nosaltres }podem anar {amb|en} autobús.' },
    { id: 'ca-verb-081', english: 'Can you (vosaltres) speak more slowly?', pattern: '{|Vosaltres }podeu parlar més {a poc a poc|lentament}?' },
    { id: 'ca-verb-082', english: "They can't park here.", pattern: '{|Ells |Elles }no poden aparcar aquí.' },
    { id: 'ca-verb-083', english: 'You (tu) can sit here.', pattern: "{|Tu }pots {seure|asseure't} aquí." },
    { id: 'ca-verb-084', english: 'Can I pay by card?', pattern: 'Puc pagar amb targeta?' },
    { id: 'ca-verb-085', english: "She can't sleep.", pattern: '{|Ella }no pot dormir.' },
    { id: 'ca-verb-086', english: 'Can we open the window?', pattern: '{|Nosaltres }podem obrir la finestra?' },
    { id: 'ca-verb-087', english: 'Where can I buy a ticket?', pattern: 'On puc comprar un bitllet?' },
    { id: 'ca-verb-088', english: "It can't be!", pattern: 'No pot ser!' },
    { id: 'ca-verb-089', english: 'Could you (vostè) bring me the bill, please?', pattern: 'Em pot portar el compte, si us plau?', alsoAccepted: ['Pot portar-me el compte, si us plau?'] },
    { id: 'ca-verb-090', english: "You can't smoke here.", pattern: 'Aquí no es pot fumar.', alsoAccepted: ['No es pot fumar aquí.'] },
  ],
};

export default lesson;
