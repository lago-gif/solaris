// Estado de cada componente, según docs/adr/004-estado-de-componentes.md.
//
//   draft       existe pero falla algún criterio
//   beta        cumple los 5 criterios
//   stable      beta y además en Figma y alineado con el código
//   deprecated  el único que se pone a mano (campo `deprecated` del contrato)
//
// Los criterios: 1 contrato y código iguales · 2 historias de todas sus variantes y estados, y test ·
// 3 solo tokens · 4 accesibilidad · 5 los evals que lo usan aciertan (si ninguno lo usa, no cuenta).
import { exists, listar, readJson, readText } from './lib.mjs'

export const CRITERIOS = {
  1: 'Contrato y código',
  2: 'Historias y test',
  3: 'Solo tokens',
  4: 'Accesibilidad',
  5: 'Evals',
}

/** Mínimo de intentos que deben acertar, de los 5 revisados, para que un eval «acierte» (ADR-004). */
export const MINIMO_DE_ACIERTOS = 4

/* ---------- Criterio 2: historias de todas las variantes y estados ---------- */

const LITERALES = /^('[^']+'|\d+)(\s*\|\s*('[^']+'|\d+))*$/

/** Variantes (valores de las props de valores fijos) y estados (states.authored) que un contrato promete. */
export function lasQueDebenTenerHistoria(contrato) {
  const variantes = []
  for (const prop of contrato.props ?? []) {
    // Solo cuentan los valores de texto (variant, size, tone…). Un número como headingLevel cambia
    // el encabezado del HTML, no el aspecto, y no necesita una historia por valor.
    if (prop.inherited || !LITERALES.test(prop.type.trim()) || /^\d/.test(prop.type.trim())) continue
    for (const v of prop.type.split('|').map((x) => x.trim().replace(/^'|'$/g, ''))) variantes.push({ prop: prop.name, valor: v })
  }
  const estados = (contrato.states?.authored ?? []).map((s) => s.name)
  return { variantes, estados }
}

const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** ¿Sale esa variante en el código de las historias? 'primary', variant="primary", size: 'md', headingLevel={2}… */
export function variantePresente(textoDeHistorias, { prop, valor }) {
  const v = escapar(valor)
  if (new RegExp(`['"\`]${v}['"\`]`).test(textoDeHistorias)) return true
  return new RegExp(`\\b${escapar(prop)}\\s*(=|:)\\s*\\{?\\s*${v}\\b`).test(textoDeHistorias)
}

/** ¿Sale ese estado en las historias? Como prop (disabled, invalid…), como historia o como valor del estado. */
const SINONIMOS = {
  invalid: ['invalid', 'errorMessage'],
  checked: ['checked', 'defaultChecked'],
}
export function estadoPresente(textoDeHistorias, estado) {
  return (SINONIMOS[estado] ?? [estado]).some((n) => new RegExp(escapar(n), 'i').test(textoDeHistorias))
}

export function criterioDeHistorias(componente, contrato, resultadoTest) {
  const falta = []
  if (!componente.stories) {
    falta.push('No tiene archivo de historias de Storybook.')
  } else {
    const texto = readText(componente.stories)
    const { variantes, estados } = lasQueDebenTenerHistoria(contrato)
    const sinHistoria = variantes.filter((v) => !variantePresente(texto, v)).map((v) => `${v.prop}=${v.valor}`)
    if (sinHistoria.length) falta.push(`Sin historia de estas variantes: ${sinHistoria.join(', ')}.`)
    const estadosSin = estados.filter((e) => !estadoPresente(texto, e))
    if (estadosSin.length) falta.push(`Sin historia de estos estados: ${estadosSin.join(', ')}.`)
  }
  if (!componente.test) falta.push('No tiene test de lógica.')
  else if (resultadoTest === false) falta.push('Su test de lógica falla.')
  else if (resultadoTest === undefined) falta.push('No se ha podido ejecutar su test de lógica.')
  return falta
}

/* ---------- Criterio 5: los evals ---------- */

