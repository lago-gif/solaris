import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Recordatorios from './recordatorios'

describe('Pantalla de recordatorios', () => {
  it('cada recordatorio es un interruptor con nombre', () => {
    render(<Recordatorios />)
    expect(screen.getAllByRole('switch')).toHaveLength(5)
    expect(screen.getByRole('switch', { name: 'Omeprazol 20 mg a las 07:30' })).toBeChecked()
    expect(screen.getByRole('switch', { name: 'Vitamina D 1000 UI a las 14:00' })).not.toBeChecked()
  })

  it('al pulsar un interruptor cambia, se cuenta y se avisa', async () => {
    const user = userEvent.setup()
    render(<Recordatorios />)
    expect(screen.getByText('3 de 5 recordatorios activados')).toBeInTheDocument()
    await user.click(screen.getByRole('switch', { name: 'Vitamina D 1000 UI a las 14:00' }))
    expect(screen.getByRole('switch', { name: 'Vitamina D 1000 UI a las 14:00' })).toBeChecked()
    expect(screen.getByText('4 de 5 recordatorios activados')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Vitamina D 1000 UI a las 14:00: recordatorio activado.')
  })

  it('los encabezados siguen el orden h1, h2, h3', () => {
    render(<Recordatorios />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
  })
})
