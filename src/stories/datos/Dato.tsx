import type { ReactNode } from 'react'
import { Badge, Card } from '@/components'
import { verNota, veredicto } from './formato'
import type { Nota } from './tipos'

/**
 * Un número con su explicación siempre a la vista: qué mide y cómo se calcula.
 * El veredicto (Muy bien, Bien, Mejorable, Crítico) va en palabras además del color.
 */
export function Dato({ titulo, valor, sobre, explicacion, pie, nivel = 3 }: { titulo: string; valor: string; sobre?: string; explicacion: ReactNode; pie?: ReactNode; nivel?: 2 | 3 }) {
  return (
    <Card title={titulo} headingLevel={nivel}>
      <div className="flex flex-col gap-space-sm">
        <p className="text-display font-heading text-text-neutral">
          {valor}
          {sobre && <span className="text-body text-text-neutral-subtle"> {sobre}</span>}
        </p>
        {pie}
        <p className="text-caption text-text-neutral-subtle">
          <strong className="font-label text-text-neutral">Cómo se calcula: </strong>
          {explicacion}
        </p>
      </div>
    </Card>
  )
}

/** Un Dato cuyo valor es una nota sobre 10, con su veredicto en palabras. */
export function DatoNota({ titulo, nota, explicacion, pie }: { titulo: string; nota: Nota; explicacion: ReactNode; pie?: ReactNode }) {
  const v = veredicto(nota)
  return (
    <Dato
      titulo={titulo}
      valor={verNota(nota)}
      sobre={nota === null ? undefined : 'de 10'}
      explicacion={explicacion}
      pie={
        <div className="flex flex-wrap items-center gap-space-xs">
          <Badge size="sm" variant={v.variante}>
            {v.texto}
          </Badge>
          {pie}
        </div>
      }
    />
  )
}
