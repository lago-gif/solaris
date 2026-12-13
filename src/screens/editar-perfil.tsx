import { useState } from 'react'
import type { FormEvent } from 'react'
import { IconCheck, IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { Badge, Button, Card, Input } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Editar perfil'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateName(value: string) {
  return value.trim() ? undefined : 'Escribe tu nombre.'
}

function validateEmail(value: string) {
  if (!value.trim()) return 'Escribe tu correo electrónico.'
  return emailPattern.test(value.trim()) ? undefined : 'El correo no es válido. Revisa que tenga el formato nombre@dominio.es.'
}

export default function EditarPerfil() {
  const [name, setName] = useState('Marta Ruiz')
  const [email, setEmail] = useState('marta.ruiz@correo.es')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [saved, setSaved] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = { name: validateName(name), email: validateEmail(email) }
    setErrors(next)
    setSaved(!next.name && !next.email)
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-gray-900">Editar perfil</h1>
        <p className="text-base text-gray-600">Estos datos se usan para identificarte y enviarte avisos de tus citas.</p>
      </header>

      <form onSubmit={handleSubmit} noValidate>
        <Card
          title="Tus datos"
          description="Los cambios no se guardan hasta que pulses «Guardar cambios»."
          icon={IconUser}
          footer={
            <Button type="submit" icon={IconDeviceFloppy}>
              Guardar cambios
            </Button>
          }
        >
          <div className="flex flex-col gap-4">
            <Input
              label="Nombre"
              required
              icon={IconUser}
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                setSaved(false)
              }}
              error={errors.name}
              autoComplete="name"
            />
            <Input
              label="Correo electrónico"
              type="email"
              required
              icon={IconMail}
              hint="Por ejemplo: nombre@correo.es"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setSaved(false)
              }}
              error={errors.email}
              autoComplete="email"
            />
          </div>
        </Card>
      </form>

      <div role="status" aria-live="polite">
        {saved && (
          <Badge tone="success" icon={IconCheck}>
            Cambios guardados
          </Badge>
        )}
      </div>
    </div>
  )
}
