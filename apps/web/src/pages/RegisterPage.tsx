import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthHero } from '../components/organisms/AuthHero/AuthHero'
import type { RegisterFormValues } from '../components/organisms/RegisterForm/RegisterForm'
import { RegisterForm } from '../components/organisms/RegisterForm/RegisterForm'
import { AuthLayout } from '../components/templates/AuthLayout/AuthLayout'
import { useAuth } from '../context/AuthContext'

export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async ({ name, email, password }: RegisterFormValues) => {
    setError(null)
    try {
      await register({ name, email, password })
      navigate('/dashboard')
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        setError('Este email já está cadastrado.')
      } else if (axios.isAxiosError(err) && err.response?.status === 400) {
        setError('Verifique os dados informados.')
      } else {
        setError('Não foi possível cadastrar. Tente novamente.')
      }
    }
  }

  return (
    <AuthLayout media={<AuthHero />}>
      <div className="flex w-full flex-col gap-10">
        <div className="flex flex-col gap-4 text-offwhite">
          <h1 className="text-2xl font-semibold lg:text-3xl">Cadastro</h1>
          <p className="text-xl">Olá! Preencha seus dados.</p>
          {error ? <p className="text-vermelho-erro">{error}</p> : null}
        </div>
        <RegisterForm onSubmit={handleSubmit} />
      </div>
    </AuthLayout>
  )
}
