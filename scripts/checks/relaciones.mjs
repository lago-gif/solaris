// docs/relaciones.json: el mapa del DS. Para cada componente: qué componentes usa, quién lo usa (otros
// componentes y pantallas), cuántas veces aparece y qué tokens usa. Con la fecha en que se generó.
import { arbol, codigoDe, componentes, hojas, listar, nombresDeTokensDeComponente, pantallas, recorrer, textos, ts, tokens } from './lib.mjs'
import { segments } from '../token-names.mjs'
import { tokenDeClase } from './raw-values.mjs'

/** Veces que se pinta cada componente del DS (<Button …>) en un archivo. */
function aparicionesEn(archivo, nombres) {
  const cuenta = new Map()
  const sf = arbol(archivo)
  recorrer(sf, (n) => {
    if (!(ts.isJsxSelfClosingElement(n) || ts.isJsxOpeningElement(n))) return
    const etiqueta = n.tagName.getText(sf)
    if (nombres.includes(etiqueta)) cuenta.set(etiqueta, (cuenta.get(etiqueta) ?? 0) + 1)
  })
  return cuenta
}

/** Tokens de componente (y semánticos) que usa un archivo, por las clases que escribe. */
function tokensDe(archivo, mapaNombreARuta) {
  const usados = new Set()
  for (const { texto } of textos(archivo)) {
    for (const clase of texto.split(/\s+/).filter(Boolean)) {
      const ruta = tokenDeClase(clase, mapaNombreARuta)
      if (ruta) usados.add(ruta)
    }
  }
  return [...usados].sort()
}

export function generarRelaciones(fecha) {
  const comps = componentes()
  const nombres = comps.map((c) => c.name)
  const mapaNombreARuta = new Map()
  for (const { path } of hojas(tokens().component, 'component')) mapaNombreARuta.set(segments(path).slice(1).join('-'), path.replace(/\.\$root$/, ''))
  void nombresDeTokensDeComponente

  const base = Object.fromEntries(
    nombres.map((n) => [n, { usa: {}, usadoPor: { componentes: {}, pantallas: {} }, apariciones: { enComponentes: 0, enPantallas: 0, enHistorias: 0 }, tokens: [] }]),
  )

  for (const c of comps) {
    base[c.name].tokens = tokensDe(c.file, mapaNombreARuta)
    for (const [otro, veces] of aparicionesEn(c.file, nombres)) {
      if (otro === c.name) continue
      base[c.name].usa[otro] = veces
      base[otro].usadoPor.componentes[c.name] = veces
      base[otro].apariciones.enComponentes += veces
    }
  }
  const mapaPantallas = {}
  for (const p of pantallas()) {
    mapaPantallas[p.name] = {}
    for (const [comp, veces] of aparicionesEn(p.file, nombres)) {
      mapaPantallas[p.name][comp] = veces
      base[comp].usadoPor.pantallas[p.name] = veces
      base[comp].apariciones.enPantallas += veces
    }
  }
  for (const archivo of [...listar('src/components', (f) => f.endsWith('.stories.tsx')), ...listar('src/stories/screens', (f) => f.endsWith('.stories.tsx'))]) {
    for (const [comp, veces] of aparicionesEn(archivo, nombres)) {
      if (archivo === `src/components/${comp}.stories.tsx` || true) base[comp].apariciones.enHistorias += veces
    }
  }
  void codigoDe
  return { generado: fecha, componentes: base, pantallas: mapaPantallas }
}
