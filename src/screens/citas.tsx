import { useState } from 'react'
import { IconCalendarEvent, IconCalendarOff, IconClock, IconMapPin, IconX } from '@tabler/icons-react'
import { Badge, Button, Card } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Citas'

type Appointment = {
  id: number
  specialty: string
  professional: string
  date: string
  time: string
  place: string
  status: 'confirmed' | 'cancelled'
}

const initialAppointments: Appointment[] = [
  { id: 1, specialty: 'Oftalmología', professional: 'Dra. Marta Ruiz', date: 'Martes 16 de diciembre', time: '10:30', place: 'Centro de salud Sol, planta 2', status: 'confirmed' },
  { id: 2, specialty: 'Odontología', professional: 'Dr. Luis Prieto', date: 'Jueves 8 de enero', time: '17:00', place: 'Clínica dental Norte', status: 'confirmed' },
  { id: 3, specialty: 'Medicina general', professional: 'Dra. Elena Vidal', date: 'Lunes 2 de febrero', time: '09:15', place: 'Centro de salud Sol, planta 1', status: 'confirmed' },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [confirmingId, setConfirmingId] = useState<number | null>(null)
  const [notice, setNotice] = useState('')

  function cancel(appointment: Appointment) {
    setAppointments((current) => current.map((item) => (item.id === appointment.id ? { ...item, status: 'cancelled' } : item)))
    setConfirmingId(null)
    setNotice(`Has cancelado tu cita de ${appointment.specialty} del ${appointment.date.toLowerCase()}.`)
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header>
        <h1 className="text-2xl font-semibold text-gray-900">Mis citas</h1>
        <p className="text-base text-gray-600">Consulta tus próximas citas médicas y cancela las que ya no necesites.</p>
      </header>

      <p role="status" className="text-base text-gray-900">
        {notice}
      </p>

      <ul className="flex flex-col gap-4">
        {appointments.map((appointment) => {
          const cancelled = appointment.status === 'cancelled'
          const confirming = confirmingId === appointment.id
          return (
            <li key={appointment.id}>
              <Card
                icon={cancelled ? IconCalendarOff : IconCalendarEvent}
                title={`${appointment.specialty} · ${appointment.professional}`}
                description={`${appointment.date}, ${appointment.time}`}
                footer={
                  cancelled ? (
                    <Badge tone="danger" icon={IconX}>
                      Cita cancelada
                    </Badge>
                  ) : confirming ? (
                    <>
                      <p className="w-full text-base text-gray-900">¿Seguro que quieres cancelar esta cita? Esta acción no se puede deshacer.</p>
                      <Button variant="danger" icon={IconX} onClick={() => cancel(appointment)}>
                        Sí, cancelar cita
                      </Button>
                      <Button variant="secondary" onClick={() => setConfirmingId(null)}>
                        No, mantener cita
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="danger"
                      icon={IconX}
                      onClick={() => setConfirmingId(appointment.id)}
                      aria-label={`Cancelar cita de ${appointment.specialty}`}
                    >
                      Cancelar cita
                    </Button>
                  )
                }
              >
                <ul className="flex flex-col gap-1 text-gray-700">
                  <li className="flex items-center gap-2">
                    <IconClock size={18} stroke={2} aria-hidden="true" />
                    {appointment.time} h
                  </li>
                  <li className="flex items-center gap-2">
                    <IconMapPin size={18} stroke={2} aria-hidden="true" />
                    {appointment.place}
                  </li>
                </ul>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
