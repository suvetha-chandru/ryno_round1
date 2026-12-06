import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'

interface BaseFieldProps {
  id: string
  label: string
  hint?: string
  error?: string
}

type InputFieldProps = BaseFieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & { as?: 'input'; children?: never }
type SelectFieldProps = BaseFieldProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> & { as: 'select'; children: ReactNode }
type TextareaFieldProps = BaseFieldProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> & { as: 'textarea'; children?: never }
export type TextFieldProps = InputFieldProps | SelectFieldProps | TextareaFieldProps

function FieldFrame({
  id,
  label,
  hint,
  error,
  children,
}: BaseFieldProps & { children: ReactNode }) {
  return (
    <div className={`form-field ${error ? 'form-field-error' : ''}`}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      {children}
      {hint && (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function fieldAccessibility(id: string, hint?: string, error?: string) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  return {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
  }
}

export function TextField(props: TextFieldProps) {
  if (props.as === 'select') {
    const { as, label, hint, error, children, ...attributes } = props
    void as
    return (
      <FieldFrame id={props.id} label={label} hint={hint} error={error}>
        <select
          {...attributes}
          id={props.id}
          className="form-control"
          {...fieldAccessibility(props.id, hint, error)}
        >
          {children}
        </select>
      </FieldFrame>
    )
  }
  if (props.as === 'textarea') {
    const { as, label, hint, error, children, ...attributes } = props
    void as
    void children
    return (
      <FieldFrame id={props.id} label={label} hint={hint} error={error}>
        <textarea
          {...attributes}
          id={props.id}
          className="form-control form-textarea"
          {...fieldAccessibility(props.id, hint, error)}
        />
      </FieldFrame>
    )
  }

  const { as, label, hint, error, children, ...attributes } = props
  void as
  void children
  return (
    <FieldFrame id={props.id} label={label} hint={hint} error={error}>
      <input
        {...attributes}
        id={props.id}
        className="form-control"
        {...fieldAccessibility(props.id, hint, error)}
      />
    </FieldFrame>
  )
}
