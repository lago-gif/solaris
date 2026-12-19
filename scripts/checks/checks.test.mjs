// Tests de lógica de los checks: lo que cada pieza decide, con ejemplos pequeños.
import { describe, expect, it } from 'vitest'
import { validar } from './json-schema.mjs'
import { valoresAMano, clasesQueNoSonDeToken } from './raw-values.mjs'
import { compararPropiedades, leerMapaDeFigma } from './drift.mjs'
import { estadoPresente, lasQueDebenTenerHistoria, variantePresente, aciertaElEval } from './estado.mjs'
import { actualizarMetricas, generarComponentesMd } from './informe.mjs'
import { conHistorico, nota, resumenDeAccesibilidad, resumenDeFigma, rutasCitadas, tokensDeLaMarca } from './metricas.mjs'
import { reglaDeAxe } from './accesibilidad.mjs'

describe('json-schema', () => {
  const esquema = {
    type: 'object',
    required: ['scope'],
    additionalProperties: false,
    properties: { scope: { enum: ['general', 'specific'] } },
  }
  it('acepta un valor válido', () => expect(validar({ scope: 'general' }, esquema)).toEqual([]))
  it('rechaza un valor que el esquema no acepta', () => expect(validar({ scope: 'otro' }, esquema)).toHaveLength(1))
  it('rechaza un campo que el esquema no tiene', () => expect(validar({ scope: 'general', extra: 1 }, esquema)).toHaveLength(1))
  it('rechaza un campo obligatorio que falta', () => expect(validar({}, esquema)).toHaveLength(1))
})

describe('raw-values', () => {
  it('detecta hex, px entre corchetes y colores de la paleta', () => {
    expect(valoresAMano('bg-[#fff]').length).toBeGreaterThan(0)
    expect(valoresAMano('w-[80px]').length).toBeGreaterThan(0)
    expect(valoresAMano('bg-blue-700 p-4').length).toBeGreaterThan(0)
  })
  it('no marca clases de tokens', () => expect(valoresAMano('bg-background-brand text-text-neutral')).toEqual([]))
  it('detecta una clase que no sale de un token de componente', () => {
    const nombres = new Set(['button-background-brand'])
    expect(clasesQueNoSonDeToken('bg-button-background-brand flex', nombres)).toEqual([])
    expect(clasesQueNoSonDeToken('bg-background-brand', nombres)).toEqual(['bg-background-brand'])
  })
})

describe('drift de componentes', () => {
  const mapa = leerMapaDeFigma(
    ['## Button', '', '| Prop del código | Figma property | Type | Values | Regla | Por qué |', '|---|---|---|---|---|---|', '| `size` | `size` | VARIANT | `sm`, `md` (default) | — | — |'].join('\n'),
  )
  it('lee el mapa', () => expect(mapa.Button[0]).toMatchObject({ name: 'size', type: 'VARIANT', default: 'md' }))
  it('sin diferencias, no hay nada que contar', () => {
    expect(compararPropiedades(mapa.Button, [{ name: 'size', type: 'VARIANT', values: ['sm', 'md'], default: 'md' }])).toEqual([])
  })
  it('avisa de un valor por defecto distinto', () => {
    expect(compararPropiedades(mapa.Button, [{ name: 'size', type: 'VARIANT', values: ['sm', 'md'], default: 'sm' }])).toHaveLength(1)
  })
})

describe('estado: historias y evals', () => {
  const contrato = {
    props: [
      { name: 'variant', type: "'primary' | 'ghost'" },
      { name: 'headingLevel', type: '2 | 3' },
      { name: 'onClick', type: '() => void', inherited: true },
    ],
    states: { authored: [{ name: 'invalid' }] },
  }
  it('pide historia de las variantes de texto, no de los números', () => {
    const { variantes, estados } = lasQueDebenTenerHistoria(contrato)
    expect(variantes).toEqual([{ prop: 'variant', valor: 'primary' }, { prop: 'variant', valor: 'ghost' }])
    expect(estados).toEqual(['invalid'])
  })
  it('encuentra la variante en el código de las historias', () => {
    expect(variantePresente('<Button variant="ghost" />', { prop: 'variant', valor: 'ghost' })).toBe(true)
    expect(variantePresente('<Button />', { prop: 'variant', valor: 'ghost' })).toBe(false)
  })
  it('un estado también se reconoce por su sinónimo', () => {
    expect(estadoPresente('errorMessage="x"', 'invalid')).toBe(true)
    expect(estadoPresente('nada', 'invalid')).toBe(false)
  })
  it('un eval acierta con 4 de 5 intentos revisados, y sin revisar no acierta', () => {
    const intento = (passed, humanReviewed = true) => ({ prompt: '01-x', passed, humanReviewed })
    const bien = { after: { attempts: [intento(true), intento(true), intento(true), intento(true), intento(false)] } }
    const mal = { after: { attempts: [intento(true), intento(true), intento(true), intento(false), intento(false)] } }
    const sinRevisar = { after: { attempts: [intento(true, false)] } }
    expect(aciertaElEval(bien, '01-x').acierta).toBe(true)
    expect(aciertaElEval(mal, '01-x').acierta).toBe(false)
    expect(aciertaElEval(sinRevisar, '01-x').acierta).toBe(false)
  })
})

