import { describe, expect, it } from 'vitest'
import {
  calcularFila,
  fallosDelPunto,
  formatearCoste,
  formatearTiempo,
  generarMarkdown,
  revisados,
} from './evals-resultados.mjs'

// Datos inventados: no son resultados reales de ningún eval.
const intento = (run, extra) => ({
  prompt: '01-recordatorios',
  run,
  branch: 'main',
  passed: false,
  checklistPassed: [1, 2, 3, 4, 5],
  durationSeconds: 120,
  costUsd: 0.5,
  humanReviewed: true,
  notes: '',
  ...extra,
})

const muestra = {
  runsPerPrompt: 5,
  prompts: ['01-recordatorios', '02-perfil', '03-cancelar-cita', '04-conocer-el-ds'],
  before: { branch: 'antes', commit: null, checkedAgainst: null, model: null, date: null, attempts: [] },
  after: {
    branch: 'main',
    commit: 'abc1234',
    checkedAgainst: 'abc1234',
    model: 'modelo-de-prueba',
    date: '2026-12-01',
    attempts: [
      intento(1, { passed: true, checklistPassed: [1, 2, 3, 4, 5, 6], durationSeconds: 100, costUsd: 0.4 }),
      intento(2, { passed: true, checklistPassed: [1, 2, 3, 4, 5, 6], durationSeconds: 200, costUsd: 0.6 }),
      intento(3, { checklistPassed: [1, 2, 3, 4, 5] }),
      intento(4, { checklistPassed: [1, 2, 3, 4, 5], humanReviewed: false }),
    ],
  },
}

describe('formato', () => {
  it('escribe el tiempo en minutos y segundos', () => {
    expect(formatearTiempo(192)).toBe('3 min 12 s')
    expect(formatearTiempo(65)).toBe('1 min 05 s')
  })
  it('escribe el coste con coma', () => {
    expect(formatearCoste(0.5)).toBe('$0,50')
  })
})

describe('cálculos', () => {
  const lista = revisados(muestra, 'after', '01-recordatorios')

  it('solo cuenta los intentos revisados', () => {
    expect(lista).toHaveLength(3)
  })
  it('calcula acierto, tiempo, coste y consistencia', () => {
    expect(calcularFila(lista)).toEqual([
      '3 de 5',
      '2 de 3 (67 %)',
      '2 min 20 s', // (100 + 200 + 120) / 3 = 140 s
      '$0,50', // (0,4 + 0,6 + 0,5) / 3
      '$0,75', // 1,5 entre los 2 que aciertan
      '67 %',
    ])
  })
  it('deja «—» sin intentos y sin aciertos', () => {
    expect(calcularFila([])).toEqual(['0 de 5', '—', '—', '—', '—', '—'])
    const fallos = calcularFila([intento(1, {}), intento(2, {})])
    expect(fallos[4]).toBe('—')
    expect(fallos[5]).toBe('100 %') // siempre falla: consistente, pero sin aciertos
  })
  it('cuenta los fallos de un punto', () => {
    expect(fallosDelPunto(lista, 6)).toBe(1)
    expect(fallosDelPunto(lista, 1)).toBe(0)
  })
})

describe('generarMarkdown', () => {
  const md = generarMarkdown(muestra)

  it('rellena las tablas con los datos', () => {
    expect(md).toContain('| 01 · Recordatorios | `after` | 3 de 5 | 2 de 3 (67 %) | 2 min 20 s | $0,50 | $0,75 | 67 % |')
    expect(md).toContain('| `after` | `main` (con reglas) | abc1234 | abc1234 | modelo-de-prueba | 2026-12-01 |')
  })
  it('ordena los puntos de más a menos fallos', () => {
    const filas = md.split('\n').filter((l) => l.startsWith('| 0') && l.includes(' · ') && l.includes(' de '))
    const primera = md.indexOf('| 01 | 6 · Solo clases de distribución | — | 1 de 3 |')
    expect(primera).toBeGreaterThan(-1)
    expect(md.indexOf('| 01 | 1 · Usa `Switch`')).toBeGreaterThan(primera)
    expect(filas.length).toBeGreaterThan(0)
  })
  it('es estable: mismos datos, mismo texto', () => {
    expect(generarMarkdown(muestra)).toBe(md)
  })
})
