// Check 3 · contracts: cada componente tiene su contrato y el código lo cumple (regla crítica 3 de AGENTS.md).
//
// Para cada componente de src/components/:
//   - existe su contracts/*.json y cumple contracts/contract.schema.json: campos obligatorios,
//     ninguno que el esquema no tenga y solo los valores que acepta (usage.scope: general o specific…);
//   - cada prop no heredada del contrato está en el código, con los mismos valores y el mismo valor por defecto;
//   - cada token del contrato existe en tokens/tokens.json;
//   - está exportado en src/components/index.ts;
//   - tiene su test de lógica (<Componente>.test.tsx).
// Y al revés: un contrato sin componente, o con el nombre o la ruta cambiados, también falla.
import { arbol, componentes, existeToken, exists, linea, listar, problema, readJson, recorrer, resultado, tokens, ts } from './lib.mjs'
import { validar } from './json-schema.mjs'

const LITERALES = /^('[^']+'|\d+)(\s*\|\s*('[^']+'|\d+))*$/

/** Valores de un tipo de contrato como «'a' | 'b'» → Set(a, b). null si no es una lista de literales. */
function literalesDelContrato(tipo) {
  const t = tipo.trim()
  if (!LITERALES.test(t)) return null
  return new Set(t.split('|').map((v) => v.trim().replace(/^'|'$/g, '')))
}