/** Componentes que nombra cada eval en su checklist: { '01-recordatorios': Set(Switch, Card) }. */
export function componentesDeLosEvals(nombresDeComponentes) {
  const salida = {}
  for (const archivo of listar('evals/prompts', (f) => f.endsWith('.md'))) {
    const id = archivo.split('/').pop().replace('.md', '')
    const checklist = readText(archivo).split(/^## Checklist/m)[1] ?? ''
    const usados = new Set()
    for (const m of checklist.matchAll(/`<?([A-Z][A-Za-z0-9]*)/g)) if (nombresDeComponentes.includes(m[1])) usados.add(m[1])
    salida[id] = usados
  }
  return salida
}

/** ¿Acierta un eval? Intentos revisados del bloque `after` con los 6 puntos, al menos MINIMO_DE_ACIERTOS. */
export function aciertaElEval(resultados, evalId) {
  const revisados = (resultados.after?.attempts ?? []).filter((a) => a.prompt === evalId && a.humanReviewed === true)
  const aciertos = revisados.filter((a) => a.passed === true).length
  return { revisados: revisados.length, aciertos, acierta: revisados.length > 0 && aciertos >= MINIMO_DE_ACIERTOS }
}

export function criterioDeEvals(nombre, usos, resultados) {
  const usan = Object.entries(usos).filter(([, comps]) => comps.has(nombre)).map(([id]) => id)
  if (usan.length === 0) return { cuenta: false, usan, falta: [] }
  const falta = []
  for (const id of usan) {
    const r = aciertaElEval(resultados, id)
    if (!r.acierta) {
      falta.push(r.revisados === 0 ? `El eval ${id} no tiene intentos revisados.` : `El eval ${id} acierta ${r.aciertos} de ${r.revisados} intentos revisados y pide al menos ${MINIMO_DE_ACIERTOS}.`)
    }
  }
  return { cuenta: true, usan, falta }
}

/* ---------- El estado ---------- */

/** Mensajes de los problemas de un check que son de un componente. */
export const faltasDe = (resultadoDelCheck, nombre) => (resultadoDelCheck?.problems ?? []).filter((p) => p.component === nombre).map((p) => p.message)

/**
 * Calcula el estado de todos los componentes.
 * entrada: { componentes, checks: { contracts, 'raw-values', accesibilidad, drift }, tests: Map(archivo → bool), resultadosDeEvals }
 */
export function calcularEstados({ componentes, checks, tests, resultadosDeEvals }) {
  const nombres = componentes.map((c) => c.name)
  const usos = componentesDeLosEvals(nombres)
  const salida = {}
  for (const c of componentes) {
    const contrato = c.contract ? readJson(c.contract) : null
    const criterios = {}
    criterios[1] = { falta: contrato ? faltasDe(checks.contracts, c.name) : ['No tiene contrato.'] }
    criterios[2] = { falta: contrato ? criterioDeHistorias(c, contrato, c.test ? tests.get(c.test) : undefined) : ['Sin contrato no se sabe qué variantes y estados debe tener.'] }
    criterios[3] = { falta: faltasDe(checks['raw-values'], c.name) }
    criterios[4] = { falta: faltasDe(checks.accesibilidad, c.name) }
    const evals = criterioDeEvals(c.name, usos, resultadosDeEvals)
    criterios[5] = { falta: evals.falta, cuenta: evals.cuenta, evals: evals.usan }
    for (const k of Object.keys(criterios)) criterios[k].cumple = criterios[k].falta.length === 0

    const figma = checks.drift?.porComponente?.[c.name] ?? { enFigma: false, alineado: false, falta: 'Todavía no consta en figma/components.json.' }
    const todos = Object.values(criterios).every((k) => k.cumple)
    let estado = !todos ? 'draft' : figma.enFigma && figma.alineado ? 'stable' : 'beta'
    if (contrato?.deprecated) estado = 'deprecated'
    salida[c.name] = {
      estado,
      calculado: estado === 'deprecated' ? (!todos ? 'draft' : figma.enFigma && figma.alineado ? 'stable' : 'beta') : estado,
      deprecated: contrato?.deprecated ?? null,
      criterios,
      figma: { cumple: figma.enFigma && figma.alineado, falta: figma.falta ? [figma.falta] : [] },
    }
  }
  return salida
}
