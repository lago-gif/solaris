import type { Meta, StoryObj } from '@storybook/react-vite'
import { Accesibilidad } from './datos/Accesibilidad'

const meta = {
  title: 'Datos/Accesibilidad',
  component: Accesibilidad,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Accesibilidad>

export default meta
type Story = StoryObj<typeof meta>

/** Los datos reales de metrics/metrics.json, escritos por `npm run checks`. */
export const DatosReales: Story = {}