/** Lo que el código dice de sus props: nombre → { valores: Set | null, defecto: string | undefined, linea }. */
export function propsDelCodigo(ruta, nombreComponente) {
  const sf = arbol(ruta)
  const alias = new Map()
  recorrer(sf, (n) => {
    if (ts.isTypeAliasDeclaration(n)) alias.set(n.name.text, n.type)
  })
  const literales = (tipo, visto = new Set()) => {
    const salida = []
    if (!tipo) return salida
    if (ts.isLiteralTypeNode(tipo)) {
      if (ts.isStringLiteral(tipo.literal)) salida.push(tipo.literal.text)
      else if (ts.isNumericLiteral(tipo.literal)) salida.push(tipo.literal.text)
    } else if (ts.isUnionTypeNode(tipo)) for (const t of tipo.types) salida.push(...literales(t, visto))
    else if (ts.isParenthesizedTypeNode(tipo)) salida.push(...literales(tipo.type, visto))
    else if (ts.isTypeReferenceNode(tipo) && ts.isIdentifier(tipo.typeName) && alias.has(tipo.typeName.text) && !visto.has(tipo.typeName.text)) {
      visto.add(tipo.typeName.text)
      salida.push(...literales(alias.get(tipo.typeName.text), visto))
    }
    return salida
  }

  const props = new Map()
  const entrada = (nombre) => {
    if (!props.has(nombre)) props.set(nombre, { valores: null, defecto: undefined, linea: null })
    return props.get(nombre)
  }
  recorrer(sf, (n) => {
    if (ts.isPropertySignature(n) && (ts.isIdentifier(n.name) || ts.isStringLiteral(n.name))) {
      const e = entrada(n.name.text)
      const v = literales(n.type)
      if (v.length) e.valores = new Set(v)
      e.linea ??= linea(sf, n)
    }
  })
  // Los valores por defecto: la desestructuración de la función del componente.
  recorrer(sf, (n) => {
    const esElComponente = ts.isFunctionDeclaration(n) && n.name?.text === nombreComponente
    if (!esElComponente) return
    const objeto = n.parameters[0]?.name
    if (!objeto || !ts.isObjectBindingPattern(objeto)) return
    for (const el of objeto.elements) {
      if (!ts.isIdentifier(el.propertyName ?? el.name) || el.dotDotDotToken) continue
      const nombre = (el.propertyName ?? el.name).text
      const e = entrada(nombre)
      e.linea ??= linea(sf, el)
      e.desestructurada = true
      if (el.initializer) e.defecto = el.initializer.getText(sf).replace(/^['"`]|['"`]$/g, '')
    }
  })
  return props
}

/** Nombres exportados por src/components/index.ts. */
export function exportadosDelIndice() {
  const sf = arbol('src/components/index.ts')
  const nombres = new Set()
  recorrer(sf, (n) => {
    if (ts.isExportDeclaration(n) && n.exportClause && ts.isNamedExports(n.exportClause) && !n.isTypeOnly) {
      for (const e of n.exportClause.elements) if (!e.isTypeOnly) nombres.add(e.name.text)
    }
  })
  return nombres
}

export function run() {
  const esquema = readJson('contracts/contract.schema.json')
  const arbolTokens = tokens()
  const exportados = exportadosDelIndice()
  const problemas = []
  const comps = componentes()

  for (const c of comps) {
    if (!c.contract) {
      problemas.push(problema(`No tiene contrato: falta contracts/${c.name.toLowerCase()}.json.`, c.file, null, c.name))
      continue
    }
    const contrato = readJson(c.contract)

    // 1. El esquema.
    for (const e of validar(contrato, esquema)) {
      problemas.push(problema(`Contrato: «${e.ruta}» ${e.mensaje}.`, c.contract, null, c.name))
    }
    if (contrato.name !== c.name) problemas.push(problema(`El contrato se llama «${contrato.name}» y el componente «${c.name}».`, c.contract, null, c.name))
    if (contrato.file !== c.file) problemas.push(problema(`El contrato apunta a «${contrato.file}» y el componente está en «${c.file}».`, c.contract, null, c.name))

    // 2. Las props, con sus valores y su valor por defecto.
    const codigo = propsDelCodigo(c.file, c.name)
    for (const prop of contrato.props ?? []) {
      if (prop.inherited) continue
      const enCodigo = codigo.get(prop.name)
      if (!enCodigo) {
        problemas.push(problema(`La prop «${prop.name}» está en el contrato y no en el código.`, c.file, null, c.name))
        continue
      }
      const esperados = literalesDelContrato(prop.type)
      if (esperados && enCodigo.valores) {
        const faltan = [...esperados].filter((v) => !enCodigo.valores.has(v))
        const sobran = [...enCodigo.valores].filter((v) => !esperados.has(v))
        if (faltan.length || sobran.length) {
          problemas.push(problema(`Los valores de «${prop.name}» no coinciden con el contrato${faltan.length ? `; faltan en el código: ${faltan.join(', ')}` : ''}${sobran.length ? `; sobran en el código: ${sobran.join(', ')}` : ''}.`, c.file, enCodigo.linea, c.name))
        }
      }
      const defectoContrato = prop.default === null ? undefined : String(prop.default)
      if (defectoContrato !== enCodigo.defecto && (enCodigo.desestructurada || defectoContrato !== undefined)) {
        problemas.push(problema(`El valor por defecto de «${prop.name}» es ${enCodigo.defecto === undefined ? 'ninguno' : `«${enCodigo.defecto}»`} en el código y ${defectoContrato === undefined ? 'ninguno' : `«${defectoContrato}»`} en el contrato.`, c.file, enCodigo.linea, c.name))
      }
    }

    // 3. Los tokens.
    for (const t of contrato.tokens ?? []) {
      if (!existeToken(arbolTokens, t)) problemas.push(problema(`El token «${t}» del contrato no existe en tokens/tokens.json.`, c.contract, null, c.name))
    }

    // 4. Exportado y con test.
    if (!exportados.has(c.name)) problemas.push(problema(`No está exportado en src/components/index.ts.`, 'src/components/index.ts', null, c.name))
    if (!c.test) problemas.push(problema(`No tiene test de lógica: falta src/components/${c.name}.test.tsx.`, c.file, null, c.name))
  }

  // Contratos sin componente.
  for (const archivo of listar('contracts', (f) => f.endsWith('.json') && f !== 'contract.schema.json')) {
    const contrato = readJson(archivo)
    if (!comps.some((c) => c.contract === archivo)) {
      problemas.push(problema(`El contrato «${contrato.name}» no tiene componente en src/components/.`, archivo, null, contrato.name))
    } else if (!exists(contrato.file)) {
      problemas.push(problema(`El archivo «${contrato.file}» del contrato no existe.`, archivo, null, contrato.name))
    }
  }
  return resultado('contracts', 'Cada componente tiene su contrato', problemas, { componentes: comps.map((c) => c.name) })
}
