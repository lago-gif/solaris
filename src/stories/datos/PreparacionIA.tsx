import { IconAlertTriangle, IconCheck } from '@tabler/icons-react'
import { Badge, Card } from '@/components'
import metricas from '../../../metrics/metrics.json'
import evalsResultados from '../../../evals/resultados.json'
import { ENCARGOS, puntoQueMasFalla, resumenBloque, resumenEncargo } from '../../../scripts/evals-calculos.mjs'
import type { Resultados } from '../../../scripts/evals-calculos.mjs'
import { Dato, DatoNota } from './Dato'
import { Grafico } from './Grafico'
import { Pagina, Rejilla, Seccion } from './Pagina'
import { verFecha, verNota } from './formato'
import type { MetricasDelDS } from './tipos'

// Página Datos/Preparación para IA: ¿puede un agente leer el DS? (comprobaciones de archivos, de metrics.json)
// y ¿lo usa bien? (evals: sale de evals/resultados.json, solo con intentos revisados por una persona).

const pct = (a: number, n: number) => (n === 0 ? '—' : `${Math.round((a / n) * 100)} %`)

export function PreparacionIA({ datos = metricas as unknown as MetricasDelDS, evals = evalsResultados as unknown as Resultados }: { datos?: MetricasDelDS; evals?: Resultados }) {
  const { latest, history } = datos.ia
  const despues = resumenBloque(evals, 'after')
  const antes = resumenBloque(evals, 'before')

  return (
    <Pagina
      titulo="Preparación para IA"
      intro={
        <>
          Dos preguntas: si un agente <strong>puede leer</strong> el DS y si lo <strong>usa bien</strong>. La primera sale de comprobar los archivos que le damos (<code>AGENTS.md</code>, contratos, prop map y skills); la segunda, de <code>evals/resultados.json</code>. Datos del {verFecha(latest.fecha)}.
        </>
      }
    >
      <Seccion titulo="Nota">
        <Rejilla>
          <DatoNota
            titulo="Preparación para IA"
            nota={latest.nota}
            explicacion={`media de «puede leer» (${verNota(latest.legible.nota)}) y «lo usa bien» (${verNota(latest.uso.nota)}), las dos sobre 10. Si todavía no hay evals revisados, es solo «puede leer».`}
          />
          <DatoNota
            titulo="Puede leer el DS"
            nota={latest.legible.nota}
            explicacion={`comprobaciones que pasan entre ${latest.legible.comprobaciones.length}: ${latest.legible.comprobaciones.filter((c) => c.ok).length} de ${latest.legible.comprobaciones.length}.`}
          />
          <DatoNota
            titulo="Lo usa bien"
            nota={latest.uso.nota}
            explicacion={`intentos revisados por una persona, con las reglas del DS, que cumplen los 6 puntos de su checklist entre los revisados: ${latest.uso.aciertos} de ${latest.uso.revisados}.`}
          />
        </Rejilla>
      </Seccion>

      <Seccion titulo="¿Puede un agente leer el DS?" intro="Cada comprobación mira que el archivo exista y que esté al día: que lo que cita exista y que el código lo cumpla.">
        <Rejilla>
          {latest.legible.comprobaciones.map((c) => (
            <Card key={c.id} title={c.nombre} headingLevel={3} iconStart={c.ok ? IconCheck : IconAlertTriangle}>
              <div className="flex flex-col gap-space-sm">
                <Badge size="sm" variant={c.ok ? 'success' : 'danger'}>
                  {c.ok ? 'Pasa' : 'Falla'}
                </Badge>
                {c.detalle.length > 0 && (
                  <ul className="flex list-disc flex-col gap-space-xs pl-space-lg text-caption text-text-neutral">
                    {c.detalle.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
                <p className="text-caption text-text-neutral-subtle">
                  <strong className="font-label text-text-neutral">Cómo se comprueba: </strong>
                  {EXPLICACION[c.id] ?? 'Comprobación del archivo.'}
                </p>
              </div>
            </Card>
          ))}
        </Rejilla>
      </Seccion>

      <Seccion titulo="¿Lo usa bien?" intro="Se mide pidiendo a Claude, con una sesión nueva, cuatro encargos reales y corrigiendo cada intento contra un checklist de 6 puntos. Solo cuentan los intentos revisados por una persona.">
        <Rejilla>
          <Dato
            titulo="Con las reglas (main)"
            valor={pct(despues.aciertos, despues.revisados)}
            sobre={`${despues.aciertos} de ${despues.revisados} intentos`}
            explicacion="intentos revisados de la rama main que cumplen los 6 puntos de su checklist entre los intentos revisados."
          />
          <Dato
            titulo="Sin reglas (antes)"
            valor={pct(antes.aciertos, antes.revisados)}
            sobre={`${antes.aciertos} de ${antes.revisados} intentos`}
            explicacion="lo mismo con la rama antes, el DS sin reglas, corregido contra las reglas de main para poder compararlos."
          />
        </Rejilla>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Acierto de cada encargo con y sin reglas, y punto que más falla</caption>
            <thead>
              <tr>
                <th scope="col" className="p-space-sm text-label font-label">Encargo</th>
                <th scope="col" className="p-space-sm text-label font-label">Con reglas</th>
                <th scope="col" className="p-space-sm text-label font-label">Sin reglas</th>
                <th scope="col" className="p-space-sm text-label font-label">Punto que más falla</th>
              </tr>
            </thead>
            <tbody>
              {evals.prompts.map((p) => {
                const d = resumenEncargo(evals, 'after', p)
                const a = resumenEncargo(evals, 'before', p)
                const f = puntoQueMasFalla(evals, p)
                return (
                  <tr key={p} className="border-width-default border-border-neutral align-top">
                    <th scope="row" className="p-space-sm text-label font-label">{ENCARGOS[p]?.numero} · {ENCARGOS[p]?.nombre}</th>
                    <td className="p-space-sm">{d.aciertos} de {d.revisados}</td>
                    <td className="p-space-sm">{a.aciertos} de {a.revisados}</td>
                    <td className="p-space-sm text-text-neutral-subtle">{f === null ? 'Sin intentos revisados' : `Punto ${f.punto}: ${f.texto.replaceAll('`', '')}`}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Seccion>

      <Seccion titulo="Evolución por fecha">
        <Card title="Preparación para IA por fecha" headingLevel={3}>
          <Grafico
            titulo="Nota de preparación para IA por fecha, sobre 10"
            resumen={`Hoy: ${verNota(latest.nota)} (puede leer ${verNota(latest.legible.nota)}, lo usa bien ${verNota(latest.uso.nota)}).`}
            series={[
              { nombre: 'Preparación para IA', tono: 'neutral', puntos: history.map((h) => ({ fecha: h.fecha, valor: h.nota })) },
              { nombre: 'Puede leer', tono: 'brand', puntos: history.map((h) => ({ fecha: h.fecha, valor: h.legible })) },
              { nombre: 'Lo usa bien', tono: 'success', puntos: history.map((h) => ({ fecha: h.fecha, valor: h.uso })) },
            ]}
            max={10}
          />
        </Card>
      </Seccion>
    </Pagina>
  )
}

const EXPLICACION: Record<string, string> = {
  agents: 'AGENTS.md existe; todos los archivos y carpetas que cita existen; todos los «npm run» que cita están en package.json; y enlaza todos los ADR de docs/adr/.',
  contratos: 'el check contracts no da problemas: cada componente tiene contrato válido, y sus props, valores, tokens, exportación y test coinciden con el código.',
  propmap: 'docs/prop-map.md existe, el código no usa ningún nombre prohibido (check prop-map) y todos los nombres correctos del mapa los usa algún componente o pantalla.',
  skills: 'cada skill de .claude/skills/ tiene su SKILL.md con «name» y «description» en la cabecera y los archivos que cita existen.',
}
