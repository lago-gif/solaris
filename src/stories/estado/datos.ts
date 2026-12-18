import metricas from '../../../metrics/metrics.json'

// Datos de la página Datos/Estado de componentes: leen metrics/metrics.json y lo pasan a filas.

export const CRITERIOS = ['Contrato', 'Historias y test', 'Solo tokens', 'Accesibilidad', 'Evals', 'Figma'] as const

export type EstadoDeComponente = 'draft' | 'beta' | 'stable' | 'deprecated'
export type Celda = { nombre: string; cuenta: boolean; cumple: boolean; falta: string[] }
export type Fila = { componente: string; estado: EstadoDeComponente; celdas: Celda[] }
export type Metricas = typeof metricas

/** Pasa metrics.json a filas: los 5 criterios y Figma, en el orden de la tabla. */
export function filasDe(datos: Metricas): Fila[] {
  return Object.entries(datos.componentes).map(([componente, c]) => {
    const l = c.latest
    const criterios: Celda[] = [1, 2, 3, 4, 5].map((k) => {
      const x = l.criterios[String(k) as '1']
      return { nombre: x.nombre, cuenta: x.cuenta, cumple: x.cumple, falta: x.falta }
    })
    const figma: Celda = { nombre: 'Figma', cuenta: true, cumple: l.figma.cumple, falta: l.figma.falta }
    return { componente, estado: l.estado as EstadoDeComponente, celdas: [...criterios, figma] }
  })
}

/** Lo que dice la celda al pasar el ratón y al leerla con lector de pantalla. */
export function textoDeCelda(c: Celda): string {
  if (!c.cuenta) return `${c.nombre}: no cuenta, ningún encargo de evals usa este componente.`
  if (c.cumple) return `${c.nombre}: cumple.`
  return `${c.nombre}: falta. ${c.falta.join(' ')}`
}
