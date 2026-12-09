#!/usr/bin/env node
// Genera docs/figma-map.md: cómo se convierte cada prop del código en una
// propiedad de Figma, componente a componente.
//
// Lee los contratos de contracts/*.json y las reglas de figma/reglas.json.
// Si una prop no encaja en ninguna regla y no tiene una excepción en el
// contrato, falla y no escribe nada.
//
// Uso: npm run figma-map           (genera docs/figma-map.md)
//      npm run figma-map -- --check (solo comprueba que está al día)

import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const rules = JSON.parse(readFileSync(join(root, 'figma/reglas.json'), 'utf8'))
const outFile = join(root, 'docs/figma-map.md')
const check = process.argv.includes('--check')

const contracts = readdirSync(join(root, 'contracts'))
  .filter((f) => f.endsWith('.json') && f !== 'contract.schema.json')
  .sort()
  .map((f) => JSON.parse(readFileSync(join(root, 'contracts', f), 'utf8')))

const errors = []

/* ---------- Qué tipo de prop es ---------- */

const LITERAL = /^('[^']+'|\d+)(\s*\|\s*('[^']+'|\d+))*$/

/** Partes de anatomy que pintan una prop como texto: element "texto (children)". */
function textProps(contract) {
  const set = new Set()
  for (const part of contract.anatomy) {
    const m = /^texto \((\w+)\)$/.exec(part.element)
    if (m) set.add(m[1])
  }
  return set
}

function kindOf(prop, texts) {
  const t = prop.type.trim()
  if (/(\[\]|^Array<)/.test(t)) return 'list'
  if (LITERAL.test(t)) return 'literals'
  if (t === 'boolean') return 'boolean'
  if (t === 'string') return 'text'
  if (t === 'ReactNode') return texts.has(prop.name) ? 'text' : 'slot'
  return 'other'
}

function literalsOf(prop) {
  return prop.type.split('|').map((v) => v.trim().replace(/^'|'$/g, ''))
}

/* ---------- Qué regla le toca ---------- */

function matches(rule, prop, kind) {
  const m = rule.match
  const byName = m.names?.includes(prop.name) || m.namePatterns?.some((p) => new RegExp(p).test(prop.name))
  if (m.names || m.namePatterns) {
    if (!byName) return false
    // Las reglas de ignorar solo miran el nombre; las demás, además, el tipo.
    if (!m.kind && m.optional === undefined) return true
  }
  if (m.kind && m.kind !== kind) return false
  if (m.optional !== undefined && m.optional !== !prop.required) return false
  return true
}

function expand(spec, prop, kind) {
  const optional = !prop.required
  if (spec.when === 'optional' && !optional) return null
  let values = spec.values ?? null
  if (values === '$listValues') values = rules.listValues
  else if (values === '$booleanValues') values = rules.booleanValues
  else if (values === '$literals') values = literalsOf(prop)
  const entry = { name: spec.name.replace('{prop}', prop.name), type: spec.type, values }
  if (values && prop.default !== null && values.includes(String(prop.default))) entry.default = String(prop.default)
  return entry
}

function resolveProp(contract, prop, texts) {
  const kind = kindOf(prop, texts)
  const rule = rules.rules.find((r) => matches(r, prop, kind))
  if (rule) {
    const figma = rule.figma.map((s) => expand(s, prop, kind)).filter(Boolean)
    return { rule: rule.id, why: rule.why, figma }
  }
  const exception = (contract.exceptions ?? []).find((e) => e.rule.replace(/\s/g, '') === `figma-map:${prop.name}`)
  if (exception) return { rule: 'exception', why: exception.reason, figma: null }
  errors.push(`${contract.name}.${prop.name} (${prop.type}): no encaja en ninguna regla. Declara una excepción en contracts/${contract.name.toLowerCase()}.json con rule "figma-map: ${prop.name}".`)
  return null
}

/* ---------- Construir cada componente ---------- */

