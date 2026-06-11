import type { CoreConcept } from "../data/core-concepts";

type P = {
  concepts: CoreConcept[];
}

export default function CoreConceptsCard({ concepts }: P):React.ReactElement  {
  console.log(concepts);
  return (
    <div id="core-concepts">
      <ul>
        {concepts.map(concept => {
          return (
            <li key={crypto.randomUUID()}>
              <img src={concept.image} alt="A representation of the concept"/>
              <h3>{concept.title}</h3>
              <p>{concept.description}</p>
          </li>
        )
        })}
      </ul>
    </div>
  )
}
