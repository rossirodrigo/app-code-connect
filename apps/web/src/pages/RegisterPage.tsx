import { AuthHero } from '../components/organisms/AuthHero/AuthHero'
import { RegisterForm } from '../components/organisms/RegisterForm/RegisterForm'
import { AuthLayout } from '../components/templates/AuthLayout/AuthLayout'

export function RegisterPage() {
  return (
    <AuthLayout media={<AuthHero />}>
      <div className="flex w-full flex-col gap-10">
        <div className="flex flex-col gap-6 text-offwhite">
          <h1 className="text-2xl font-semibold lg:text-3xl">Cadastro</h1>
          <p className="text-xl">Olá! Preencha seus dados.</p>
        </div>
        <RegisterForm />
      </div>
    </AuthLayout>
  )
}
