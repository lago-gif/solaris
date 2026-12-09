import { useId, useState } from 'react'
import type { ChangeEvent, InputHTMLAttributes } from 'react'

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'role' | 'children'> & {
  /** Texto que nombra la opción, siempre visible al lado del interruptor. Obligatorio: es su nombre accesible. */
  label: string
}

export function Switch({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  id,
  className = '',
  ...rest
}: SwitchProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  // Si quien lo usa no pasa `checked`, el interruptor guarda su propio estado.
  const [innerChecked, setInnerChecked] = useState(defaultChecked)
  const estaActivado = checked ?? innerChecked

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInnerChecked(event.target.checked)
    onChange?.(event)
  }

  // Cada clase es un token de componente (tokens/tokens.json → component.switch).
  // El hover solo se aplica si no está desactivado.
  const track = disabled
    ? 'bg-switch-track-background-disabled border-switch-track-border-disabled'
    : estaActivado
      ? 'border-switch-track-border-checked bg-switch-track-background-checked group-hover:bg-switch-track-background-checked-hover'
      : 'border-switch-track-border bg-switch-track-background'
  const thumb = disabled
    ? 'bg-switch-thumb-background-disabled'
    : estaActivado
      ? 'bg-switch-thumb-background-checked'
      : 'bg-switch-thumb-background group-hover:bg-switch-thumb-background-hover'

  return (
    <label
      htmlFor={inputId}
      className={`group inline-flex items-center gap-switch-gap ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      {/* El interruptor de verdad es una casilla nativa con role="switch": recibe el foco con Tab y se cambia con Espacio. */}
      <input
        {...rest}
        id={inputId}
        type="checkbox"
        role="switch"
        checked={estaActivado}
        disabled={disabled}
        onChange={handleChange}
        className="peer sr-only"
      />
      {/* Carril y bolita: solo dibujo, ocultos al lector de pantalla. El anillo de foco doble sale del campo con el teclado. */}
      <span
        aria-hidden="true"
        className={[
          'relative inline-block shrink-0 h-switch-track-height w-switch-track-width rounded-switch-radius border-width-switch-track-border-width',
          'peer-focus-visible:focus-ring-switch',
          track,
        ].join(' ')}
      >
        <span
          className={[
            'absolute top-switch-thumb-offset left-switch-thumb-offset size-switch-thumb-size rounded-switch-radius',
            estaActivado ? 'translate-x-switch-thumb-travel' : '',
            thumb,
          ].join(' ')}
        />
      </span>
      <span
        className={`text-switch-label-font-size leading-switch-label-line-height ${disabled ? 'text-switch-label-text-disabled' : 'text-switch-label-text'}`}
      >
        {label}
      </span>
    </label>
  )
}
