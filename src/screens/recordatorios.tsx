import { useState } from 'react'
import { IconBell, IconInfoCircle, IconPill } from '@tabler/icons-react'
import { Badge, Card, Switch } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Recordatorios'

type Reminder = {
  id: string
  medication: string
  dose: string
  time: string
  enabled: boolean
}

const initialReminders: Reminder[] = [
  { id: 'ibuprofeno', medication: 'Ibuprofeno 600 mg', dose: '1 comprimido con el desayuno', time: '08:00', enabled: true },
  { id: 'omeprazol', medication: 'Omeprazol 20 mg', dose: '1 cápsula en ayunas', time: '07:30', enabled: true },
  { id: 'vitamina-d', medication: 'Vitamina D 1000 UI', dose: '1 gota con la comida', time: '14:00', enabled: false },
  { id: 'atorvastatina', medication: 'Atorvastatina 10 mg', dose: '1 comprimido antes de dormir', time: '22:00', enabled: true },
]

export default function Recordatorios() {
  const [reminders, setReminders] = useState(initialReminders)
  const activeCount = reminders.filter((reminder) => reminder.enabled).length

  function toggle(id: string, enabled: boolean) {
    setReminders((current) => current.map((reminder) => (reminder.id === id ? { ...reminder, enabled } : reminder)))
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-900">Recordatorios de medicación</h1>
        <Badge tone={activeCount > 0 ? 'success' : 'neutral'} icon={IconBell}>
          {activeCount} de {reminders.length} activos
        </Badge>
      </header>

      <p className="flex items-start gap-2 text-sm text-gray-700">
        <IconInfoCircle size={18} stroke={2} aria-hidden="true" className="mt-0.5 shrink-0" />
        Activa un recordatorio para recibir un aviso a su hora. Un recordatorio desactivado no te avisará. Si tienes dudas
        sobre tu tratamiento, consulta con tu médico o farmacéutico.
      </p>

      <ul className="flex flex-col gap-4" aria-label="Lista de recordatorios">
        {reminders.map((reminder) => (
          <li key={reminder.id}>
            <Card icon={IconPill}>
              <Switch
                label={`${reminder.medication}, a las ${reminder.time}`}
                hint={reminder.dose}
                checked={reminder.enabled}
                onChange={(event) => toggle(reminder.id, event.target.checked)}
              />
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}
