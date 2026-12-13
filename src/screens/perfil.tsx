import { useState } from 'react'
import type { FormEvent } from 'react'
import { IconCheck, IconMail, IconUser } from '@tabler/icons-react'
import { Badge, Button, Card, Input } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Perfil'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateName(name: string) {
  return name.trim() ? undefined : 'Escribe tu nombre.'
}

function validateEmail(email: string) {
  if (!email.trim()) return 'Escribe tu email.'
  return emailPattern.test(email.trim()) ? undefined : 'El email no es válido. Revisa que tenga la forma nombre@dominio.com.'
}

export default function Perfil() {
  const [name, setName] = useState('Ana García')
  const [email, setEmail] = useState('ana.garcia@ejemplo.com')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [saved, setSaved] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = { name: validateName(name), email: validateEmail(email) }
    setErrors(next)
    setSaved(!next.name && !next.email)
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold text-gray-900">Editar perfil</h1>

      <form onSubmit={handleSubmit} noValidate>
        <Card
          icon={IconUser}
          title="Tus datos"
          description="Los usamos para identificarte y enviarte avisos de tus citas."
          footer={
            <>
              <Button type="submit" icon={IconCheck}>
                Guardar cambios
              </Button>
              {saved && (
                <Badge tone="success" icon={IconCheck}>
                  Cambios guardados
                </Badge>
              )}
            </>
          }
        >
          <div className="flex flex-col gap-4">
            <Input
              label="Nombre"
              required
              autoComplete="name"
              value={name}
              error={errors.name}
              onChange={(event) => {
                setName(event.target.value)
                setSaved(false)
              }}
            />
            <Input
              label="Email"
              type="email"
              required
              autoComplete="email"
              icon={IconMail}
              value={email}
              error={errors.email}
              onChange={(event) => {
                setEmail(event.target.value)
                setSaved(false)
              }}
            />
          </div>
        </Card>
      </form>

      <p role="status" className="sr-only">
        {saved ? 'Cambios guardados' : ''}
      </p>
    </div>
  )
}
