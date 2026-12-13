import { useState } from 'react'
import { IconBan, IconCalendarEvent, IconCircleCheck, IconMapPin } from '@tabler/icons-react'
import { Badge, Button, Card } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Citas'

type Appointment = {
  id: number
  specialty: string
  doctor: string
  date: string
  place: string
  status: 'confirmed' | 'cancelled'
}

const initialAppointments: Appointment[] = [
  { id: 1, specialty: 'Oftalmología', doctor: 'Dra. Marta Ríos', date: 'martes 16 de diciembre, 10:30', place: 'Centro de salud Solaris Norte', status: 'confirmed' },
  { id: 2, specialty: 'Odontología', doctor: 'Dr. Luis Pardo', date: 'jueves 8 de enero, 17:00', place: 'Clínica dental Sol', status: 'confirmed' },
  { id: 3, specialty: 'Medicina general', doctor: 'Dra. Inés Calvo', date: 'lunes 19 de enero, 09:15', place: 'Centro de salud Solaris Norte', status: 'confirmed' },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  // Cita que se está a punto de cancelar: la acción siempre se confirma antes.
  const [confirmingId, setConfirmingId] = useState<number | null>(null)

  function cancel(id: number) {
    setAppointments((current) => current.map((item) => (item.id === id ? { ...item, status: 'cancelled' } : item)))
    setConfirmingId(null)
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header>
        <h1 className="text-2xl font-semibold text-gray-900">Mis citas</h1>
        <p className="text-base text-gray-600">Revisa tus próximas citas médicas y cancela las que ya no necesites.</p>
      </header>

      <ul className="flex flex-col gap-4" aria-label="Próximas citas">
        {appointments.map((item) => {
          const cancelled = item.status === 'cancelled'
          const confirming = confirmingId === item.id
          return (
            <li key={item.id}>
              <Card
                icon={IconCalendarEvent}
                title={item.specialty}
                description={item.doctor}
                footer={
                  cancelled ? null : confirming ? (
                    <div role="alert" className="flex w-full flex-col gap-3">
                      <p className="text-base text-gray-900">
                        ¿Seguro que quieres cancelar tu cita de {item.specialty} del {item.date}? Esta acción no se puede deshacer.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Button variant="danger" icon={IconBan} onClick={() => cancel(item.id)}>
                          Sí, cancelar cita
                        </Button>
                        <Button variant="secondary" onClick={() => setConfirmingId(null)}>
                          Mantener cita
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="danger"
                      icon={IconBan}
                      aria-label={`Cancelar cita de ${item.specialty}`}
                      onClick={() => setConfirmingId(item.id)}
                    >
                      Cancelar cita
                    </Button>
                  )
                }
              >
                <div className="flex flex-col gap-2">
                  <p>{item.date}</p>
                  <p className="flex items-center gap-1.5 text-sm text-gray-600">
                    <IconMapPin size={16} stroke={2} aria-hidden="true" />
                    {item.place}
                  </p>
                  {cancelled ? (
                    <Badge tone="danger" icon={IconBan} className="self-start">
                      Cancelada
                    </Badge>
                  ) : (
                    <Badge tone="success" icon={IconCircleCheck} className="self-start">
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
