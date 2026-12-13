import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import EditarPerfil from './editar-perfil'

describe('EditarPerfil', () => {
  it('muestra un error en el campo si el correo no es válido', async () => {
    const user = userEvent.setup()
    render(<EditarPerfil />)
    await user.type(screen.getByLabelText(/nombre/i), 'Ana')
    await user.type(screen.getByLabelText(/correo/i), 'ana@')
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    const email = screen.getByLabelText(/correo/i)
    expect(email).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText(/Escribe un correo válido/)).toBeInTheDocument()
    expect(screen.queryByRole('status')).toBeNull()
  })

  it('guarda y avisa cuando los datos son válidos', async () => {
    const user = userEvent.setup()
    render(<EditarPerfil />)
    await user.type(screen.getByLabelText(/nombre/i), 'Ana')
    await user.type(screen.getByLabelText(/correo/i), 'ana@correo.com')
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(screen.getByRole('status')).toHaveTextContent('Perfil guardado')
    expect(screen.getByLabelText(/correo/i)).not.toHaveAttribute('aria-invalid')
  })

  it('quita el error al corregir el correo', async () => {
    const user = userEvent.setup()
    render(<EditarPerfil />)
    await user.type(screen.getByLabelText(/nombre/i), 'Ana')
    await user.type(screen.getByLabelText(/correo/i), 'ana')
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    await user.type(screen.getByLabelText(/correo/i), '@correo.com')
    expect(screen.queryByText(/Escribe un correo válido/)).toBeNull()
  })
})
