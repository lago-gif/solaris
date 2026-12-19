import type { Meta, StoryObj } from '@storybook/react-vite'
import { SaludDelDS } from './datos/SaludDelDS'

const meta = {
  title: 'Datos/Salud del DS',
  component: SaludDelDS,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SaludDelDS>

export default meta
type Story = StoryObj<typeof meta>

/** Los datos reales de metrics/metrics.json, escritos por `npm run checks`. */
export const DatosReales: Story = {}
