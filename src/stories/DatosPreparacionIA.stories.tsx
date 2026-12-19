import type { Meta, StoryObj } from '@storybook/react-vite'
import { PreparacionIA } from './datos/PreparacionIA'

const meta = {
  title: 'Datos/Preparación para IA',
  component: PreparacionIA,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PreparacionIA>

export default meta
type Story = StoryObj<typeof meta>

/** Los datos reales de metrics/metrics.json, escritos por `npm run checks`. */
export const DatosReales: Story = {}
