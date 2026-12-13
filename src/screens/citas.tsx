import { useState } from 'react'
import { IconCalendarEvent, IconCalendarOff, IconClock, IconMapPin } from '@tabler/icons-react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Citas'

type Appointment = {
  id: number
  specialty: string
  doctor: string
  date: string
  time: string
  place: string
}

const initialAppointments: Appointment[] = [
  { id: 1, specialty: 'Oftalmología', doctor: 'Dra. Marta Ruiz', date: 'Martes 18 de marzo', time: '10:30', place: 'Centro de salud Sol, planta 2' },
  { id: 2, specialty: 'Medicina de familia', doctor: 'Dr. Luis Pérez', date: 'Jueves 27 de marzo', time: '17:00', place: 'Centro de salud Sol, consulta 4' },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  const [cancelled, setCancelled] = useState<Appointment | null>(null)

  // Cancelar una cita no tiene vuelta atrás: primero se pide confirmación.
  function confirmCancel() {
    if (!toCancel) return
    setAppointments((current) => current.filter((appointment) => appointment.id !== toCancel.id))
    setCancelled(toCancel)
    setToCancel(null)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold text-gray-900">Mis citas</h1>
        <p className="text-base text-gray-700">Tus próximas citas médicas.</p>
      </header>

      {cancelled && (
        <Toast variant="success" title="Cita cancelada" onClose={() => setCancelled(null)}>
          Has cancelado tu cita de {cancelled.specialty} del {cancelled.date.toLowerCase()}.
        </Toast>
      )}

      {appointments.length === 0 ? (
        <Card
          iconStart={IconCalendarOff}
          title="No tienes citas próximas"
          description="Cuando pidas una cita, aparecerá aquí."
        />
      ) : (
        <ul className="flex flex-col gap-4">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                iconStart={IconCalendarEvent}
                title={appointment.specialty}
                description={appointment.doctor}
                footer={
                  <Button variant="danger" size="sm" onClick={() => setToCancel(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-col gap-2">
                  <Badge variant="info" size="sm" iconStart={IconClock}>
                    Confirmada
                  </Badge>
                  <p>
                    {appointment.date} · {appointment.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <IconMapPin aria-hidden="true" className="shrink-0" />
                    {appointment.place}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={toCancel !== null}
        onClose={() => setToCancel(null)}
        title="¿Cancelar la cita?"
        description={toCancel ? `Se cancelará tu cita de ${toCancel.specialty} del ${toCancel.date.toLowerCase()} a las ${toCancel.time}. No se puede deshacer.` : undefined}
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
