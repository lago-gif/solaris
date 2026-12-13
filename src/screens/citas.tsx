import { useState } from 'react'
import { IconCalendarEvent, IconCalendarX, IconClock, IconMapPin } from '@tabler/icons-react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Citas'

type Appointment = {
  id: number
  title: string
  doctor: string
  date: string
  place: string
}

const initialAppointments: Appointment[] = [
  { id: 1, title: 'Revisión anual', doctor: 'Dra. Marta Gil · Medicina de familia', date: 'Jueves 18 de diciembre, 10:30', place: 'Centro de salud Delicias' },
  { id: 2, title: 'Revisión de la vista', doctor: 'Dr. Pablo Ortega · Oftalmología', date: 'Martes 13 de enero, 17:00', place: 'Hospital Clínico, consulta 4' },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  const [cancelled, setCancelled] = useState<string | null>(null)

  function confirmCancel() {
    if (!toCancel) return
    setAppointments((current) => current.filter((appointment) => appointment.id !== toCancel.id))
    setCancelled(toCancel.title)
    setToCancel(null)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl p-space-lg">
      <header className="flex flex-wrap items-center justify-between gap-space-md">
        <h1 className="text-2xl font-semibold">Citas</h1>
        <Button iconStart={IconCalendarEvent}>Añadir cita</Button>
      </header>

      {cancelled && (
        <Toast variant="success" title="Cita cancelada" onClose={() => setCancelled(null)}>
          Has cancelado «{cancelled}». Puedes pedir otra cuando quieras.
        </Toast>
      )}

      <section aria-labelledby="proximas" className="flex flex-col gap-space-md">
        <h2 id="proximas" className="text-lg font-semibold">
          Próximas citas
        </h2>

        {appointments.length === 0 ? (
          <Card
            headingLevel={3}
            iconStart={IconCalendarEvent}
            title="No tienes citas próximas"
            description="Cuando pidas una cita, aparecerá aquí."
          />
        ) : (
          <ul className="flex flex-col gap-space-md">
            {appointments.map((appointment) => (
              <li key={appointment.id}>
                <Card
                  headingLevel={3}
                  iconStart={IconCalendarEvent}
                  title={appointment.title}
                  description={appointment.doctor}
                  footer={
                    <Button variant="danger" size="sm" iconStart={IconCalendarX} onClick={() => setToCancel(appointment)}>
                      Cancelar cita
                    </Button>
                  }
                >
                  <div className="flex flex-col gap-space-xs">
                    <Badge variant="success" size="sm">
                      Confirmada
                    </Badge>
                    <p className="flex items-center gap-space-sm">
                      <IconClock aria-hidden="true" className="size-icon-size-md shrink-0" />
                      {appointment.date}
                    </p>
                    <p className="flex items-center gap-space-sm">
                      <IconMapPin aria-hidden="true" className="size-icon-size-md shrink-0" />
                      {appointment.place}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Dialog
        open={toCancel !== null}
        onClose={() => setToCancel(null)}
        title="¿Cancelar esta cita?"
        description="No se puede deshacer. Tendrás que pedir una cita nueva."
        footer={
          <>
            <Button variant="secondary" onClick={() => setToCancel(null)}>
              Mantener cita
            </Button>
            <Button variant="danger" iconStart={IconCalendarX} onClick={confirmCancel}>
              Cancelar cita
            </Button>
          </>
        }
      >
        {toCancel && (
          <p>
            {toCancel.title} · {toCancel.date}
          </p>
        )}
      </Dialog>
    </main>
  )
}
