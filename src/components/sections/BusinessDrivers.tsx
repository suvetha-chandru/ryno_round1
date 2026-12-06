import { useEffect, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight, BriefcaseBusiness, Truck } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { BusinessEnquiryForm } from '../forms/BusinessEnquiryForm'
import { DriverInterestForm } from '../forms/DriverInterestForm'
import './phase5.css'

export function BusinessDrivers() {
  const [activeForm, setActiveForm] = useState<'business' | 'drivers'>('business')

  useEffect(() => {
    const syncWithHash = () => {
      if (window.location.hash === '#drivers') setActiveForm('drivers')
      else if (window.location.hash === '#business') setActiveForm('business')
    }
    syncWithHash()
    window.addEventListener('hashchange', syncWithHash)
    return () => window.removeEventListener('hashchange', syncWithHash)
  }, [])

  const handleSwitchKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const next = activeForm === 'business' ? 'drivers' : 'business'
    setActiveForm(next)
    event.currentTarget.parentElement
      ?.querySelector<HTMLButtonElement>(`[data-form-choice="${next}"]`)
      ?.focus()
  }

  return (
    <section
      id="business"
      className="section shell phase5-section business-driver-section"
      aria-labelledby="business-driver-title"
    >
      <SectionHeading
        id="business-driver-title"
        eyebrow="For work and for the road"
        title="Make everyday goods movement feel simpler"
        subtitle="Share a business delivery need, or tell us you are interested in driving."
      />
      <div className="partner-switch" role="group" aria-label="Choose a form">
        <button
          type="button"
          data-form-choice="business"
          aria-pressed={activeForm === 'business'}
          aria-controls="business-form-panel"
          onClick={() => setActiveForm('business')}
          onKeyDown={handleSwitchKey}
        >
          Business
        </button>
        <button
          type="button"
          data-form-choice="drivers"
          aria-pressed={activeForm === 'drivers'}
          aria-controls="drivers"
          onClick={() => setActiveForm('drivers')}
          onKeyDown={handleSwitchKey}
        >
          Drivers
        </button>
      </div>
      <div className="business-driver-grid">
        <article
          id="business-form-panel"
          className="partner-card business-partner-card"
          data-active={activeForm === 'business'}
          aria-labelledby="business-card-title"
        >
          <div className="partner-card-heading">
            <span className="partner-icon">
              <BriefcaseBusiness size={22} aria-hidden="true" />
            </span>
            <span className="illustrative-label">Business</span>
          </div>
          <h3 id="business-card-title">Local orders, stock runs and recurring routes</h3>
          <p>
            Share what your team moves around Bengaluru. This sample enquiry form stays on this
            page.
          </p>
          <BusinessEnquiryForm />
        </article>

        <article
          id="drivers"
          className="partner-card driver-partner-card"
          data-active={activeForm === 'drivers'}
          aria-labelledby="drivers-card-title"
        >
          <div className="partner-card-heading">
            <span className="partner-icon partner-icon-mint">
              <Truck size={22} aria-hidden="true" />
            </span>
            <span className="illustrative-label">Drivers & fleet owners</span>
          </div>
          <h3 id="drivers-card-title">Interested in moving goods around the city?</h3>
          <p>
            Let us know the area and vehicle type you work with. No documents are requested here.
          </p>
          <DriverInterestForm />
          <a className="partner-link" href="#faq">
            See driver FAQs <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  )
}
