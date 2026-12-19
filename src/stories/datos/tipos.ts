// Forma de metrics/metrics.json que leen las páginas de Datos. Lo escribe `npm run checks`.
export type Nota = number | null
export type Area = 'componentes' | 'accesibilidad' | 'figma' | 'evals' | 'ia'
export type Regla = 'contraste' | 'teclado' | 'nombre' | 'lectura'
export type Hallazgos = { coloresDeLaPaleta: number; iconosAMano: number; total: number }

export type ReglaDeUnComponente = { cumple: boolean; falta: string[] }
export type EstadoEnFigma = 'alineado' | 'desfasado' | 'sin pasar'

// Auditoría del uso del DS (skill ds-audit): la escribe la skill, no `npm run checks`.
export type Letra = 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
export type Gravedad = 'critico' | 'aviso' | 'info'
export type TipoDeFriccion = 'falta documentación' | 'API confusa' | 'falta un componente'
export type CategoriaDeUso = 'usoDeComponentes' | 'componentesFrenteAHtml' | 'tokens' | 'reglasDeUso' | 'duplicados'
export type HallazgoDeUso = { id: string; gravedad: Gravedad; archivo: string; linea: number; componente: string | null; que: string; arreglo: string; tipo: TipoDeFriccion; congelada: boolean }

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
  auditoria: {
    latest: {
      fecha: string
      global: { puntos: number; nota: Letra }
      categorias: Record<CategoriaDeUso, { puntos: number; nota: Letra; cuenta: string }>
      hallazgos: { critico: number; aviso: number; info: number; total: number; descartados: number }
      usoPorPantalla: Record<string, { conDS: number; aMano: number; total: number; porcentaje: number | null; congelada: boolean }>
      usoDeComponentes: Record<string, { pantallas: Record<string, number>; anidadoEn: Record<string, number>; historias: number; scope: 'general' | 'specific'; veredicto: string }>
      porComponente: Record<string, { critico: number; aviso: number; info: number }>
      friccion: {
        porTipo: Record<TipoDeFriccion, number>
        componentes: { componente: string; critico: number; aviso: number; info: number; total: number; hallazgos: string[] }[]
      }
      lista: HallazgoDeUso[]
    }
    history: { fecha: string; global: number; hallazgos: number }[]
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
