import { Button } from '../../atoms/Button/Button'
import { Logo } from '../../atoms/Logo/Logo'
import { NavItem } from '../../molecules/NavItem/NavItem'

type MenuProps = {
  onLogout: () => void
  onNavigateFeed?: () => void
}

export function Menu({ onLogout, onNavigateFeed }: MenuProps) {
  return (
    <nav className="flex w-full flex-col items-center gap-6 rounded-lg bg-cinza-escuro px-4 py-4 lg:h-full lg:w-44 lg:justify-between lg:gap-20 lg:py-10">
      <div className="flex w-full flex-col items-center gap-6 lg:gap-20">
        <Logo />
        <Button
          onClick={() => {}}
          className="w-auto rounded-lg border border-verde-destaque px-4 py-3 text-xl text-verde-destaque lg:w-full"
        >
          Publicar
        </Button>
      </div>
      <div className="flex w-full flex-wrap items-center justify-center gap-2 lg:flex-col lg:gap-10">
        <NavItem icon="feed" label="Feed" active onClick={onNavigateFeed} />
        <NavItem icon="account_circle" label="Perfil" onClick={() => {}} />
        <NavItem icon="info" label="Sobre nós" onClick={() => {}} />
        <NavItem icon="logout" label="Sair" onClick={onLogout} />
      </div>
    </nav>
  )
}
