import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'
import type { SwitchProps } from './Switch'

const meta = {
  title: 'Componentes/Switch',
  parameters: {
    docs: { description: { component: 'Interruptor para activar o desactivar algo al instante. Lleva siempre una etiqueta de texto; el estado se anuncia como "activado" o "desactivado".' } },
  },
  component: Switch,
  args: { label: 'Ibuprofeno 600 mg', hint: 'Todos los días a las 08:00', checked: false, onChange: () => {} },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

function Interactivo(args: SwitchProps) {
  const [checked, setChecked] = useState(args.checked)
  return <Switch {...args} checked={checked} onChange={setChecked} />
}

export const PorDefecto: Story = {
  render: (args) => <Interactivo {...args} />,
}

export const Activado: Story = { args: { checked: true } }

export const Desactivado: Story = { args: { disabled: true } }
