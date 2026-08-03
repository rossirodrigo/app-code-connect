import { useState, type FormEvent } from 'react'
import { Button } from '../../atoms/Button/Button'
import { Checkbox } from '../../atoms/Checkbox/Checkbox'
import { TextField } from '../../atoms/TextField/TextField'
import { LoginPrompt } from '../../molecules/LoginPrompt/LoginPrompt'
import { SocialLoginOptions } from '../../molecules/SocialLoginOptions/SocialLoginOptions'

export type RegisterFormValues = {
  name: string
  email: string
  password: string
  remember: boolean
}

type RegisterFormProps = {
  onSubmit?: (values: RegisterFormValues) => void
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.({ name, email, password, remember })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col items-center gap-8"
    >
      <div className="flex w-full flex-col items-start gap-4">
        <TextField
          label="Nome"
          placeholder="Nome completo"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <TextField
          label="E-mail"
          placeholder="Digite o e-mail do seu usuário"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <div className="flex w-full flex-col items-start gap-2">
          <TextField
            label="Senha"
            placeholder="Digite a sua senha"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Checkbox
            label="Lembrar-me"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
        </div>
      </div>

      <Button type="submit" icon="arrow_forward">
        Cadastrar
      </Button>

      <SocialLoginOptions />
      <LoginPrompt />
    </form>
  )
}
