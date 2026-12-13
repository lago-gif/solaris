import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { IconMail, IconUser } from '@tabler/icons-react'
import { Button, Input, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Editar perfil'

// Comprobación sencilla: algo antes y después de la arroba, y un punto en el dominio.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateName(value: string) {
  return value.trim() ? undefined : 'Escribe tu nombre para que podamos dirigirnos a ti.'
}

function validateEmail(value: string) {
  if (!value.trim()) return 'Escribe tu correo, por ejemplo nombre@correo.com'
  if (!emailPattern.test(value.trim())) return 'Escribe un correo válido, por ejemplo nombre@correo.com'
  return undefined
}

export default function EditarPerfil() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [saved, setSaved] = useState(false)

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value)
    setSaved(false)
    // Si había un error, se quita en cuanto la persona lo corrige.
    if (errors.name) setErrors((current) => ({ ...current, name: validateName(event.target.value) }))
  }

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value)
    setSaved(false)
    if (errors.email) setErrors((current) => ({ ...current, email: validateEmail(event.target.value) }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = { name: validateName(name), email: validateEmail(email) }
    setErrors(next)
    // Guardar se confirma siempre. Esta pantalla todavía no está conectada a ningún servidor.
    setSaved(!next.name && !next.email)
  }

  return (
    <div className="mx-auto flex w-full max-w-width-narrow flex-col gap-space-lg px-space-lg py-space-2xl">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Editar perfil</h1>
        <p className="text-body text-text-neutral-subtle">Cambia tus datos personales. Solo los verás tú y tu equipo sanitario.</p>
      </header>

      {saved && (
        <Toast variant="success" title="Perfil guardado" onClose={() => setSaved(false)}>
          Tus datos se han actualizado.
        </Toast>
      )}

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          label="Nombre"
          iconStart={IconUser}
          autoComplete="name"
          required
          value={name}
          onChange={handleNameChange}
          errorMessage={errors.name}
        />
        <Input
          label="Correo"
          type="email"
          iconStart={IconMail}
          autoComplete="email"
          placeholder="nombre@correo.com"
          hint="Lo usamos para avisarte de tus citas y revisiones."
          required
          value={email}
          onChange={handleEmailChange}
          errorMessage={errors.email}
        />
        <div>
          <Button type="submit">Guardar cambios</Button>
        </div>
      </form>
    </div>
  )
}
