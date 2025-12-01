import Conepts from './Conepts'
import Section from './Section'
import {CORE_CONCEPTS} from '../data'

const CoreConcepts = () => {
    const concepts = CORE_CONCEPTS.map((conceptItem) => <li key={conceptItem.title}><Conepts {...conceptItem} /></li> )

  return (
      <Section title="Core Concepts" id="core-concepts">
        <ul>
          {concepts}
        </ul>
    </Section>
  )
}

export default CoreConcepts