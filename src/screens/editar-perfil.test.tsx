import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import EditarPerfil from './editar-perfil'

describe('Editar perfil', () => {
  it('marca el correo como no válido y explica cómo arreglarlo', async () => {
    const user = userEvent.setup()
    render(<EditarPerfil />)
    await user.type(screen.getByLabelText(/nombre/i), 'Ana')
    await user.type(screen.getByLabelText(/correo/i), 'ana@')
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(screen.getByLabelText(/correo/i)).toBeInvalid()
    expect(screen.getByText(/correo válido/i)).toBeInTheDocument()
    expect(screen.queryByText('Perfil guardado')).not.toBeInTheDocument()
  })

  it('guarda y avisa cuando todo es correcto', async () => {
    const user = userEvent.setup()
    render(<EditarPerfil />)
    await user.type(screen.getByLabelText(/nombre/i), 'Ana')
    await user.type(screen.getByLabelText(/correo/i), 'ana@correo.com')
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(screen.getByText('Perfil guardado')).toBeInTheDocument()
  })
})
