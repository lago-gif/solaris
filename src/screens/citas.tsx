import { useState } from 'react'
import { IconCalendarEvent, IconCalendarX, IconCircleCheck } from '@tabler/icons-react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Citas'

type Appointment = {
  id: number
  title: string
  description: string
  when: string
  status: 'confirmed' | 'cancelled'
}

const initialAppointments: Appointment[] = [
  { id: 1, title: 'Revisión de la vista', description: 'Oftalmología · Dra. Ruiz', when: 'Martes 16 de diciembre, 10:30', status: 'confirmed' },
  { id: 2, title: 'Análisis de sangre', description: 'Centro de salud · Sala 2', when: 'Jueves 18 de diciembre, 08:15', status: 'confirmed' },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  function confirmCancel() {
    if (!toCancel) return
    setAppointments((current) => current.map((a) => (a.id === toCancel.id ? { ...a, status: 'cancelled' } : a)))
    setNotice(`Has cancelado «${toCancel.title}».`)
    setToCancel(null)
  }

  return (
    <div className="mx-auto flex max-w-width-narrow flex-col gap-space-lg p-space-md">
      <h1 className="text-heading text-text-neutral">Mis citas</h1>

      {notice && (
        <div role="status">
          <Toast variant="success" title="Cita cancelada" onClose={() => setNotice(null)}>
            {notice}
          </Toast>
        </div>
      )}

      <ul className="flex flex-col gap-space-md">
        {appointments.map((appointment) => {
          const isCancelled = appointment.status === 'cancelled'
          return (
            <li key={appointment.id}>
              <Card
                headingLevel={2}
                iconStart={isCancelled ? IconCalendarX : IconCalendarEvent}
                title={appointment.title}
                description={appointment.description}
                footer={
                  isCancelled ? undefined : (
                    <Button variant="danger" size="sm" iconStart={IconCalendarX} onClick={() => setToCancel(appointment)}>
                      Cancelar cita
                    </Button>
                  )
                }
              >
                <div className="flex flex-wrap items-center gap-space-sm">
                  <span className="text-text-neutral">{appointment.when}</span>
                  {isCancelled ? (
                    <Badge variant="danger" size="sm" iconStart={IconCalendarX}>
                      Cancelada
                    </Badge>
                  ) : (
                    <Badge variant="success" size="sm" iconStart={IconCircleCheck}>
                      Confirmada
                    </Badge>
                  )}
                </div>
              </Card>
            </li>
          )
        })}
      </ul>

      <Dialog
        open={toCancel !== null}
        onClose={() => setToCancel(null)}
        title="¿Cancelar esta cita?"
        description={toCancel ? `${toCancel.title} · ${toCancel.when}. Tendrás que pedir otra si la necesitas.` : undefined}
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
    </div>
  )
}
