#!/usr/bin/env node
// Genera evals/resultados.md a partir de evals/resultados.json.
//
// Las tablas no se escriben a mano: se recalculan siempre desde el JSON, con
// las fórmulas de la sección "Cómo se calcula cada columna" de resultados.md.
// Solo cuentan los intentos con humanReviewed: true.
//
// Uso:
//   npm run evals              escribe evals/resultados.md
//   npm run evals -- --check   no escribe: falla si resultados.md no está al día

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const JSON_PATH = join(root, 'evals/resultados.json')
const MD_PATH = join(root, 'evals/resultados.md')

import {
  BLOQUES,
  ENCARGOS,
  GUION,
  PUNTOS,
  fallosDelPunto,
  formatearCoste,
  formatearTiempo,
  porcentaje,
  revisados,
  suma,
} from './evals-calculos.mjs'

// Se reexportan para que los tests y quien los use sigan importando de aquí.
export { ENCARGOS, PUNTOS, fallosDelPunto, formatearCoste, formatearTiempo, revisados }

/** Las columnas de una fila de «Resultados por encargo y bloque» (sin encargo ni bloque). */
export function calcularFila(intentos) {
  const n = intentos.length
  const total = 5
  if (n === 0) {
    return [`0 de ${total}`, GUION, GUION, GUION, GUION, GUION]
  }
  const aciertos = intentos.filter((a) => a.passed === true).length
  const costeTotal = suma(intentos, 'costUsd')
  return [
    `${n} de ${total}`,
    `${aciertos} de ${n} (${porcentaje(aciertos, n)})`,
    formatearTiempo(suma(intentos, 'durationSeconds') / n),
    formatearCoste(costeTotal / n),
    aciertos > 0 ? formatearCoste(costeTotal / aciertos) : GUION,
    porcentaje(Math.max(aciertos, n - aciertos), n),
  ]
}

/* ---------- Generación del Markdown ---------- */

const celda = (valor) => (valor === null || valor === undefined ? GUION : String(valor))

function tabla(cabecera, filas) {
  return [
    `| ${cabecera.join(' | ')} |`,
    `|${cabecera.map(() => '---').join('|')}|`,
    ...filas.map((fila) => `| ${fila.join(' | ')} |`),
  ].join('\n')
}

function tablaBloques(data) {
  const origen = { before: '`antes` (sin reglas)', after: '`main` (con reglas)' }
  return tabla(
    ['Bloque', 'Sale de la rama', 'Commit', 'Se corrige contra', 'Modelo', 'Fecha'],
    BLOQUES.map((b) => [
      `\`${b}\``,
      origen[b],
      celda(data[b].commit),
      celda(data[b].checkedAgainst),
      celda(data[b].model),
      celda(data[b].date),
    ]),
  )
}

function tablaResultados(data) {
  const filas = []
  for (const encargo of data.prompts) {
    const { numero, nombre } = ENCARGOS[encargo]
    for (const bloque of BLOQUES) {
      filas.push([`${numero} · ${nombre}`, `\`${bloque}\``, ...calcularFila(revisados(data, bloque, encargo))])
    }
  }
  return tabla(
    ['Encargo', 'Bloque', 'Revisados', 'Acierto', 'Tiempo medio', 'Coste medio', 'Coste por intento que acierta', 'Consistencia'],
    filas,
  )
}

function tablaPuntos(data) {
  const filas = []
  for (const encargo of data.prompts) {
    const antes = revisados(data, 'before', encargo)
    const despues = revisados(data, 'after', encargo)
    PUNTOS[encargo].forEach((texto, i) => {
      const celdaFallos = (lista) => (lista.length === 0 ? GUION : `${fallosDelPunto(lista, i + 1)} de ${lista.length}`)
      filas.push({
        suma: fallosDelPunto(antes, i + 1) + fallosDelPunto(despues, i + 1),
        columnas: [ENCARGOS[encargo].numero, `${i + 1} · ${texto}`, celdaFallos(antes), celdaFallos(despues)],
      })
    })
  }
  // Con intentos revisados se ordena de más a menos fallos (suma de los dos
  // bloques); si empatan, queda el orden del checklist. Sin ninguno, el del checklist.
  const hayRevisados = BLOQUES.some((b) => data.prompts.some((p) => revisados(data, b, p).length > 0))
  if (hayRevisados) filas.sort((a, b) => b.suma - a.suma)
  return tabla(['Encargo', 'Punto', 'Falla en `before`', 'Falla en `after`'], filas.map((f) => f.columnas))
}

