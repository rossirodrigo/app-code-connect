import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthHero } from '../components/organisms/AuthHero/AuthHero'
import type { LoginFormValues } from '../components/organisms/LoginForm/LoginForm'
import { LoginForm } from '../components/organisms/LoginForm/LoginForm'
import { AuthLayout } from '../components/templates/AuthLayout/AuthLayout'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async ({ identifier, password }: LoginFormValues) => {
    setError(null)
    try {
      await login({ email: identifier, password })
      navigate('/dashboard')
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setError('Email ou senha inválidos.')
      } else {
        setError('Não foi possível fazer login. Tente novamente.')
      }
    }
  }

  return (
    <AuthLayout media={<AuthHero />}>
      <div className="flex w-full flex-col gap-10">
        <div className="flex flex-col gap-4 text-offwhite">
          <h1 className="text-2xl font-semibold lg:text-3xl">Login</h1>
          <p className="text-xl">Boas-vindas! Faça seu login.</p>
          {error ? <p className="text-vermelho-erro">{error}</p> : null}
        </div>
        <LoginForm onSubmit={handleSubmit} />
      </div>
    </AuthLayout>
  )
}
