import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'
import clsx from 'clsx'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  description?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, description, error, className, id, ...props }, ref) => {
    const inputId = id ?? props.name
    return (
      <label className="mm-input-wrapper" htmlFor={inputId}>
        {label && <div className="mm-input-label">{label}</div>}
        {description && <div className="mm-input-description">{description}</div>}
        <input
          id={inputId}
          ref={ref}
          className={clsx('mm-input', { 'mm-input-error': !!error }, className)}
          {...props}
        />
        {error && <div className="mm-input-error-text">{error}</div>}
      </label>
    )
  },
)

Input.displayName = 'Input'

