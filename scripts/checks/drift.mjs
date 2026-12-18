// Check 5 · drift: el código y Figma dicen lo mismo (regla crítica 5 de AGENTS.md y ADR-003).
//
//  a) Tokens: cada token de tokens/tokens.json tiene su variable en figma/variables.json (en la colección
//     de su capa) y no sobra ninguna. Y si una PR cambia tokens.json, esa misma PR cambia figma/variables.json.
//     No cuentan los breakpoints ni las sombras: no son variables de Figma.
//  b) Componentes: cada componente que consta en figma/components.json (por su clave) tiene las mismas
//     propiedades que pide docs/figma-map.md: nombre, tipo, valores, valor por defecto y orden.
//     Un componente que todavía no consta en Figma no es drift: solo le falta pasar para ser `stable`.
import { spawnSync } from 'node:child_process'
import { abs, componentes, exists, hojas, problema, readJson, readText, resultado, tokens } from './lib.mjs'
import { segments } from '../token-names.mjs'

/* ---------- a) Tokens ---------- */

const COLECCIONES = { primitive: 'Primitives', semantic: 'Semantic', component: 'Component' }

/** Nombre de la variable de Figma de un token: component.button.background.brand → button/background/brand. */
export const nombreEnFigma = (ruta) => segments(ruta).slice(1).join('/')

/** Variables que debería tener Figma de cada capa. Sin breakpoints ni sombras. */
export function variablesEsperadas(arbolTokens) {
  const salida = {}
  for (const capa of Object.keys(COLECCIONES)) {
    salida[capa] = hojas(arbolTokens[capa], capa)
      .filter((h) => h.tipo !== 'shadow' && !h.path.startsWith('primitive.breakpoint.'))
      .map((h) => nombreEnFigma(h.path))
  }
  return salida
}

/**
 * Regla 5 de AGENTS.md: si una PR cambia tokens/tokens.json, esa misma PR actualiza figma/variables.json.
 * Se comprueba contra la rama base de la PR (variable CHECKS_BASE, por ejemplo origin/main); sin ella, no se mira.
 */
function cambiosDeLaPR() {
  const base = process.env.CHECKS_BASE
  if (!base) return null
  const r = spawnSync('git', ['diff', '--name-only', `${base}...HEAD`], { cwd: abs('.'), encoding: 'utf8' })
  return r.status === 0 ? r.stdout.split('\n').filter(Boolean) : null
}

export function driftDeTokens(arbolTokens, variables, cambios = null) {
  const problemas = []
  const esperadas = variablesEsperadas(arbolTokens)
  for (const [capa, coleccion] of Object.entries(COLECCIONES)) {
    const enFigma = new Set(Object.keys(variables.collections?.[coleccion]?.variables ?? {}))
    const enTokens = new Set(esperadas[capa])
    for (const n of enTokens) if (!enFigma.has(n)) problemas.push(problema(`El token «${capa}.${n.replaceAll('/', '.')}» no tiene su variable «${n}» en la colección ${coleccion} de Figma.`, 'figma/variables.json'))
    for (const n of enFigma) if (!enTokens.has(n)) problemas.push(problema(`La variable «${n}» de la colección ${coleccion} de Figma no existe en tokens/tokens.json.`, 'figma/variables.json'))
    if (enFigma.size !== enTokens.size) problemas.push(problema(`La colección ${coleccion} tiene ${enFigma.size} variables en Figma y ${enTokens.size} tokens en el código.`, 'figma/variables.json'))
  }
  if (cambios?.includes('tokens/tokens.json') && !cambios.includes('figma/variables.json')) {
    problemas.push(problema('Esta PR cambia tokens/tokens.json y no actualiza figma/variables.json. Sincroniza Figma con la skill tokens-to-figma en la misma PR.', 'figma/variables.json'))
  }
  return problemas
}

/* ---------- b) Componentes ---------- */

