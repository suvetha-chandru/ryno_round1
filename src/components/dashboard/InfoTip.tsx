import { useId, useState } from 'react'
import { Info } from 'lucide-react'

export function InfoTip({ text }: { text: string }) {
  const id = useId()
  const [open, setOpen] = useState(false)

  return (
    <span className="info-tip">
      <button
        className="info-tip-trigger"
        type="button"
        aria-label="About this measure"
        aria-describedby={id}
        aria-expanded={open}
        onPointerEnter={() => setOpen(true)}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse' && document.activeElement !== event.currentTarget)
            setOpen(false)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setOpen(false)
            event.currentTarget.blur()
          }
        }}
      >
        <Info size={15} aria-hidden="true" />
      </button>
      <span className="info-tip-popover" id={id} role="tooltip" hidden={!open}>
        {text}
      </span>
    </span>
  )
}
