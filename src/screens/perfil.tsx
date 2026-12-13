import { useState } from 'react'
import type { FormEvent } from 'react'
import { IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { Button, Card, Input, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Editar perfil'

// Comprobación sencilla: algo antes de la @, algo después y un punto en el dominio.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function emailError(email: string) {
  if (!email.trim()) return 'Escribe tu correo, por ejemplo nombre@correo.com'
  if (!emailPattern.test(email.trim())) return 'Escribe un correo válido, por ejemplo nombre@correo.com'
  return undefined
}

function nameError(name: string) {
  return name.trim() ? undefined : 'Escribe tu nombre para guardar el perfil'
}

export default function Perfil() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  // Los errores solo se enseñan después de intentar guardar o de salir del campo.
  const [touched, setTouched] = useState({ name: false, email: false })
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const nameMessage = touched.name ? nameError(name) : undefined
  const emailMessage = touched.email ? emailError(email) : undefined

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(false)
    setTouched({ name: true, email: true })
    if (nameError(name) || emailError(email)) return

    // Guardado simulado: esta pantalla todavía no está conectada a un servidor.
    setIsSaving(true)
    window.setTimeout(() => {
      setIsSaving(false)
      setSaved(true)
    }, 600)
  }

  return (
    <main className="mx-auto flex max-w-width-narrow flex-col gap-space-lg p-space-lg">
      <h1 className="text-heading text-text-neutral">Editar perfil</h1>

      {saved && (
        <Toast variant="success" title="Perfil guardado" onClose={() => setSaved(false)}>
          Hemos actualizado tu nombre y tu correo.
        </Toast>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <Card
          headingLevel={2}
          iconStart={IconUser}
          title="Tus datos"
          description="Los usamos para identificarte y avisarte de tus citas."
          footer={
            <Button type="submit" iconStart={IconDeviceFloppy} isLoading={isSaving}>
              Guardar perfil
            </Button>
          }
        >
          <div className="flex flex-col gap-space-md">
            <Input
              label="Nombre"
              required
              autoComplete="name"
              value={name}
              errorMessage={nameMessage}
              onChange={(event) => setName(event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, name: true }))}
            />
            <Input
              label="Correo"
              type="email"
              required
              autoComplete="email"
              iconStart={IconMail}
              placeholder="nombre@correo.com"
              value={email}
              errorMessage={emailMessage}
              onChange={(event) => setEmail(event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, email: true }))}
            />
          </div>
        </Card>
      </form>
    </main>
  )
}
