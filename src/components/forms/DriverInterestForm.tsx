import { useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { TextField } from '../ui/TextField'
import {
  focusFirstInvalid,
  isValidPhone,
  requiredFieldErrors,
  type FormErrors,
} from '../../lib/formValidation'

const requiredFields = [
  { name: 'name', message: 'Enter your name.' },
  { name: 'phone', message: 'Enter a phone number.' },
  { name: 'area', message: 'Enter a city or area.' },
  { name: 'partnerType', message: 'Choose driver or fleet owner.' },
  { name: 'vehicleType', message: 'Choose a vehicle type.' },
]

export function DriverInterestForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<FormErrors>({})
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const nextErrors = requiredFieldErrors(data, requiredFields)
    const phone = String(data.get('phone') ?? '').trim()
    if (phone && !isValidPhone(phone)) nextErrors.phone = 'Enter a valid phone number.'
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
        <h3>Thanks for your interest.</h3>
        <p>This is a concept project, so nothing was sent.</p>
        <button
          type="button"
          className="button button-secondary form-reset"
          onClick={() => {
            setErrors({})
            setSent(false)
          }}
        >
          Reset details
        </button>
      </div>
    )
  }

  const radioDescription = errors.partnerType ? 'partner-type-error' : undefined
  return (
    <form className="enquiry-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="form-fields-two">
        <TextField
          id="driver-name"
          name="name"
          label="Your name"
          autoComplete="name"
          required
          error={errors.name}
        />
        <TextField
          id="driver-phone"
          name="phone"
          label="Phone number"
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          required
          error={errors.phone}
        />
      </div>
      <div className="form-fields-two">
        <TextField
          id="driver-area"
          name="area"
          label="City or area"
          placeholder="e.g. Bengaluru"
          required
          error={errors.area}
        />
        <TextField
          id="driver-vehicle"
          as="select"
          name="vehicleType"
          label="Vehicle type"
          defaultValue=""
          required
          error={errors.vehicleType}
        >
          <option value="" disabled>
            Choose a vehicle
          </option>
          <option>2-Wheeler</option>
          <option>3-Wheeler</option>
          <option>Mini truck</option>
          <option>Truck</option>
        </TextField>
      </div>
      <fieldset
        className="partner-type-field"
        aria-describedby={radioDescription}
        aria-invalid={Boolean(errors.partnerType)}
      >
        <legend className="field-label">I am a</legend>
        <div className="radio-options">
          <label>
            <input
              type="radio"
              name="partnerType"
              value="driver"
              required
              aria-invalid={Boolean(errors.partnerType)}
              aria-describedby={radioDescription}
            />
            Driver
          </label>
          <label>
            <input
              type="radio"
              name="partnerType"
              value="fleet-owner"
              required
              aria-invalid={Boolean(errors.partnerType)}
              aria-describedby={radioDescription}
            />
            Fleet owner
          </label>
        </div>
        {errors.partnerType && (
          <p className="field-error" id="partner-type-error" role="alert">
            {errors.partnerType}
          </p>
        )}
      </fieldset>
      <button className="button button-primary form-submit" type="submit">
        Share interest <ArrowRight size={17} aria-hidden="true" />
      </button>
      <p className="driver-disclaimer">
        This is an expression of interest, not an application. No earnings are guaranteed.
      </p>
      <p className="form-footnote">We do not ask for licence or identity numbers here.</p>
    </form>
  )
}
