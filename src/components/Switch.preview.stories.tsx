import type { Meta, StoryObj } from '@storybook/react-vite'

// VISTA PREVIA PROVISIONAL (ds-component-creator, paso 4). No es el componente: es una maqueta
// montada con la anatomía del contrato y los tokens reales de component.switch, con los estados
// forzados para poder verlos a la vez. Se borra al construir el componente (paso 5).

type Estado = { nombre: string; checked: boolean; hover?: boolean; focus?: boolean; disabled?: boolean }

function Maqueta({ label, checked, hover, focus, disabled }: Estado & { label: string }) {
  const carril = disabled
    ? 'bg-switch-track-background-disabled border-switch-track-border-disabled'
    : checked
      ? `border-switch-track-border-checked ${hover ? 'bg-switch-track-background-checked-hover' : 'bg-switch-track-background-checked'}`
      : 'bg-switch-track-background border-switch-track-border'
  const bolita = disabled
    ? 'bg-switch-thumb-background-disabled'
    : checked
      ? 'bg-switch-thumb-background-checked'
      : hover
        ? 'bg-switch-thumb-background-hover'
        : 'bg-switch-thumb-background'
  return (
    // root
    <label className={`inline-flex items-center gap-switch-gap ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
      {/* input: casilla nativa con role="switch", oculta a la vista */}
      <input type="checkbox" role="switch" className="sr-only" checked={checked} disabled={disabled} readOnly />
      {/* track */}
      <span
        aria-hidden="true"
        className={`relative inline-block shrink-0 h-switch-track-height w-switch-track-width rounded-switch-radius border-width-switch-track-border-width ${carril} ${focus ? 'focus-ring-switch' : ''}`}
      >
        {/* thumb */}
        <span
          className={`absolute top-switch-thumb-offset left-switch-thumb-offset size-switch-thumb-size rounded-switch-radius ${bolita} ${checked ? 'translate-x-switch-thumb-travel' : ''}`}
        />
      </span>
      {/* label */}
      <span
        className={`text-switch-label-font-size leading-switch-label-line-height ${disabled ? 'text-switch-label-text-disabled' : 'text-switch-label-text'}`}
      >
        {label}
      </span>
    </label>
  )
}

const estados: Estado[] = [
  { nombre: 'Desactivado', checked: false },
  { nombre: 'Activado', checked: true },
  { nombre: 'Hover · desactivado', checked: false, hover: true },
  { nombre: 'Hover · activado', checked: true, hover: true },
  { nombre: 'Foco · desactivado', checked: false, focus: true },
  { nombre: 'Foco · activado', checked: true, focus: true },
  { nombre: 'Disabled · desactivado', checked: false, disabled: true },
  { nombre: 'Disabled · activado', checked: true, disabled: true },
]

function Vista() {
  return (
    <div className="grid grid-cols-2 gap-x-switch-gap gap-y-switch-gap p-switch-gap">
      {estados.map((e) => (
        <div key={e.nombre} className="flex flex-col gap-switch-gap p-switch-gap">
          <span className="text-switch-label-font-size text-switch-label-text-disabled">{e.nombre}</span>
          <Maqueta label="Recordatorio de medicación" {...e} />
        </div>
      ))}
    </div>
  )
}

const meta = {
  title: 'Componentes/Switch (vista previa)',
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Estados: Story = { render: () => <Vista /> }
