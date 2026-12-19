// Check 4 · accesibilidad: las 4 reglas de docs/accesibilidad.md (regla crítica 4 de AGENTS.md).
//
//  a) Contraste: ejecuta `npm run contrast` (las reglas de tokens/contrast-pairs.json), reescribe
//     docs/contraste.md y falla si alguna pareja no llega a su mínimo.
//  b) Storybook: construye el catálogo, abre en un navegador (Chromium) cada historia de cada
//     componente y de cada pantalla de src/screens/ y comprueba que
//       - existe su historia «Teclado» y pasa (anillo de foco visible, orden, teclas),
//       - todas sus historias se montan sin error,
//       - el complemento de accesibilidad de Storybook (axe) no marca ninguna violación.
//     Una pantalla sin historia en Storybook falla.
import { spawnSync } from 'node:child_process'
import { createServer } from 'node:http'
import { createReadStream, existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
import { abs, componentes, exists, pantallas, problema, readJson, repartir, resultado, tokens } from './lib.mjs'

/* ---------- a) Contraste ---------- */

/** Ejecuta scripts/contrast.mjs. Con escribir=false, deja docs/contraste.md como estaba y avisa si estaba desfasado. */
export function ejecutarContraste({ escribir = true } = {}) {
  const antes = exists('docs/contraste.md') ? readFileSync(abs('docs/contraste.md'), 'utf8') : ''
  const salida = spawnSync(process.execPath, [abs('scripts/contrast.mjs')], { cwd: abs('.'), encoding: 'utf8' })
  const despues = readFileSync(abs('docs/contraste.md'), 'utf8')
  const desfasado = antes !== despues
  if (!escribir && desfasado) writeFileSync(abs('docs/contraste.md'), antes)
  const fallos = [...salida.stdout.matchAll(/❌ (\S+) sobre (\S+): ([\d.,]+):1 \(mínimo ([\d.,]+):1\)/g)].map((m) => ({ fg: m[1], bg: m[2], ratio: m[3], minimo: m[4] }))
  return { fallos, desfasado, error: salida.status !== 0 ? salida.stderr || salida.stdout : null, resumen: salida.stdout.split('\n')[0] }
}

/** Color semántico (color.text.neutral) al que llega un token de componente siguiendo sus alias. */
export function colorSemanticoDe(arbolTokens, ruta) {
  let actual = ruta
  for (let i = 0; i < 10; i++) {
    let n = arbolTokens
    for (const parte of actual.split('.')) n = n?.[parte]
    const token = n?.$value !== undefined ? n : n?.$root
    if (!token || typeof token.$value !== 'string') return null
    const siguiente = token.$value.slice(1, -1).replace(/\.\$root$/, '')
    if (siguiente.startsWith('semantic.color.')) return siguiente.replace(/^semantic\./, '')
    actual = siguiente
  }
  return null
}

/** Componentes cuyos colores aparecen en una pareja que no pasa el contraste. */
function componentesAfectados(fallos) {
  const arbolTokens = tokens()
  const nombres = new Set(fallos.flatMap((f) => [f.fg, f.bg]))
  const afectados = new Map()
  for (const c of componentes()) {
    if (!c.contract) continue
    for (const t of readJson(c.contract).tokens ?? []) {
      const semantico = colorSemanticoDe(arbolTokens, t)
      if (semantico && nombres.has(semantico)) {
        const f = fallos.find((x) => x.fg === semantico || x.bg === semantico)
        afectados.set(c.name, `El color de «${t}» (${semantico}) no llega al contraste mínimo: ${f.fg} sobre ${f.bg} da ${f.ratio}:1 y pide ${f.minimo}:1.`)
        break
      }
    }
  }
  return afectados
}

/* ---------- b) Storybook ---------- */

const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.ico': 'image/x-icon', '.map': 'application/json' }

/** Sirve una carpeta por HTTP en un puerto libre. */
export function servir(carpeta) {
  return new Promise((resolve) => {
    const servidor = createServer((req, res) => {
      const ruta = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '')
      let archivo = join(carpeta, ruta)
      if (existsSync(archivo) && statSync(archivo).isDirectory()) archivo = join(archivo, 'index.html')
      if (!existsSync(archivo)) {
        res.writeHead(404).end()
        return
      }
      res.writeHead(200, { 'content-type': TIPOS[extname(archivo)] ?? 'application/octet-stream' })
      createReadStream(archivo).pipe(res)
    })
    servidor.listen(0, '127.0.0.1', () => resolve({ servidor, url: `http://127.0.0.1:${servidor.address().port}` }))
  })
}

/** Construye Storybook en storybook-static/. */
export function construirStorybook() {
  const r = spawnSync('npm', ['run', 'build-storybook'], { cwd: abs('.'), encoding: 'utf8', maxBuffer: 1 << 28 })
  if (r.status !== 0) throw new Error(`No se pudo construir Storybook:\n${(r.stdout + r.stderr).split('\n').slice(-25).join('\n')}`)
}

