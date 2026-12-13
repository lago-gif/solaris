// Tests de la pantalla Editar perfil: validación del correo y confirmación al guardar.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Perfil from './perfil'

describe('Perfil', () => {
  it('muestra el error en el campo si el correo no es válido', async () => {
    const user = userEvent.setup()
    render(<Perfil />)
    await user.type(screen.getByLabelText(/Nombre/), 'Ana')
    await user.type(screen.getByLabelText(/Correo/), 'ana@')
    await user.click(screen.getByRole('button', { name: 'Guardar perfil' }))
    const field = screen.getByLabelText(/Correo/)
    expect(field).toHaveAttribute('aria-invalid', 'true')
    expect(field).toHaveAccessibleDescription(/Escribe un correo válido/)
  })

  it('no muestra error con un correo válido y confirma al guardar', async () => {
    const user = userEvent.setup()
    render(<Perfil />)
    await user.type(screen.getByLabelText(/Nombre/), 'Ana')
    await user.type(screen.getByLabelText(/Correo/), 'ana@correo.com')
    await user.click(screen.getByRole('button', { name: 'Guardar perfil' }))
    expect(screen.getByLabelText(/Correo/)).not.toHaveAttribute('aria-invalid', 'true')
    expect(await screen.findByText('Perfil guardado')).toBeInTheDocument()
  })
})
