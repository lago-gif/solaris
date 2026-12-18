// Validador mínimo de JSON Schema: lo justo para contracts/contract.schema.json, sin instalar nada.
// Soporta: type, enum, const, required, properties, additionalProperties, items, minItems,
// minProperties, minLength, pattern, uniqueItems, $ref (local) e if/then.
// Devuelve la lista de errores: { ruta, mensaje }. Vacía si el valor cumple el esquema.

const tipoDe = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v === 'number' && Number.isInteger(v) ? 'integer' : typeof v)

function cumpleTipo(valor, tipo) {
  const real = tipoDe(valor)
  if (tipo === 'number') return real === 'number' || real === 'integer'
  return real === tipo
}

export function validar(valor, esquema, raiz = esquema, ruta = '') {
  const errores = []
  const falla = (mensaje) => errores.push({ ruta: ruta || '(raíz)', mensaje })

  if (esquema.$ref) {
    const destino = esquema.$ref.replace(/^#\//, '').split('/').reduce((n, k) => n?.[k], raiz)
    if (!destino) {
      falla(`el esquema apunta a ${esquema.$ref}, que no existe`)
      return errores
    }
    return validar(valor, destino, raiz, ruta)
  }

  if (esquema.type !== undefined) {
    const tipos = Array.isArray(esquema.type) ? esquema.type : [esquema.type]
    if (!tipos.some((t) => cumpleTipo(valor, t))) {
      falla(`debería ser ${tipos.join(' o ')} y es ${tipoDe(valor)}`)
      return errores
    }
  }
  if (esquema.const !== undefined && valor !== esquema.const) falla(`debería valer ${JSON.stringify(esquema.const)}`)
  if (esquema.enum && !esquema.enum.includes(valor)) falla(`solo admite ${esquema.enum.map((e) => JSON.stringify(e)).join(', ')} y tiene ${JSON.stringify(valor)}`)

  if (typeof valor === 'string') {
    if (esquema.minLength !== undefined && valor.length < esquema.minLength) falla('está vacío')
    if (esquema.pattern && !new RegExp(esquema.pattern).test(valor)) falla(`«${valor}» no cumple el formato ${esquema.pattern}`)
  }

  if (Array.isArray(valor)) {
    if (esquema.minItems !== undefined && valor.length < esquema.minItems) falla(`necesita al menos ${esquema.minItems} elemento(s)`)
    if (esquema.uniqueItems && new Set(valor.map((v) => JSON.stringify(v))).size !== valor.length) falla('tiene elementos repetidos')
    if (esquema.items) valor.forEach((v, i) => errores.push(...validar(v, esquema.items, raiz, `${ruta}[${i}]`)))
  }

  if (valor && typeof valor === 'object' && !Array.isArray(valor)) {
    const claves = Object.keys(valor)
    for (const r of esquema.required ?? []) if (!(r in valor)) falla(`falta el campo obligatorio «${r}»`)
    if (esquema.minProperties !== undefined && claves.length < esquema.minProperties) falla(`necesita al menos ${esquema.minProperties} campo(s)`)
    for (const k of claves) {
      const hijo = esquema.properties?.[k]
      if (hijo) errores.push(...validar(valor[k], hijo, raiz, ruta ? `${ruta}.${k}` : k))
      else if (esquema.additionalProperties === false) errores.push({ ruta: ruta ? `${ruta}.${k}` : k, mensaje: 'este campo no existe en el esquema' })
    }
  }

  if (esquema.if && valor && typeof valor === 'object' && validar(valor, esquema.if, raiz, ruta).length === 0 && esquema.then) {
    errores.push(...validar(valor, esquema.then, raiz, ruta))
  }
  return errores
}
