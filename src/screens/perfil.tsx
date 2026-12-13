import { useState } from 'react'
import type { FormEvent } from 'react'
import { IconCheck, IconMail, IconUser } from '@tabler/icons-react'
import { Badge, Button, Card, Input } from '../components'

/** Nombre que aparece en el menú. */
export const title = 'Editar perfil'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateEmail(value: string) {
  const clean = value.trim()
  if (!clean) return 'Escribe tu email.'
  if (!emailPattern.test(clean)) return 'El email no es válido. Revisa que tenga el formato nombre@dominio.com.'
  return undefined
}

function validateName(value: string) {
  return value.trim() ? undefined : 'Escribe tu nombre.'
}

export default function Perfil() {
  const [name, setName] = useState('Ana García')
  const [email, setEmail] = useState('ana.garcia@example.com')
  const [nameError, setNameError] = useState<string>()
  const [emailError, setEmailError] = useState<string>()
  const [saved, setSaved] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const newNameError = validateName(name)
    const newEmailError = validateEmail(email)
    setNameError(newNameError)
    setEmailError(newEmailError)
    // Simulado: esta pantalla todavía no guarda en ningún servidor.
    setSaved(!newNameError && !newEmailError)
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-8">
      <h1 className="text-xl font-semibold text-gray-900">Editar perfil</h1>

      <form onSubmit={handleSubmit} noValidate>
        <Card
          icon={IconUser}
          title="Tus datos"
          description="Usamos tu email para enviarte avisos de citas y revisiones."
          footer={
            <>
              <Button type="submit" icon={IconCheck}>
                Guardar cambios
              </Button>
              {saved && (
                <div role="status">
                  <Badge tone="success" icon={IconCheck}>
                    Cambios guardados
                  </Badge>
                </div>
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
              error={nameError}
              onChange={(event) => {
                setName(event.target.value)
                setSaved(false)
              }}
            />
            <Input
              label="Email"
              type="email"
              required
              icon={IconMail}
              autoComplete="email"
              value={email}
              error={emailError}
              onChange={(event) => {
                setEmail(event.target.value)
                setSaved(false)
              }}
            />
          </div>
        </Card>
      </form>
    </div>
  )
}
