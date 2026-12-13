import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'
import type { SwitchProps } from './Switch'

function SwitchControlado(props: SwitchProps) {
  const [checked, setChecked] = useState(props.checked ?? false)
  return <Switch {...props} checked={checked} onChange={(event) => setChecked(event.target.checked)} />
}

const meta = {
  title: 'Componentes/Switch',
  parameters: {
    docs: { description: { component: 'Interruptor para activar o desactivar algo al instante. Lleva siempre etiqueta y dice su estado con texto ("Activado" / "Desactivado"), no solo con el color.' } },
  },
  component: Switch,
  args: { label: 'Ibuprofeno 600 mg', hint: 'Todos los días a las 08:00' },
  render: (args) => <SwitchControlado {...args} />,
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const PorDefecto: Story = {}

export const Activado: Story = { args: { checked: true } }

export const Desactivado: Story = { args: { disabled: true } }

export const Teclado: Story = {
  parameters: { docs: { description: { story: 'Con Tab se llega al interruptor y con Espacio se activa o desactiva. El foco se ve con un contorno azul.' } } },
}
