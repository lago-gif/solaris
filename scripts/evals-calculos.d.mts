// Tipos de scripts/evals-calculos.mjs, para usarlo desde TypeScript (Storybook).
export type Intento = {
  prompt: string
  run: number
  branch: string
  commit: string
  checkedAgainst: string
  model: string
  passed: boolean
  checklistPassed: number[]
  durationSeconds: number
  costUsd: number
  humanReviewed: boolean
  notes: string
}
export type Bloque = {
  branch: string
  commit: string | null
  checkedAgainst: string | null
  model: string | null
  date: string | null
  attempts: Intento[]
}
export type Resultados = { runsPerPrompt: number; prompts: string[]; before: Bloque; after: Bloque }
export type NombreBloque = 'before' | 'after'

export const ENCARGOS: Record<string, { numero: string; nombre: string }>
export const PUNTOS: Record<string, string[]>
export const BLOQUES: NombreBloque[]
export const GUION: string
export function revisados(data: Resultados, bloque: NombreBloque, encargo: string): Intento[]
export function suma(lista: Intento[], campo: 'costUsd' | 'durationSeconds'): number
export function porcentaje(parte: number, total: number): string
export function formatearTiempo(segundos: number): string
export function formatearCoste(usd: number): string
export function formatearCostePorAcierto(valor: number | null | undefined): string
export function formatearFraccion(valor: number | null | undefined): string
export function fallosDelPunto(intentos: Intento[], punto: number): number

export type ResumenEncargo = { previstos: number; pasados: number; revisados: number; aciertos: number; fallos: number }
export function resumenEncargo(data: Resultados, bloque: NombreBloque, encargo: string): ResumenEncargo

export type ResumenBloque = {
  previstos: number
  pasados: number
  revisados: number
  aciertos: number
  tiempoMedio: number | null
  costeMedio: number | null
  costePorAcierto: number | null
  consistencia: number | null
}
export function resumenBloque(data: Resultados, bloque: NombreBloque): ResumenBloque

export type DatosModelo = {
  modelo: string
  revisados: number
  aciertos: number
  acierto: number
  costeMedio: number
  costePorAcierto: number
}
export type Comparacion = {
  masBarato: DatosModelo
  otros: (DatosModelo & { diferenciaAcierto: number; vecesCosteMedio: number })[]
}
export function compararConModeloMasBarato(data: Resultados, bloque: NombreBloque): Comparacion | null

export type PuntoQueMasFalla = {
  punto: number
  texto: string
  fallos: number
  fallosAntes: number
  fallosDespues: number
  revisadosAntes: number
  revisadosDespues: number
  total: number
}
export function puntoQueMasFalla(data: Resultados, encargo: string): PuntoQueMasFalla | null
