import { useState, type FormEvent } from 'react'
import { Button } from '../../atoms/Button/Button'
import { TextField } from '../../atoms/TextField/TextField'
import { RememberForgotRow } from '../../molecules/RememberForgotRow/RememberForgotRow'
import { SocialLoginOptions } from '../../molecules/SocialLoginOptions/SocialLoginOptions'
import { SignupPrompt } from '../../molecules/SignupPrompt/SignupPrompt'

export type LoginFormValues = {
  identifier: string
  password: string
  remember: boolean
}

type LoginFormProps = {
  onSubmit?: (values: LoginFormValues) => void
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.({ identifier, password, remember })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col items-center gap-8"
    >
      <div className="flex w-full flex-col items-start gap-4">
        <TextField
          label="Email ou usuário"
          placeholder="usuario123"
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
        />
        <div className="flex w-full flex-col items-start gap-2">
          <TextField
            label="Senha"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <RememberForgotRow remember={remember} onRememberChange={setRemember} />
        </div>
      </div>

      <Button type="submit" icon="arrow_forward">
        Login
      </Button>

      <SocialLoginOptions />
      <SignupPrompt />
    </form>
  )
}
