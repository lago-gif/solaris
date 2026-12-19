// Check 1 · raw-values: ningún valor escrito a mano (regla crítica 1 de AGENTS.md).
//
// 1. En src/components y src/App.tsx: ningún color hex, ningún valor entre corchetes
//    (w-[80%], p-[13px]), ninguna medida en px ni color de la paleta de Tailwind (blue-700, white…).
//    Tampoco size= o stroke= en un icono.
// 2. En src/components (sin historias ni tests): toda clase de Tailwind sale de un token de
//    componente, salvo las de colocación que no llevan valor (flex, items-center…).
// 3. En src/screens: un componente del DS no lleva estilos pisados (<Button className="bg-red-500">).
//    Solo se admite colocarlo: margen, ancho y su sitio dentro de un flex o una cuadrícula.
import { codigoDe, listar, nombresDeTokensDeComponente, problema, recorrer, repartir, resultado, textos, arbol, linea, ts, tokens } from './lib.mjs'

/* ---------- Qué es un valor a mano ---------- */

const PALETA = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
const UTIL_COLOR = 'bg|text|border|ring|fill|stroke|from|to|via|outline|decoration|divide|shadow|accent|caret|placeholder'

const REGLAS_VALOR = [
  { re: /(?<![\w&])#[0-9a-fA-F]{3,8}\b/, que: 'un color hex' },
  { re: /\b[a-z][\w-]*-\[[^\]\s]+\]/, que: 'un valor entre corchetes' },
  { re: /\b\d+(\.\d+)?px\b/, que: 'una medida en px' },
  { re: new RegExp(`(?:^|[\\s:!])-?(?:${UTIL_COLOR})-(?:${PALETA})-\\d{2,3}(?:/\\d+)?(?![\\w-])`), que: 'un color de la paleta de Tailwind' },
  { re: new RegExp(`(?:^|[\\s:!])(?:${UTIL_COLOR})-(?:white|black)(?![\\w-])`), que: 'blanco o negro de la paleta de Tailwind' },
]

/** Valores a mano en un texto. Devuelve la lista de lo que encuentra. */
export function valoresAMano(texto) {
  return REGLAS_VALOR.filter((r) => r.re.test(texto)).map((r) => ({ que: r.que, fragmento: texto.match(r.re)[0].trim() }))
}

/* ---------- Qué clases son de un token de componente ---------- */

/** Clases de colocación que no llevan valor: no cambian el aspecto, solo la posición. */
const COLOCACION = [
  /^(flex|inline-flex|grid|inline-grid|block|inline-block|inline|hidden|contents|relative|absolute|fixed|sticky|static)$/,
  /^(flex-col|flex-row|flex-wrap|flex-nowrap|flex-1|flex-none|grow|grow-0|shrink|shrink-0)$/,
  /^(items|justify|self|content|place-items|place-content|place-self)-(start|center|end|between|around|evenly|baseline|stretch|auto)$/,
  /^(w|h|size|min-w|min-h|max-w|max-h)-(full|auto|fit|min|max|0|px)$/,
  /^(truncate|sr-only|not-sr-only|select-none|pointer-events-none|pointer-events-auto|whitespace-nowrap|break-words|text-left|text-center|text-right|uppercase|lowercase|capitalize)$/,
  /^(overflow(-[xy])?-(hidden|auto|visible|scroll)|cursor-(pointer|not-allowed|default|wait)|appearance-none|outline-none|resize-none|resize-y|list-none)$/,
  /^animate-(spin|pulse)$/,
  /^(transition|transition-colors|transition-all|transition-opacity|transition-shadow|transition-transform)$/,
  /^(border-solid|border-dashed|border-collapse|shrink-0|italic|underline|no-underline)$/,
  /^(inset-0|top-0|left-0|right-0|bottom-0|z-0|z-10)$/,
  /^(mx-auto|ml-auto|mr-auto|mt-auto|mb-auto|m-auto)$/,
]

/** Quita lo que va delante de una clase: hover:, focus-visible:, aria-[…]:, !, - … */
export function claseBase(clase) {
  let c = clase
  // Los dos puntos dentro de corchetes (aria-[x:y]:) no separan.
  let profundidad = 0
  let corte = -1
  for (let i = 0; i < c.length; i++) {
    if (c[i] === '[') profundidad++
    else if (c[i] === ']') profundidad--
    else if (c[i] === ':' && profundidad === 0) corte = i
  }
  if (corte >= 0) c = c.slice(corte + 1)
  return c.replace(/^[!-]+/, '')
}

/** Prefijos de utilidades de Tailwind: lo que va delante del nombre de un token (bg-, px-, rounded-…). */
const PREFIJO_UTILIDAD = /^(bg|text|border|border-t|border-b|border-l|border-r|border-width|border-t-width|outline|outline-width|outline-offset|ring|fill|stroke|shadow|font|leading|rounded|rounded-t|rounded-b|translate-x|translate-y|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|gap-x|gap-y|space-x|space-y|size|w|h|min-w|min-h|max-w|max-h|inset|top|left|right|bottom)$/

