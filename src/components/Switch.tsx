import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'role'> & {
  /** Texto que describe lo que se activa. Obligatorio, para que se entienda y lo lean los lectores de pantalla. */
  label: string
  /** Ayuda opcional bajo la etiqueta, por ejemplo "Te avisaremos a las 08:00". */
  hint?: string
}

export function Switch({ label, hint, id, checked, disabled, className = '', ...rest }: SwitchProps) {
  const generatedId = useId()
  const switchId = id ?? generatedId
  const hintId = `${switchId}-hint`

  return (
    <div className={`flex items-start justify-between gap-4 ${className}`}>
      <div className="flex flex-col gap-0.5">
        <label htmlFor={switchId} className="text-base font-medium text-gray-900">
          {label}
        </label>
        {hint && (
          <p id={hintId} className="text-sm text-gray-600">
            {hint}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {/* El estado también se dice con texto, no solo con el color. */}
        <span className="text-sm font-medium text-gray-900" aria-hidden="true">
          {checked ? 'Activado' : 'Desactivado'}
        </span>
        <span className="relative inline-flex h-6 w-11 shrink-0">
          <input
            id={switchId}
            type="checkbox"
            role="switch"
            checked={checked}
            disabled={disabled}
            aria-describedby={hint ? hintId : undefined}
            className={[
              'peer absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none rounded-full border border-gray-500 bg-gray-200 transition-colors',
              'checked:border-blue-700 checked:bg-blue-700',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600',
              'disabled:cursor-not-allowed disabled:opacity-50',
            ].join(' ')}
            {...rest}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-sm ring-1 ring-gray-500 transition-transform peer-checked:translate-x-5 peer-checked:ring-blue-700"
          />
        </span>
      </div>
    </div>
  )
}
