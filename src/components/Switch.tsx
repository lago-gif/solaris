import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'role'> & {
  /** Texto que describe lo que activa, por ejemplo "Ibuprofeno 600 mg, 08:00". Obligatorio. */
  label: string
  /** Ayuda opcional bajo la etiqueta, por ejemplo "Todos los días". */
  hint?: string
}

export function Switch({ label, hint, id, className = '', checked, defaultChecked, ...rest }: SwitchProps) {
  const generatedId = useId()
  const switchId = id ?? generatedId
  const hintId = `${switchId}-hint`
  const isOn = checked ?? defaultChecked ?? false

  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <label htmlFor={switchId} className="flex flex-col gap-0.5">
        <span className="text-base font-medium text-gray-900">{label}</span>
        {hint && (
          <span id={hintId} className="text-sm text-gray-600">
            {hint}
          </span>
        )}
      </label>

      <span className="flex shrink-0 items-center gap-2">
        {/* El estado también se escribe: el color nunca va solo. */}
        <span aria-hidden="true" className="w-16 text-right text-sm font-medium text-gray-800" data-state={isOn ? 'on' : 'off'}>
          {isOn ? 'Activado' : 'Desactivado'}
        </span>
        <span className="relative inline-flex h-7 w-12 shrink-0">
          <input
            id={switchId}
            type="checkbox"
            role="switch"
            checked={checked}
            defaultChecked={defaultChecked}
            aria-describedby={hint ? hintId : undefined}
            className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-full border border-gray-500 bg-white checked:border-blue-700 checked:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-400"
            {...rest}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 left-1 size-5 rounded-full bg-gray-700 transition-transform peer-checked:translate-x-5 peer-checked:bg-white peer-disabled:bg-gray-400"
          />
        </span>
      </span>
    </div>
  )
}
