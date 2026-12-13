import { describe, expect, it } from 'vitest'
import {
  calcularFila,
  fallosDelPunto,
  formatearCoste,
  formatearTiempo,
  generarMarkdown,
  revisados,
} from './evals-resultados.mjs'
import {
  compararConModeloMasBarato,
  formatearCostePorAcierto,
  puntoQueMasFalla,
  resumenBloque,
  resumenEncargo,
} from './evals-calculos.mjs'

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

describe('resumen para la página de Storybook', () => {
  it('resumenEncargo: cuenta pasados, revisados y aciertos', () => {
    expect(resumenEncargo(muestra, 'after', '01-recordatorios')).toEqual({ previstos: 5, pasados: 4, revisados: 3, aciertos: 2, fallos: 1 })
    expect(resumenEncargo(muestra, 'before', '01-recordatorios')).toEqual({ previstos: 5, pasados: 0, revisados: 0, aciertos: 0, fallos: 0 })
  })

  it('resumenBloque: medias, coste por acierto y consistencia solo con los revisados', () => {
    const t = resumenBloque(muestra, 'after')
    expect(t.revisados).toBe(3)
    expect(t.tiempoMedio).toBe(140)
    expect(t.costeMedio).toBeCloseTo(0.5)
    expect(t.costePorAcierto).toBeCloseTo(0.75)
    expect(t.consistencia).toBeCloseTo(2 / 3)
  })

  it('resumenBloque: sin ningún acierto el coste por acierto es infinito; sin revisados, null', () => {
    const sinAciertos = { ...muestra, after: { ...muestra.after, attempts: [intento(1, {})] } }
    expect(resumenBloque(sinAciertos, 'after').costePorAcierto).toBe(Infinity)
    expect(formatearCostePorAcierto(Infinity)).toBe('∞')
    expect(resumenBloque(muestra, 'before').costePorAcierto).toBeNull()
    expect(formatearCostePorAcierto(null)).toBe('—')
  })

  it('compararConModeloMasBarato: null con un solo modelo; con dos, compara con el más barato', () => {
    expect(compararConModeloMasBarato(muestra, 'after')).toBeNull()
    const dos = {
      ...muestra,
      after: {
        ...muestra.after,
        attempts: [
          intento(1, { model: 'barato', passed: true, costUsd: 0.1 }),
          intento(2, { model: 'barato', costUsd: 0.1 }),
          intento(3, { model: 'caro', passed: true, costUsd: 0.4 }),
          intento(4, { model: 'caro', passed: true, costUsd: 0.4 }),
        ],
      },
    }
    const c = compararConModeloMasBarato(dos, 'after')
    expect(c.masBarato.modelo).toBe('barato')
    expect(c.otros).toHaveLength(1)
    expect(c.otros[0].vecesCosteMedio).toBeCloseTo(4)
    expect(c.otros[0].diferenciaAcierto).toBeCloseTo(0.5)
  })

  it('puntoQueMasFalla: el de más fallos entre los dos bloques, y null sin revisados', () => {
    const p = puntoQueMasFalla(muestra, '01-recordatorios')
    expect(p.punto).toBe(6)
    expect(p.fallos).toBe(1)
    expect(p.total).toBe(3)
    expect(p.texto).toBe('Solo clases de distribución')
    expect(puntoQueMasFalla(muestra, '02-perfil')).toBeNull()
  })
})
