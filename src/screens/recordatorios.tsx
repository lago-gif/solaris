import { useState } from 'react'
import { IconBell, IconInfoCircle, IconPill } from '@tabler/icons-react'
import { Badge, Card, Switch } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Recordatorios'

type Reminder = {
  id: number
  medicine: string
  dose: string
  time: string
  frequency: string
  active: boolean
}

const initialReminders: Reminder[] = [
  { id: 1, medicine: 'Ibuprofeno 600 mg', dose: '1 comprimido', time: '08:00', frequency: 'Cada 8 horas, con comida', active: true },
  { id: 2, medicine: 'Omeprazol 20 mg', dose: '1 cápsula', time: '07:30', frequency: 'Todos los días, en ayunas', active: true },
  { id: 3, medicine: 'Vitamina D 1000 UI', dose: '1 gota', time: '09:00', frequency: 'Lunes y jueves', active: false },
  { id: 4, medicine: 'Metformina 850 mg', dose: '1 comprimido', time: '21:00', frequency: 'Todos los días, con la cena', active: true },
]

export default function Recordatorios() {
  const [reminders, setReminders] = useState(initialReminders)
  const activeCount = reminders.filter((reminder) => reminder.active).length

  function toggle(id: number, active: boolean) {
    setReminders((current) => current.map((reminder) => (reminder.id === id ? { ...reminder, active } : reminder)))
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold text-gray-900">Recordatorios de medicación</h1>
        </div>
        <Badge tone={activeCount > 0 ? 'success' : 'neutral'} icon={IconBell}>
          {activeCount} de {reminders.length} activados
        </Badge>
      </header>

      <p className="flex items-start gap-2 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <IconInfoCircle size={18} stroke={2} aria-hidden="true" className="mt-0.5 shrink-0" />
        Si desactivas un recordatorio, dejarás de recibir el aviso, pero tu tratamiento sigue igual. Consulta con tu médico antes de cambiarlo.
      </p>

      <p role="status" className="sr-only">
        {activeCount} de {reminders.length} recordatorios activados
      </p>

      <ul className="flex flex-col gap-4" aria-label="Lista de recordatorios">
        {reminders.map((reminder) => (
          <li key={reminder.id}>
            <Card icon={IconPill} title={reminder.medicine} description={`${reminder.dose} · ${reminder.time}`}>
              <Switch
                label={`Recordatorio de ${reminder.medicine} a las ${reminder.time}`}
                hint={reminder.frequency}
                checked={reminder.active}
                onChange={(event) => toggle(reminder.id, event.target.checked)}
              />
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}