function build(contract) {
  const texts = textProps(contract)
  const rows = []
  const names = new Map()

  const register = (figmaName, owner) => {
    if (names.has(figmaName)) errors.push(`${contract.name}: la propiedad de Figma "${figmaName}" sale dos veces (${names.get(figmaName)} y ${owner}).`)
    names.set(figmaName, owner)
  }

  for (const prop of contract.props) {
    const result = resolveProp(contract, prop, texts)
    if (!result) continue
    if (result.figma === null) rows.push({ prop: prop.name, figma: null, rule: result.rule, why: result.why })
    else if (result.figma.length === 0) rows.push({ prop: prop.name, figma: [], rule: result.rule, why: result.why })
    else for (const f of result.figma) {
      register(f.name, prop.name)
      rows.push({ prop: prop.name, figma: f, rule: result.rule, why: result.why })
    }
  }

  const intrinsic = contract.states.intrinsic.map((s) => s.name)
  for (const fo of rules.figmaOnly) {
    if (!intrinsic.some((s) => fo.appliesWhenIntrinsicStatesInclude.includes(s))) continue
    register(fo.name, '(Figma only)')
    rows.push({ prop: null, figma: { name: fo.name, type: fo.type, values: fo.values, default: fo.default }, rule: fo.id, why: fo.why })
  }

  return { contract, rows }
}

const built = contracts.map(build)

/* ---------- Escribir el Markdown ---------- */

const cell = (s) => String(s).replace(/\|/g, '\\|')
const code = (s) => `\`${cell(s)}\``

function figmaCells(f) {
  if (f === null) return ['—', '—', '—']
  if (Array.isArray(f)) return ['—', '—', '—']
  const values = f.values ? f.values.map((v) => (v === f.default ? `${code(v)} (default)` : code(v))).join(', ') : '—'
  return [code(f.name), f.type, values]
}

let md = `# Mapa de Figma

Cómo se convierte cada prop del código en una propiedad de Figma, componente a componente. Sirve para construir los componentes de Figma (\`components-to-figma\`) y para que quien diseña y quien programa hablen de lo mismo.

> **Este archivo se genera; nadie lo edita a mano.** Sale de los contratos de \`contracts/\` y de las reglas de [\`figma/reglas.json\`](../figma/reglas.json) con \`npm run figma-map\`. Para cambiar algo, cambia el contrato o las reglas y vuelve a generarlo.

Todo lo que acaba en Figma (nombres de propiedades, tipos, valores y nombres de capas) va en inglés, igual que las props del código. Solo la columna "Por qué" está en español.

- **Las propiedades van en el mismo orden que las props del contrato.** La propiedad que existe solo en Figma (\`state\`) va al final.
- **Un punto al final** (\`hint.\`) marca el BOOLEAN que muestra u oculta lo que también controla otra propiedad con el mismo nombre (ver [prop-map](./prop-map.md), sección 3).
- **—** en las columnas de Figma: la prop no pasa a Figma.
`

for (const { contract, rows } of built) {
  md += `\n## ${contract.name}\n\n`
  md += `| Prop del código | Figma property | Type | Values | Regla | Por qué |\n|---|---|---|---|---|---|\n`
  for (const r of rows) {
    const [name, type, values] = figmaCells(r.figma)
    const prop = r.prop === null ? '— (only in Figma)' : code(r.prop)
    md += `| ${prop} | ${name} | ${type} | ${values} | \`${r.rule}\` | ${cell(r.why)} |\n`
  }
  md += `\n**Layers** (anatomy, en orden):\n\n| Layer | Optional |\n|---|---|\n`
  for (const part of contract.anatomy) md += `| ${code(part.part)} | ${part.optional ? 'yes' : 'no'} |\n`
}

/* ---------- Resultado ---------- */

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'))
  process.exit(1)
}

if (check) {
  const current = existsSync(outFile) ? readFileSync(outFile, 'utf8') : ''
  if (current !== md) {
    console.error('✗ docs/figma-map.md no está al día. Ejecuta: npm run figma-map')
    process.exit(1)
  }
  console.log('✓ docs/figma-map.md está al día')
} else {
  writeFileSync(outFile, md)
  const props = built.reduce((n, b) => n + b.rows.length, 0)
  console.log(`✓ docs/figma-map.md: ${built.length} componentes, ${props} filas`)
}
