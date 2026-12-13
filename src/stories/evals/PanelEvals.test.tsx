// Tests de lógica de la página Datos/Evals: qué enseña con datos reales sin revisar y con datos revisados.
import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import resultados from '../../../evals/resultados.json'
import type { Resultados } from '../../../scripts/evals-calculos.mjs'
import { PanelEvals } from './PanelEvals'
import { resultadosDeEjemplo } from './ejemplo'

describe('PanelEvals', () => {
  it('enseña los cuatro encargos, también los que no se han pasado', () => {
    const vacios: Resultados = { ...resultadosDeEjemplo, before: { ...resultadosDeEjemplo.before, attempts: [] }, after: { ...resultadosDeEjemplo.after, attempts: [] } }
    render(<PanelEvals data={vacios} />)
    for (const nombre of ['01 · Recordatorios', '02 · Perfil', '03 · Cancelar cita', '04 · Conocer el DS']) {
      expect(screen.getAllByRole('heading', { name: nombre }).length).toBeGreaterThan(0)
    }
    expect(screen.getAllByText('Todavía no se ha pasado ningún intento').length).toBeGreaterThanOrEqual(8)
  })

  it('con los intentos reales sin revisar, ningún intento cuenta', () => {
    const real = resultados as Resultados
    const sinRevisar: Resultados = {
      ...real,
      before: { ...real.before, attempts: real.before.attempts.map((a) => ({ ...a, humanReviewed: false })) },
      after: { ...real.after, attempts: real.after.attempts.map((a) => ({ ...a, humanReviewed: false })) },
    }
    render(<PanelEvals data={sinRevisar} />)
    expect(screen.getByText(/Ahora cuentan 0 de 40/)).toBeInTheDocument()
    expect(screen.getAllByText('Revisados 0 de 5')).toHaveLength(8)
    expect(screen.getAllByText('Sin intentos revisados: todavía no se sabe qué punto falla más')).toHaveLength(4)
  })

  it('barra: «3 de 5» con 3 aciertos, 2 fallos y nada sin contar', () => {
    render(<PanelEvals data={resultadosDeEjemplo} />)
    const barra = screen.getByRole('img', { name: '3 de 5 intentos aciertan, 2 fallan y 0 sin contar' })
    expect(barra.children).toHaveLength(5)
  })

  it('total del bloque sin aciertos: coste por intento que acierta «∞»', () => {
    render(<PanelEvals data={resultadosDeEjemplo} />)
    const tarjeta = screen.getByRole('heading', { name: 'Total antes' }).closest('article') as HTMLElement
    const fila = within(tarjeta).getByText('Coste por intento que acierta').parentElement as HTMLElement
    expect(within(fila).getByText('∞')).toBeInTheDocument()
  })

  it('el punto que más falla sale con su texto', () => {
    render(<PanelEvals data={resultadosDeEjemplo} />)
    expect(screen.getByText('Falla en 7 de 10 intentos revisados')).toBeInTheDocument()
    expect(screen.getByText(/Solo clases de distribución/)).toBeInTheDocument()
  })
})
