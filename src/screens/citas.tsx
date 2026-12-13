import { useState } from 'react'
import { IconCalendarEvent, IconCalendarOff, IconCheck, IconMapPin } from '@tabler/icons-react'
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
  { id: 1, specialty: 'Medicina general', doctor: 'Dra. Marta Ruiz', date: 'Martes 16 de diciembre, 10:30', place: 'Centro de salud Pradillo', status: 'confirmed' },
  { id: 2, specialty: 'Oftalmología', doctor: 'Dr. Luis Herrera', date: 'Jueves 8 de enero, 17:00', place: 'Clínica Visión, planta 2', status: 'confirmed' },
  { id: 3, specialty: 'Dentista', doctor: 'Dra. Ana Soler', date: 'Lunes 19 de enero, 9:15', place: 'Clínica Dental Sonrisa', status: 'confirmed' },
]

// Clases del botón de cancelar: rojo #e11d48 (rose-600 de Tailwind) con `!` para
// ganar al rojo por defecto de la variante `danger`. Las esquinas ya son del todo
// redondas (`rounded-full`), como en el resto de botones.
const cancelButtonClasses = 'bg-rose-600! hover:bg-rose-700! active:bg-rose-800! rounded-full'

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [confirmingId, setConfirmingId] = useState<number | null>(null)
  const [notice, setNotice] = useState('')

  function cancel(appointment: Appointment) {
    setAppointments((current) => current.map((item) => (item.id === appointment.id ? { ...item, status: 'cancelled' } : item)))
    setConfirmingId(null)
    setNotice(`Has cancelado tu cita de ${appointment.specialty} del ${appointment.date}.`)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold text-gray-900">Mis citas</h1>
        <p className="text-gray-600">Consulta tus próximas citas médicas y cancela las que ya no necesites.</p>
      </header>

      <p role="status" className={notice ? 'flex items-center gap-2 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800' : 'sr-only'}>
        {notice && <IconCheck size={18} stroke={2} aria-hidden="true" />}
        {notice}
      </p>

      <ul className="space-y-4">
        {appointments.map((appointment) => {
          const cancelled = appointment.status === 'cancelled'
          const confirming = confirmingId === appointment.id
          return (
            <li key={appointment.id}>
              <Card
                icon={cancelled ? IconCalendarOff : IconCalendarEvent}
                title={appointment.specialty}
                description={`${appointment.doctor} · ${appointment.date}`}
                footer={
                  cancelled ? (
                    <Badge tone="danger" icon={IconCalendarOff}>
                      Cita cancelada
                    </Badge>
                  ) : confirming ? (
                    <>
                      <p className="w-full text-sm text-gray-900">¿Seguro que quieres cancelar esta cita? Esta acción no se puede deshacer.</p>
                      <Button icon={IconCalendarOff} className={cancelButtonClasses} onClick={() => cancel(appointment)}>
                        Sí, cancelar cita
                      </Button>
                      <Button variant="secondary" onClick={() => setConfirmingId(null)}>
                        No, mantener cita
                      </Button>
                    </>
                  ) : (
                    <>
                      <Badge tone="success" icon={IconCheck}>
                        Confirmada
                      </Badge>
                      <Button
                        icon={IconCalendarOff}
                        className={`${cancelButtonClasses} ml-auto`}
                        aria-label={`Cancelar cita de ${appointment.specialty}`}
                        onClick={() => setConfirmingId(appointment.id)}
                      >
                        Cancelar cita
                      </Button>
                    </>
                  )
                }
              >
                <p className="flex items-center gap-2 text-gray-700">
                  <IconMapPin size={18} stroke={2} aria-hidden="true" />
                  {appointment.place}
                </p>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
