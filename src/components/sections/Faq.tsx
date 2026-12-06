import { useState } from 'react'
import { faqEntries } from '../../data/faq'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Accordion } from '../ui/Accordion'
import { SectionHeading } from '../ui/SectionHeading'
import './phase5.css'

export function Faq() {
  const [openItems, setOpenItems] = useState<Set<string>>(() => new Set())
  const reducedMotion = useReducedMotion()

  const toggleItem = (id: string) => {
    setOpenItems((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <section
      id="faq"
      className="section shell phase5-section faq-section"
      aria-labelledby="faq-title"
    >
      <SectionHeading
        id="faq-title"
        eyebrow="A few helpful details"
        title="Questions, answered simply"
        subtitle="A quick guide to the ideas behind this delivery concept."
      />
      <div className="faq-list">
        {faqEntries.map((entry) => (
          <Accordion
            key={entry.id}
            id={entry.id}
            question={entry.question}
            open={openItems.has(entry.id)}
            onToggle={() => toggleItem(entry.id)}
            reducedMotion={reducedMotion}
          >
            <p>{entry.answer}</p>
          </Accordion>
        ))}
      </div>
    </section>
  )
}
