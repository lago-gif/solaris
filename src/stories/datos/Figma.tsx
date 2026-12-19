import { Badge, Card } from '@/components'
import metricas from '../../../metrics/metrics.json'
import { DatoNota } from './Dato'
import { Grafico } from './Grafico'
import { Pagina, Rejilla, Seccion } from './Pagina'
import { verFecha } from './formato'
import type { EstadoEnFigma, MetricasDelDS } from './tipos'

// Página Datos/Figma: cada componente alineado, desfasado o sin pasar, y en qué propiedades difiere.

const ESTADOS: Record<EstadoEnFigma, { variante: 'success' | 'warning' | 'neutral'; texto: string; explicacion: string }> = {
  alineado: { variante: 'success', texto: 'Alineado', explicacion: 'Está en figma/components.json y nombre, tipo, valores, valor por defecto y orden de cada propiedad coinciden con docs/figma-map.md.' },
  desfasado: { variante: 'warning', texto: 'Desfasado', explicacion: 'Está en Figma, pero alguna propiedad no coincide con docs/figma-map.md. Se arregla en Figma con la skill components-to-figma, no en el código.' },
  'sin pasar': { variante: 'neutral', texto: 'Sin pasar', explicacion: 'Todavía no consta en figma/components.json: no ha pasado a Figma.' },
}

export function FigmaPagina({ datos = metricas as unknown as MetricasDelDS }: { datos?: MetricasDelDS }) {
  const { latest, history } = datos.figma
  const filas = Object.entries(latest.porComponente)

  return (
    <Pagina
      titulo="Figma"
      intro={
        <>
          Si lo que hay en Figma dice lo mismo que el código. La fuente de verdad son los tokens, los contratos y <code>docs/figma-map.md</code>; si no coinciden, se actualiza Figma. Datos del {verFecha(latest.fecha)}.
        </>
      }
    >
      <Seccion titulo="Resumen">
        <Rejilla>
          <DatoNota
            titulo="Nota de Figma"
            nota={latest.nota}
            explicacion={`componentes alineados más el conjunto de las variables (cuenta como una unidad más), entre el total de unidades. Hoy: ${latest.alineados} componentes alineados, ${latest.desfasados} desfasados y ${latest.sinPasar} sin pasar; variables ${latest.tokens.alineados ? 'alineadas' : 'desfasadas'}.`}
          />
          {(Object.keys(ESTADOS) as EstadoEnFigma[]).map((e) => (
            <Card key={e} title={ESTADOS[e].texto} headingLevel={3}>
              <div className="flex flex-col gap-space-sm">
                <Badge size="sm" variant={ESTADOS[e].variante}>
                  {ESTADOS[e].texto}
                </Badge>
                <p className="text-caption text-text-neutral-subtle">
                  <strong className="font-label text-text-neutral">Qué significa: </strong>
                  {ESTADOS[e].explicacion}
                </p>
              </div>
            </Card>
          ))}
        </Rejilla>
      </Seccion>

      <Seccion titulo="Componente a componente" intro="Qué propiedades difieren entre Figma y docs/figma-map.md, y en qué.">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Estado de cada componente en Figma y propiedades que difieren</caption>
            <thead>
              <tr>
                <th scope="col" className="p-space-sm text-label font-label">Componente</th>
                <th scope="col" className="p-space-sm text-label font-label">Estado</th>
                <th scope="col" className="p-space-sm text-label font-label">Propiedades que difieren</th>
                <th scope="col" className="p-space-sm text-label font-label">En qué</th>
              </tr>
            </thead>
            <tbody>
              {filas.map(([nombre, c]) => (
                <tr key={nombre} className="border-width-default border-border-neutral align-top">
                  <th scope="row" className="p-space-sm text-label font-label">{nombre}</th>
                  <td className="p-space-sm">
                    <Badge size="sm" variant={ESTADOS[c.estado].variante}>
                      {ESTADOS[c.estado].texto}
                    </Badge>
                  </td>
                  <td className="p-space-sm text-body">{c.propiedades.length ? c.propiedades.map((p) => <code key={p} className="mr-space-xs">{p}</code>) : '—'}</td>
                  <td className="p-space-sm text-body text-text-neutral-subtle">
                    {c.diferencias.length ? (
                      <ul className="flex flex-col gap-space-xs">
                        {c.diferencias.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    ) : c.estado === 'sin pasar' ? (
                      'Todavía no está en Figma.'
                    ) : (
                      'Nada: coincide con el código.'
                    )}
                  </td>
                </tr>
              ))}
              <tr className="border-width-default border-border-neutral align-top">
                <th scope="row" className="p-space-sm text-label font-label">Variables (tokens)</th>
                <td className="p-space-sm">
                  <Badge size="sm" variant={latest.tokens.alineados ? 'success' : 'warning'}>
                    {latest.tokens.alineados ? 'Alineado' : 'Desfasado'}
                  </Badge>
                </td>
                <td className="p-space-sm text-body">—</td>
                <td className="p-space-sm text-body text-text-neutral-subtle">
                  {latest.tokens.diferencias.length ? (
                    <ul className="flex flex-col gap-space-xs">
                      {latest.tokens.diferencias.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  ) : (
                    'Nada: figma/variables.json tiene una variable por cada token que debe serlo.'
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Seccion>

      <Seccion titulo="Evolución por fecha">
        <Card title="Nota de Figma por fecha" headingLevel={3}>
          <Grafico
            titulo="Nota de Figma por fecha, sobre 10"
            resumen={`Hoy ${latest.alineados} componentes alineados, ${latest.desfasados} desfasados y ${latest.sinPasar} sin pasar.`}
            series={[{ nombre: 'Nota de Figma', tono: 'info', puntos: history.map((h) => ({ fecha: h.fecha, valor: h.nota })) }]}
            max={10}
          />
        </Card>
      </Seccion>
    </Pagina>
  )
}