/** Ruta del token del que sale una clase («bg-card-background» → component.card.background), o null. mapa: nombre → ruta. */
export function tokenDeClase(clase, mapaNombreARuta) {
  const c = claseBase(clase)
  if (/^focus-ring-[a-z]+$/.test(c) && mapaNombreARuta.has(`${c.slice('focus-ring-'.length)}-focus-offset`)) return mapaNombreARuta.get(`${c.slice('focus-ring-'.length)}-focus-offset`)
  for (let i = c.indexOf('-'); i !== -1; i = c.indexOf('-', i + 1)) {
    if (PREFIJO_UTILIDAD.test(c.slice(0, i)) && mapaNombreARuta.has(c.slice(i + 1))) return mapaNombreARuta.get(c.slice(i + 1))
  }
  return null
}

/** Tailwind marca elementos con estas clases, sin ningún valor. */
const MARCADORES = /^(group|peer)(\/[\w-]+)?$/

/** ¿La clase sale de un token de componente? Es «<utilidad>-<nombre del token>», como bg-card-background. */
export function esClaseDeTokenDeComponente(clase, nombres) {
  if (/^focus-ring-[a-z]+$/.test(clase) && nombres.has(`${clase.slice('focus-ring-'.length)}-focus-offset`)) return true
  for (let i = clase.indexOf('-'); i !== -1; i = clase.indexOf('-', i + 1)) {
    if (PREFIJO_UTILIDAD.test(clase.slice(0, i)) && nombres.has(clase.slice(i + 1))) return true
  }
  return false
}

/** Clases de un texto que no salen de un token de componente (ni son de colocación). */
export function clasesQueNoSonDeToken(texto, nombres) {
  const sospechosas = []
  for (const crudo of texto.split(/\s+/).filter(Boolean)) {
    const c = claseBase(crudo)
    if (!c) continue
    if (esClaseDeTokenDeComponente(c, nombres)) continue
    if (MARCADORES.test(c) || COLOCACION.some((re) => re.test(c))) continue
    sospechosas.push(c)
  }
  return sospechosas
}

/** Prefijos con los que empieza una clase de Tailwind. Sirven para no mirar cualquier cadena del código. */
const UTILIDADES = /^(bg|text|border|outline|ring|fill|stroke|shadow|font|leading|rounded|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|size|w|h|min|max|inset|top|left|right|bottom|z|opacity|space|divide|flex|grid|col|row|order|basis|grow|shrink|self|items|justify|content|place|overflow|cursor|transition|duration|ease|animate|focus|sr|truncate|whitespace|break|tracking|underline|line|object|aspect|translate|rotate|scale|origin|select|pointer|appearance|resize|list|table|float|clear|isolate|group|peer|block|inline|hidden|contents|relative|absolute|fixed|sticky|static|italic|uppercase|lowercase|capitalize|not)(-|$|\/)/

/** ¿Es un texto de clases de Tailwind? Todas sus partes empiezan como una utilidad. */
export function pareceListaDeClases(texto) {
  const partes = texto.split(/\s+/).filter(Boolean).map(claseBase)
  if (partes.length === 0 || partes.some((p) => !p)) return false
  // Una sola palabra sin guion (h, size, flex…) es casi siempre otra cosa: un nombre, una etiqueta.
  if (partes.length === 1 && !partes[0].includes('-')) return false
  return partes.every((p) => UTILIDADES.test(p))
}

/* ---------- 1 y 2: componentes y App.tsx ---------- */

function revisarArchivo(archivo, { soloTokens }) {
  const problemas = []
  const nombres = soloTokens ? nombresDeTokensDeComponente(tokens()) : null
  for (const { texto, linea: n } of textos(archivo)) {
    for (const v of valoresAMano(texto)) {
      problemas.push(problema(`Hay ${v.que} escrito a mano: «${v.fragmento}». Usa un token.`, archivo, n))
    }
    if (soloTokens && pareceListaDeClases(texto)) {
      for (const c of clasesQueNoSonDeToken(texto, nombres)) {
        problemas.push(problema(`La clase «${c}» no sale de un token de componente.`, archivo, n))
      }
    }
  }
  // size= o stroke= en un icono (<IconPlus size={18} />).
  const sf = arbol(archivo)
  recorrer(sf, (nodo) => {
    if (!(ts.isJsxSelfClosingElement(nodo) || ts.isJsxOpeningElement(nodo))) return
    const etiqueta = nodo.tagName.getText(sf)
    const esIcono = /^Icon[A-Z]/.test(etiqueta) || etiqueta === 'IconStart' || etiqueta === 'IconEnd'
    if (!esIcono) return
    for (const attr of nodo.attributes.properties) {
      if (ts.isJsxAttribute(attr) && ['size', 'stroke'].includes(attr.name.getText(sf))) {
        problemas.push(problema(`El icono ${etiqueta} lleva ${attr.name.getText(sf)}= escrito a mano. Su tamaño y su trazo salen de un token.`, archivo, linea(sf, attr)))
      }
    }
  })
  return problemas
}

