import { useEffect, useRef, useState } from 'react'
import { Check, PackageCheck, Pause, Play, Search, ShieldCheck, Truck } from 'lucide-react'
import { motion } from 'framer-motion'
import { deliverySteps } from '../../data/steps'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SectionHeading } from '../ui/SectionHeading'
import './phases.css'

const icons = [PackageCheck, Search, Truck, Truck, ShieldCheck, Check]

export function HowItWorks() {
  const reducedMotion = useReducedMotion()
  const { ref: sectionRef, inView } = useInView<HTMLElement>('100px')
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(reducedMotion)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [progress, setProgress] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    if (paused || reducedMotion || !inView || hovered || focused) return
    const started = performance.now()
    const duration = 4000
    const tick = () => setProgress(Math.min(100, ((performance.now() - started) / duration) * 100))
    const progressTimer = window.setInterval(tick, 50)
    const stepTimer = window.setInterval(() => {
      setActive((current) => (current + 1) % deliverySteps.length)
      setProgress(0)
    }, duration)
    return () => {
      window.clearInterval(progressTimer)
      window.clearInterval(stepTimer)
    }
  }, [paused, reducedMotion, inView, hovered, focused, active])

  const selectStep = (index: number) => {
    setActive(index)
    setProgress(0)
  }

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    let next = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
      next = (index + 1) % deliverySteps.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      next = (index - 1 + deliverySteps.length) % deliverySteps.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = deliverySteps.length - 1
    else return
    event.preventDefault()
    selectStep(next)
    tabRefs.current[next]?.focus()
  }

  const step = deliverySteps[active]
  const Icon = icons[active]
  const isPaused = paused || reducedMotion
  const shouldPause = isPaused || hovered || focused

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="section shell phase-section how-section"
      aria-labelledby="how-title"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
    >
      <SectionHeading
        id="how-title"
        eyebrow="How it works"
        title="Six clear steps, from booking to handover"
        subtitle="An illustrative journey for a typical Bengaluru delivery."
      />
      <div className="tracker-layout">
        <div className="step-column">
          <div className="tracker-toolbar">
            <span className={`tracker-state ${shouldPause ? 'is-paused' : ''}`}>
              {shouldPause ? 'Paused' : 'Auto playing'}
            </span>
            <button
              type="button"
              className="pause-button"
              aria-label={isPaused ? 'Play delivery tracker' : 'Pause delivery tracker'}
              aria-pressed={isPaused}
              disabled={reducedMotion}
              onClick={() => setPaused((current) => !current)}
            >
              {isPaused ? (
                <Play size={16} aria-hidden="true" />
              ) : (
                <Pause size={16} aria-hidden="true" />
              )}
              {isPaused ? 'Play' : 'Pause'}
            </button>
          </div>
          <div
            className="step-tabs"
            role="tablist"
            aria-label="Delivery steps"
            aria-orientation="horizontal"
          >
            {deliverySteps.map((item, index) => {
              const StepIcon = icons[index]
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node
                  }}
                  type="button"
                  role="tab"
                  id={`step-tab-${item.id}`}
                  aria-selected={active === index}
                  aria-controls={`step-panel-${item.id}`}
                  tabIndex={active === index ? 0 : -1}
                  className={`step-tab ${active === index ? 'active' : ''}`}
                  onClick={() => selectStep(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                >
                  <span className="step-number">{index + 1}</span>
                  <span className="step-icon">
                    <StepIcon size={19} />
                  </span>
                  <span className="step-text">
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </span>
                </button>
              )
            })}
          </div>
          <div className="active-progress" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <motion.div
          key={step.id}
          className="phone-preview"
          role="tabpanel"
          id={`step-panel-${step.id}`}
          aria-labelledby={`step-tab-${step.id}`}
          initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.18 : 0.35 }}
        >
          <div className="preview-head">
            <span>Delivery view</span>
            <span className="illustrative-badge">Illustrative</span>
          </div>
          <div className="preview-status">
            <span className="status-dot" />
            <div>
              <small>Current status</small>
              <strong>{step.status}</strong>
            </div>
            <b>{step.eta}</b>
          </div>
          <div className="route-map">
            <div className="route-grid" aria-hidden="true" />
            <span className="route-pin pickup">
              <span>Pickup</span>
            </span>
            <span className="route-pin drop">
              <span>Drop</span>
            </span>
            <svg viewBox="0 0 260 160" aria-hidden="true">
              <motion.path
                d={active >= 4 ? 'M35 120C80 120 86 48 225 48' : 'M35 120C100 120 116 78 190 58'}
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: active >= 4 ? 1 : 0.75, opacity: 1 }}
                transition={{ duration: reducedMotion ? 0.18 : 0.55, ease: 'easeOut' }}
              />
              <circle cx="190" cy="58" r="7" />
            </svg>
            <Icon className="route-vehicle" size={28} />
          </div>
          <div className="driver-card">
            <div className="driver-avatar" aria-hidden="true">
              AK
            </div>
            <div>
              <strong>Arjun K.</strong>
              <small>Verified driver</small>
            </div>
            <span className="verified-chip">
              <ShieldCheck size={14} /> Verified
            </span>
          </div>
        </motion.div>
      </div>
      <p className="sr-only" aria-live="polite">
        Step {active + 1}: {step.title}. {step.description}
      </p>
    </section>
  )
}
