import { useState } from 'react'
import type { FormEvent } from 'react'
import { IconCheck, IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { Badge, Button, Card, Input } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Editar perfil'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateName(value: string) {
  return value.trim() ? undefined : 'Escribe tu nombre.'
}

function validateEmail(value: string) {
  if (!value.trim()) return 'Escribe tu email.'
  return emailPattern.test(value.trim()) ? undefined : 'El email no es válido. Revisa que tenga el formato nombre@dominio.com.'
}

export default function Perfil() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [saved, setSaved] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = { name: validateName(name), email: validateEmail(email) }
    setErrors(next)
    if (next.name || next.email) {
      setSaved(false)
      const firstInvalid = next.name ? 'perfil-nombre' : 'perfil-email'
      document.getElementById(firstInvalid)?.focus()
      return
    }
    setSaved(true)
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-semibold text-gray-900">Editar perfil</h1>

      <Card title="Tus datos" description="Los usamos para identificarte y enviarte avisos de tus citas.">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <Input
            id="perfil-nombre"
            label="Nombre"
            icon={IconUser}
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
            id="perfil-email"
            label="Email"
            icon={IconMail}
            type="email"
            required
            autoComplete="email"
            hint="Por ejemplo: nombre@correo.com"
            value={email}
            error={errors.email}
            onChange={(event) => {
              setEmail(event.target.value)
              setSaved(false)
            }}
          />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button type="submit" icon={IconDeviceFloppy}>
              Guardar cambios
            </Button>
            <div role="status" aria-live="polite">
              {saved && (
                <Badge tone="success" icon={IconCheck}>
                  Cambios guardados
                </Badge>
              )}
            </div>
          </div>
        </form>
      </Card>
    </div>
  )
}
