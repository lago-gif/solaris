import type { Nota } from './tipos'

/** 9.5 → «9,5». Sin dato → «—». */
export const verNota = (n: Nota): string => (n === null ? '—' : n.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 }))

export type Veredicto = { texto: string; variante: 'success' | 'info' | 'warning' | 'danger' | 'neutral' }

/** La nota en palabras, para que el color nunca vaya solo. */
export function veredicto(n: Nota): Veredicto {
  if (n === null) return { texto: 'Sin datos', variante: 'neutral' }
  if (n >= 9) return { texto: 'Muy bien', variante: 'success' }
  if (n >= 7) return { texto: 'Bien', variante: 'info' }
  if (n >= 5) return { texto: 'Mejorable', variante: 'warning' }
  return { texto: 'Crítico', variante: 'danger' }
}

/** 2026-12-19 → «19 dic 2026». */
export function verFecha(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).replace('.', '')
}
