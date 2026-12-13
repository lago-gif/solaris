import { useState } from 'react'
import type { FormEvent } from 'react'
import { IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { Button, Card, Input, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Editar perfil'

// Comprobación sencilla: algo antes de la @, algo después y un punto en el dominio.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateName(value: string) {
  return value.trim() ? undefined : 'Escribe tu nombre para guardar el perfil.'
}

function validateEmail(value: string) {
  if (!value.trim()) return 'Escribe tu correo, por ejemplo nombre@correo.com'
  return emailPattern.test(value.trim()) ? undefined : 'Escribe un correo válido, por ejemplo nombre@correo.com'
}

export default function EditarPerfil() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [nameError, setNameError] = useState<string>()
  const [emailError, setEmailError] = useState<string>()
  const [saved, setSaved] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextNameError = validateName(name)
    const nextEmailError = validateEmail(email)
    setNameError(nextNameError)
    setEmailError(nextEmailError)
    // Solo se guarda (y se avisa) si todo está bien.
    setSaved(!nextNameError && !nextEmailError)
  }

  function handleCancel() {
    setName('')
    setEmail('')
    setNameError(undefined)
    setEmailError(undefined)
    setSaved(false)
  }

  return (
    <main className="mx-auto flex w-full max-w-width-narrow flex-col gap-space-lg p-space-lg text-text-neutral">
      <h1 className="text-heading">Editar perfil</h1>

      {saved && (
        <Toast variant="success" title="Perfil guardado" onClose={() => setSaved(false)}>
          Hemos actualizado tu nombre y tu correo.
        </Toast>
      )}

      <form noValidate onSubmit={handleSubmit}>
        <Card
          title="Tus datos"
          headingLevel={2}
          description="Así te identificamos en la app."
          footer={
            <>
              <Button type="submit" iconStart={IconDeviceFloppy}>
                Guardar cambios
              </Button>
              <Button variant="secondary" onClick={handleCancel}>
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
              iconStart={IconUser}
              value={name}
              errorMessage={nameError}
              onChange={(event) => {
                setName(event.target.value)
                setSaved(false)
                if (nameError) setNameError(validateName(event.target.value))
              }}
              onBlur={() => name && setNameError(validateName(name))}
            />
            <Input
              label="Correo"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              iconStart={IconMail}
              placeholder="nombre@correo.com"
              value={email}
              errorMessage={emailError}
              onChange={(event) => {
                setEmail(event.target.value)
                setSaved(false)
                if (emailError) setEmailError(validateEmail(event.target.value))
              }}
              onBlur={() => email && setEmailError(validateEmail(email))}
            />
          </div>
        </Card>
      </form>
    </main>
  )
}
