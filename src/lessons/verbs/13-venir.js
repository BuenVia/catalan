const lesson = {
  id: 'ca-verb-lesson-13',
  icon: '🏃',
  title: 'Venir: to come',
  level: 'A1',
  category: 'Irregular',
  conjugation: { verb: 'venir', present: ['vinc', '{vens|véns}', 've', 'venim', 'veniu', '{venen|vénen}'] },
  explanation: `
**Venir** means "to come": moving towards where the speaker is.

## Present tense
| jo          vinc
| tu          vens
| ell/ella    ve
| nosaltres   venim
| vosaltres   veniu
| ells/elles  venen
Older books write **véns** and **vénen**. Since 2017 they're **vens** and **venen**.

## When to use it
- Coming somewhere: **Vinc** a classe amb bicicleta. **Veniu** a sopar?
- Coming with someone: **Vens** amb mi?
- Coming from: **D'on vens?** **Venen de** l'estació.
- **venir a veure** algú: to come and see someone

## Venir or anar?
**Venir** is movement towards where the speaker is. Going towards the person you're talking to is **anar**, where English says "come":
- **Vine a casa meva!** Come to my house!
- **—Joan, vine! —Ja vaig!** "Joan, come here!" "Coming!"
- **Demà vaig a casa teva.** I'll come to your house tomorrow.

## Next week, next year
**Que ve** means "next": **la setmana que ve**, **el mes que ve**, **l'any que ve**.

## Commands
**Vine!** Come here! (tu) **Vingui!** (vostè)
`,
  exercises: [
    { id: 'ca-verb-181', english: 'I come to class by bike.', pattern: '{|Jo }vinc a classe {amb|en} {bicicleta|bici}.' },
    { id: 'ca-verb-182', english: 'Are you (tu) coming with me?', pattern: '{|Tu }{vens|véns} amb mi?' },
    { id: 'ca-verb-183', english: 'Here comes the bus.', pattern: "Ja ve l'autobús.", alsoAccepted: ["L'autobús ja ve."] },
    { id: 'ca-verb-184', english: 'We come every Tuesday.', pattern: '{|Nosaltres }venim {cada dimarts|els dimarts}.' },
    { id: 'ca-verb-185', english: 'Are you (vosaltres) coming to dinner tonight?', pattern: '{|Vosaltres }veniu a sopar {aquesta nit|aquest vespre}?' },
    { id: 'ca-verb-186', english: "They're coming from the station.", pattern: "{|Ells |Elles }{venen|vénen} de l'estació." },
    { id: 'ca-verb-187', english: "I start a new job next month.", pattern: 'El mes que ve començo una feina nova.', alsoAccepted: ['Començo una feina nova el mes que ve.'] },
    { id: 'ca-verb-188', english: 'We have an exam next week.', pattern: 'La setmana que ve tenim un examen.', alsoAccepted: ['Tenim un examen la setmana que ve.'] },
    { id: 'ca-verb-189', english: 'Where does this word come from?', pattern: "D'on ve aquesta paraula?" },
    { id: 'ca-verb-190', english: 'Come (tu) here!', pattern: 'Vine aquí!', alsoAccepted: ['Vine cap aquí!'] },
    { id: 'ca-verb-191', english: 'Are you (tu) coming to my house on Saturday?', pattern: '{|Tu }{vens|véns} a casa meva {|el }dissabte?', alsoAccepted: ['{|El }dissabte {vens|véns} a casa meva?'] },
    { id: 'ca-verb-192', english: 'My parents are coming to see me.', pattern: "Els meus pares {venen|vénen} a {veure'm|visitar-me}." },
    { id: 'ca-verb-193', english: 'Can you (tu) come tomorrow?', pattern: 'Pots venir demà?', alsoAccepted: ['Demà pots venir?'] },
    { id: 'ca-verb-194', english: "She isn't coming to class today.", pattern: 'Avui {|ella }no ve a classe.', alsoAccepted: ['{|Ella }no ve a classe avui.'] },
    { id: 'ca-verb-195', english: 'Where are you (tu) coming from?', pattern: "D'on {vens|véns}?" },
  ],
};

export default lesson;