function estado(data) {
  const previstos = data.prompts.length * data.runsPerPrompt * BLOQUES.length
  const hechos = BLOQUES.reduce((n, b) => n + data[b].attempts.length, 0)
  const contados = BLOQUES.reduce(
    (n, b) => n + data.prompts.reduce((m, p) => m + revisados(data, b, p).length, 0),
    0,
  )
  if (hechos === 0) {
    return `**Estado:** sin intentos todavía (0 de ${previstos}). Las tablas se rellenan a partir de \`resultados.json\` cuando se pasan los encargos. Cómo se pasan, en [\`README.md\`](./README.md).`
  }
  return `**Estado:** ${contados} de ${previstos} intentos revisados y contados (${hechos} guardados). Las tablas se generan desde \`resultados.json\` con \`npm run evals\`; no se editan a mano. Cómo se pasan los encargos, en [\`README.md\`](./README.md).`
}

const COMO_SE_CALCULA = `## Cómo se calcula cada columna

Todo se calcula con los intentos de ese encargo y ese bloque con \`humanReviewed: true\`.

| Columna | Cómo se calcula |
|---|---|
| **Revisados** | Cuántos intentos tienen \`humanReviewed: true\`, sobre los 5 previstos. |
| **Acierto** | Intentos con \`passed: true\` entre los revisados, por ejemplo «3 de 5 (60 %)». \`passed\` es \`true\` solo si cumple todos los puntos del checklist. |
| **Tiempo medio** | Media de \`durationSeconds\` de los revisados, en minutos y segundos. |
| **Coste medio** | Media de \`costUsd\` de los revisados. Es una estimación. |
| **Coste por intento que acierta** | Suma de \`costUsd\` de **todos** los revisados, también los que fallan, dividida entre los que aciertan. Sin ningún acierto, se deja en «—»: acertar es lo que se está pagando. |
| **Consistencia** | Qué parte de los revisados da el resultado más frecuente (acierta o falla): el mayor de «aciertos» y «fallos» entre los revisados. 100 % es que siempre pasa lo mismo; 60 % con 5 intentos es lo más parecido a una moneda al aire. Se lee junto al acierto: un 100 % con 0 aciertos es un encargo que siempre falla. |
| **Falla en \`before\` / \`after\`** | Intentos revisados en los que el punto no está en \`checklistPassed\`, sobre los revisados, por ejemplo «4 de 5». |
`

/** Devuelve el texto completo de resultados.md para unos datos. */
export function generarMarkdown(data) {
  return `# Resultados de los evals

${estado(data)}

**Solo cuentan los intentos revisados por una persona** (\`humanReviewed: true\`). Un intento sin revisar no entra en ninguna tabla.

## Los dos bloques

${tablaBloques(data)}

Los dos bloques se corrigen contra las reglas de \`main\` (\`docs/adr/001-alcance.md\`, \`contracts/\` y \`tokens/tokens.json\`), para poder compararlos.

## Resultados por encargo y bloque

El coste es una estimación (tokens de la sesión × precio del modelo).

${tablaResultados(data)}

## Puntos del checklist que más fallan

Cada celda dice en cuántos intentos revisados falla ese punto. Al rellenarla, se ordena de más a menos fallos (suma de los dos bloques).

${tablaPuntos(data)}

${COMO_SE_CALCULA}`
}

/* ---------- Ejecución ---------- */

function main() {
  const data = JSON.parse(readFileSync(JSON_PATH, 'utf8'))
  const nuevo = generarMarkdown(data)
  if (process.argv.includes('--check')) {
    if (readFileSync(MD_PATH, 'utf8') !== nuevo) {
      console.error('evals/resultados.md no está al día con evals/resultados.json. Ejecuta: npm run evals')
      process.exit(1)
    }
    console.log('evals/resultados.md está al día.')
    return
  }
  writeFileSync(MD_PATH, nuevo)
  console.log('Escrito evals/resultados.md')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
