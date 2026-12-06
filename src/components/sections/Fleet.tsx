import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { fleetVehicles } from '../../data/fleet'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SectionHeading } from '../ui/SectionHeading'
import { VehicleIllustration } from '../ui/VehicleIllustration'
import './phases.css'

export function Fleet() {
  const reducedMotion = useReducedMotion()
  const carouselRef = useRef<HTMLDivElement>(null)

  return (
    <section
      id="fleet"
      className="section shell phase-section fleet-section"
      aria-labelledby="fleet-title"
    >
      <SectionHeading
        id="fleet-title"
        eyebrow="The fleet"
        title="A vehicle for every kind of move"
        subtitle="Four vehicle types, with capacity and typical use shown upfront."
      />
      <div className="fleet-main">
        <div className="fleet-copy">
          <a className="fleet-cta button button-primary" href="#how-it-works">
            How it works <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="fleet-carousel">
          <div className="fleet-controls" aria-label="Fleet carousel controls">
            <button
              type="button"
              className="icon-button fleet-control"
              aria-label="Show previous vehicles"
              onClick={() =>
                carouselRef.current?.scrollBy({ left: -carouselRef.current.clientWidth * 0.72 })
              }
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-button fleet-control"
              aria-label="Show next vehicles"
              onClick={() =>
                carouselRef.current?.scrollBy({ left: carouselRef.current.clientWidth * 0.72 })
              }
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          <motion.div
            ref={carouselRef}
            className="fleet-grid"
            aria-label="Vehicle options"
            initial={reducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          >
            {fleetVehicles.map((vehicle) => (
              <motion.article
                key={vehicle.id}
                className="fleet-card"
                tabIndex={0}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: reducedMotion ? 0.2 : 0.45 },
                  },
                }}
                onPointerMove={(event) => {
                  if (
                    reducedMotion ||
                    !window.matchMedia('(hover: hover) and (pointer: fine)').matches
                  )
                    return
                  const bounds = event.currentTarget.getBoundingClientRect()
                  const x = (event.clientX - bounds.left) / bounds.width - 0.5
                  const y = (event.clientY - bounds.top) / bounds.height - 0.5
                  event.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 2.2}deg) rotateY(${x * 2.2}deg) translateY(-3px)`
                }}
                onPointerLeave={(event) => {
                  event.currentTarget.style.transform = ''
                }}
              >
                <div className="fleet-art">
                  <VehicleIllustration type={vehicle.id} />
                </div>
                <div className="fleet-card-head">
                  <h3>{vehicle.name}</h3>
                  <span className="capacity-chip">{vehicle.capacity}</span>
                </div>
                <p className="typical-use">{vehicle.typicalUse}</p>
                <p className="ideal-line">
                  <strong>Ideal for</strong> {vehicle.idealFor}
                </p>
                <div className="capacity-row">
                  <div className="capacity-label">
                    <span>Typical capacity</span>
                    <span>{vehicle.capacityScale}%</span>
                  </div>
                  <div className="capacity-track" aria-hidden="true">
                    <motion.span
                      initial={{ scaleX: reducedMotion ? 0.65 : 0, opacity: 0.55 }}
                      whileInView={{ scaleX: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: reducedMotion ? 0.22 : 0.8, ease: 'easeOut' }}
                      style={{
                        width: `${vehicle.capacityScale}%`,
                        transformOrigin: 'left center',
                      }}
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
