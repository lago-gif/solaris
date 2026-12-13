import { useId } from 'react'
import type { ButtonHTMLAttributes } from 'react'

export type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'role' | 'children'> & {
  /** Texto que describe lo que activa o desactiva. Obligatorio, para que se entienda y lo lean los lectores de pantalla. */
  label: string
  /** Ayuda opcional bajo la etiqueta, por ejemplo "Todos los días a las 08:00". */
  hint?: string
  /** Si está activado. */
  checked: boolean
  /** Se llama con el nuevo valor al pulsar el interruptor. */
  onChange: (checked: boolean) => void
}

export function Switch({ label, hint, checked, onChange, id, disabled, className = '', ...rest }: SwitchProps) {
  const generatedId = useId()
  const switchId = id ?? generatedId
  const labelId = `${switchId}-label`
  const hintId = `${switchId}-hint`

  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div className="flex flex-col gap-0.5">
        <span id={labelId} className="text-base font-medium text-gray-900">
          {label}
        </span>
        {hint && (
          <span id={hintId} className="text-sm text-gray-600">
            {hint}
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {/* El estado también se dice con texto: el color nunca va solo. */}
        <span aria-hidden="true" className="w-20 text-right text-sm font-medium text-gray-800">
          {checked ? 'Activado' : 'Desactivado'}
        </span>
        <button
          id={switchId}
          type="button"
          role="switch"
          aria-checked={checked}
          aria-labelledby={labelId}
          aria-describedby={hint ? hintId : undefined}
          disabled={disabled}
          onClick={() => onChange(!checked)}
          className={[
            'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600',
            'disabled:cursor-not-allowed disabled:opacity-50',
            checked ? 'border-blue-700 bg-blue-700' : 'border-gray-500 bg-gray-200',
          ].join(' ')}
          {...rest}
        >
          <span
            aria-hidden="true"
            className={`inline-block size-5 rounded-full shadow-sm transition-transform ${
              checked ? 'translate-x-6 bg-white' : 'translate-x-0.5 bg-gray-700'
            }`}
          />
        </button>
      </div>
    </div>
  )
}
