import { useState } from 'react'
import type { FormEvent } from 'react'
import { IconCircleCheck, IconMail, IconUser } from '@tabler/icons-react'
import { Button, Card, Input } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Editar perfil'

// Comprobación sencilla: algo antes de la @, algo después y un punto en el dominio.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateName(value: string) {
  return value.trim() ? undefined : 'Escribe tu nombre para que podamos dirigirnos a ti.'
}

function validateEmail(value: string) {
  if (!value.trim()) return 'Escribe tu correo electrónico, por ejemplo nombre@correo.com.'
  if (!emailPattern.test(value.trim())) return 'Escribe un correo válido, por ejemplo nombre@correo.com.'
  return undefined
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
      // El foco va al primer campo con error para que se vea (y se lea) qué arreglar.
      document.getElementById(next.name ? 'perfil-nombre' : 'perfil-email')?.focus()
      return
    }
    setSaved(true)
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-semibold text-gray-900">Editar perfil</h1>

      <p className="text-base text-gray-600">
        Usamos estos datos para dirigirnos a ti y avisarte de tus citas y revisiones.
      </p>

      <Card>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <Input
            label="Nombre"
            icon={IconUser}
            required
            autoComplete="name"
            value={name}
            error={errors.name}
            onChange={(event) => {
              setName(event.target.value)
              setSaved(false)
              if (errors.name) setErrors((current) => ({ ...current, name: undefined }))
            }}
            onBlur={() => setErrors((current) => ({ ...current, name: name ? validateName(name) : undefined }))}
            id="perfil-nombre"
          />
          <Input
            label="Correo electrónico"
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
              if (errors.email) setErrors((current) => ({ ...current, email: undefined }))
            }}
            onBlur={() => setErrors((current) => ({ ...current, email: email ? validateEmail(email) : undefined }))}
            id="perfil-email"
          />

          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit">Guardar cambios</Button>
            {saved && (
              <p role="status" className="flex items-center gap-1.5 text-sm font-medium text-green-800">
                <IconCircleCheck size={18} stroke={2} aria-hidden="true" />
                Cambios guardados
              </p>
            )}
          </div>
        </form>
      </Card>
    </div>
  )
}
