import { Icon, type IconName } from '../../atoms/Icon/Icon'

type NavItemProps = {
  icon: IconName
  label: string
  active?: boolean
  onClick?: () => void
  className?: string
}

export function NavItem({ icon, label, active = false, onClick, className }: NavItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={
        className ??
        `flex flex-col items-center justify-center gap-2 px-4 py-2 text-xl ${
          active ? 'text-white' : 'text-cinza-medio'
        }`
      }
    >
      <Icon name={icon} className="size-8" />
      <span>{label}</span>
    </button>
  )
}
