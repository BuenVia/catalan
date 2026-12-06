const lesson = {
  id: 'ca-verb-lesson-12',
  icon: '🙋',
  title: 'Voler: to want',
  level: 'A1',
  category: 'Irregular',
  conjugation: { verb: 'voler', present: ['vull', 'vols', 'vol', 'volem', 'voleu', 'volen'] },
  explanation: `
**Voler** means "to want". Its polite form **voldria** means "I'd like".

## Present tense
| jo          vull
| tu          vols
| ell/ella    vol
| nosaltres   volem
| vosaltres   voleu
| ells/elles  volen

## When to use it
- With a noun: **Vull** un cafè. La meva filla **vol** un gos.
- With an infinitive: **Volem** aprendre català. **Què vols** fer avui?
- Offering: **Vols** venir? **Vols** més pa? **Vol** beure alguna cosa? (vostè)

## Asking politely
**Voldria** (I'd like) and **voldríem** (we'd like) are politer than **vull**:
- **Voldria** un got d'aigua, si us plau.
- **Voldríem** una taula per a dues persones.

## Expressions
- **voler dir**: to mean. **Què vol dir** "bon profit"?
- **Com vulguis.** As you like.
`,
  exercises: [
    { id: 'ca-verb-166', english: 'I want a coffee.', pattern: '{|Jo }vull un cafè.' },
    { id: 'ca-verb-167', english: 'Do you (tu) want to come?', pattern: '{|Tu }vols venir?' },
    { id: 'ca-verb-168', english: 'What does she want?', pattern: 'Què vol{| ella}?' },
    { id: 'ca-verb-169', english: 'We want to learn Catalan.', pattern: '{|Nosaltres }volem aprendre català.' },
    { id: 'ca-verb-170', english: 'What do you (vosaltres) want to eat?', pattern: 'Què voleu menjar{| vosaltres}?' },
    { id: 'ca-verb-171', english: 'They want to live in Girona.', pattern: '{|Ells |Elles }volen viure a Girona.' },
    { id: 'ca-verb-172', english: "I'd like a glass of water, please.", pattern: "Voldria un got d'aigua, si us plau." },
    { id: 'ca-verb-173', english: 'Do you (tu) want more bread?', pattern: 'Vols més pa?' },
    { id: 'ca-verb-174', english: "I don't want to go there.", pattern: '{|Jo }no {vull anar-hi|hi vull anar}.' },
    { id: 'ca-verb-175', english: 'What does "bon profit" mean?', pattern: 'Què vol dir "bon profit"?' },
    { id: 'ca-verb-176', english: 'Would you (vostè) like something to drink?', pattern: 'Vol beure alguna cosa?', alsoAccepted: ['Vostè vol beure alguna cosa?'] },
    { id: 'ca-verb-177', english: 'My daughter wants a dog.', pattern: 'La meva filla vol un gos.' },
    { id: 'ca-verb-178', english: 'As you (tu) like.', pattern: 'Com vulguis.', alsoAccepted: ['Com vols.'] },
    { id: 'ca-verb-179', english: "We'd like a table for two.", pattern: 'Voldríem una taula per a {dues persones|dos}.' },
    { id: 'ca-verb-180', english: 'What do you (tu) want to do today?', pattern: 'Què vols fer avui?' },
  ],
};

export default lesson;
