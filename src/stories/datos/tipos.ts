// Forma de metrics/metrics.json que leen las páginas de Datos. Lo escribe `npm run checks`.
export type Nota = number | null
export type Area = 'componentes' | 'accesibilidad' | 'figma' | 'evals' | 'ia'
export type Regla = 'contraste' | 'teclado' | 'nombre' | 'lectura'
export type Hallazgos = { coloresDeLaPaleta: number; iconosAMano: number; total: number }

export type ReglaDeUnComponente = { cumple: boolean; falta: string[] }
export type EstadoEnFigma = 'alineado' | 'desfasado' | 'sin pasar'

export type MetricasDelDS = {
  generado: string
  salud: {
    base: { fecha: string; fuente: string; hallazgos: Hallazgos }
    latest: {
      fecha: string
      notas: Record<Area, Nota>
      fallos: Record<string, number>
      hallazgos: Hallazgos
      tokensMarca: number
      tokensDeLaMarca: { n: number; objetivo: number; tokens: string[] }
      detalle: { componentes: { cumple: number; total: number } }
    }
    history: { fecha: string; notas: Record<Area, Nota>; fallos: Record<string, number>; hallazgos: Hallazgos; tokensMarca: number }[]
  }
  accesibilidad: {
    latest: {
      fecha: string
      nota: Nota
      cumple: number
      total: number
      porRegla: Record<Regla, { nombre: string; nota: Nota; cumple: number; total: number }>
      porComponente: Record<string, { nota: Nota; cumple: number; total: number; reglas: Record<Regla, ReglaDeUnComponente> }>
    }
    history: { fecha: string; nota: Nota; porRegla: Record<Regla, Nota>; porComponente: Record<string, Nota> }[]
  }
  figma: {
    latest: {
      fecha: string
      nota: Nota
      alineados: number
      desfasados: number
      sinPasar: number
      tokens: { alineados: boolean; diferencias: string[] }
      porComponente: Record<string, { estado: EstadoEnFigma; propiedades: string[]; diferencias: string[] }>
    }
    history: { fecha: string; nota: Nota; alineados: number; desfasados: number; sinPasar: number }[]
  }
  ia: {
    latest: {
      fecha: string
      nota: Nota
      legible: { nota: Nota; comprobaciones: { id: string; nombre: string; ok: boolean; detalle: string[] }[] }
      uso: { nota: Nota; aciertos: number; revisados: number }
    }
    history: { fecha: string; nota: Nota; legible: Nota; uso: Nota }[]
  }
}
