// Piezas comunes de los checks: rutas, lectura de archivos, componentes, tokens y el árbol de TypeScript.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import { segments, tailwindFor } from '../token-names.mjs'

export const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
export const abs = (...partes) => join(root, ...partes)
export const rel = (archivo) => relative(root, archivo).split('\\').join('/')

export const readText = (ruta) => readFileSync(abs(ruta), 'utf8')
export const readJson = (ruta) => JSON.parse(readText(ruta))
export const exists = (ruta) => existsSync(abs(ruta))

/** Archivos de una carpeta (sin entrar en subcarpetas) cuyo nombre cumple el filtro. */
export function listar(carpeta, filtro = () => true) {
  const dir = abs(carpeta)
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => statSync(join(dir, f)).isFile() && filtro(f))
    .sort()
    .map((f) => `${carpeta}/${f}`)
}

/* ---------- Componentes y pantallas ---------- */

const esHistoria = (f) => f.endsWith('.stories.tsx')
const esTest = (f) => f.endsWith('.test.tsx')

/** Los componentes de src/components/: un archivo .tsx que no es historia, test ni el índice. */
export function componentes() {
  return listar('src/components', (f) => f.endsWith('.tsx') && !esHistoria(f) && !esTest(f)).map((file) => {
    const name = file.split('/').pop().replace('.tsx', '')
    return {
      name,
      file,
      stories: exists(`src/components/${name}.stories.tsx`) ? `src/components/${name}.stories.tsx` : null,
      test: exists(`src/components/${name}.test.tsx`) ? `src/components/${name}.test.tsx` : null,
      contract: exists(`contracts/${name.toLowerCase()}.json`) ? `contracts/${name.toLowerCase()}.json` : null,
    }
  })
}

/** Las pantallas de src/screens/ (un archivo .tsx cada una). */
export function pantallas() {
  return listar('src/screens', (f) => f.endsWith('.tsx') && !esHistoria(f) && !esTest(f)).map((file) => ({
    name: file.split('/').pop().replace('.tsx', ''),
    file,
  }))
}

/** Archivos de código que no son historias ni tests, de una carpeta. */
export const codigoDe = (carpeta) => listar(carpeta, (f) => f.endsWith('.tsx') && !esHistoria(f) && !esTest(f))

/* ---------- Árbol de TypeScript ---------- */

export function arbol(ruta) {
  return ts.createSourceFile(ruta, readText(ruta), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
}

export const linea = (sf, nodo) => sf.getLineAndCharacterOfPosition(nodo.getStart(sf)).line + 1

/** Recorre todos los nodos de un árbol. */
export function recorrer(nodo, fn) {
  fn(nodo)
  ts.forEachChild(nodo, (hijo) => recorrer(hijo, fn))
}

/** Textos de un archivo: cada cadena, plantilla o atributo de texto, con su línea. No incluye comentarios. */
export function textos(ruta) {
  const sf = arbol(ruta)
  const salida = []
  recorrer(sf, (n) => {
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) salida.push({ texto: n.text, linea: linea(sf, n) })
    else if (ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n)) salida.push({ texto: n.text, linea: linea(sf, n) })
  })
  return salida
}

export { ts }

/* ---------- Tokens ---------- */

export const tokens = () => readJson('tokens/tokens.json')

/** Hojas de un grupo de tokens: { path: "component.button.radius", token }. Sigue la convención "$root". */
export function hojas(nodo, ruta, tipoPadre = null, salida = []) {
  const tipo = nodo.$type ?? tipoPadre
  for (const [clave, hijo] of Object.entries(nodo)) {
    if (clave.startsWith('$') && clave !== '$root') continue
    if (typeof hijo !== 'object' || hijo === null) continue
    const camino = `${ruta}.${clave}`
    const t = hijo.$type ?? tipo
    if (hijo.$value !== undefined) salida.push({ path: camino, token: hijo, tipo: t })
    else hojas(hijo, camino, t, salida)
  }
  return salida
}

/** ¿Existe el token (con o sin $root)? */
export function existeToken(arbolTokens, ruta) {
  let n = arbolTokens
  for (const parte of ruta.split('.')) {
    if (n === undefined || n === null || typeof n !== 'object') return false
    n = n[parte]
  }
  return n !== undefined && n !== null && (n.$value !== undefined || n.$root?.$value !== undefined)
}

/** Clase de Tailwind → ruta del token del que sale, para los tokens de componente y semánticos. */
export function mapaDeClases(arbolTokens = tokens()) {
  const mapa = new Map()
  for (const capa of ['component', 'semantic']) {
    for (const { path, tipo } of hojas(arbolTokens[capa], capa)) {
      if (capa === 'semantic' && path.startsWith('semantic.typography.')) continue
      const r = tailwindFor(path, tipo)
      if (!r) continue
      for (const c of r.classes) mapa.set(c, path.replace(/\.\$root$/, ''))
      for (const [nombre] of r.utility ?? []) if (!mapa.has(nombre)) mapa.set(nombre, path.replace(/\.\$root$/, ''))
    }
  }
  for (const estilo of ['display', 'heading', 'title', 'body', 'label', 'caption']) mapa.set(`text-${estilo}`, `semantic.typography.${estilo}`)
  return mapa
}

/** Nombres de los tokens de componente sin el nivel: component.switch.track.height → "switch-track-height". */
export function nombresDeTokensDeComponente(arbolTokens = tokens()) {
  const nombres = new Set()
  for (const { path } of hojas(arbolTokens.component, 'component')) nombres.add(segments(path).slice(1).join('-'))
  return nombres
}

/* ---------- Resultado de un check ---------- */

/** Un problema: { component?, file?, line?, message }. El componente sale del archivo si es de src/components. */
export function problema(message, file, line, component) {
  const comp = component ?? (file?.match(/^src\/components\/([A-Za-z0-9]+)(\.|\/)/)?.[1] ?? null)
  const p = { message }
  if (comp && comp !== 'index') p.component = comp
  if (file) p.file = file
  if (line) p.line = line
  return p
}

/** Pantallas congeladas (scripts/checks/excepciones.json): sus fallos son avisos, no hacen fallar el check. */
export const pantallasCongeladas = () => new Set(readJson('scripts/checks/excepciones.json').pantallasCongeladas.map((p) => p.pantalla))

/** Reparte los problemas de una pantalla: si está congelada, son avisos. */
export function repartir(problemas, pantalla, { fallos, avisos }) {
  ;(pantallasCongeladas().has(pantalla) ? avisos : fallos).push(...problemas)
}

export function resultado(id, titulo, problemas, extra = {}) {
  return { id, titulo, passed: problemas.length === 0, problems: problemas, avisos: [], ...extra }
}
