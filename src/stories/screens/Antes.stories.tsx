import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import Antes from '../../screens/antes'
import { active } from '../a11y/keyboard'

// Historia de la pantalla src/screens/antes.tsx (el asistente «antes», congelado: no se toca).
// Cada pantalla de src/screens/ necesita su historia aquí, en src/stories/screens/<Nombre>.stories.tsx,
// con su prueba «Teclado»: sin ella, `npm run checks` falla (scripts/checks/accesibilidad.mjs).

const meta = {
  title: 'Pantallas/Asistente (antes)',
  component: Antes,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Antes>

export default meta
type Story = StoryObj<typeof meta>

export const Principal: Story = {}

/** Con Tab se llega a todos los controles, en orden, y el foco siempre se ve (docs/accesibilidad.md, regla 2). */
export const Teclado: Story = {
  play: async ({ canvasElement }) => {
    const enfocables = [...canvasElement.querySelectorAll<HTMLElement>('button, input, textarea, a[href], [tabindex="0"]')].filter(
      (el) => !el.hasAttribute('disabled') && el.tabIndex >= 0,
    )
    await expect(enfocables.length).toBeGreaterThan(0)
    for (const esperado of enfocables) {
      await userEvent.tab()
      const enfocado = active(canvasElement)
      await expect(enfocado).toBe(esperado)
      // El anillo de foco: en el propio elemento, o en su caja si es un campo.
      const sombra = (el: Element) => getComputedStyle(el).boxShadow
      const capas = (el: Element) => (sombra(el) === 'none' ? 0 : sombra(el).split(/,(?![^(]*\))/).length)
      const visible = capas(enfocado!) === 3 || (enfocado!.parentElement !== null && capas(enfocado!.parentElement) === 3)
      await expect(visible, `el foco no se ve en «${enfocado!.textContent?.trim() || enfocado!.getAttribute('aria-label') || enfocado!.tagName}»`).toBe(true)
    }
  },
}
