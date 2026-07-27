import { AuthHero } from '../components/organisms/AuthHero/AuthHero'
import { RegisterForm } from '../components/organisms/RegisterForm/RegisterForm'
import { AuthLayout } from '../components/templates/AuthLayout/AuthLayout'

export function RegisterPage() {
  return (
    <AuthLayout media={<AuthHero />}>
      <div className="flex w-full flex-col gap-10">
        <div className="flex flex-col gap-6 text-offwhite">
          <h1 className="text-[26px] font-semibold lg:text-[31px]">Cadastro</h1>
          <p className="text-[22px]">Olá! Preencha seus dados.</p>
        </div>
        <RegisterForm />
      </div>
    </AuthLayout>
  )
}