/** Abre una historia y espera a que termine (con su función play). Devuelve { estado, error, violaciones }. */
async function probarHistoria(navegador, base, id) {
  const pagina = await navegador.newPage()
  try {
    let fin
    const terminada = new Promise((resolver) => (fin = resolver))
    await pagina.exposeFunction('__checks', (evento, datos) => fin({ evento, datos }))
    await pagina.addInitScript(() => {
      const espera = setInterval(() => {
        const canal = window.__STORYBOOK_ADDONS_CHANNEL__
        if (!canal) return
        clearInterval(espera)
        for (const e of ['storyFinished', 'storyErrored', 'storyThrewException', 'playFunctionThrewException', 'storyMissing']) {
          canal.on(e, (datos) => window.__checks(e, JSON.parse(JSON.stringify(datos ?? null, (k, v) => (v instanceof Error ? v.message : v)))))
        }
      }, 2)
    })
    await pagina.goto(`${base}/iframe.html?id=${encodeURIComponent(id)}&viewMode=story`)
    const tiempo = new Promise((resolver) => setTimeout(() => resolver({ evento: 'timeout' }), 30000))
    const { evento, datos } = await Promise.race([terminada, tiempo])
    if (evento === 'storyFinished') {
      const a11y = (datos?.reporters ?? []).find((r) => r.type === 'a11y')
      const violaciones = (a11y?.result?.violations ?? []).map((v) => ({ id: v.id, ayuda: v.help, nodos: v.nodes?.length ?? 0 }))
      return { estado: datos?.status === 'error' && violaciones.length === 0 ? 'error' : violaciones.length ? 'a11y' : 'ok', violaciones, error: datos?.status === 'error' ? 'La historia ha fallado (mira su panel Interactions).' : null }
    }
    const mensaje = typeof datos === 'string' ? datos : datos?.message ?? datos?.error?.message ?? JSON.stringify(datos)
    return { estado: 'error', violaciones: [], error: evento === 'timeout' ? 'La historia no terminó en 30 segundos.' : String(mensaje).slice(0, 300) }
  } finally {
    await pagina.close()
  }
}

