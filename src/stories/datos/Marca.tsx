import { IconCheck, IconMinus, IconX } from '@tabler/icons-react'
import type { Icon } from '@tabler/icons-react'

export type EstadoDeMarca = 'cumple' | 'falta' | 'no cuenta'

const ICONOS: Record<EstadoDeMarca, Icon> = { cumple: IconCheck, falta: IconX, 'no cuenta': IconMinus }
const PALABRAS: Record<EstadoDeMarca, string> = { cumple: 'Cumple', falta: 'Falta', 'no cuenta': 'No cuenta' }

/** Un ✅ o ❌ con palabra, que se lee con Tab y dice al pasar el ratón (y al lector de pantalla) qué hay detrás. */
export function Marca({ estado, texto }: { estado: EstadoDeMarca; texto: string }) {
  const Icono = ICONOS[estado]
  return (
    <span
      tabIndex={0}
      title={texto}
      aria-label={texto}
      className="inline-flex items-center gap-space-xs rounded-radius-sm focus-visible:outline-width-focus focus-visible:outline-border-focus"
    >
      <Icono aria-hidden="true" />
      <span className="text-caption">{PALABRAS[estado]}</span>
    </span>
  )
}