/* ---------- 3: pantallas ---------- */

/** Clases que solo colocan un componente en su sitio: margen, ancho y su lugar dentro de un flex o una cuadrícula. */
const COLOCAR = [
  /^-?m[trblxy]?-/,
  /^(w|min-w|max-w|h|min-h|max-h|size)-/,
  /^(self|justify-self|place-self|col-span|col-start|col-end|row-span|row-start|row-end|order|basis|grow|shrink|flex-1|flex-none|flex-auto|shrink-0|grow-0)(-|$)/,
  /^(hidden|block|inline-block|relative|absolute|inset|top|left|right|bottom|z)(-|$)/,
]

export function clasesDeAspecto(texto) {
  return texto
    .split(/\s+/)
    .filter(Boolean)
    .map(claseBase)
    .filter((c) => c && !COLOCAR.some((re) => re.test(c)))
}

function importadosDelDS(sf) {
  const nombres = new Set()
  recorrer(sf, (n) => {
    if (ts.isImportDeclaration(n) && n.moduleSpecifier.getText(sf).replace(/['"]/g, '') === '@/components' && n.importClause?.namedBindings && ts.isNamedImports(n.importClause.namedBindings)) {
      for (const e of n.importClause.namedBindings.elements) nombres.add(e.name.text)
    }
  })
  return nombres
}

/** Textos de un atributo className (cadena o expresión con cadenas dentro). */
function textosDelAtributo(attr) {
  const salida = []
  const init = attr.initializer
  if (!init) return salida
  if (ts.isStringLiteral(init)) salida.push(init.text)
  else
    recorrer(init, (n) => {
      if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n)) salida.push(n.text)
    })
  return salida
}

export function estilosPisados(archivo) {
  const problemas = []
  const sf = arbol(archivo)
  const delDS = importadosDelDS(sf)
  recorrer(sf, (nodo) => {
    if (!(ts.isJsxSelfClosingElement(nodo) || ts.isJsxOpeningElement(nodo))) return
    const etiqueta = nodo.tagName.getText(sf)
    if (!delDS.has(etiqueta)) return
    for (const attr of nodo.attributes.properties) {
      if (!ts.isJsxAttribute(attr)) continue
      const nombre = attr.name.getText(sf)
      if (nombre === 'style') {
        problemas.push(problema(`<${etiqueta}> lleva style=: es pisar sus estilos. Pide una variante al design system.`, archivo, linea(sf, attr)))
      }
      if (nombre === 'className') {
        const raras = textosDelAtributo(attr).flatMap(clasesDeAspecto)
        if (raras.length) {
          problemas.push(problema(`<${etiqueta}> lleva className con estilos propios (${[...new Set(raras)].join(', ')}). En una pantalla solo se coloca: margen, ancho y su sitio.`, archivo, linea(sf, attr)))
        }
      }
    }
  })
  return problemas
}

/* ---------- Los hallazgos de docs/audit.md, medidos hoy ---------- */

/**
 * Los dos hallazgos de la sección 3 de docs/audit.md que se pueden volver a medir con el mismo criterio:
 *  - coloresDeLaPaleta: líneas del código de src/components con un color escrito a mano (la auditoría contó 23);
 *  - iconosAMano: tamaños y trazos de icono escritos a mano en ese código (la auditoría contó 7).
 */
export function hallazgosDeLaAuditoria() {
  const colores = new Set()
  let iconos = 0
  for (const archivo of codigoDe('src/components')) {
    for (const p of revisarArchivo(archivo, { soloTokens: false })) {
      if (/^El icono /.test(p.message)) iconos++
      else if (/color|blanco o negro/.test(p.message)) colores.add(`${archivo}:${p.line}`)
    }
  }
  return { coloresDeLaPaleta: colores.size, iconosAMano: iconos }
}

/* ---------- El check ---------- */

export function run() {
  const problemas = []
  const comps = listar('src/components', (f) => f.endsWith('.tsx'))
  for (const archivo of comps) {
    const esCodigo = !archivo.endsWith('.stories.tsx') && !archivo.endsWith('.test.tsx')
    problemas.push(...revisarArchivo(archivo, { soloTokens: esCodigo }))
  }
  problemas.push(...revisarArchivo('src/App.tsx', { soloTokens: false }))
  const avisos = []
  for (const archivo of codigoDe('src/screens')) {
    repartir(estilosPisados(archivo), archivo.split('/').pop().replace('.tsx', ''), { fallos: problemas, avisos })
  }
  return resultado('raw-values', 'Sin valores escritos a mano', problemas, { avisos })
}
