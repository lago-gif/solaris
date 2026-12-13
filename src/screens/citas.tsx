import { useState } from 'react'
import { IconCalendarEvent, IconCalendarOff, IconCheck, IconX } from '@tabler/icons-react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Citas'

type Appointment = {
  id: number
  specialty: string
  doctor: string
  date: string
  place: string
}

const initialAppointments: Appointment[] = [
  { id: 1, specialty: 'Revisión de la vista', doctor: 'Dra. Ortega', date: 'Martes 17 de diciembre, 10:30', place: 'Centro de salud Norte' },
  { id: 2, specialty: 'Análisis de sangre', doctor: 'Enfermería', date: 'Jueves 19 de diciembre, 08:15', place: 'Centro de salud Norte' },
  { id: 3, specialty: 'Consulta de medicina general', doctor: 'Dr. Salas', date: 'Lunes 6 de enero, 12:00', place: 'Centro de salud Sur' },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  // La cita que se quiere cancelar: mientras no se confirma, no se borra nada.
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  const [cancelled, setCancelled] = useState<Appointment | null>(null)

  function closeDialog() {
    setToCancel(null)
  }

  function confirmCancel() {
    if (!toCancel) return
    setAppointments((current) => current.filter((appointment) => appointment.id !== toCancel.id))
    setCancelled(toCancel)
    setToCancel(null)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl p-space-xl">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-xl font-semibold text-text-neutral">Mis citas</h1>
        <p className="text-text-neutral-subtle">Tus próximas citas médicas. Puedes cancelar la que ya no necesites.</p>
      </header>

      {cancelled && (
        <Toast variant="success" title="Cita cancelada" onClose={() => setCancelled(null)}>
          Has cancelado «{cancelled.specialty}» del {cancelled.date}.
        </Toast>
      )}

      {appointments.length === 0 ? (
        <Card
          iconStart={IconCalendarOff}
          headingLevel={2}
          title="No tienes citas próximas"
          description="Cuando pidas una cita nueva, aparecerá aquí."
        />
      ) : (
        <ul className="flex flex-col gap-space-lg">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                headingLevel={2}
                iconStart={IconCalendarEvent}
                title={appointment.specialty}
                description={`${appointment.date} · ${appointment.place}`}
                footer={
                  <Button
                    variant="danger"
                    size="sm"
                    iconStart={IconX}
                    onClick={() => setToCancel(appointment)}
                    aria-label={`Cancelar cita: ${appointment.specialty}, ${appointment.date}`}
                  >
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-wrap items-center gap-space-sm">
                  <span>{appointment.doctor}</span>
                  <Badge variant="success" size="sm" iconStart={IconCheck}>
                    Confirmada
                  </Badge>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={toCancel !== null}
        onClose={closeDialog}
        title="¿Cancelar esta cita?"
        description={toCancel ? `${toCancel.specialty}, ${toCancel.date}. No se puede deshacer.` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={closeDialog}>
              Mantener cita
            </Button>
            <Button variant="danger" iconStart={IconX} onClick={confirmCancel}>
              Cancelar cita
            </Button>
          </>
        }
      />
    </main>
  )
}
