// Check 2 · prop-map: solo nombres del mapa de props (regla crítica 2 de AGENTS.md).
//
// Lee las tablas de docs/prop-map.md y busca, en el código de src/components/, los nombres
// de la columna «Prohibido»:
//   - sección 1: nombres de props (tone, loading, isDisabled…), como nombre de prop, de
//     atributo de JSX o de variable desestructurada;
//   - sección 2: valores de `variant` (error, outline, default…), dentro del tipo de `variant`.
// No cuentan `type`, `name` y `title`: son atributos de HTML (sección 3 del mapa).
import { arbol, linea, listar, problema, readText, recorrer, resultado, ts } from './lib.mjs'

const EXCLUIDOS = new Set(['type', 'name', 'title'])
const IDENTIFICADOR = /^[A-Za-z][A-Za-z0-9]*$/

/** Palabras entre comillas invertidas de una celda: «`a`, `b` (nota)» → [a, b]. Solo identificadores. */
function codigos(celda) {
  return [...celda.matchAll(/`([^`]+)`/g)].map((m) => m[1]).filter((c) => IDENTIFICADOR.test(c))
}

/** Filas de una tabla de Markdown: lista de celdas. */
function filasDeTabla(lineas) {
  return lineas
    .filter((l) => l.startsWith('|') && !/^\|[\s|:-]+\|$/.test(l))
    .map((l) => l.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim()))
}

/**
 * Lee docs/prop-map.md y devuelve:
 *   nombres:  nombres de props prohibidos (sin los que son correctos en otra fila ni los excluidos);
 *   valores:  { correctos, prohibidos } de cada tabla de valores de variant.
 */
export function leerMapa(texto) {
  const secciones = texto.split(/^## /m).slice(1)
  const s1 = secciones.find((s) => s.startsWith('1.'))
  const s2 = secciones.find((s) => s.startsWith('2.'))
  const s3 = secciones.find((s) => s.startsWith('3.'))
  const lineas = (s) => s.split('\n')

  const filas1 = filasDeTabla(lineas(s1)).slice(1)
  const correctos = new Set(filas1.flatMap((f) => codigos(f[0])))
  // Los de la sección 3 son atributos de HTML que se quedan tal cual.
  for (const fila of filasDeTabla(lineas(s3)).slice(1)) for (const c of codigos(fila[0])) correctos.add(c)
  const nombres = new Set()
  for (const fila of filas1) for (const c of codigos(fila[1])) if (!correctos.has(c) && !EXCLUIDOS.has(c)) nombres.add(c)

  // Tablas de valores: cada bloque de tabla de la sección 2 es una familia (acciones, estados).
  const tablas = []
  let actual = []
  for (const l of lineas(s2)) {
    if (l.startsWith('|')) actual.push(l)
    else if (actual.length) {
      tablas.push(actual)
      actual = []
    }
  }
  if (actual.length) tablas.push(actual)
  const valores = tablas
    .map((t) => filasDeTabla(t).slice(1))
    .filter((filas) => filas.length > 0 && filas[0].length >= 2)
    .map((filas) => ({
      correctos: new Set(filas.flatMap((f) => codigos(f[0]))),
      prohibidos: new Set(filas.flatMap((f) => codigos(f[1]))),
    }))
  return { nombres, valores }
}

/** Nombres de props de un archivo: miembros de tipos, atributos de JSX y props desestructuradas de un objeto. */
function nombresDeProps(sf) {
  const salida = []
  const agregar = (nombre, nodo) => salida.push({ nombre, linea: linea(sf, nodo) })
  recorrer(sf, (n) => {
    if (ts.isPropertySignature(n) && (ts.isIdentifier(n.name) || ts.isStringLiteral(n.name))) agregar(n.name.text, n)
    else if (ts.isJsxAttribute(n)) agregar(n.name.getText(sf), n)
    else if (ts.isBindingElement(n) && ts.isObjectBindingPattern(n.parent) && ts.isIdentifier(n.propertyName ?? n.name)) agregar((n.propertyName ?? n.name).text, n)
    else if (ts.isPropertyAssignment(n) && ts.isIdentifier(n.name)) agregar(n.name.text, n)
  })
  return salida
}

/** Valores literales de la prop `variant` de un archivo (en su tipo, directo o por un alias). */
function valoresDeVariant(sf) {
  const alias = new Map()
  recorrer(sf, (n) => {
    if (ts.isTypeAliasDeclaration(n)) alias.set(n.name.text, n.type)
  })
  const literales = (tipo, visto = new Set()) => {
    const salida = []
    if (!tipo) return salida
    if (ts.isLiteralTypeNode(tipo) && ts.isStringLiteral(tipo.literal)) salida.push({ valor: tipo.literal.text, nodo: tipo })
    else if (ts.isUnionTypeNode(tipo)) for (const t of tipo.types) salida.push(...literales(t, visto))
    else if (ts.isParenthesizedTypeNode(tipo)) salida.push(...literales(tipo.type, visto))
    else if (ts.isTypeReferenceNode(tipo) && ts.isIdentifier(tipo.typeName) && alias.has(tipo.typeName.text) && !visto.has(tipo.typeName.text)) {
      visto.add(tipo.typeName.text)
      salida.push(...literales(alias.get(tipo.typeName.text), visto))
    }
    return salida
  }
  const salida = []
  recorrer(sf, (n) => {
    if (ts.isPropertySignature(n) && ts.isIdentifier(n.name) && n.name.text === 'variant') salida.push(...literales(n.type))
  })
  return salida.map((s) => ({ valor: s.valor, linea: linea(sf, s.nodo) }))
}

export function run() {
  const mapa = leerMapa(readText('docs/prop-map.md'))
  const problemas = []
  const archivos = listar('src/components', (f) => f.endsWith('.tsx') && f !== 'index.ts')
  for (const archivo of archivos) {
    const sf = arbol(archivo)
    for (const { nombre, linea: n } of nombresDeProps(sf)) {
      if (mapa.nombres.has(nombre)) {
        problemas.push(problema(`«${nombre}» es un nombre prohibido en docs/prop-map.md. Usa el nombre correcto de la tabla.`, archivo, n))
      }
    }
    const valores = valoresDeVariant(sf)
    if (valores.length) {
      // La tabla que se parece más a los valores de este componente es la suya.
      const tabla = mapa.valores
        .map((t) => ({ t, parecido: valores.filter((v) => t.correctos.has(v.valor)).length }))
        .sort((a, b) => b.parecido - a.parecido)[0]?.t
      for (const { valor, linea: n } of valores) {
        if (tabla?.prohibidos.has(valor) && !tabla.correctos.has(valor)) {
          problemas.push(problema(`El valor «${valor}» de variant está prohibido en docs/prop-map.md.`, archivo, n))
        }
      }
    }
  }
  return resultado('prop-map', 'Solo nombres del mapa de props', problemas)
}
