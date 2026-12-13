import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'
import type { SwitchProps } from './Switch'

const meta = {
  title: 'Componentes/Switch',
  parameters: {
    docs: { description: { component: 'Interruptor para activar o desactivar algo al instante. Lleva siempre etiqueta y muestra "Sí" o "No": el color nunca va solo.' } },
  },
  component: Switch,
  args: { label: 'Ibuprofeno 600 mg', hint: 'Todos los días a las 08:00' },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Activado: Story = { args: { checked: true, onChange: () => {} } }

export const Desactivado: Story = { args: { checked: false, onChange: () => {} } }

export const Deshabilitado: Story = { args: { checked: false, disabled: true, onChange: () => {} } }

function InteractivoDemo(args: SwitchProps) {
  const [on, setOn] = useState(false)
  return <Switch {...args} checked={on} onChange={(event) => setOn(event.target.checked)} />
}

export const Interactivo: Story = {
  render: (args) => <InteractivoDemo {...args} />,
}
