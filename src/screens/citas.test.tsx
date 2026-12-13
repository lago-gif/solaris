import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Citas from './citas'

describe('Citas', () => {
  it('el botón de cancelar es danger y pide confirmación antes de borrar', async () => {
    const user = userEvent.setup()
    render(<Citas />)
    const [first] = screen.getAllByRole('button', { name: 'Cancelar cita' })
    expect(first).toHaveClass('bg-button-background-danger')
    await user.click(first)
    const dialog = await screen.findByRole('dialog', { name: '¿Cancelar esta cita?' })
    expect(screen.getAllByRole('article')).toHaveLength(2)
    await user.click(within(dialog).getByRole('button', { name: 'Cancelar cita' }))
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('status')).toHaveTextContent('Cita cancelada')
  })
})
