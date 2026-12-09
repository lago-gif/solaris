// Tests de lógica de Switch (contracts/switch.json): qué hace cada prop y cada estado.
// El teclado, el foco y la accesibilidad se prueban en Storybook (historia Teclado y panel Accessibility).
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Switch } from '@/components'

describe('Switch', () => {
  it('label: nombra el interruptor y está conectada a él', () => {
    render(<Switch label="Recordatorio de medicación" />)
    expect(screen.getByRole('switch', { name: 'Recordatorio de medicación' })).toBe(
      screen.getByLabelText('Recordatorio de medicación'),
    )
  })

  it('es una casilla nativa con role="switch"', () => {
    render(<Switch label="Avisos" />)
    expect(screen.getByRole('switch')).toHaveAttribute('type', 'checkbox')
  })

  it('empieza desactivado y defaultChecked lo empieza activado', () => {
    const { rerender } = render(<Switch label="Avisos" />)
    expect(screen.getByRole('switch')).not.toBeChecked()
    rerender(<Switch key="otro" label="Avisos" defaultChecked />)
    expect(screen.getByRole('switch')).toBeChecked()
  })

  it('sin checked, un clic lo cambia por su cuenta y llama a onChange con el evento', async () => {
    const onChange = vi.fn()
    render(<Switch label="Avisos" onChange={onChange} />)
    await userEvent.click(screen.getByRole('switch'))
    expect(screen.getByRole('switch')).toBeChecked()
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange.mock.calls[0][0].target.checked).toBe(true)
    await userEvent.click(screen.getByRole('switch'))
    expect(screen.getByRole('switch')).not.toBeChecked()
  })

  it('un clic en el texto también lo cambia', async () => {
    render(<Switch label="Avisos" />)
    await userEvent.click(screen.getByText('Avisos'))
    expect(screen.getByRole('switch')).toBeChecked()
  })

  it('Espacio lo cambia con el foco en él', async () => {
    render(<Switch label="Avisos" />)
    await userEvent.tab()
    expect(screen.getByRole('switch')).toHaveFocus()
    await userEvent.keyboard(' ')
    expect(screen.getByRole('switch')).toBeChecked()
  })

  it('checked: lo controla quien lo usa y no cambia solo', async () => {
    const onChange = vi.fn()
    render(<Switch label="Avisos" checked={false} onChange={onChange} />)
    await userEvent.click(screen.getByRole('switch'))
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('switch')).not.toBeChecked()
  })

  it('checked: sigue el valor que le pasa quien lo usa', async () => {
    function Controlado() {
      const [on, setOn] = useState(false)
      return <Switch label="Avisos" checked={on} onChange={(e) => setOn(e.target.checked)} />
    }
    render(<Controlado />)
    await userEvent.click(screen.getByRole('switch'))
    expect(screen.getByRole('switch')).toBeChecked()
  })

  it('disabled: no se puede cambiar, no recibe el foco y conserva su posición', async () => {
    const onChange = vi.fn()
    render(<Switch label="Avisos" disabled defaultChecked onChange={onChange} />)
    await userEvent.click(screen.getByRole('switch'))
    await userEvent.tab()
    expect(screen.getByRole('switch')).toBeDisabled()
    expect(screen.getByRole('switch')).toBeChecked()
    expect(screen.getByRole('switch')).not.toHaveFocus()
    expect(onChange).not.toHaveBeenCalled()
  })

  it('id: si no se pasa, se genera uno distinto para cada interruptor; si se pasa, se usa', () => {
    render(<><Switch label="Uno" /><Switch label="Dos" /><Switch label="Tres" id="tres" /></>)
    const [a, b, c] = screen.getAllByRole('switch')
    expect(a.id).toBeTruthy()
    expect(a.id).not.toBe(b.id)
    expect(c).toHaveAttribute('id', 'tres')
  })

  it('name: se pasa al campo del formulario', () => {
    render(<Switch label="Avisos" name="avisos" />)
    expect(screen.getByRole('switch')).toHaveAttribute('name', 'avisos')
  })

  it('className: se aplica al contenedor, no al campo', () => {
    render(<Switch label="Avisos" className="mt-4" />)
    expect(screen.getByRole('switch').closest('label')).toHaveClass('mt-4')
    expect(screen.getByRole('switch')).not.toHaveClass('mt-4')
  })

  it('el carril y la bolita están ocultos al lector de pantalla', () => {
    const { container } = render(<Switch label="Avisos" />)
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull()
  })
})
