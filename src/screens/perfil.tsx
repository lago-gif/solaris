import { useState } from 'react'
import type { FormEvent } from 'react'
import { IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { Button, Card, Input, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Editar perfil'

// Datos de ejemplo: esta pantalla todavía no está conectada a ningún servicio.
const savedProfile = { name: 'Ana García', email: 'ana.garcia@correo.com' }

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateName(value: string) {
  return value.trim() ? undefined : 'Escribe tu nombre para poder guardarlo.'
}

function validateEmail(value: string) {
  const clean = value.trim()
  if (!clean) return 'Escribe tu correo, por ejemplo nombre@correo.com.'
  if (!emailPattern.test(clean)) return 'Escribe un correo válido, por ejemplo nombre@correo.com.'
  return undefined
}

export default function Perfil() {
  const [name, setName] = useState(savedProfile.name)
  const [email, setEmail] = useState(savedProfile.email)
  const [nameError, setNameError] = useState<string>()
  const [emailError, setEmailError] = useState<string>()
  const [isSaving, setIsSaving] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextNameError = validateName(name)
    const nextEmailError = validateEmail(email)
    setNameError(nextNameError)
    setEmailError(nextEmailError)
    setIsSaved(false)
    if (nextNameError || nextEmailError) return

    // Guardado simulado: se confirma con un aviso visible.
    setIsSaving(true)
    window.setTimeout(() => {
      setIsSaving(false)
      setIsSaved(true)
    }, 600)
  }

  function handleCancel() {
    setName(savedProfile.name)
    setEmail(savedProfile.email)
    setNameError(undefined)
    setEmailError(undefined)
    setIsSaved(false)
  }

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-space-lg p-space-lg">
      <h1 className="text-heading text-text-neutral">Editar perfil</h1>

      <form onSubmit={handleSubmit} noValidate aria-label="Editar perfil">
        <Card
          headingLevel={2}
          iconStart={IconUser}
          title="Tus datos"
          description="Así te identificamos y te escribimos desde la app."
          footer={
            <>
              <Button type="submit" iconStart={IconDeviceFloppy} isLoading={isSaving}>
                Guardar cambios
              </Button>
              <Button variant="secondary" onClick={handleCancel} disabled={isSaving}>
                Cancelar
              </Button>
            </>
          }
        >
          <div className="flex flex-col gap-space-md">
            <Input
              label="Nombre"
              required
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              errorMessage={nameError}
            />
            <Input
              label="Correo electrónico"
              type="email"
              required
              autoComplete="email"
              iconStart={IconMail}
              hint="Es el correo donde recibirás los avisos de tus citas."
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              onBlur={() => setEmailError(validateEmail(email))}
              errorMessage={emailError}
            />
          </div>
        </Card>
      </form>

      {isSaved && (
        <Toast variant="success" title="Perfil guardado" onClose={() => setIsSaved(false)}>
          Hemos actualizado tu nombre y tu correo.
        </Toast>
      )}
    </main>
  )
}
