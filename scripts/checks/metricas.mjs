// Lo que se guarda en metrics/metrics.json además del estado de cada componente: las notas por área,
// la accesibilidad por regla, Figma por componente y la preparación para IA, cada uno con su histórico por fecha.
//
// Regla de oro: ninguna nota usa el número de componentes como medida de éxito. Todas son
// un porcentaje de lo que cumple, no de cuántos hay.
import { readdirSync } from 'node:fs'
import { abs, codigoDe, exists, listar, readJson, readText } from './lib.mjs'
import { REGLAS } from './accesibilidad.mjs'
import { resumenBloque, resumenEncargo, ENCARGOS } from '../evals-calculos.mjs'

export const AREAS = {
  componentes: 'Estado de componentes',
  accesibilidad: 'Accesibilidad',
  figma: 'Figma',
  evals: 'Evals',
  ia: 'Preparación para IA',
}

/** Foto de la auditoría inicial (docs/audit.md, sección 3), el punto de partida de los hallazgos. */
export const BASE_DE_LA_AUDITORIA = {
  fecha: '2026-11-15',
  fuente: 'docs/audit.md, sección 3',
  hallazgos: { coloresDeLaPaleta: 23, iconosAMano: 7 },
}

/** Nota sobre 10 con un decimal; null si no hay nada que medir. */
export const nota = (cumple, total) => (total === 0 ? null : Math.round((cumple / total) * 100) / 10)

/** Añade o sustituye la entrada de una fecha en un histórico, ordenado por fecha. */
export function conHistorico(previo, fecha, entrada) {
  const resto = (previo ?? []).filter((e) => e.fecha !== fecha)
  return [...resto, { fecha, ...entrada }].sort((a, b) => a.fecha.localeCompare(b.fecha))
}

/* ---------- Estado de componentes ---------- */

export function notaDeComponentes(estados) {
  let cumple = 0
  let total = 0
  for (const e of Object.values(estados)) {
    for (const c of Object.values(e.criterios)) {
      if (c.cuenta === false) continue
      total++
      if (c.cumple) cumple++
    }
  }
  return { nota: nota(cumple, total), cumple, total }
}

/* ---------- Accesibilidad ---------- */

/** reglas: { Button: { contraste: { cumple, falta }, … } } → notas por componente y por regla. */
export function resumenDeAccesibilidad(reglas) {
  const nombres = Object.keys(reglas)
  const porRegla = Object.fromEntries(
    Object.keys(REGLAS).map((r) => {
      const cumple = nombres.filter((n) => reglas[n][r].cumple).length
      return [r, { nombre: REGLAS[r], nota: nota(cumple, nombres.length), cumple, total: nombres.length }]
    }),
  )
  const porComponente = Object.fromEntries(
    nombres.map((n) => {
      const celdas = Object.keys(REGLAS).map((r) => reglas[n][r])
      const cumple = celdas.filter((c) => c.cumple).length
      return [n, { nota: nota(cumple, celdas.length), cumple, total: celdas.length, reglas: reglas[n] }]
    }),
  )
  const cumple = Object.values(porComponente).reduce((s, c) => s + c.cumple, 0)
  const total = Object.values(porComponente).reduce((s, c) => s + c.total, 0)
  return { nota: nota(cumple, total), cumple, total, porRegla, porComponente }
}

/* ---------- Figma ---------- */

export function resumenDeFigma(drift) {
  const porComponente = Object.fromEntries(
    Object.entries(drift.porComponente).map(([n, d]) => [
      n,
      { estado: !d.enFigma ? 'sin pasar' : d.alineado ? 'alineado' : 'desfasado', propiedades: d.propiedades ?? [], diferencias: d.diferencias ?? [] },
    ]),
  )
  const lista = Object.values(porComponente)
  const alineados = lista.filter((c) => c.estado === 'alineado').length
  const tokensOk = drift.tokens?.alineados === true
  return {
    // Cada componente y el conjunto de las variables cuentan como una unidad alineada o no.
    nota: nota(alineados + (tokensOk ? 1 : 0), lista.length + 1),
    alineados,
    desfasados: lista.filter((c) => c.estado === 'desfasado').length,
    sinPasar: lista.filter((c) => c.estado === 'sin pasar').length,
    tokens: { alineados: tokensOk, diferencias: drift.tokens?.diferencias ?? [] },
    porComponente,
  }
}

/* ---------- Evals ---------- */

