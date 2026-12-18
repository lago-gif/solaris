import type { Meta, StoryObj } from '@storybook/react-vite'
import { PanelEstado } from './estado/PanelEstado'

const meta = {
  title: 'Datos/Estado de componentes',
  component: PanelEstado,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PanelEstado>

export default meta
type Story = StoryObj<typeof meta>

/** Los datos reales de metrics/metrics.json, escritos por `npm run checks`. */
export const DatosReales: Story = {}
