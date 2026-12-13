// Tests de la pantalla Editar perfil: validación del correo y confirmación al guardar.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import EditarPerfil from './editar-perfil'

describe('Editar perfil', () => {
  it('muestra un error en el campo si el correo no es válido y no guarda', async () => {
    const user = userEvent.setup()
    render(<EditarPerfil />)
    await user.type(screen.getByLabelText(/Nombre/), 'Ana')
    await user.type(screen.getByLabelText(/Correo/), 'ana@')
    await user.click(screen.getByRole('button', { name: 'Guardar perfil' }))
    expect(screen.getByLabelText(/Correo/)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText(/Escribe un correo válido/)).toBeInTheDocument()
    expect(screen.queryByText('Perfil guardado')).not.toBeInTheDocument()
  })

  it('guarda y lo confirma cuando todo es válido', async () => {
    const user = userEvent.setup()
    render(<EditarPerfil />)
    await user.type(screen.getByLabelText(/Nombre/), 'Ana')
    await user.type(screen.getByLabelText(/Correo/), 'ana@correo.com')
    await user.click(screen.getByRole('button', { name: 'Guardar perfil' }))
    expect(screen.getByText('Perfil guardado')).toBeInTheDocument()
  })
})
