import { Badge, Card } from '@/components'
import metricas from '../../../metrics/metrics.json'
import { DatoNota } from './Dato'
import { Grafico } from './Grafico'
import type { Serie } from './Grafico'
import { Marca } from './Marca'
import { Pagina, Rejilla, Seccion } from './Pagina'
import { verFecha, verNota, veredicto } from './formato'
import type { MetricasDelDS, Regla } from './tipos'

// Página Datos/Accesibilidad: nota por componente y por regla (las 4 de docs/accesibilidad.md) y por día.

const REGLAS: { id: Regla; titulo: string; cuenta: string; tono: Serie['tono'] }[] = [
  { id: 'contraste', titulo: 'Contraste', cuenta: 'Los colores del componente llegan al contraste mínimo (npm run contrast) y axe no marca contraste en ninguna historia.', tono: 'brand' },
  { id: 'teclado', titulo: 'Teclado', cuenta: 'Tiene su historia «Teclado», pasa (orden, teclas y anillo de foco visible) y axe no marca problemas de foco.', tono: 'success' },
  { id: 'nombre', titulo: 'Nombre accesible', cuenta: 'axe no marca ningún botón, campo o diálogo sin nombre en ninguna historia.', tono: 'info' },
  { id: 'lectura', titulo: 'Lectura con lector de pantalla', cuenta: 'axe no marca nada de encabezados, texto alternativo, roles o regiones, y todas las historias se montan sin error.', tono: 'warning' },
]

export function Accesibilidad({ datos = metricas as unknown as MetricasDelDS }: { datos?: MetricasDelDS }) {
  const { latest, history } = datos.accesibilidad
  const componentes = Object.entries(latest.porComponente)
  const series: Serie[] = [
    { nombre: 'Nota global', tono: 'neutral', puntos: history.map((h) => ({ fecha: h.fecha, valor: h.nota })) },
    ...REGLAS.map<Serie>((r) => ({ nombre: r.titulo, tono: r.tono, puntos: history.map((h) => ({ fecha: h.fecha, valor: h.porRegla[r.id] })) })),
  ]

  return (
    <Pagina
      titulo="Accesibilidad"
      intro={
        <>
          Nota de cada componente frente a las 4 reglas de <code>docs/accesibilidad.md</code>. Sale de abrir cada historia de Storybook en un navegador real con el complemento de accesibilidad (axe) y de <code>npm run contrast</code>. Datos del {verFecha(latest.fecha)}.
        </>
      }
    >
      <Seccion titulo="Nota global y por regla">
        <Rejilla>
          <DatoNota
            titulo="Nota global"
            nota={latest.nota}
            explicacion={`casillas que cumplen entre las que hay, con una casilla por cada componente y regla: ${latest.cumple} de ${latest.total}. Pesa igual cada regla y cada componente.`}
          />
          {REGLAS.map((r) => {
            const x = latest.porRegla[r.id]
            return <DatoNota key={r.id} titulo={r.titulo} nota={x.nota} explicacion={`componentes que cumplen la regla entre el total, ${x.cumple} de ${x.total}. Cumple si: ${r.cuenta}`} />
          })}
        </Rejilla>
      </Seccion>

      <Seccion titulo="Nota por componente" intro="Una casilla por regla. Pasa el ratón o usa Tab sobre una casilla para ver qué falla.">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Reglas de accesibilidad que cumple cada componente</caption>
            <thead>
              <tr>
                <th scope="col" className="p-space-sm text-label font-label">Componente</th>
                <th scope="col" className="p-space-sm text-label font-label">Nota</th>
                {REGLAS.map((r) => (
                  <th key={r.id} scope="col" className="p-space-sm text-label font-label">
                    {r.titulo}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {componentes.map(([nombre, c]) => {
                const v = veredicto(c.nota)
                return (
                  <tr key={nombre} className="border-width-default border-border-neutral">
                    <th scope="row" className="p-space-sm text-label font-label">{nombre}</th>
                    <td className="p-space-sm">
                      <span className="mr-space-xs">{verNota(c.nota)}</span>
                      <Badge size="sm" variant={v.variante}>
                        {v.texto}
                      </Badge>
                    </td>
                    {REGLAS.map((r) => {
                      const x = c.reglas[r.id]
                      return (
                        <td key={r.id} className="p-space-sm">
                          <Marca estado={x.cumple ? 'cumple' : 'falta'} texto={x.cumple ? `${nombre} · ${r.titulo}: cumple.` : `${nombre} · ${r.titulo}: falta. ${x.falta.join(' ')}`} />
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="max-w-3xl text-caption text-text-neutral-subtle">
          <strong className="font-label text-text-neutral">Cómo se calcula la nota de un componente: </strong>
          reglas que cumple entre 4, sobre 10 (una regla fallada resta 2,5).
        </p>
      </Seccion>

      <Seccion titulo="Evolución por día">
        <Card title="Notas de accesibilidad por fecha" headingLevel={3}>
          <Grafico titulo="Nota de accesibilidad por fecha, sobre 10" resumen={`Hoy: global ${verNota(latest.nota)}.`} series={series} max={10} />
        </Card>
      </Seccion>
    </Pagina>
  )
}
