import type { Meta, StoryObj } from '@storybook/react-vite'
import resultados from '../../evals/resultados.json'
import type { Resultados } from '../../scripts/evals-calculos.mjs'
import { PanelEvals } from './evals/PanelEvals'
import { resultadosDeEjemplo } from './evals/ejemplo'

const meta = {
  title: 'Datos/Evals',
  component: PanelEvals,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PanelEvals>

export default meta
type Story = StoryObj<typeof meta>

/** Los datos reales de evals/resultados.json. Solo cuentan los intentos con humanReviewed: true. */
export const DatosReales: Story = {
  args: { data: resultados as Resultados },
}

/** Datos inventados con intentos revisados, para ver las barras, los totales y el punto que más falla. */
export const ConDatosDeEjemplo: Story = {
  args: { data: resultadosDeEjemplo },
}
