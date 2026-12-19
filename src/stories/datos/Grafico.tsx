import { verFecha, verNota } from './formato'

// Gráfico de líneas por fecha, hecho con SVG y solo con tokens: los colores salen de los tokens de icono
// y de borde, el grosor de los de border-width y el radio de los puntos del de espaciado.
// El significado nunca va solo en el color: cada serie tiene su propio trazo (continuo, a rayas, a puntos)
// y su nombre en la leyenda, y debajo hay una tabla con los mismos datos.

export type Tono = 'brand' | 'danger' | 'success' | 'info' | 'warning' | 'neutral'
export type Serie = { nombre: string; tono: Tono; puntos: { fecha: string; valor: number | null }[] }

const TRAZO: Record<Tono, string> = {
  brand: 'stroke-icon-brand',
  danger: 'stroke-icon-danger',
  success: 'stroke-icon-success',
  info: 'stroke-icon-info',
  warning: 'stroke-icon-warning',
  neutral: 'stroke-icon-neutral',
}
const RELLENO: Record<Tono, string> = {
  brand: 'fill-icon-brand',
  danger: 'fill-icon-danger',
  success: 'fill-icon-success',
  info: 'fill-icon-info',
  warning: 'fill-icon-warning',
  neutral: 'fill-icon-neutral',
}
const RAYAS = ['', '8 4', '2 4', '10 4 2 4', '4 4']

const ANCHO = 640
const ALTO = 220
const MARGEN = { izq: 40, der: 44, arriba: 12, abajo: 28 }

type Props = {
  titulo: string
  /** Frase que resume el gráfico para quien no lo ve. */
  resumen: string
  series: Serie[]
  max: number
  formato?: (v: number) => string
}

const dia = (iso: string) => Date.parse(`${iso}T12:00:00Z`)

export function Grafico({ titulo, resumen, series, max, formato = verNota }: Props) {
  const fechas = [...new Set(series.flatMap((s) => s.puntos.map((p) => p.fecha)))].sort()
  const t0 = fechas.length ? dia(fechas[0]) : 0
  const t1 = fechas.length ? dia(fechas[fechas.length - 1]) : 0
  const anchoUtil = ANCHO - MARGEN.izq - MARGEN.der
  const altoUtil = ALTO - MARGEN.arriba - MARGEN.abajo
  const x = (fecha: string) => MARGEN.izq + (t1 === t0 ? anchoUtil / 2 : ((dia(fecha) - t0) / (t1 - t0)) * anchoUtil)
  const y = (v: number) => MARGEN.arriba + altoUtil - (v / max) * altoUtil
  const marcas = [0, max / 2, max]

  return (
    <figure className="flex flex-col gap-space-sm">
      <figcaption className="text-label font-label text-text-neutral">{titulo}</figcaption>
      <ul className="flex flex-wrap gap-x-space-md gap-y-space-xs" aria-label="Leyenda">
        {series.map((s, i) => (
          <li key={s.nombre} className="flex items-center gap-space-xs text-caption text-text-neutral">
            <svg width="28" height="8" aria-hidden="true">
              <line x1="0" y1="4" x2="28" y2="4" className={TRAZO[s.tono]} strokeDasharray={RAYAS[i % RAYAS.length]} style={{ strokeWidth: 'var(--semantic-border-width-strong)' }} />
            </svg>
            {s.nombre}
          </li>
        ))}
      </ul>
      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} className="w-full max-w-3xl" role="img" aria-label={`${titulo}. ${resumen}`}>
        {marcas.map((m) => (
          <g key={m}>
            <line x1={MARGEN.izq} x2={ANCHO - MARGEN.der} y1={y(m)} y2={y(m)} className="stroke-border-neutral" style={{ strokeWidth: 'var(--semantic-border-width-default)' }} />
            <text x={MARGEN.izq - 8} y={y(m)} textAnchor="end" dominantBaseline="middle" className="fill-text-neutral-subtle text-caption">
              {formato(m)}
            </text>
          </g>
        ))}
        {fechas.map((f) => (
          <text key={f} x={x(f)} y={ALTO - 8} textAnchor="middle" className="fill-text-neutral-subtle text-caption">
            {verFecha(f)}
          </text>
        ))}
        {series.map((s, i) => {
          const conDato = s.puntos.filter((p): p is { fecha: string; valor: number } => p.valor !== null)
          return (
            <g key={s.nombre}>
              {conDato.length > 1 && (
                <polyline
                  points={conDato.map((p) => `${x(p.fecha)},${y(p.valor)}`).join(' ')}
                  fill="none"
                  className={TRAZO[s.tono]}
                  strokeDasharray={RAYAS[i % RAYAS.length]}
                  style={{ strokeWidth: 'var(--semantic-border-width-strong)' }}
                />
              )}
              {conDato.map((p) => (
                <circle key={p.fecha} cx={x(p.fecha)} cy={y(p.valor)} className={RELLENO[s.tono]} style={{ r: 'var(--semantic-space-xs)' }}>
                  <title>{`${s.nombre} · ${verFecha(p.fecha)}: ${formato(p.valor)}`}</title>
                </circle>
              ))}
            </g>
          )
        })}
      </svg>
      <details className="text-caption text-text-neutral">
        <summary className="cursor-pointer rounded-radius-sm text-text-neutral-subtle focus-visible:outline-width-focus focus-visible:outline-border-focus">Ver los datos del gráfico</summary>
        <table className="mt-space-sm w-full border-collapse text-left">
          <caption className="sr-only">{titulo}: valor de cada serie por fecha</caption>
          <thead>
            <tr>
              <th scope="col" className="p-space-xs font-label">Fecha</th>
              {series.map((s) => (
                <th key={s.nombre} scope="col" className="p-space-xs font-label">
                  {s.nombre}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {fechas.map((f) => (
              <tr key={f} className="border-width-default border-border-neutral">
                <th scope="row" className="p-space-xs font-body">{verFecha(f)}</th>
                {series.map((s) => {
                  const v = s.puntos.find((p) => p.fecha === f)?.valor
                  return (
                    <td key={s.nombre} className="p-space-xs">
                      {v === undefined || v === null ? '—' : formato(v)}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