export function resumenDeEvals(resultados) {
  const r = resumenBloque(resultados, 'after')
  const porEncargo = Object.fromEntries(
    resultados.prompts.map((p) => {
      const e = resumenEncargo(resultados, 'after', p)
      return [p, { nombre: ENCARGOS[p]?.nombre ?? p, revisados: e.revisados, aciertos: e.aciertos }]
    }),
  )
  return { nota: r.revisados === 0 ? null : nota(r.aciertos, r.revisados), aciertos: r.aciertos, revisados: r.revisados, previstos: r.previstos, porEncargo }
}

/* ---------- Preparación para IA: ¿puede un agente leer el DS? ---------- */

const EXTENSIONES = /\.(md|json|mjs|tsx?|ya?ml|css)$/

/** Rutas del repositorio que un texto cita entre comillas invertidas (`docs/prop-map.md`, `contracts/`). */
export function rutasCitadas(texto) {
  const rutas = new Set()
  for (const m of texto.matchAll(/`([^`\s]+)`/g)) {
    const r = m[1].replace(/^\.\//, '').replace(/[.,;:]$/, '')
    if (/[*<>{}()$@#=]|^https?:|^npm|^-/.test(r)) continue
    if (!/^[A-Za-z0-9_.\-/]+$/.test(r)) continue
    if (r.endsWith('/') || (r.includes('/') && EXTENSIONES.test(r)) || /^(AGENTS|README|CLAUDE)\.md$/.test(r)) rutas.add(r)
  }
  return [...rutas]
}

const frontmatter = (texto) => /^---\n([\s\S]*?)\n---/.exec(texto)?.[1] ?? ''

/** Las comprobaciones de que un agente puede leer el DS. Cada una: { id, nombre, ok, detalle: [] }. */
export function legibilidadParaIA(checks) {
  const salida = []

  // 1. AGENTS.md
  const detalleAgents = []
  if (!exists('AGENTS.md')) detalleAgents.push('No existe AGENTS.md.')
  else {
    const agents = readText('AGENTS.md')
    for (const r of rutasCitadas(agents)) if (!exists(r)) detalleAgents.push(`Cita «${r}» y no existe.`)
    const scripts = readJson('package.json').scripts ?? {}
    for (const m of agents.matchAll(/npm run ([a-z][\w-]*)/g)) if (!(m[1] in scripts)) detalleAgents.push(`Cita «npm run ${m[1]}» y no existe en package.json.`)
    for (const adr of listar('docs/adr', (f) => f.endsWith('.md'))) {
      if (!agents.includes(adr.replace(/^docs\/adr\//, ''))) detalleAgents.push(`No enlaza el ADR «${adr}».`)
    }
  }
  salida.push({ id: 'agents', nombre: 'AGENTS.md existe y está al día', ok: detalleAgents.length === 0, detalle: detalleAgents })

  // 2. Contratos
  salida.push({
    id: 'contratos',
    nombre: 'Cada componente tiene contrato y el código lo cumple',
    ok: checks.contracts.passed,
    detalle: checks.contracts.problems.map((p) => `${p.component ?? p.file}: ${p.message}`),
  })

  // 3. Prop map: existe, el código lo respeta y no quedan nombres «correctos» que ya nadie usa.
  const detalleMapa = checks['prop-map'].problems.map((p) => `${p.component ?? p.file}: ${p.message}`)
  if (!exists('docs/prop-map.md')) detalleMapa.push('No existe docs/prop-map.md.')
  else {
    const seccion1 = readText('docs/prop-map.md').split(/^## /m).find((x) => x.startsWith('1.')) ?? ''
    const codigo = [...codigoDe('src/components'), ...codigoDe('src/screens')].map((f) => readText(f)).join('\n')
    for (const fila of seccion1.split('\n').filter((l) => l.startsWith('| `'))) {
      for (const m of fila.split('|')[1].matchAll(/`([^`]+)`/g)) {
        if (!new RegExp(`\\b${m[1]}\\b`).test(codigo)) detalleMapa.push(`El nombre «${m[1]}» está en el prop map y ningún componente lo usa.`)
      }
    }
  }
  salida.push({ id: 'propmap', nombre: 'El prop map existe, está al día y el código lo respeta', ok: detalleMapa.length === 0, detalle: detalleMapa })

  // 4. Skills
  const detalleSkills = []
  const skills = (exists('.claude/skills') ? readdirSync(abs('.claude/skills')).sort() : []).map((d) => `.claude/skills/${d}/SKILL.md`).filter((f) => exists(f))
  if (skills.length === 0) detalleSkills.push('No hay ninguna skill en .claude/skills/.')
  for (const s of skills) {
    const texto = readText(s)
    const fm = frontmatter(texto)
    if (!/^name:\s*\S/m.test(fm)) detalleSkills.push(`${s}: falta «name» en la cabecera.`)
    if (!/^description:\s*\S/m.test(fm)) detalleSkills.push(`${s}: falta «description» en la cabecera.`)
    for (const r of rutasCitadas(texto)) if (!exists(r) && !/\/$/.test(r) && !/^(figma|evals)\//.test(r)) detalleSkills.push(`${s}: cita «${r}» y no existe.`)
  }
  salida.push({ id: 'skills', nombre: 'Las skills existen, tienen cabecera y citan archivos que existen', ok: detalleSkills.length === 0, detalle: detalleSkills })
  return salida
}

export function resumenDeIA(checks, evals) {
  const legible = legibilidadParaIA(checks)
  const okLegible = legible.filter((c) => c.ok).length
  const notaLegible = nota(okLegible, legible.length)
  return {
    // La nota es la media de las dos mitades: poder leer el DS y usarlo bien.
    nota: notaLegible === null ? null : evals.nota === null ? notaLegible : Math.round(((notaLegible + evals.nota) / 2) * 10) / 10,
    legible: { nota: notaLegible, comprobaciones: legible },
    uso: { nota: evals.nota, aciertos: evals.aciertos, revisados: evals.revisados },
  }
}

/* ---------- Tokens para cambiar el color de marca ---------- */

/** Tokens que hay que editar a mano para cambiar el color de marca: las tonalidades de la escala de marca que guardan un color. Debería ser 1. */
export function tokensDeLaMarca(arbolTokens) {
  const escala = arbolTokens.primitive?.color?.brand ?? {}
  const tokens = Object.entries(escala)
    .filter(([k, t]) => !k.startsWith('$') && t?.$value?.hex)
    .map(([k]) => `primitive.color.brand.${k}`)
  return { n: tokens.length, objetivo: 1, tokens }
}

/* ---------- Todo junto ---------- */

export const CHECKS = ['raw-values', 'prop-map', 'contracts', 'accesibilidad', 'drift']

export function calcularMetricas({ fecha, checks, estados, evals, hallazgos, arbolTokens, previas }) {
  const componentes = notaDeComponentes(estados)
  const accesibilidad = resumenDeAccesibilidad(checks.accesibilidad.reglas)
  const figma = resumenDeFigma(checks.drift)
  const resumenEvals = resumenDeEvals(evals)
  const ia = resumenDeIA(checks, resumenEvals)
  const marca = tokensDeLaMarca(arbolTokens)

  const fallos = Object.fromEntries(CHECKS.map((id) => [id, checks[id].problems.length]))
  fallos.total = CHECKS.reduce((s, id) => s + fallos[id], 0)
  const notas = { componentes: componentes.nota, accesibilidad: accesibilidad.nota, figma: figma.nota, evals: resumenEvals.nota, ia: ia.nota }
  const hallazgosHoy = { ...hallazgos, total: hallazgos.coloresDeLaPaleta + hallazgos.iconosAMano }

  const salida = {
    salud: {
      base: { ...BASE_DE_LA_AUDITORIA, hallazgos: { ...BASE_DE_LA_AUDITORIA.hallazgos, total: 30 } },
      latest: { fecha, notas, fallos, hallazgos: hallazgosHoy, tokensMarca: marca.n, tokensDeLaMarca: marca, detalle: { componentes: { cumple: componentes.cumple, total: componentes.total } } },
      history: conHistorico(previas?.salud?.history, fecha, { notas, fallos, hallazgos: hallazgosHoy, tokensMarca: marca.n }),
    },
    accesibilidad: {
      latest: { fecha, ...accesibilidad },
      history: conHistorico(previas?.accesibilidad?.history, fecha, {
        nota: accesibilidad.nota,
        porRegla: Object.fromEntries(Object.entries(accesibilidad.porRegla).map(([r, v]) => [r, v.nota])),
        porComponente: Object.fromEntries(Object.entries(accesibilidad.porComponente).map(([n, v]) => [n, v.nota])),
      }),
    },
    figma: {
      latest: { fecha, ...figma },
      history: conHistorico(previas?.figma?.history, fecha, { nota: figma.nota, alineados: figma.alineados, desfasados: figma.desfasados, sinPasar: figma.sinPasar }),
    },
    ia: {
      latest: { fecha, ...ia, evals: resumenEvals },
      history: conHistorico(previas?.ia?.history, fecha, { nota: ia.nota, legible: ia.legible.nota, uso: ia.uso.nota }),
    },
  }
  return salida
}
