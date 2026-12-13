import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'role'> & {
  /** Texto que describe lo que se activa. Obligatorio, para que se entienda y lo lean los lectores de pantalla. */
  label: string
  /** Ayuda opcional bajo la etiqueta, por ejemplo "Todos los días a las 08:00". */
  hint?: string
}

export function Switch({ label, hint, id, className = '', checked, disabled, ...rest }: SwitchProps) {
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

      <span className="relative inline-flex shrink-0 items-center gap-2">
        {/* El estado también se dice con texto: el color nunca va solo. */}
        <span aria-hidden="true" className="w-6 text-right text-sm font-medium text-gray-800">
          {checked ? 'Sí' : 'No'}
        </span>
        <input
          id={switchId}
          type="checkbox"
          role="switch"
          checked={checked}
          disabled={disabled}
          aria-describedby={hint ? hintId : undefined}
          className={[
            'peer h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full border border-gray-500 bg-white',
            'checked:border-blue-700 checked:bg-blue-700',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600',
            'disabled:cursor-not-allowed disabled:border-gray-300 disabled:bg-gray-100',
          ].join(' ')}
          {...rest}
        />
        <span
          aria-hidden="true"
          className={[
            'pointer-events-none absolute right-6 size-4 translate-x-0 rounded-full bg-gray-600 transition-transform',
            'peer-checked:translate-x-5 peer-checked:bg-white peer-disabled:bg-gray-400',
          ].join(' ')}
        />
      </span>
    </div>
  )
}
