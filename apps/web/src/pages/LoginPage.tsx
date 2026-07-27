import { AuthHero } from '../components/organisms/AuthHero/AuthHero'
import { LoginForm } from '../components/organisms/LoginForm/LoginForm'
import { AuthLayout } from '../components/templates/AuthLayout/AuthLayout'

export function LoginPage() {
  return (
    <AuthLayout media={<AuthHero />}>
      <div className="flex w-full flex-col gap-10">
        <div className="flex flex-col gap-6 text-offwhite">
          <h1 className="text-2xl font-semibold lg:text-3xl">Login</h1>
          <p className="text-xl">Boas-vindas! Faça seu login.</p>
        </div>
        <LoginForm />
      </div>
    </AuthLayout>
  )
}
