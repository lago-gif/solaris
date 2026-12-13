import { useState } from 'react'
import { IconBell, IconBellOff } from '@tabler/icons-react'
import { Badge, Card, Switch } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Recordatorios'

type Reminder = {
  id: number
  medicine: string
  dose: string
  time: string
  active: boolean
}

const initialReminders: Reminder[] = [
  { id: 1, medicine: 'Ibuprofeno 600 mg', dose: '1 comprimido con el desayuno', time: '08:00', active: true },
  { id: 2, medicine: 'Omeprazol 20 mg', dose: '1 cápsula en ayunas', time: '07:30', active: true },
  { id: 3, medicine: 'Metformina 850 mg', dose: '1 comprimido con la cena', time: '21:00', active: false },
  { id: 4, medicine: 'Vitamina D', dose: '1 gota al día', time: '13:00', active: true },
]

export default function Recordatorios() {
  const [reminders, setReminders] = useState(initialReminders)
  const activeCount = reminders.filter((reminder) => reminder.active).length

  function toggle(id: number, active: boolean) {
    setReminders((current) => current.map((reminder) => (reminder.id === id ? { ...reminder, active } : reminder)))
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-gray-900">Recordatorios de medicación</h1>
        <p className="text-base text-gray-600">
          Activa o desactiva el aviso de cada medicamento. {activeCount} de {reminders.length} activos.
        </p>
      </header>

      <ul className="flex flex-col gap-3">
        {reminders.map((reminder) => (
          <li key={reminder.id}>
            <Card>
              <Switch
                label={reminder.medicine}
                hint={`${reminder.dose} · ${reminder.time}`}
                checked={reminder.active}
                onChange={(active) => toggle(reminder.id, active)}
              />
              <div className="mt-3">
                {reminder.active ? (
                  <Badge tone="success" size="sm" icon={IconBell}>
                    Aviso activado
                  </Badge>
                ) : (
                  <Badge tone="neutral" size="sm" icon={IconBellOff}>
                    Aviso desactivado
                  </Badge>
                )}
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}
