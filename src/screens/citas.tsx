import { useState } from 'react'
import { IconCalendarEvent, IconCalendarOff, IconMapPin, IconX } from '@tabler/icons-react'
import { Badge, Button, Card } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Citas'

type Appointment = {
  id: number
  title: string
  doctor: string
  date: string
  place: string
  cancelled: boolean
}

const initialAppointments: Appointment[] = [
  { id: 1, title: 'Revisión de la vista', doctor: 'Dra. Marta Ríos', date: 'Martes 16 de diciembre, 10:30', place: 'Centro de salud Sol', cancelled: false },
  { id: 2, title: 'Análisis de sangre', doctor: 'Enfermería', date: 'Jueves 18 de diciembre, 08:15', place: 'Hospital Norte', cancelled: false },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  // Cancelar una cita no se deshace: primero se pide confirmación.
  const [confirmingId, setConfirmingId] = useState<number | null>(null)

  function cancel(id: number) {
    setAppointments((current) => current.map((item) => (item.id === id ? { ...item, cancelled: true } : item)))
    setConfirmingId(null)
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold text-gray-900">Mis citas</h1>
        <p className="text-sm text-gray-600">Tus próximas citas médicas. Si no puedes ir, cancélala para liberar el hueco.</p>
      </header>

      <ul className="flex flex-col gap-4">
        {appointments.map((item) => {
          const confirming = confirmingId === item.id
          return (
            <li key={item.id}>
              <Card
                icon={item.cancelled ? IconCalendarOff : IconCalendarEvent}
                title={item.title}
                description={`${item.doctor} · ${item.date}`}
                footer={
                  item.cancelled ? undefined : confirming ? (
                    <>
                      <p className="w-full text-sm text-gray-900" role="alert">
                        ¿Seguro que quieres cancelar «{item.title}»? No se puede deshacer.
                      </p>
                      <Button variant="danger" icon={IconX} onClick={() => cancel(item.id)}>
                        Sí, cancelar cita
                      </Button>
                      <Button variant="secondary" onClick={() => setConfirmingId(null)}>
                        Mantener cita
                      </Button>
                    </>
                  ) : (
                    <Button variant="danger" icon={IconX} onClick={() => setConfirmingId(item.id)}>
                      Cancelar cita
                    </Button>
                  )
                }
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1.5 text-sm text-gray-700">
                    <IconMapPin size={16} stroke={2} aria-hidden="true" />
                    {item.place}
                  </span>
                  {item.cancelled ? (
                    <Badge tone="danger" size="sm" icon={IconCalendarOff}>
                      Cancelada
                    </Badge>
                  ) : (
                    <Badge tone="success" size="sm" icon={IconCalendarEvent}>
                      Confirmada
                    </Badge>
                  )}
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
