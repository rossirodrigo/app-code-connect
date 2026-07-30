import { useNavigate } from 'react-router-dom'
import { Button } from '../components/atoms/Button/Button'
import { useAuth } from '../context/AuthContext'

export function DashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-grafite px-4 text-offwhite">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-semibold lg:text-3xl">
          Bem-vindo, {user?.name}
        </h1>
        <p className="text-cinza-medio">{user?.email}</p>
      </div>
      <Button onClick={handleLogout} className="w-auto rounded-lg bg-verde-destaque px-4 py-3 text-lg font-semibold text-verde-petroleo">
        Sair
      </Button>
    </div>
  )
}
