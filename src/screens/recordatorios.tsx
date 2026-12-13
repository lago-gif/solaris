import { useState } from 'react'
import { IconBell, IconBellOff, IconPill } from '@tabler/icons-react'
import { Badge, Card, Switch } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Recordatorios'

type Reminder = {
  id: string
  medicine: string
  dose: string
  schedule: string
  enabled: boolean
}

const initialReminders: Reminder[] = [
  { id: 'ibuprofeno', medicine: 'Ibuprofeno 600 mg', dose: '1 comprimido', schedule: 'Cada 8 horas: 08:00, 16:00 y 00:00', enabled: true },
  { id: 'omeprazol', medicine: 'Omeprazol 20 mg', dose: '1 cápsula en ayunas', schedule: 'Todos los días a las 07:30', enabled: true },
  { id: 'vitamina-d', medicine: 'Vitamina D 1000 UI', dose: '1 gota', schedule: 'Lunes y jueves a las 09:00', enabled: false },
  { id: 'colirio', medicine: 'Colirio hidratante', dose: '1 gota en cada ojo', schedule: 'Dos veces al día: 09:00 y 21:00', enabled: true },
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
        <Badge tone={activeCount > 0 ? 'success' : 'neutral'} icon={activeCount > 0 ? IconBell : IconBellOff}>
          {activeCount} de {reminders.length} activos
        </Badge>
      </header>

      <p className="text-base text-gray-600">
        Activa un recordatorio para que te avisemos a la hora de cada toma. Puedes desactivarlo cuando quieras; tu receta no cambia.
      </p>

      <ul className="flex flex-col gap-4">
        {reminders.map((reminder) => (
          <li key={reminder.id}>
            <Card title={reminder.medicine} description={reminder.dose} icon={IconPill}>
              <Switch
                label={`Recordatorio de ${reminder.medicine}`}
                hint={reminder.schedule}
                checked={reminder.enabled}
                onChange={(enabled) => toggle(reminder.id, enabled)}
              />
            </Card>
          </li>
        ))}
      </ul>

      <p aria-live="polite" className="text-sm text-gray-600">
        {activeCount === 0 ? 'No tienes ningún recordatorio activo.' : `Tienes ${activeCount} ${activeCount === 1 ? 'recordatorio activo' : 'recordatorios activos'}.`}
      </p>
    </div>
  )
}