/** Lee docs/figma-map.md: nombre del componente → lista de propiedades de Figma, en orden. */
export function leerMapaDeFigma(texto) {
  const salida = {}
  for (const bloque of texto.split(/^## /m).slice(1)) {
    const nombre = bloque.split('\n')[0].trim()
    const filas = bloque.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| Prop del código') && !l.startsWith('| Layer') && !l.startsWith('|---'))
    const propiedades = []
    for (const fila of filas) {
      const celdas = fila.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim())
      if (celdas.length < 4) continue
      const nombreFigma = /^`(.+)`$/.exec(celdas[1])?.[1]
      if (!nombreFigma) continue
      const propiedad = { name: nombreFigma, type: celdas[2] }
      if (celdas[3] !== '—') {
        const valores = [...celdas[3].matchAll(/`([^`]+)`( \(default\))?/g)]
        propiedad.values = valores.map((m) => m[1])
        const porDefecto = valores.find((m) => m[2])
        if (porDefecto) propiedad.default = porDefecto[1]
      }
      propiedades.push(propiedad)
    }
    salida[nombre] = propiedades
  }
  return salida
}

/** Diferencias entre lo que pide el mapa y lo que guardó components-to-figma. Lista de frases. */
export function compararPropiedades(esperadas, guardadas) {
  const diferencias = []
  const nombresEsperados = esperadas.map((p) => p.name)
  const nombresGuardados = guardadas.map((p) => p.name)
  for (const n of nombresEsperados) if (!nombresGuardados.includes(n)) diferencias.push(`falta la propiedad «${n}» en Figma`)
  for (const n of nombresGuardados) if (!nombresEsperados.includes(n)) diferencias.push(`sobra la propiedad «${n}» en Figma`)
  for (const e of esperadas) {
    const g = guardadas.find((x) => x.name === e.name)
    if (!g) continue
    if (g.type !== e.type) diferencias.push(`«${e.name}» es ${g.type} en Figma y ${e.type} en el mapa`)
    if (e.values && JSON.stringify(g.values ?? null) !== JSON.stringify(e.values)) diferencias.push(`los valores de «${e.name}» son [${(g.values ?? []).join(', ')}] en Figma y [${e.values.join(', ')}] en el mapa`)
    if (e.default !== undefined && String(g.default) !== e.default) diferencias.push(`el valor por defecto de «${e.name}» es «${g.default}» en Figma y «${e.default}» en el mapa`)
  }
  const mismoConjunto = nombresEsperados.length === nombresGuardados.length && nombresEsperados.every((n) => nombresGuardados.includes(n))
  if (mismoConjunto && JSON.stringify(nombresEsperados) !== JSON.stringify(nombresGuardados)) diferencias.push('las propiedades están en distinto orden que en el mapa')
  return diferencias
}

/* ---------- El check ---------- */

export function run() {
  const problemas = driftDeTokens(tokens(), readJson('figma/variables.json'), cambiosDeLaPR())
  const porComponente = {}
  const enFigma = exists('figma/components.json') ? readJson('figma/components.json').components ?? {} : {}
  const mapa = leerMapaDeFigma(readText('docs/figma-map.md'))

  for (const c of componentes()) {
    const guardado = enFigma[c.name]
    if (!guardado) {
      porComponente[c.name] = { enFigma: false, alineado: false, falta: 'Todavía no consta en figma/components.json.' }
      continue
    }
    const diferencias = []
    if (guardado.file !== c.file) diferencias.push(`apunta a «${guardado.file}» y el componente está en «${c.file}»`)
    if (!mapa[c.name]) diferencias.push('no está en docs/figma-map.md: ejecuta npm run figma-map')
    else diferencias.push(...compararPropiedades(mapa[c.name], guardado.properties ?? []))
    porComponente[c.name] = { enFigma: true, alineado: diferencias.length === 0, falta: diferencias.length ? `Figma no coincide con el código: ${diferencias.join('; ')}.` : null }
    for (const d of diferencias) problemas.push(problema(`Figma no coincide con docs/figma-map.md: ${d}.`, 'figma/components.json', null, c.name))
  }
  for (const nombre of Object.keys(enFigma)) {
    if (!componentes().some((c) => c.name === nombre)) problemas.push(problema(`«${nombre}» consta en figma/components.json y ya no existe en src/components/.`, 'figma/components.json', null, nombre))
  }
  return resultado('drift', 'Código y Figma sin diferencias', problemas, { porComponente })
}
