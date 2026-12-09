import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { active, expectFocusRingVisible } from '../stories/a11y/keyboard'
import { Switch } from '@/components'

const meta = {
  title: 'Componentes/Switch',
  parameters: {
    docs: { description: { component: 'Interruptor para activar o desactivar una opción al momento, con su texto al lado. Es una casilla nativa con `role="switch"`: se cambia con un clic o con Espacio. El estado se ve por el color y por la posición de la bolita.' } },
  },
  component: Switch,
  args: { label: 'Recordatorio de medicación' },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const PorDefecto: Story = {}

export const Activado: Story = { args: { defaultChecked: true } }

export const Hover: Story = {
  render: (args) => (
    <div className="flex flex-col gap-space-md">
      <Switch {...args} label="Desactivado: pasa el ratón por encima" />
      <Switch {...args} defaultChecked label="Activado: pasa el ratón por encima" />
    </div>
  ),
}

export const Foco: Story = {
  render: (args) => (
    <div className="flex flex-col gap-space-md">
      <Switch {...args} label="Desactivado: usa Tab para ver el foco" />
      <Switch {...args} defaultChecked label="Activado: usa Tab para ver el foco" />
    </div>
  ),
}

export const Desactivados: Story = {
  render: (args) => (
    <div className="flex flex-col gap-space-md">
      <Switch {...args} disabled label="Recordatorio de medicación (desactivado)" />
      <Switch {...args} disabled defaultChecked label="Avisos de citas (activado)" />
    </div>
  ),
}

/**
 * Prueba de teclado (docs/accesibilidad.md, regla 2).
 * Tab llega al interruptor con el anillo doble visible, Espacio lo cambia y Tab se salta el desactivado.
 */
export const Teclado: Story = {
  render: () => (
    <div className="flex flex-col gap-space-md">
      <Switch label="Recordatorio de medicación" />
      <Switch label="Avisos de citas" disabled />
      <Switch label="Resumen semanal" defaultChecked />
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    await step('Tab llega al primer interruptor, que muestra el anillo de foco', async () => {
      await userEvent.tab()
      await expect(active(canvasElement)).toHaveAccessibleName('Recordatorio de medicación')
      await expect(active(canvasElement)).not.toBeChecked()
      await expectFocusRingVisible(active(canvasElement)!.nextElementSibling, 'self')
    })
    await step('Espacio lo activa y otra vez lo desactiva', async () => {
      await userEvent.keyboard(' ')
      await expect(active(canvasElement)).toBeChecked()
      await userEvent.keyboard(' ')
      await expect(active(canvasElement)).not.toBeChecked()
    })
    await step('Tab se salta el desactivado y llega al tercero, con anillo', async () => {
      await userEvent.tab()
      await expect(active(canvasElement)).toHaveAccessibleName('Resumen semanal')
      await expect(active(canvasElement)).toBeChecked()
      await expectFocusRingVisible(active(canvasElement)!.nextElementSibling, 'self')
    })
    await step('Mayús + Tab vuelve al primero', async () => {
      await userEvent.tab({ shift: true })
      await expect(active(canvasElement)).toHaveAccessibleName('Recordatorio de medicación')
    })
  },
}
