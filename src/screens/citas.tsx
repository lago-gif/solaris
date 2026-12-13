import { useState } from 'react'
import { IconAlertTriangle, IconCalendarEvent, IconCalendarOff, IconMapPin, IconX } from '@tabler/icons-react'
import { Badge, Button, Card } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Citas'

type Appointment = {
  id: number
  title: string
  doctor: string
  when: string
  place: string
}

const initialAppointments: Appointment[] = [
  {
    id: 1,
    title: 'Revisión de la vista',
    doctor: 'Dra. Marta Ibáñez, Oftalmología',
    when: 'Martes 16 de diciembre, 10:30',
    place: 'Centro de salud Delicias',
  },
  {
    id: 2,
    title: 'Análisis de sangre',
    doctor: 'Enfermería',
    when: 'Jueves 8 de enero, 08:15',
    place: 'Centro de salud Delicias',
  },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [cancelled, setCancelled] = useState<number[]>([])
  const [confirming, setConfirming] = useState<number | null>(null)

  function confirmCancel(id: number) {
    setCancelled((current) => [...current, id])
    setConfirming(null)
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold text-gray-900">Citas</h1>
        <p className="text-base text-gray-600">Tus próximas citas médicas.</p>
      </header>

      {appointments.length === 0 && (
        <Card icon={IconCalendarOff} title="No tienes citas próximas" description="Cuando pidas una cita aparecerá aquí." />
      )}

      <ul className="flex flex-col gap-4">
        {appointments.map((appointment) => {
          const isCancelled = cancelled.includes(appointment.id)
          const isConfirming = confirming === appointment.id
          return (
            <li key={appointment.id}>
              <Card
                icon={IconCalendarEvent}
                title={appointment.title}
                description={appointment.doctor}
                footer={
                  isCancelled ? (
                    <Button variant="secondary" size="sm" onClick={() => setAppointments((c) => c.filter((a) => a.id !== appointment.id))}>
                      Quitar de la lista
                    </Button>
                  ) : isConfirming ? (
                    <>
                      <Button variant="danger" size="sm" icon={IconX} onClick={() => confirmCancel(appointment.id)}>
                        Sí, cancelar la cita
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => setConfirming(null)}>
                        No, mantener la cita
                      </Button>
                    </>
                  ) : (
                    <Button variant="danger" size="sm" icon={IconX} onClick={() => setConfirming(appointment.id)}>
                      Cancelar cita
                    </Button>
                  )
                }
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span>{appointment.when}</span>
                    {isCancelled ? (
                      <Badge tone="danger" size="sm" icon={IconCalendarOff}>
                        Cancelada
                      </Badge>
                    ) : (
                      <Badge tone="success" size="sm" icon={IconCalendarEvent}>
                        Confirmada
                      </Badge>
                    )}
                  </div>
                  <p className="flex items-center gap-1.5 text-sm text-gray-600">
                    <IconMapPin size={18} stroke={1.75} aria-hidden="true" />
                    {appointment.place}
                  </p>
                  {isConfirming && (
                    <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
                      <IconAlertTriangle size={18} stroke={2} aria-hidden="true" className="mt-0.5 shrink-0" />
                      ¿Seguro que quieres cancelar esta cita? Tendrás que pedir otra si la necesitas.
                    </p>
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
