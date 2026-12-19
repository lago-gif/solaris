// Tests de lógica de las páginas de Datos: leen metrics/metrics.json y cada número lleva su explicación.
import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Accesibilidad } from './Accesibilidad'
import { FigmaPagina } from './Figma'
import { PreparacionIA } from './PreparacionIA'
import { SaludDelDS } from './SaludDelDS'
import { Uso } from './Uso'
import { verNota, veredicto } from './formato'

describe('formato', () => {
  it('la nota se ve con coma y sin dato es un guion', () => {
    expect(verNota(9.5)).toBe('9,5')
    expect(verNota(10)).toBe('10,0')
    expect(verNota(null)).toBe('—')
  })
  it('el veredicto va en palabras', () => {
    expect(veredicto(10).texto).toBe('Muy bien')
    expect(veredicto(7.5).texto).toBe('Bien')
    expect(veredicto(5).texto).toBe('Mejorable')
    expect(veredicto(2).texto).toBe('Crítico')
    expect(veredicto(null).texto).toBe('Sin datos')
  })
})

describe('SaludDelDS', () => {
  it('enseña las cinco áreas y cada nota dice cómo se calcula', () => {
    render(<SaludDelDS />)
    for (const area of ['Estado de componentes', 'Accesibilidad', 'Figma', 'Evals', 'Preparación para IA']) {
      expect(screen.getAllByRole('heading', { name: area }).length).toBeGreaterThan(0)
    }
    expect(screen.getAllByText('Cómo se calcula:').length).toBeGreaterThanOrEqual(8)
  })
  it('enseña los tokens que hay que tocar para cambiar la marca, con su objetivo', () => {
    render(<SaludDelDS />)
    expect(screen.getByRole('heading', { name: 'Tokens que hay que tocar para cambiar la marca' })).toBeInTheDocument()
    expect(screen.getByText(/objetivo: 1/)).toBeInTheDocument()
  })
  it('los gráficos tienen descripción y una tabla con los datos', () => {
    render(<SaludDelDS />)
    expect(screen.getAllByRole('img').length).toBeGreaterThanOrEqual(3)
    expect(screen.getAllByText('Ver los datos del gráfico').length).toBeGreaterThanOrEqual(3)
  })
})

describe('Accesibilidad', () => {
  it('tiene una fila por componente y una columna por regla', () => {
    render(<Accesibilidad />)
    const tabla = screen.getByRole('table', { name: /reglas de accesibilidad/i })
    for (const regla of ['Contraste', 'Teclado', 'Nombre accesible', 'Lectura con lector de pantalla']) {
      expect(within(tabla).getByRole('columnheader', { name: regla })).toBeInTheDocument()
    }
    expect(within(tabla).getAllByRole('row').length).toBeGreaterThan(1)
  })
})

describe('FigmaPagina', () => {
  it('dice el estado de cada componente y el de las variables', () => {
    render(<FigmaPagina />)
    const tabla = screen.getByRole('table', { name: /estado de cada componente en figma/i })
    expect(within(tabla).getByRole('rowheader', { name: 'Variables (tokens)' })).toBeInTheDocument()
    expect(within(tabla).getAllByText(/Alineado|Desfasado|Sin pasar/).length).toBeGreaterThan(0)
  })
})

describe('PreparacionIA', () => {
  it('separa si puede leer el DS de si lo usa bien', () => {
    render(<PreparacionIA />)
    expect(screen.getByRole('heading', { name: '¿Puede un agente leer el DS?' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '¿Lo usa bien?' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'AGENTS.md existe y está al día' })).toBeInTheDocument()
  })
})

describe('Uso', () => {
  it('enseña la fecha, una nota por categoría y la global con su explicación', () => {
    render(<Uso />)
    expect(screen.getByText(/Última auditoría:/)).toBeInTheDocument()
    for (const titulo of ['Nota global', 'Uso de componentes', 'Componentes frente a HTML a mano', 'Tokens', 'Reglas de uso', 'Duplicados']) {
      expect(screen.getAllByRole('heading', { name: titulo }).length).toBeGreaterThan(0)
    }
    expect(screen.getAllByText('Cómo se calcula:').length).toBeGreaterThanOrEqual(6)
  })
  it('lista los hallazgos con su gravedad en palabras y su archivo y línea', () => {
    render(<Uso />)
    const tabla = screen.getByRole('table', { name: /hallazgos de la auditoría/i })
    expect(within(tabla).getAllByText(/^(Crítico|Aviso|Info)$/).length).toBeGreaterThan(0)
    expect(within(tabla).getAllByText(/\.(tsx|json):\d+/).length).toBeGreaterThan(0)
  })
  it('dice cuántas veces se usa cada componente y cuáles no se usan', () => {
    render(<Uso />)
    const tabla = screen.getByRole('table', { name: /dónde se usa cada componente/i })
    expect(within(tabla).getByRole('rowheader', { name: 'Button' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Componentes que no se usan' })).toBeInTheDocument()
  })
  it('enseña el porcentaje de uso por pantalla y la lista de fricción', () => {
    render(<Uso />)
    expect(screen.getByRole('table', { name: /porcentaje de uso del design system en cada pantalla/i })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: /ordenados por número de hallazgos/i })).toBeInTheDocument()
    expect(screen.getAllByText('falta un componente').length).toBeGreaterThan(0)
  })
})
