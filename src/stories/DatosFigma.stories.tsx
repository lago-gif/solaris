import type { Meta, StoryObj } from '@storybook/react-vite'
import { FigmaPagina } from './datos/Figma'

const meta = {
  title: 'Datos/Figma',
  component: FigmaPagina,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof FigmaPagina>

export default meta
type Story = StoryObj<typeof meta>

/** Los datos reales de metrics/metrics.json, escritos por `npm run checks`. */
export const DatosReales: Story = {}
