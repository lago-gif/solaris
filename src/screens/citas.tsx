import { useState } from 'react'
import { IconCalendarEvent, IconCircleCheck, IconX } from '@tabler/icons-react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Citas'

type Appointment = {
  id: number
  title: string
  description: string
  status: 'scheduled' | 'cancelled'
}

const initialAppointments: Appointment[] = [
  { id: 1, title: 'Revisión de la vista', description: 'Martes 16 de diciembre, 10:30 · Clínica Mirada', status: 'scheduled' },
  { id: 2, title: 'Análisis de sangre', description: 'Jueves 18 de diciembre, 08:15 · Centro de salud', status: 'scheduled' },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  function confirmCancel() {
    if (!toCancel) return
    setAppointments((current) =>
      current.map((appointment) => (appointment.id === toCancel.id ? { ...appointment, status: 'cancelled' } : appointment)),
    )
    setNotice(`Has cancelado la cita «${toCancel.title}».`)
    setToCancel(null)
  }

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-space-lg p-space-lg">
      <h1>Mis citas</h1>

      {notice && (
        <Toast variant="success" onClose={() => setNotice(null)}>
          {notice}
        </Toast>
      )}

      <ul className="flex flex-col gap-space-md">
        {appointments.map((appointment) => {
          const cancelled = appointment.status === 'cancelled'
          return (
            <li key={appointment.id}>
              <Card
                iconStart={IconCalendarEvent}
                title={appointment.title}
                headingLevel={2}
                description={appointment.description}
                footer={
                  cancelled ? (
                    <Badge variant="neutral" iconStart={IconX}>
                      Cancelada
                    </Badge>
                  ) : (
                    <>
                      <Badge variant="success" iconStart={IconCircleCheck}>
                        Confirmada
                      </Badge>
                      <Button variant="danger" size="sm" onClick={() => setToCancel(appointment)}>
                        Cancelar cita
                      </Button>
                    </>
                  )
                }
              />
            </li>
          )
        })}
      </ul>

      <Dialog
        open={toCancel !== null}
        onClose={() => setToCancel(null)}
        title="¿Cancelar esta cita?"
        description={toCancel ? `Se cancelará «${toCancel.title}» (${toCancel.description}).` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setToCancel(null)}>
              Mantener cita
            </Button>
            <Button variant="danger" onClick={confirmCancel}>
              Cancelar cita
            </Button>
          </>
        }
      />
    </main>
  )
}
