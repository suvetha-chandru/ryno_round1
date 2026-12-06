export type FormErrors = Record<string, string>

export function requiredFieldErrors(
  data: FormData,
  fields: { name: string; message: string }[],
): FormErrors {
  const errors: FormErrors = {}
  fields.forEach(({ name, message }) => {
    if (!String(data.get(name) ?? '').trim()) errors[name] = message
  })
  return errors
}

export function focusFirstInvalid(form: HTMLFormElement | null) {
  requestAnimationFrame(() => form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
}

export function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '')
  return digits.length >= 8 && digits.length <= 15 && /^[+0-9()\s-]+$/.test(value)
}