describe('informe', () => {
  const estados = {
    Button: {
      estado: 'beta',
      criterios: Object.fromEntries([1, 2, 3, 4, 5].map((k) => [k, { cumple: true, falta: [], cuenta: true }])),
      figma: { cumple: false, falta: ['No coincide.'] },
    },
  }
  it('el histórico guarda una entrada por fecha y sustituye la del mismo día', () => {
    const uno = actualizarMetricas(null, '2026-12-01', estados)
    const dos = actualizarMetricas(uno, '2026-12-02', estados)
    const tres = actualizarMetricas(dos, '2026-12-02', estados)
    expect(tres.componentes.Button.history.map((h) => h.fecha)).toEqual(['2026-12-01', '2026-12-02'])
  })
  it('docs/componentes.md dice qué falta', () => {
    expect(generarComponentesMd(estados)).toContain('**Button** · Figma: No coincide.')
  })
})

describe('métricas', () => {
  it('la nota es un porcentaje sobre 10 y no existe sin nada que medir', () => {
    expect(nota(38, 38)).toBe(10)
    expect(nota(18, 20)).toBe(9)
    expect(nota(1, 3)).toBe(3.3)
    expect(nota(0, 0)).toBeNull()
  })
  it('el histórico guarda un punto por fecha y los ordena', () => {
    const h = conHistorico([{ fecha: '2026-12-02', v: 1 }], '2026-12-01', { v: 2 })
    expect(h.map((e) => e.fecha)).toEqual(['2026-12-01', '2026-12-02'])
    expect(conHistorico(h, '2026-12-02', { v: 9 }).find((e) => e.fecha === '2026-12-02').v).toBe(9)
  })
  it('la accesibilidad se nota por regla y por componente', () => {
    const ok = { cumple: true, falta: [] }
    const mal = { cumple: false, falta: ['x'] }
    const r = resumenDeAccesibilidad({ A: { contraste: ok, teclado: ok, nombre: ok, lectura: ok }, B: { contraste: ok, teclado: mal, nombre: ok, lectura: ok } })
    expect(r.porRegla.teclado.nota).toBe(5)
    expect(r.porRegla.contraste.nota).toBe(10)
    expect(r.porComponente.B.nota).toBe(7.5)
    expect(r.nota).toBe(8.8)
  })
  it('una violación de axe va a su regla', () => {
    expect(reglaDeAxe('color-contrast')).toBe('contraste')
    expect(reglaDeAxe('button-name')).toBe('nombre')
    expect(reglaDeAxe('heading-order')).toBe('lectura')
    expect(reglaDeAxe('tabindex')).toBe('teclado')
  })
  it('Figma distingue alineado, desfasado y sin pasar, y cuenta las variables como una unidad más', () => {
    const r = resumenDeFigma({
      porComponente: {
        A: { enFigma: true, alineado: true, propiedades: [], diferencias: [] },
        B: { enFigma: true, alineado: false, propiedades: ['size'], diferencias: ['d'] },
        C: { enFigma: false, alineado: false, propiedades: [], diferencias: [] },
      },
      tokens: { alineados: true, diferencias: [] },
    })
    expect(r.porComponente.B.estado).toBe('desfasado')
    expect(r.porComponente.C.estado).toBe('sin pasar')
    expect(r.nota).toBe(5)
  })
  it('lee las rutas que cita un texto y se salta las que no lo son', () => {
    const rutas = rutasCitadas('Mira `docs/prop-map.md`, `contracts/`, `npm run build`, `src/**/*.ts` y `@/components`.')
    expect(rutas).toEqual(['docs/prop-map.md', 'contracts/'])
  })
  it('cuenta los tokens que guardan un color de marca', () => {
    const t = { primitive: { color: { brand: { $type: 'color', 50: { $value: { hex: '#fff' } }, 100: { $value: { hex: '#eee' } } } } } }
    expect(tokensDeLaMarca(t).n).toBe(2)
  })
})
