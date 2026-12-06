import {
  BadgeCheck,
  Check,
  Clock3,
  IndianRupee,
  MapPin,
  Navigation,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { sampleFare, trustFeatures } from '../../data/trust'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SectionHeading } from '../ui/SectionHeading'
import './phase5.css'

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})
const trustIcons = { verified: ShieldCheck, tracking: Navigation, fares: IndianRupee }
const totalFare = sampleFare.reduce((total, item) => total + item.amount, 0)

export function Trust() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="trust"
      className="section shell phase5-section trust-section"
      aria-labelledby="trust-title"
    >
      <SectionHeading
        id="trust-title"
        eyebrow="Designed around trust"
        title="Clear details at every handover"
        subtitle="A thoughtful delivery experience starts with knowing who, where and what."
      />
      <div className="trust-grid">
        {trustFeatures.map((feature) => {
          const Icon = trustIcons[feature.id]
          return (
            <article key={feature.id} className={`trust-card trust-card-${feature.id}`}>
              <span className="trust-icon">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              {feature.id === 'verified' && (
                <div className="driver-visual">
                  <div className="illustrative-label">Illustrative</div>
                  <div className="trust-driver-profile">
                    <span className="trust-avatar">AK</span>
                    <span className="trust-driver-name">
                      <strong>Asha K.</strong>
                      <small>Delivery partner</small>
                    </span>
                    <span className="trust-rating">
                      <Star size={14} fill="currentColor" aria-hidden="true" />
                      4.9
                    </span>
                  </div>
                  <div className="vehicle-number">
                    <span>Vehicle</span>
                    <strong>KA 00 XX 0000</strong>
                  </div>
                  <ul className="check-chips">
                    <li>
                      <Check size={13} aria-hidden="true" />
                      Driving licence checked
                    </li>
                    <li>
                      <Check size={13} aria-hidden="true" />
                      Vehicle RC checked
                    </li>
                    <li>
                      <Check size={13} aria-hidden="true" />
                      Identity checked
                    </li>
                  </ul>
                </div>
              )}

              {feature.id === 'tracking' && (
                <div className={`tracking-visual ${reducedMotion ? 'tracking-paused' : ''}`}>
                  <span className="illustrative-label">Illustrative route</span>
                  <svg
                    viewBox="0 0 320 150"
                    role="img"
                    aria-label="Illustrative route between a pickup and drop-off"
                  >
                    <path
                      className="tracking-road"
                      d="M22 114H92C128 114 126 43 171 43h38c40 0 30 63 89 63"
                    />
                    <path
                      className="tracking-progress"
                      d="M22 114H92C128 114 126 43 171 43h38c40 0 30 63 89 63"
                    />
                    <circle className="tracking-pin" cx="22" cy="114" r="8" />
                    <circle className="tracking-pin tracking-pin-end" cx="298" cy="106" r="8" />
                    <circle className="tracking-dot" r="6" />
                  </svg>
                  <div className="tracking-labels">
                    <span>
                      <MapPin size={14} />
                      Pickup
                    </span>
                    <span>Drop-off</span>
                  </div>
                  <p>Route details can help you follow progress along the way.</p>
                </div>
              )}

              {feature.id === 'fares' && (
                <div className="fare-visual">
                  <div className="illustrative-label">
                    <Clock3 size={13} aria-hidden="true" />
                    Sample fare
                  </div>
                  <div className="fare-route">
                    <MapPin size={15} aria-hidden="true" /> Koramangala <span>→</span> Indiranagar
                  </div>
                  <dl>
                    {sampleFare.map((item) => (
                      <div key={item.label}>
                        <dt>{item.label}</dt>
                        <dd>{currency.format(item.amount)}</dd>
                      </div>
                    ))}
                    <div className="fare-total">
                      <dt>Sample total</dt>
                      <dd>{currency.format(totalFare)}</dd>
                    </div>
                  </dl>
                  <p>Illustrative local trip estimate, not a live quote.</p>
                </div>
              )}
            </article>
          )
        })}
      </div>
      <p className="trust-small-note">
        <BadgeCheck size={15} aria-hidden="true" /> Checks shown are examples only. No personal
        documents are displayed.
      </p>
    </section>
  )
}