/** Historias del catálogo: { id, titulo, nombre, archivo }. */
function historiasDe(carpeta) {
  const indice = JSON.parse(readFileSync(join(carpeta, 'index.json'), 'utf8'))
  return Object.values(indice.entries)
    .filter((e) => e.type === 'story')
    .map((e) => ({ id: e.id, titulo: e.title, nombre: e.name, archivo: e.importPath.replace(/^\.\//, '') }))
}

/** Prueba todas las historias pedidas. Devuelve un Map id → resultado. */
export async function probarHistorias(carpeta, ids, { alAvanzar } = {}) {
  const { chromium } = await import('playwright')
  const { servidor, url } = await servir(carpeta)
  const navegador = await chromium.launch()
  const resultados = new Map()
  try {
    // Tres pestañas a la vez: lo justo para ir rápido sin saturar.
    const cola = [...ids]
    const trabajador = async () => {
      for (let id = cola.shift(); id !== undefined; id = cola.shift()) {
        resultados.set(id, await probarHistoria(navegador, url, id))
        alAvanzar?.(resultados.size, ids.length)
      }
    }
    await Promise.all([trabajador(), trabajador(), trabajador()])
  } finally {
    await navegador.close()
    servidor.close()
  }
  return resultados
}

/** Nombre del archivo de historias de una pantalla: src/stories/screens/<Nombre>.stories.tsx, sin mirar mayúsculas. */
export function historiasDeLaPantalla(historias, pantalla) {
  return historias.filter((h) => /^src\/stories\/screens\//.test(h.archivo) && h.archivo.split('/').pop().replace('.stories.tsx', '').toLowerCase() === pantalla.toLowerCase())
}

/** Problemas de un grupo de historias: falta Teclado, errores y violaciones de axe. */
export function problemasDeHistorias(historias, resultados, { sujeto, archivo, componente }) {
  const problemas = []
  if (historias.length === 0) return [problema(`${sujeto} no tiene historia en Storybook.`, archivo, null, componente)]
  if (!historias.some((h) => h.nombre === 'Teclado')) problemas.push(problema(`${sujeto} no tiene su historia «Teclado» (docs/accesibilidad.md, regla 2).`, archivo, null, componente))
  for (const h of historias) {
    const r = resultados.get(h.id)
    if (!r) continue
    if (r.estado === 'error') problemas.push(problema(`La historia «${h.nombre}» falla: ${r.error}`, h.archivo, null, componente))
    for (const v of r.violaciones) problemas.push(problema(`La historia «${h.nombre}» tiene una violación de accesibilidad (${v.id}, ${v.nodos} elemento/s): ${v.ayuda}.`, h.archivo, null, componente))
  }
  return problemas
}

/* ---------- Nota por regla ---------- */

/** Las 4 reglas de docs/accesibilidad.md. */
export const REGLAS = {
  contraste: 'Contraste',
  teclado: 'Teclado y foco visible',
  nombre: 'Nombre accesible',
  lectura: 'Lectura con lector de pantalla',
}

const AXE_CONTRASTE = /^(color-contrast|color-contrast-enhanced|link-in-text-block)$/
const AXE_TECLADO = /^(focus-order-semantics|tabindex|scrollable-region-focusable|nested-interactive|focusable-.*|accesskeys)$/
const AXE_NOMBRE = /(^|-)(name|label|labelledby)($|-)|^(label|form-field-multiple-labels|aria-input-field-name|aria-toggle-field-name|aria-dialog-name|aria-command-name|aria-meter-name|aria-progressbar-name|aria-tooltip-name|aria-treeitem-name)$/

/** A cuál de las 4 reglas pertenece una violación de axe. Lo que no es de contraste, teclado o nombre es de lectura (encabezados, texto alternativo, roles, regiones…). */
export function reglaDeAxe(id) {
  if (AXE_CONTRASTE.test(id)) return 'contraste'
  if (AXE_TECLADO.test(id)) return 'teclado'
  if (AXE_NOMBRE.test(id)) return 'nombre'
  return 'lectura'
}

/**
 * Qué reglas cumple cada componente: { Button: { contraste: { cumple, falta: [] }, teclado, nombre, lectura } }.
 * contrasteDe(nombre) devuelve el mensaje si el color de un token del componente no pasa el contraste.
 */
export function reglasPorComponente(lista, historiasDe, resultados, contrasteDe = () => null) {
  const salida = {}
  for (const c of lista) {
    const faltas = { contraste: [], teclado: [], nombre: [], lectura: [] }
    const historias = historiasDe(c.name)
    const delContraste = contrasteDe(c.name)
    if (delContraste) faltas.contraste.push(delContraste)
    if (historias.length === 0) faltas.teclado.push('No tiene historia en Storybook.')
    else if (!historias.some((h) => h.nombre === 'Teclado')) faltas.teclado.push('No tiene su historia «Teclado».')
    for (const h of historias) {
      const r = resultados.get(h.id)
      if (!r) continue
      if (r.estado === 'error') faltas[h.nombre === 'Teclado' ? 'teclado' : 'lectura'].push(`La historia «${h.nombre}» falla: ${r.error}`)
      for (const v of r.violaciones) faltas[reglaDeAxe(v.id)].push(`«${h.nombre}»: ${v.ayuda} (${v.id}).`)
    }
    salida[c.name] = Object.fromEntries(Object.entries(faltas).map(([regla, f]) => [regla, { cumple: f.length === 0, falta: [...new Set(f)] }]))
  }
  return salida
}

/* ---------- El check ---------- */

export async function run({ carpetaStorybook, escribirContraste = true, alAvanzar } = {}) {
  const problemas = []

  // a) Contraste.
  const contraste = ejecutarContraste({ escribir: escribirContraste })
  if (contraste.error) problemas.push(problema(`npm run contrast ha fallado: ${contraste.error}`, 'scripts/contrast.mjs'))
  for (const f of contraste.fallos) problemas.push(problema(`Contraste: ${f.fg} sobre ${f.bg} da ${f.ratio}:1 y pide al menos ${f.minimo}:1.`, 'tokens/contrast-pairs.json'))
  if (contraste.desfasado && !escribirContraste) problemas.push(problema('docs/contraste.md no está al día. Ejecuta: npm run contrast', 'docs/contraste.md'))
  for (const [nombre, mensaje] of componentesAfectados(contraste.fallos)) problemas.push(problema(mensaje, `src/components/${nombre}.tsx`, null, nombre))

  // b) Storybook.
  const historias = historiasDe(carpetaStorybook)
  const deComponentes = new Map(componentes().map((c) => [c.name, historias.filter((h) => h.archivo === `src/components/${c.name}.stories.tsx`)]))
  const deLasPantallas = new Map(pantallas().map((p) => [p.name, historiasDeLaPantalla(historias, p.name)]))
  const ids = [...deComponentes.values(), ...deLasPantallas.values()].flat().map((h) => h.id)
  const resultados = await probarHistorias(carpetaStorybook, ids, { alAvanzar })

  for (const c of componentes()) {
    problemas.push(...problemasDeHistorias(deComponentes.get(c.name), resultados, { sujeto: `El componente ${c.name}`, archivo: c.file, componente: c.name }))
  }
  const avisos = []
  for (const p of pantallas()) {
    const deLaPantalla = problemasDeHistorias(deLasPantallas.get(p.name), resultados, { sujeto: `La pantalla ${p.name}`, archivo: p.file })
    repartir(deLaPantalla, p.name, { fallos: problemas, avisos })
  }
  const afectados = componentesAfectados(contraste.fallos)
  const reglas = reglasPorComponente(componentes(), (n) => deComponentes.get(n) ?? [], resultados, (n) => afectados.get(n) ?? null)
  return resultado('accesibilidad', 'Accesibilidad', problemas, { avisos, historiasProbadas: ids.length, parejasDeContraste: contraste.resumen, reglas })
}
