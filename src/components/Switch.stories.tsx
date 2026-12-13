import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'

const meta = {
  title: 'Componentes/Switch',
  component: Switch,
  args: { label: 'Ibuprofeno 600 mg · 08:00' },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Desactivado: Story = { args: { defaultChecked: false } }

export const Activado: Story = { args: { defaultChecked: true } }

export const ConAyuda: Story = { args: { hint: 'Todos los días, con el desayuno', defaultChecked: true } }

export const NoDisponible: Story = { args: { disabled: true } }
