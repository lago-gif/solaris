import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { Button, Input, Toast } from '@/components'

/** Nombre que aparece en el menú. */
export const title = 'Editar perfil'

// Comprobación sencilla: algo antes de la @, algo después y un punto con dominio.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateName(value: string) {
  return value.trim() ? undefined : 'Escribe tu nombre para poder guardar el perfil.'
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

  function handleName(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value)
    setSaved(false)
    if (nameError) setNameError(validateName(event.target.value))
  }

  function handleEmail(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value)
    setSaved(false)
    if (emailError) setEmailError(validateEmail(event.target.value))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextNameError = validateName(name)
    const nextEmailError = validateEmail(email)
    setNameError(nextNameError)
    setEmailError(nextEmailError)
    // Solo se guarda (y se confirma) si todo está bien.
    setSaved(!nextNameError && !nextEmailError)
  }

  return (
    <div className="mx-auto flex w-width-narrow max-w-full flex-col gap-space-xl p-space-lg text-text-neutral">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading">Editar perfil</h1>
        <p className="text-body text-text-neutral-subtle">Cambia tu nombre y el correo con el que te avisamos.</p>
      </header>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          label="Nombre"
          iconStart={IconUser}
          autoComplete="name"
          required
          value={name}
          onChange={handleName}
          errorMessage={nameError}
        />
        <Input
          label="Correo"
          type="email"
          iconStart={IconMail}
          autoComplete="email"
          placeholder="nombre@correo.com"
          required
          value={email}
          onChange={handleEmail}
          errorMessage={emailError}
        />
        <Button type="submit" iconStart={IconDeviceFloppy}>
          Guardar perfil
        </Button>
      </form>

      {saved && (
        <Toast variant="success" title="Perfil guardado" onClose={() => setSaved(false)}>
          Hemos actualizado tu nombre y tu correo.
        </Toast>
      )}
    </div>
  )
}
