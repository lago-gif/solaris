import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Recordatorios from './recordatorios'

describe('Recordatorios', () => {
  it('tiene un h1 y un interruptor por recordatorio', () => {
    render(<Recordatorios />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('switch')).toHaveLength(5)
  })

  it('activa un recordatorio y lo avisa', async () => {
    render(<Recordatorios />)
    const interruptor = screen.getByRole('switch', { name: 'Vitamina D 1000 UI a las 14:00' })
    expect(interruptor).not.toBeChecked()
    await userEvent.click(interruptor)
    expect(interruptor).toBeChecked()
    expect(screen.getByRole('status')).toHaveTextContent('Recordatorio activado')
  })
})
