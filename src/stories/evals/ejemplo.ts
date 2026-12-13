import type { Intento, Resultados } from '../../../scripts/evals-calculos.mjs'

// Datos inventados para ver la página con intentos revisados. No son resultados reales.
const intento = (prompt: string, run: number, branch: string, extra: Partial<Intento>): Intento => ({
  prompt,
  run,
  branch,
  commit: 'ejemplo',
  checkedAgainst: 'ejemplo',
  model: 'modelo-de-ejemplo',
  passed: false,
  checklistPassed: [1, 2, 3],
  durationSeconds: 90,
  costUsd: 0.2,
  humanReviewed: true,
  notes: 'Dato de ejemplo.',
  ...extra,
})

const todos = [1, 2, 3, 4, 5, 6]

export const resultadosDeEjemplo: Resultados = {
  runsPerPrompt: 5,
  prompts: ['01-recordatorios', '02-perfil', '03-cancelar-cita', '04-conocer-el-ds'],
  before: {
    branch: 'antes',
    commit: 'ejemplo',
    checkedAgainst: 'ejemplo',
    model: 'modelo-de-ejemplo',
    date: '2026-01-01',
    attempts: [
      ...[1, 2, 3, 4, 5].map((n) => intento('01-recordatorios', n, 'antes', { checklistPassed: [2, 3], costUsd: 0.25 })),
      ...[1, 2, 3].map((n) => intento('02-perfil', n, 'antes', { checklistPassed: [1, 3, 4] })),
      intento('02-perfil', 4, 'antes', { checklistPassed: [1], humanReviewed: false }),
    ],
  },
  after: {
    branch: 'main',
    commit: 'ejemplo',
    checkedAgainst: 'ejemplo',
    model: 'modelo-de-ejemplo',
    date: '2026-01-01',
    attempts: [
      ...[1, 2, 3].map((n) => intento('01-recordatorios', n, 'main', { passed: true, checklistPassed: todos, durationSeconds: 70, costUsd: 0.3 })),
      ...[4, 5].map((n) => intento('01-recordatorios', n, 'main', { checklistPassed: [1, 2, 3, 4, 5], durationSeconds: 80, costUsd: 0.3 })),
      ...[1, 2].map((n) => intento('02-perfil', n, 'main', { passed: true, checklistPassed: todos, durationSeconds: 65, costUsd: 0.3 })),
    ],
  },
}
