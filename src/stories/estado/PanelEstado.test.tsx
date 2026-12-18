// Tests de lógica de la página Datos/Estado de componentes.
import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import metricas from '../../../metrics/metrics.json'
import { filasDe, textoDeCelda } from './datos'
import { PanelEstado } from './PanelEstado'

describe('PanelEstado', () => {
  it('tiene una fila por componente con su estado', () => {
    render(<PanelEstado />)
    const filas = filasDe(metricas)
    expect(filas.length).toBeGreaterThan(0)
    for (const f of filas) {
      const fila = screen.getByRole('row', { name: new RegExp(`^${f.componente}\\b`) })
      expect(within(fila).getByText(f.estado)).toBeInTheDocument()
    }
  })

  it('cada casilla dice con texto si cumple, y qué falta cuando no', () => {
    expect(textoDeCelda({ nombre: 'Solo tokens', cuenta: true, cumple: true, falta: [] })).toBe('Solo tokens: cumple.')
    expect(textoDeCelda({ nombre: 'Evals', cuenta: false, cumple: true, falta: [] })).toContain('no cuenta')
    expect(textoDeCelda({ nombre: 'Figma', cuenta: true, cumple: false, falta: ['Orden distinto.'] })).toBe('Figma: falta. Orden distinto.')
  })

  it('todas las filas tienen los 5 criterios y Figma', () => {
    for (const f of filasDe(metricas)) expect(f.celdas).toHaveLength(6)
  })
})
