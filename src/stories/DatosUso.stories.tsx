import type { Meta, StoryObj } from '@storybook/react-vite'
import { Uso } from './datos/Uso'

const meta = {
  title: 'Datos/Uso',
  component: Uso,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Uso>

export default meta
type Story = StoryObj<typeof meta>

/** Los datos reales de la clave auditoria de metrics/metrics.json, escritos por la skill ds-audit. */
export const DatosReales: Story = {}
