import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { IconPill } from '@tabler/icons-react'
import { Card, Switch, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Recordatorios de medicación'

type Reminder = {
  id: string
  /** Hora de la toma, por ejemplo "08:00". */
  time: string
  active: boolean
}

type Medication = {
  id: string
  name: string
  dosage: string
  reminders: Reminder[]
}

// Datos de ejemplo: esta pantalla todavía no está conectada a la medicación real.
const initialMedications: Medication[] = [
  {
    id: 'ibuprofeno',
    name: 'Ibuprofeno 600 mg',
    dosage: '1 comprimido cada 8 horas',
    reminders: [
      { id: 'ibuprofeno-0800', time: '08:00', active: true },
      { id: 'ibuprofeno-1600', time: '16:00', active: true },
      { id: 'ibuprofeno-0000', time: '00:00', active: false },
    ],
  },
  {
    id: 'omeprazol',
    name: 'Omeprazol 20 mg',
    dosage: '1 cápsula en ayunas',
    reminders: [{ id: 'omeprazol-0730', time: '07:30', active: true }],
  },
  {
    id: 'vitamina-d',
    name: 'Vitamina D 1000 UI',
    dosage: '1 gota con la comida',
    reminders: [{ id: 'vitamina-d-1400', time: '14:00', active: false }],
  },
]

type Notice = { text: string }

export default function Recordatorios() {
  const [medications, setMedications] = useState(initialMedications)
  const [notice, setNotice] = useState<Notice | null>(null)

  const allReminders = medications.flatMap((medication) => medication.reminders)
  const activeCount = allReminders.filter((reminder) => reminder.active).length

  // El cambio se aplica al momento y se confirma con un aviso (el interruptor no lleva botón de guardar).
  function handleChange(medication: Medication, reminder: Reminder, event: ChangeEvent<HTMLInputElement>) {
    const active = event.target.checked
    setMedications((current) =>
      current.map((item) =>
        item.id === medication.id
          ? { ...item, reminders: item.reminders.map((r) => (r.id === reminder.id ? { ...r, active } : r)) }
          : item,
      ),
    )
    setNotice({
      text: `${medication.name} a las ${reminder.time}: recordatorio ${active ? 'activado' : 'desactivado'}.`,
    })
  }

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-space-lg p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Recordatorios de medicación</h1>
        <p className="text-body text-text-neutral-subtle">
          Activa o desactiva el aviso de cada toma. El cambio se guarda al momento.
        </p>
        <p className="text-label text-text-neutral">
          {activeCount} de {allReminders.length} recordatorios activados
        </p>
      </header>

      {notice && (
        <Toast variant="success" title="Cambio guardado" onClose={() => setNotice(null)}>
          {notice.text}
        </Toast>
      )}

      <section aria-labelledby="tomas-titulo" className="flex flex-col gap-space-md">
        <h2 id="tomas-titulo" className="text-title text-text-neutral">
          Mis medicamentos
        </h2>
        <ul className="flex flex-col gap-space-md">
          {medications.map((medication) => (
            <li key={medication.id}>
              <Card iconStart={IconPill} title={medication.name} description={medication.dosage} headingLevel={3}>
                <ul className="flex flex-col gap-space-sm">
                  {medication.reminders.map((reminder) => (
                    <li key={reminder.id}>
                      <Switch
                        label={`${medication.name} a las ${reminder.time}`}
                        checked={reminder.active}
                        onChange={(event) => handleChange(medication, reminder, event)}
                      />
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
