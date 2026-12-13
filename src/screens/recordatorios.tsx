import { useRef, useState } from 'react'
import { IconPill } from '@tabler/icons-react'
import { Card, Switch, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Recordatorios'

type Reminder = {
  id: string
  hour: string
  enabled: boolean
}

type Medication = {
  id: string
  name: string
  dose: string
  reminders: Reminder[]
}

// Datos de ejemplo: esta pantalla todavía no está conectada a los datos reales de la persona.
const initialMedications: Medication[] = [
  {
    id: 'ibuprofeno',
    name: 'Ibuprofeno 600 mg',
    dose: '1 comprimido cada 8 horas, con comida',
    reminders: [
      { id: 'ibuprofeno-08', hour: '08:00', enabled: true },
      { id: 'ibuprofeno-16', hour: '16:00', enabled: true },
      { id: 'ibuprofeno-23', hour: '23:00', enabled: false },
    ],
  },
  {
    id: 'omeprazol',
    name: 'Omeprazol 20 mg',
    dose: '1 cápsula en ayunas',
    reminders: [{ id: 'omeprazol-07', hour: '07:30', enabled: true }],
  },
  {
    id: 'vitamina-d',
    name: 'Vitamina D 1000 UI',
    dose: '1 comprimido al día, con el desayuno',
    reminders: [{ id: 'vitamina-d-09', hour: '09:00', enabled: false }],
  },
]

type Notice = { id: number; enabled: boolean; text: string }

export default function Recordatorios() {
  const [medications, setMedications] = useState(initialMedications)
  const [notice, setNotice] = useState<Notice | null>(null)
  const noticeCount = useRef(0)

  function toggle(medication: Medication, reminder: Reminder, enabled: boolean) {
    setMedications((current) =>
      current.map((item) =>
        item.id === medication.id
          ? { ...item, reminders: item.reminders.map((r) => (r.id === reminder.id ? { ...r, enabled } : r)) }
          : item,
      ),
    )
    // El cambio se aplica al momento: se muestra siempre qué se ha guardado.
    noticeCount.current += 1
    setNotice({
      id: noticeCount.current,
      enabled,
      text: `${medication.name}, a las ${reminder.hour}.`,
    })
  }

  const total = medications.reduce((sum, medication) => sum + medication.reminders.length, 0)
  const active = medications.reduce((sum, medication) => sum + medication.reminders.filter((r) => r.enabled).length, 0)

  return (
    <div className="mx-auto flex max-w-width-narrow flex-col gap-space-xl px-space-lg py-space-xl">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Recordatorios de medicación</h1>
        <p className="text-body text-text-neutral-subtle">
          Elige a qué horas quieres que te avisemos de cada medicamento. Los cambios se guardan al momento.
        </p>
        <p className="text-label text-text-neutral-subtle">
          {active} de {total} recordatorios activados
        </p>
      </header>

      {notice && (
        <Toast
          key={notice.id}
          variant={notice.enabled ? 'success' : 'neutral'}
          title={notice.enabled ? 'Recordatorio activado' : 'Recordatorio desactivado'}
          onClose={() => setNotice(null)}
        >
          {notice.text}
        </Toast>
      )}

      <section aria-labelledby="medicamentos" className="flex flex-col gap-space-lg">
        <h2 id="medicamentos" className="text-title text-text-neutral">
          Tus medicamentos
        </h2>
        <ul className="flex flex-col gap-space-lg">
          {medications.map((medication) => (
            <li key={medication.id}>
              <Card iconStart={IconPill} title={medication.name} headingLevel={3} description={medication.dose}>
                <ul className="flex flex-col gap-space-md">
                  {medication.reminders.map((reminder) => (
                    <li key={reminder.id}>
                      <Switch
                        label={`Recordatorio de ${medication.name} a las ${reminder.hour}`}
                        checked={reminder.enabled}
                        onChange={(event) => toggle(medication, reminder, event.target.checked)}
                      />
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
