import { Badge, Card } from '@/components'
import metricas from '../../../metrics/metrics.json'
import { Dato, DatoNota } from './Dato'
import { Grafico } from './Grafico'
import type { Serie } from './Grafico'
import { Pagina, Rejilla, Seccion } from './Pagina'
import { verFecha } from './formato'
import type { Area, MetricasDelDS } from './tipos'

// Página Datos/Salud del DS: una nota por área y su evolución. Todo sale de metrics/metrics.json.
// Ninguna nota usa el número de componentes como medida de éxito: son porcentajes de lo que cumple.

const AREAS: { id: Area; titulo: string; tono: Serie['tono'] }[] = [
  { id: 'componentes', titulo: 'Estado de componentes', tono: 'brand' },
  { id: 'accesibilidad', titulo: 'Accesibilidad', tono: 'success' },
  { id: 'figma', titulo: 'Figma', tono: 'info' },
  { id: 'evals', titulo: 'Evals', tono: 'warning' },
  { id: 'ia', titulo: 'Preparación para IA', tono: 'neutral' },
]

export function SaludDelDS({ datos = metricas as unknown as MetricasDelDS }: { datos?: MetricasDelDS }) {
  const { latest, history, base } = datos.salud
  const a11y = datos.accesibilidad.latest
  const ia = datos.ia.latest
  const figma = datos.figma.latest

  const explicaciones: Record<Area, { texto: string; pie?: string }> = {
    componentes: {
      texto: `Criterios que cumplen los componentes entre los que les tocan: ${latest.detalle.componentes.cumple} de ${latest.detalle.componentes.total}. Los criterios son los 5 del ADR-004 (contrato y código, historias y test, solo tokens, accesibilidad y evals; el de evals no cuenta si ningún encargo usa el componente). Es un porcentaje: tener más o menos componentes no la sube ni la baja.`,
    },
    accesibilidad: {
      texto: `Casillas que cumplen de las que hay (cada componente frente a las 4 reglas de docs/accesibilidad.md): ${a11y.cumple} de ${a11y.total}. Una casilla cumple si no hay ninguna violación de esa regla en ninguna historia del componente.`,
    },
    figma: {
      texto: `Componentes alineados con Figma, más el conjunto de las variables (cuenta como una unidad más), entre el total de unidades: ${figma.alineados} componentes alineados y variables ${figma.tokens.alineados ? 'alineadas' : 'desfasadas'}. Alineado es que nombre, tipo, valores, valor por defecto y orden de cada propiedad coinciden con docs/figma-map.md.`,
    },
    evals: {
      texto: `Intentos revisados por una persona, con las reglas del DS (rama main), que cumplen los 6 puntos de su checklist, entre los intentos revisados: ${ia.uso.aciertos} de ${ia.uso.revisados}. Sale de evals/resultados.json.`,
    },
    ia: {
      texto: `Media de dos mitades. Leer: comprobaciones que pasan entre 4 (AGENTS.md, contratos, prop map y skills existen y están al día) = ${ia.legible.nota?.toLocaleString('es-ES') ?? '—'}. Usar bien: la nota de evals = ${ia.uso.nota?.toLocaleString('es-ES') ?? '—'}.`,
    },
  }

  const series = AREAS.map<Serie>((a) => ({ nombre: a.titulo, tono: a.tono, puntos: history.map((h) => ({ fecha: h.fecha, valor: h.notas[a.id] })) }))
  const fallosPuntos = history.map((h) => ({ fecha: h.fecha, valor: h.fallos.total }))
  const maxFallos = Math.max(5, ...fallosPuntos.map((p) => p.valor))
  const hallazgosSeries: Serie[] = [
    { nombre: 'Colores de la paleta a mano', tono: 'danger', puntos: [{ fecha: base.fecha, valor: base.hallazgos.coloresDeLaPaleta }, ...history.map((h) => ({ fecha: h.fecha, valor: h.hallazgos.coloresDeLaPaleta }))] },
    { nombre: 'Tamaños y trazos de icono a mano', tono: 'warning', puntos: [{ fecha: base.fecha, valor: base.hallazgos.iconosAMano }, ...history.map((h) => ({ fecha: h.fecha, valor: h.hallazgos.iconosAMano }))] },
  ]
  const maxHallazgos = Math.max(5, base.hallazgos.coloresDeLaPaleta)
  const marca = latest.tokensDeLaMarca
  const sinDecimales = (v: number) => String(Math.round(v))

  return (
    <Pagina
      titulo="Salud del DS"
      intro={
        <>
          Cinco notas, una por área, y cómo evolucionan. Las notas son porcentajes de lo que se cumple, sobre 10: <strong>no se mide el éxito por el número de componentes</strong>. Cada número lleva debajo cómo se calcula. Datos del {verFecha(latest.fecha)}, escritos por <code>npm run checks</code>, que añade un punto por fecha.
        </>
      }
    >
      <Seccion titulo="Nota por área">
        <Rejilla>
          {AREAS.map((a) => (
            <DatoNota key={a.id} titulo={a.titulo} nota={latest.notas[a.id]} explicacion={explicaciones[a.id].texto} />
          ))}
        </Rejilla>
      </Seccion>

      <Seccion titulo="Evolución de las notas" intro="Una línea por área. Cada punto es una ejecución de npm run checks; si en un mismo día se ejecuta varias veces, cuenta la última.">
        <Card title="Notas por fecha" headingLevel={3}>
          <Grafico titulo="Nota de cada área por fecha, sobre 10" resumen={`Última nota: ${AREAS.map((a) => `${a.titulo} ${latest.notas[a.id] ?? 'sin datos'}`).join(', ')}.`} series={series} max={10} />
        </Card>
      </Seccion>

      <Seccion titulo="Lo que tiene que bajar" intro="Estos números cuentan problemas: el objetivo es llegar a cero.">
        <div className="grid grid-cols-1 gap-space-md xl:grid-cols-2">
          <Card title="Fallos de los checks" headingLevel={3}>
            <Grafico
              titulo="Fallos de los 5 checks por fecha"
              resumen={`Hoy hay ${latest.fallos.total} fallos.`}
              series={[{ nombre: 'Fallos en total', tono: 'danger', puntos: fallosPuntos }]}
              max={maxFallos}
              formato={sinDecimales}
            />
            <p className="mt-space-sm text-caption text-text-neutral-subtle">
              <strong className="font-label text-text-neutral">Cómo se calcula: </strong>
              suma de los problemas que dan raw-values, prop-map, contracts, accesibilidad y drift en esa fecha. Los avisos (la pantalla congelada <code>antes</code>) no cuentan.
            </p>
          </Card>
          <Card title="Hallazgos de la auditoría" headingLevel={3}>
            <Grafico
              titulo="Hallazgos de docs/audit.md por fecha"
              resumen={`Empezaron en ${base.hallazgos.total} el ${verFecha(base.fecha)} y hoy son ${latest.hallazgos.total}.`}
              series={hallazgosSeries}
              max={maxHallazgos}
              formato={sinDecimales}
            />
            <p className="mt-space-sm text-caption text-text-neutral-subtle">
              <strong className="font-label text-text-neutral">Cómo se calcula: </strong>
              con el mismo criterio que la sección 3 de docs/audit.md, líneas del código de src/components con un color de la paleta escrito a mano y tamaños o trazos de icono escritos a mano. El punto de partida ({verFecha(base.fecha)}) es el que contó la auditoría: {base.hallazgos.coloresDeLaPaleta} y {base.hallazgos.iconosAMano}.
            </p>
          </Card>
        </div>
      </Seccion>

      <Seccion titulo="Cambiar el color de marca">
        <Rejilla>
          <Dato
            titulo="Tokens que hay que tocar para cambiar la marca"
            valor={String(marca.n)}
            sobre={`(objetivo: ${marca.objetivo})`}
            pie={
              <Badge size="sm" variant={marca.n <= marca.objetivo ? 'success' : 'warning'}>
                {marca.n <= marca.objetivo ? 'En el objetivo' : 'Por encima del objetivo'}
              </Badge>
            }
            explicacion={
              <>
                tokens de <code>primitive.color.brand</code> que guardan un color escrito en <code>tokens/tokens.json</code>. Los tokens semánticos y de componente solo apuntan a ellos, así que cambiar la marca es editar esos y nada más. Debería ser <strong>uno</strong>: un solo color base del que salga el resto de la escala. Hoy hay {marca.n} tonalidades escritas una a una.
              </>
            }
          />
        </Rejilla>
        <details className="text-caption text-text-neutral">
          <summary className="cursor-pointer rounded-radius-sm text-text-neutral-subtle focus-visible:outline-width-focus focus-visible:outline-border-focus">Ver qué tokens son</summary>
          <ul className="mt-space-sm columns-2 gap-space-lg md:columns-3">
            {marca.tokens.map((t) => (
              <li key={t}>
                <code>{t}</code>
              </li>
            ))}
          </ul>
        </details>
      </Seccion>
    </Pagina>
  )
}
