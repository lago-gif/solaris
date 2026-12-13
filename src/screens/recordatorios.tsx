import { useState } from 'react'
import { IconBell, IconInfoCircle, IconPill } from '@tabler/icons-react'
import { Badge, Card, Switch } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Recordatorios de medicación'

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
  { id: 'atorvastatina', medication: 'Atorvastatina 20 mg', dose: '1 comprimido después de cenar', time: '21:00', enabled: false },
  { id: 'vitamina-d', medication: 'Vitamina D 1000 UI', dose: '1 gota con la comida', time: '14:00', enabled: true },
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
        <h1 className="text-xl font-semibold text-gray-900">Recordatorios de medicación</h1>
        <Badge tone={activeCount > 0 ? 'success' : 'neutral'} icon={IconBell}>
          {activeCount} de {reminders.length} activados
        </Badge>
      </header>

      <p className="flex items-start gap-2 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <IconInfoCircle size={18} stroke={2} aria-hidden="true" className="mt-0.5 shrink-0" />
        Los recordatorios te avisan a la hora indicada. Desactivar uno no cambia tu tratamiento: si tienes dudas, consulta con tu médico o tu farmacéutico.
      </p>

      <ul className="flex flex-col gap-4" aria-label="Lista de recordatorios">
        {reminders.map((reminder) => (
          <li key={reminder.id}>
            <Card icon={IconPill} title={reminder.medication} description={reminder.dose}>
              <Switch
                label={`Recordatorio a las ${reminder.time}`}
                hint={reminder.enabled ? 'Te avisaremos cada día a esta hora.' : 'No recibirás avisos de esta medicación.'}
                checked={reminder.enabled}
                onChange={(event) => toggle(reminder.id, event.target.checked)}
              />
            </Card>
          </li>
        ))}
      </ul>

      <p role="status" className="sr-only">
        {activeCount} de {reminders.length} recordatorios activados
      </p>
    </div>
  )
}
