// Test de la pantalla de recordatorios: cada recordatorio se activa y se desactiva con su Switch y el cambio se confirma.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Recordatorios from './recordatorios'

describe('Recordatorios', () => {
  it('muestra un interruptor por recordatorio, con su estado inicial', () => {
    render(<Recordatorios />)
    expect(screen.getAllByRole('switch')).toHaveLength(5)
    expect(screen.getByRole('switch', { name: /Ibuprofeno 600 mg a las 00:00/ })).not.toBeChecked()
    expect(screen.getByRole('switch', { name: /Omeprazol 20 mg a las 07:30/ })).toBeChecked()
  })

  it('un solo h1 y los medicamentos en h2', () => {
    render(<Recordatorios />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(3)
  })

  it('al cambiar un interruptor, solo cambia ese y se confirma con un aviso', async () => {
    const user = userEvent.setup()
    render(<Recordatorios />)
    const vitamina = screen.getByRole('switch', { name: /Vitamina D 1000 UI a las 21:00/ })
    await user.click(vitamina)
    expect(vitamina).toBeChecked()
    expect(screen.getByRole('switch', { name: /Omeprazol 20 mg a las 07:30/ })).toBeChecked()
    expect(screen.getByRole('status')).toHaveTextContent('Recordatorio activado')
    expect(screen.getByText(/recordatorios activados/)).toHaveTextContent('Tienes 4 de 5 recordatorios activados')
    await user.click(vitamina)
    expect(vitamina).not.toBeChecked()
    expect(screen.getByRole('status')).toHaveTextContent('Recordatorio desactivado')
  })
})
