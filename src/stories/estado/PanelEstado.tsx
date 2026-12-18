import { IconCheck, IconMinus, IconX } from '@tabler/icons-react'
import type { Icon } from '@tabler/icons-react'
import { Badge } from '@/components'
import metricas from '../../../metrics/metrics.json'
import { CRITERIOS, filasDe, textoDeCelda } from './datos'
import type { Celda, EstadoDeComponente, Metricas } from './datos'

// Página Datos/Estado de componentes: lee metrics/metrics.json (lo escribe `npm run checks`).
// Una fila por componente: su estado, un ✅ o ❌ por criterio y por Figma, y qué falta al pasar el ratón.

const VARIANTE: Record<EstadoDeComponente, 'neutral' | 'info' | 'success' | 'danger'> = {
  draft: 'neutral',
  beta: 'info',
  stable: 'success',
  deprecated: 'danger',
}

function Marca({ celda }: { celda: Celda }) {
  const Icono: Icon = !celda.cuenta ? IconMinus : celda.cumple ? IconCheck : IconX
  const palabra = !celda.cuenta ? 'No cuenta' : celda.cumple ? 'Cumple' : 'Falta'
  const texto = textoDeCelda(celda)
  return (
    <span
      tabIndex={0}
      title={texto}
      aria-label={texto}
      className="inline-flex items-center gap-space-xs rounded-radius-sm focus-visible:outline-width-focus focus-visible:outline-border-focus"
    >
      <Icono aria-hidden="true" />
      <span className="text-caption">{palabra}</span>
    </span>
  )
}

export function PanelEstado({ datos = metricas }: { datos?: Metricas }) {
  const filas = filasDe(datos)
  return (
    <main className="flex flex-col gap-space-xl bg-background-neutral p-space-xl font-sans text-text-neutral">
      <header className="flex flex-col gap-space-sm">
        <h1 className="text-heading font-heading text-text-neutral">Estado de los componentes</h1>
        <p className="max-w-3xl text-body text-text-neutral-subtle">
          Se calcula con <code>npm run checks</code> según el ADR-004 y nunca se edita a mano. Pasa el ratón, o usa Tab, por una casilla para ver qué falta. Datos del {datos.generado}.
        </p>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Estado de cada componente y criterios que cumple</caption>
          <thead>
            <tr>
              <th scope="col" className="p-space-sm text-label font-label">Componente</th>
              <th scope="col" className="p-space-sm text-label font-label">Estado</th>
              {CRITERIOS.map((c) => (
                <th key={c} scope="col" className="p-space-sm text-label font-label">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((f) => (
              <tr key={f.componente} className="border-width-default border-border-neutral">
                <th scope="row" className="p-space-sm text-label font-label">
                  {f.componente}
                </th>
                <td className="p-space-sm">
                  <Badge size="sm" variant={VARIANTE[f.estado]}>
                    {f.estado}
                  </Badge>
                </td>
                {f.celdas.map((c) => (
                  <td key={c.nombre} className="p-space-sm">
                    <Marca celda={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
