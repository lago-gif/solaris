import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Recordatorios from './recordatorios'

describe('Pantalla de recordatorios', () => {
  it('cada recordatorio es un interruptor con nombre', () => {
    render(<Recordatorios />)
    expect(screen.getAllByRole('switch')).toHaveLength(5)
    expect(screen.getByRole('switch', { name: /Recordatorio de las 08:00/ })).toBeChecked()
    expect(screen.getByRole('switch', { name: /Recordatorio de las 00:00/ })).not.toBeChecked()
  })

  it('al pulsar un interruptor cambia y avisa', async () => {
    render(<Recordatorios />)
    const sw = screen.getByRole('switch', { name: /Recordatorio de las 00:00/ })
    await userEvent.click(sw)
    expect(sw).toBeChecked()
    expect(screen.getByRole('status')).toHaveTextContent('Ibuprofeno 600 mg activado')
    expect(screen.getByText('4 de 5 recordatorios activados')).toBeInTheDocument()
  })

  it('los encabezados siguen el orden h1, h2, h3', () => {
    render(<Recordatorios />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
  })
})
