import { AuthHero } from '../components/organisms/AuthHero/AuthHero'
import { LoginForm } from '../components/organisms/LoginForm/LoginForm'
import { AuthLayout } from '../components/templates/AuthLayout/AuthLayout'

export function LoginPage() {
  return (
    <AuthLayout media={<AuthHero />}>
      <div className="flex w-full flex-col gap-10">
        <div className="flex flex-col gap-6 text-offwhite">
          <h1 className="text-[26px] font-semibold lg:text-[31px]">Login</h1>
          <p className="text-[22px]">Boas-vindas! Faça seu login.</p>
        </div>
        <LoginForm />
      </div>
    </AuthLayout>
  )
}
