// A personal calendar of dates in Catalan, shown at /calendari. Nothing links to it: it's opened by
// its URL. Styled like a grammar guide.
const events = [
  ['1 de gener', "Cap d'Any"],
  ["6 de gener", "Reis"],
  ['22 de gener', "Viatjo a Londres per veure amics"],
  ['24 de gener', "L'aniversari de la meva sogra"],
  ['Febrer', 'No hi ha cap data important'],
  ["5 de març", "Viatjo a Londres per el casament de la meva germana"],
  ['19 de març', 'El dia de les Falles de València'],
  ["20 de març", "Comença la primavera"],
  ["26 de març", "Divendres Sant"],
  ["29 de març", "Dilluns de Pasqua Florida"],
  ["23 d'abril", "Dia de Sant Jordi (dia d'Anglaterra i Catalunya)"],
  ["26 d'abril", "L'aniversari de casament (a Londres)"],
  ["1 de maig", "Festa del Treball"],
  ["17 de maig", "Dilluns de Pasqua Granada"],
  ['13 de maig', 'Els aniversaris del meu pare i la meva neboda'],
  ['10 de juny', "L'aniversari del meu germà"],
  ['21 de juny', "El dia més llarg de l'any i comença l'estiu"],
  ["24 de juny", "Sant Joan"],
  ['1 de juliol', "El segon aniversari d'haver-me mudat a Espanya (2025)"],
  ['10 de juliol', "L'aniversari de la meva dona"],
  ['24 de juliol', "El primer aniversari d'haver-me mudat a Espanya (a Madrid, 2016)"],
  ['25 de juliol', 'El meu aniversari'],
  ["Agost", "M'agrada viatjar a Estats Units per a visitar amics"],
  ['1 de setembre', "L'aniversari de la meva cunyada (la dona del meu germà)"],
  ['5 de setembre', "L'aniversari de la meva mare"],
  ["11, de septembre", "Mare de Déu de la Mercè"],
  ["23 de setembre", "Comença la tardor"],
  ['28 de setembre', "L'aniversari de casament (a València)"],
  ["5 d'octubre", "L'aniversari de la meva germana"],
  ["11 d'octubre", "L'aniversari d'haver-me mudat a Cerdanyola del Vallès (2025)"],
  ["12 d'octubre", "Dia Nacional d'Espanya"],
  ['1 de novembre', "Tot sants i s'ha de veure la pel·lícula Coco"],
  ["6 de desembre", "Dia de la Constitució"],
  ["8 de desembre", "La Inmaculada"],
  ['21 de desembre', "El dia més curt de l'any"],
  ['22 de desembre', "Comença l'hivern"],
  ['25 de desembre', 'El dia de Nadal'],
  ['26 de desembre', 'Sant Esteve (Boxing Day a Anglaterra)'],
  ['31 de desembre', "La nit de Cap d'Any"],
];

export default function Calendar() {
  return (
    <main className="page">
      <article className="guide" lang="ca">
        <h1>Calendari</h1>
        <table>
          <thead>
            <tr>
              <th>Dia</th>
              <th>Esdeveniment</th>
            </tr>
          </thead>
          <tbody>
            {events.map(([day, event]) => (
              <tr key={day}>
                <td><strong>{day}</strong></td>
                <td>{event}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
    </main>
  );
}
