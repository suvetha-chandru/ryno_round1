import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

interface AccordionProps {
  id: string
  question: string
  open: boolean
  onToggle: () => void
  children: ReactNode
  reducedMotion: boolean
}

export function Accordion({
  id,
  question,
  open,
  onToggle,
  children,
  reducedMotion,
}: AccordionProps) {
  const buttonId = `accordion-button-${id}`
  const panelId = `accordion-panel-${id}`

  return (
    <article className={`accordion-item ${open ? 'accordion-open' : ''}`}>
      <h3>
        <button
          className="accordion-trigger"
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span>{question}</span>
          <ChevronDown size={20} aria-hidden="true" />
        </button>
      </h3>
      <div
        className="accordion-panel"
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        style={{ transitionDuration: reducedMotion ? '0ms' : '220ms' }}
      >
        <div className="accordion-panel-inner">{children}</div>
      </div>
    </article>
  )
}
