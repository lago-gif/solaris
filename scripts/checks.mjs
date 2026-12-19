// npm run checks — ejecuta las 5 reglas críticas de AGENTS.md, calcula el estado de cada componente
// (ADR-004) y escribe docs/componentes.md, metrics/metrics.json y docs/relaciones.json.
//
//   npm run checks                       ejecuta todo y escribe los archivos
//   npm run checks -- --check            no escribe nada; falla si los archivos generados no están al día
//   npm run checks -- --storybook DIR    reutiliza un Storybook ya compilado (si no, compila uno)
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { abs, componentes, exists, readJson, readText, root, tokens } from './checks/lib.mjs'
import { run as rawValues } from './checks/raw-values.mjs'
import { run as propMap } from './checks/prop-map.mjs'
import { run as contracts } from './checks/contracts.mjs'
import { run as accesibilidad } from './checks/accesibilidad.mjs'
import { construirStorybook } from './checks/accesibilidad.mjs'
import { run as drift } from './checks/drift.mjs'
import { calcularEstados } from './checks/estado.mjs'
import { generarComponentesMd, actualizarMetricas } from './checks/informe.mjs'
import { generarRelaciones } from './checks/relaciones.mjs'
import { calcularMetricas } from './checks/metricas.mjs'
import { hallazgosDeLaAuditoria } from './checks/raw-values.mjs'

const args = process.argv.slice(2)
const soloComprobar = args.includes('--check')
const iSb = args.indexOf('--storybook')
const storybookDado = iSb >= 0 ? args[iSb + 1] : null
const fecha = new Date().toISOString().slice(0, 10)

/** Ejecuta los tests de lógica de los componentes una vez y devuelve Map(archivo → pasa). */
function ejecutarTests() {
  const dir = mkdtempSync(join(tmpdir(), 'solaris-vitest-'))
  const salida = join(dir, 'r.json')
  spawnSync('npx', ['vitest', 'run', 'src/components', '--reporter=json', `--outputFile=${salida}`], { cwd: root, encoding: 'utf8' })
  const mapa = new Map()
  try {
    for (const t of JSON.parse(readFileSync(salida, 'utf8')).testResults) mapa.set(t.name.slice(root.length + 1), t.status === 'passed')
  } catch {
    /* sin resultados: el criterio 2 lo dirá */
  }
  rmSync(dir, { recursive: true, force: true })
  return mapa
}

const t0 = Date.now()
console.log('Ejecutando los checks…\n')

const sync = {}
sync['raw-values'] = rawValues()
sync['prop-map'] = propMap()
sync.contracts = contracts()
sync.drift = drift()

let carpetaStorybook = storybookDado ?? 'storybook-static'
if (!storybookDado) {
  console.log('Compilando Storybook para las pruebas de teclado y accesibilidad…')
  try {
    construirStorybook()
  } catch (e) {
    console.error(e.message)
    process.exit(1)
  }
}
sync.accesibilidad = await accesibilidad({ carpetaStorybook, escribirContraste: !soloComprobar, alAvanzar: (n, total) => { if (n % 10 === 0 || n === total) console.log(`  historias probadas: ${n}/${total}`) } })


const resultados = ['raw-values', 'prop-map', 'contracts', 'accesibilidad', 'drift'].map((id) => sync[id])
const tests = ejecutarTests()
const estados = calcularEstados({ componentes: componentes(), checks: sync, tests, resultadosDeEvals: readJson('evals/resultados.json') })

/* ---------- Resumen ---------- */
for (const r of resultados) {
  console.log(`${r.passed ? '✅' : '❌'} ${r.titulo}: ${r.problems.length} problema(s)${r.avisos.length ? `, ${r.avisos.length} aviso(s)` : ''}`)
  for (const p of r.problems) console.log(`     · ${p.component ? `[${p.component}] ` : ""}${p.file}${p.line ? `:${p.line}` : ""} — ${p.message}`)
  for (const a of r.avisos) console.log(`     ~ aviso: ${a.file}${a.line ? `:${a.line}` : ''} — ${a.message}`)
}
console.log('\nEstado de los componentes:')
for (const [n, e] of Object.entries(estados)) console.log(`  ${n.padEnd(9)} ${e.estado}`)

/* ---------- Archivos generados ---------- */
const componentesMd = generarComponentesMd(estados)
let desfasados = []
if (soloComprobar) {
  if (!exists('docs/componentes.md') || readText('docs/componentes.md') !== componentesMd) desfasados.push('docs/componentes.md')
  if (!exists('metrics/metrics.json')) desfasados.push('metrics/metrics.json')
  if (!exists('docs/relaciones.json')) desfasados.push('docs/relaciones.json')
  else {
    const previas = readJson('docs/relaciones.json')
    const nuevas = generarRelaciones(previas.generado)
    if (JSON.stringify(previas) !== JSON.stringify(nuevas)) desfasados.push('docs/relaciones.json')
  }
  for (const f of desfasados) console.log(`❌ ${f} no está al día. Ejecuta: npm run checks`)
} else {
  const previas = exists('metrics/metrics.json') ? readJson('metrics/metrics.json') : null
  mkdirSync(abs('metrics'), { recursive: true })
  writeFileSync(abs('docs/componentes.md'), componentesMd)
  const metricas = { ...actualizarMetricas(previas, fecha, estados), ...calcularMetricas({ fecha, checks: sync, estados, evals: readJson('evals/resultados.json'), hallazgos: hallazgosDeLaAuditoria(), arbolTokens: tokens(), previas }), ...(previas?.auditoria ? { auditoria: previas.auditoria } : {}) }
  writeFileSync(abs('metrics/metrics.json'), JSON.stringify(metricas, null, 2) + '\n')
  writeFileSync(abs('docs/relaciones.json'), JSON.stringify(generarRelaciones(fecha), null, 2) + '\n')
  console.log('\nEscrito: docs/componentes.md, metrics/metrics.json, docs/relaciones.json')
}

const falla = resultados.some((r) => !r.passed) || desfasados.length > 0
console.log(`\n${falla ? '❌ Hay checks que no pasan.' : '✅ Todos los checks pasan.'} (${Math.round((Date.now() - t0) / 1000)} s)`)
process.exit(falla ? 1 : 0)
