import { useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { TextField } from '../ui/TextField'
import {
  focusFirstInvalid,
  isValidEmail,
  requiredFieldErrors,
  type FormErrors,
} from '../../lib/formValidation'

const requiredFields = [
  { name: 'name', message: 'Enter your name.' },
  { name: 'workEmail', message: 'Enter your work email.' },
  { name: 'businessName', message: 'Enter your business name.' },
  { name: 'pickupArea', message: 'Enter a pickup area.' },
  { name: 'frequency', message: 'Choose a delivery frequency.' },
  { name: 'moveDetails', message: 'Tell us what you need to move.' },
  { name: 'consent', message: 'Please confirm this is a concept enquiry.' },
]

export function BusinessEnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<FormErrors>({})
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const nextErrors = requiredFieldErrors(data, requiredFields)
    const email = String(data.get('workEmail') ?? '').trim()
    if (email && !isValidEmail(email)) nextErrors.workEmail = 'Enter a valid email address.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      focusFirstInvalid(form)
      return
    }
    setSent(true)
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <span className="success-icon">
          <Check size={20} aria-hidden="true" />
        </span>
        <h3>Thanks for sharing your needs.</h3>
        <p>This is a concept project, so nothing was sent.</p>
        <button
          type="button"
          className="button button-secondary form-reset"
          onClick={() => {
            setErrors({})
            setSent(false)
          }}
        >
          Reset enquiry
        </button>
      </div>
    )
  }

  return (
    <form className="enquiry-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="form-fields-two">
        <TextField
          id="business-name"
          name="name"
          label="Your name"
          autoComplete="name"
          required
          error={errors.name}
        />
        <TextField
          id="business-email"
          name="workEmail"
          label="Work email"
          type="email"
          autoComplete="email"
          required
          error={errors.workEmail}
        />
      </div>
      <div className="form-fields-two">
        <TextField
          id="business-company"
          name="businessName"
          label="Business name"
          autoComplete="organization"
          required
          error={errors.businessName}
        />
        <TextField
          id="business-area"
          name="pickupArea"
          label="Pickup area"
          placeholder="e.g. Indiranagar"
          required
          error={errors.pickupArea}
        />
      </div>
      <TextField
        id="business-frequency"
        as="select"
        name="frequency"
        label="Delivery frequency"
        defaultValue=""
        required
        error={errors.frequency}
      >
        <option value="" disabled>
          Choose a frequency
        </option>
        <option>One-off</option>
        <option>A few times a month</option>
        <option>Weekly</option>
        <option>Several times a week</option>
        <option>Daily</option>
      </TextField>
      <TextField
        id="business-move"
        as="textarea"
        name="moveDetails"
        label="What do you need to move?"
        rows={2}
        hint="A short note helps us understand the route."
        required
        error={errors.moveDetails}
      />
      <div className="consent-field">
        <label htmlFor="business-consent">
          <input
            id="business-consent"
            name="consent"
            type="checkbox"
            value="yes"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'business-consent-error' : undefined}
          />
          <span>I understand this is a non-functional concept form.</span>
        </label>
        {errors.consent && (
          <p className="field-error" id="business-consent-error" role="alert">
            {errors.consent}
          </p>
        )}
      </div>
      <button className="button button-primary form-submit" type="submit">
        Send an enquiry <ArrowRight size={17} aria-hidden="true" />
      </button>
      <p className="form-footnote">No message is sent or stored.</p>
    </form>
  )
}
