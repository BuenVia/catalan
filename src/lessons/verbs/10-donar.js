const lesson = {
  id: 'ca-verb-lesson-10',
  icon: '🎁',
  title: 'Donar: to give',
  level: 'A1',
  category: 'Regular -ar',
  conjugation: { verb: 'donar', present: ['dono', 'dones', '{dona|dóna}', 'donem', 'doneu', 'donen'] },
  explanation: `
**Donar** means "to give". It's a regular **-ar** verb, and it appears in some everyday expressions.

## Present tense
| jo          dono
| tu          dones
| ell/ella    dona
| nosaltres   donem
| vosaltres   doneu
| ells/elles  donen
Older books write **dóna** for "gives". Since 2017 it's **dona**, spelled like the noun "woman".

## Giving to someone
The person receiving takes **a**, or a pronoun before the verb:
- **Dono** flors **a** la meva mare. I give my mother flowers.
- **Em dones** l'aigua? Can you pass me the water? (**em**: to me, **et**: to you, **ens**: to us)
- El professor **ens dona** molts deures. The teacher gives us lots of homework.

## Expressions
- **Em dona igual.** I don't mind.
- **donar les gràcies**: to say thank you
- **donar un cop de mà**: to give a hand
- **donar feina**: to be a lot of work
- **La finestra dona al carrer.** The window looks onto the street.

## The present for the near future
Catalan often uses the present for something soon: **Demà et dono les claus.** I'll give you the keys tomorrow.
`,
  exercises: [
    { id: 'ca-verb-136', english: 'I give my mother flowers.', pattern: '{|Jo }dono flors a la meva mare.' },
    { id: 'ca-verb-137', english: 'Can you (tu) pass me the water, please?', pattern: "Em dones l'aigua, si us plau?", alsoAccepted: ["Em passes l'aigua, si us plau?"] },
    { id: 'ca-verb-138', english: 'She gives Catalan classes.', pattern: '{|Ella }{dona|dóna} classes de català.' },
    { id: 'ca-verb-139', english: 'We say thank you to the teacher.', pattern: '{|Nosaltres }donem les gràcies {al professor|a la professora}.' },
    { id: 'ca-verb-140', english: "I don't mind.", pattern: 'Em {dona|dóna} igual.' },
    { id: 'ca-verb-141', english: 'Do you (vosaltres) give the cat food?', pattern: '{|Vosaltres }doneu menjar al gat?' },
    { id: 'ca-verb-142', english: 'They give out a free map at the tourist office.', pattern: "Donen un mapa {gratuït|gratis} a l'oficina de turisme." },
    { id: 'ca-verb-143', english: 'The window looks onto the street.', pattern: 'La finestra {dona|dóna} al carrer.' },
    { id: 'ca-verb-144', english: 'Can you (tu) give me a hand?', pattern: 'Em dones un cop de mà?' },
    { id: 'ca-verb-145', english: 'The teacher gives us lots of homework.', pattern: 'El professor ens {dona|dóna} molts deures.' },
    { id: 'ca-verb-146', english: 'I give you (tu) my phone number.', pattern: 'Et dono el meu {número de telèfon|telèfon}.' },
    { id: 'ca-verb-147', english: 'Dogs are a lot of work.', pattern: 'Els gossos donen molta feina.' },
    { id: 'ca-verb-148', english: 'The doctor gives me some medicine.', pattern: 'El metge em {dona|dóna} un medicament.' },
    { id: 'ca-verb-149', english: "I'll give you (tu) the keys tomorrow.", pattern: 'Demà et dono les claus.', alsoAccepted: ['Et dono les claus demà.'] },
    { id: 'ca-verb-150', english: 'That gives me an idea.', pattern: 'Això em {dona|dóna} una idea.' },
  ],
};

export default lesson;
