import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { IconPill } from '@tabler/icons-react'
import { Card, Switch, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Recordatorios'

type Reminder = { id: string; time: string; enabled: boolean }

type Medication = {
  id: string
  name: string
  dosage: string
  reminders: Reminder[]
}

// Datos de ejemplo: esta pantalla todavía no está conectada a los datos reales.
const initialMedications: Medication[] = [
  {
    id: 'ibuprofeno',
    name: 'Ibuprofeno 600 mg',
    dosage: '1 comprimido cada 8 horas',
    reminders: [
      { id: 'ibuprofeno-08', time: '08:00', enabled: true },
      { id: 'ibuprofeno-16', time: '16:00', enabled: true },
      { id: 'ibuprofeno-24', time: '00:00', enabled: false },
    ],
  },
  {
    id: 'omeprazol',
    name: 'Omeprazol 20 mg',
    dosage: '1 cápsula en ayunas',
    reminders: [{ id: 'omeprazol-07', time: '07:30', enabled: true }],
  },
  {
    id: 'vitamina-d',
    name: 'Vitamina D 1000 UI',
    dosage: '1 comprimido con la comida',
    reminders: [{ id: 'vitamina-d-14', time: '14:00', enabled: false }],
  },
]

type Notice = { id: number; text: string }

export default function Recordatorios() {
  const [medications, setMedications] = useState(initialMedications)
  const [notice, setNotice] = useState<Notice | null>(null)

  // El cambio se aplica al momento y se avisa con un Toast, para que quede a la vista qué se ha guardado.
  function handleToggle(medication: Medication, reminder: Reminder, event: ChangeEvent<HTMLInputElement>) {
    const enabled = event.target.checked
    setMedications((current) =>
      current.map((item) =>
        item.id === medication.id
          ? { ...item, reminders: item.reminders.map((r) => (r.id === reminder.id ? { ...r, enabled } : r)) }
          : item,
      ),
    )
    setNotice((current) => ({
      id: (current?.id ?? 0) + 1,
      text: `${enabled ? 'Recordatorio activado' : 'Recordatorio desactivado'}: ${medication.name} a las ${reminder.time}.`,
    }))
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Recordatorios de medicación</h1>
        <p className="text-body text-text-neutral-subtle">
          Activa o desactiva el aviso de cada toma. Los cambios se guardan al momento.
        </p>
      </header>

      {notice && (
        <Toast key={notice.id} variant="success" title="Cambio guardado" onClose={() => setNotice(null)}>
          {notice.text}
        </Toast>
      )}

      <section aria-labelledby="recordatorios-lista" className="flex flex-col gap-space-lg">
        <h2 id="recordatorios-lista" className="text-title text-text-neutral">
          Tus medicamentos
        </h2>
        {medications.map((medication) => (
          <Card
            key={medication.id}
            headingLevel={3}
            iconStart={IconPill}
            title={medication.name}
            description={medication.dosage}
          >
            <ul className="flex flex-col gap-space-md">
              {medication.reminders.map((reminder) => (
                <li key={reminder.id}>
                  <Switch
                    label={`${medication.name} a las ${reminder.time}`}
                    checked={reminder.enabled}
                    onChange={(event) => handleToggle(medication, reminder, event)}
                  />
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </section>
    </div>
  )
}
