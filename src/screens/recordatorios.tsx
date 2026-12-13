import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { IconInfoCircle, IconPill } from '@tabler/icons-react'
import { Badge, Card, Switch, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Recordatorios'

type Reminder = {
  id: string
  /** Hora de la toma, por ejemplo «08:00». */
  time: string
  /** Momento del día, por ejemplo «Desayuno». */
  moment: string
  active: boolean
}

type Medication = {
  id: string
  name: string
  dose: string
  reminders: Reminder[]
}

// Datos de ejemplo: esta pantalla todavía no está conectada a la medicación real.
const initialMedications: Medication[] = [
  {
    id: 'ibuprofeno',
    name: 'Ibuprofeno 600 mg',
    dose: '1 comprimido cada 8 horas',
    reminders: [
      { id: 'ibuprofeno-0800', time: '08:00', moment: 'Desayuno', active: true },
      { id: 'ibuprofeno-1600', time: '16:00', moment: 'Merienda', active: true },
      { id: 'ibuprofeno-2400', time: '00:00', moment: 'Noche', active: false },
    ],
  },
  {
    id: 'omeprazol',
    name: 'Omeprazol 20 mg',
    dose: '1 cápsula en ayunas',
    reminders: [{ id: 'omeprazol-0730', time: '07:30', moment: 'En ayunas', active: true }],
  },
  {
    id: 'vitamina-d',
    name: 'Vitamina D 1000 UI',
    dose: '1 gota al día con la comida',
    reminders: [{ id: 'vitamina-d-1400', time: '14:00', moment: 'Comida', active: false }],
  },
]

type Notice = { id: number; text: string }

export default function Recordatorios() {
  const [medications, setMedications] = useState(initialMedications)
  const [notice, setNotice] = useState<Notice | null>(null)
  const noticeCount = useRef(0)

  const total = medications.reduce((sum, medication) => sum + medication.reminders.length, 0)
  const activeCount = medications.reduce(
    (sum, medication) => sum + medication.reminders.filter((reminder) => reminder.active).length,
    0,
  )

  // El cambio se aplica al momento, sin botón de guardar: se muestra con un aviso para que la persona lo vea.
  function handleToggle(medication: Medication, reminder: Reminder, event: ChangeEvent<HTMLInputElement>) {
    const active = event.target.checked
    setMedications((current) =>
      current.map((item) =>
        item.id === medication.id
          ? { ...item, reminders: item.reminders.map((r) => (r.id === reminder.id ? { ...r, active } : r)) }
          : item,
      ),
    )
    noticeCount.current += 1
    setNotice({
      id: noticeCount.current,
      text: `Recordatorio de las ${reminder.time} de ${medication.name} ${active ? 'activado' : 'desactivado'}.`,
    })
  }

  return (
    <div className="mx-auto flex w-width-narrow max-w-full flex-col gap-space-xl px-space-lg py-space-xl text-text-neutral">
      <header className="flex flex-col gap-space-sm">
        <h1 className="text-heading">Recordatorios de medicación</h1>
        <p className="text-body text-text-neutral-subtle">
          Activa o desactiva el aviso de cada toma. El cambio se guarda al momento.
        </p>
        <div>
          <Badge variant={activeCount > 0 ? 'success' : 'neutral'} iconStart={IconInfoCircle}>
            {activeCount} de {total} recordatorios activados
          </Badge>
        </div>
      </header>

      <section aria-labelledby="recordatorios-lista" className="flex flex-col gap-space-lg">
        <h2 id="recordatorios-lista" className="text-title">
          Tus medicamentos
        </h2>
        {medications.map((medication) => (
          <Card
            key={medication.id}
            iconStart={IconPill}
            title={medication.name}
            description={medication.dose}
            headingLevel={3}
          >
            <ul className="flex flex-col gap-space-md">
              {medication.reminders.map((reminder) => (
                <li key={reminder.id}>
                  <Switch
                    label={`Recordatorio de las ${reminder.time} (${reminder.moment})`}
                    checked={reminder.active}
                    onChange={(event) => handleToggle(medication, reminder, event)}
                  />
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </section>

      {notice && (
        <Toast key={notice.id} variant="success" onClose={() => setNotice(null)}>
          {notice.text}
        </Toast>
      )}
    </div>
  )
}
