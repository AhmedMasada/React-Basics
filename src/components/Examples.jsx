import Section from "./Section";
import Tabs from "./Tabs";
import TabButton from "./TabButton"
import { useState } from "react"
import {CORE_CONCEPTS, EXAMPLES} from '../data'

const Examples = () => {
    const [topic, setTopic] = useState();

   function handleSelect(selectedButton) {
    setTopic(selectedButton);
  }

  
  const buttons = CORE_CONCEPTS.map((buttonItem) =>
    <TabButton
      key={buttonItem.title}
      title={buttonItem.title} 
      isClicked={topic === buttonItem.title} 
      onClick={()=>handleSelect(buttonItem.title.toLowerCase())} />
  )

  let tabContent = !topic ? (
  <p>Please select a topic.</p>
) : (
  <div id="tab-content">
    <h3>{EXAMPLES[topic].title}</h3>
    <p>{EXAMPLES[topic].description}</p>
    <pre>
      <code>{EXAMPLES[topic].code}</code>
    </pre>
  </div>
);

  return (
        <Section title="Examples" id="examples">
            <Tabs buttons={buttons}>
                {tabContent}
            </Tabs>
        </Section>
  )
}

export default Examples