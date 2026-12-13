import { useState } from 'react'
import { IconPill } from '@tabler/icons-react'
import { Card, Switch, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Recordatorios'

type Reminder = {
  id: string
  /** Hora del aviso, por ejemplo "08:00". */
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
    dosage: '1 comprimido cada 8 horas, con comida',
    reminders: [
      { id: 'ibuprofeno-0800', time: '08:00', active: true },
      { id: 'ibuprofeno-1600', time: '16:00', active: true },
      { id: 'ibuprofeno-2400', time: '00:00', active: false },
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
    dosage: '1 gota al día, con la cena',
    reminders: [{ id: 'vitamina-d-2100', time: '21:00', active: false }],
  },
]

type Confirmation = { name: string; time: string; active: boolean }

export default function Recordatorios() {
  const [medications, setMedications] = useState(initialMedications)
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null)

  const total = medications.reduce((sum, medication) => sum + medication.reminders.length, 0)
  const activeCount = medications.reduce(
    (sum, medication) => sum + medication.reminders.filter((reminder) => reminder.active).length,
    0,
  )

  // El cambio se aplica al momento, sin botón de guardar (contracts/switch.json), y se confirma con un aviso.
  function toggle(medication: Medication, reminder: Reminder, active: boolean) {
    setMedications((current) =>
      current.map((item) =>
        item.id === medication.id
          ? { ...item, reminders: item.reminders.map((r) => (r.id === reminder.id ? { ...r, active } : r)) }
          : item,
      ),
    )
    setConfirmation({ name: medication.name, time: reminder.time, active })
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Recordatorios de medicación</h1>
        <p className="text-body text-text-neutral-subtle">
          Elige a qué horas quieres que te avisemos. Tienes {activeCount} de {total} recordatorios activados.
        </p>
      </header>

      {/* Aviso de confirmación: dice qué ha cambiado, con texto, y se puede cerrar. */}
      {confirmation && (
        <Toast
          variant="success"
          title={confirmation.active ? 'Recordatorio activado' : 'Recordatorio desactivado'}
          onClose={() => setConfirmation(null)}
        >
          {confirmation.active
            ? `Te avisaremos de ${confirmation.name} a las ${confirmation.time}.`
            : `Ya no te avisaremos de ${confirmation.name} a las ${confirmation.time}.`}
        </Toast>
      )}

      <section aria-label="Medicamentos" className="flex flex-col gap-space-lg">
        {medications.map((medication) => (
          <Card
            key={medication.id}
            iconStart={IconPill}
            title={medication.name}
            headingLevel={2}
            description={medication.dosage}
          >
            <ul className="flex flex-col gap-space-md">
              {medication.reminders.map((reminder) => (
                <li key={reminder.id}>
                  <Switch
                    label={`Recordatorio de ${medication.name} a las ${reminder.time}`}
                    checked={reminder.active}
                    onChange={(event) => toggle(medication, reminder, event.target.checked)}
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
