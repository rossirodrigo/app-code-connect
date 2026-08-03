import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon, type IconName } from '../Icon/Icon'

type TextLinkProps = {
  to: string
  children: ReactNode
  icon?: IconName
  className?: string
  underline?: boolean
}

export function TextLink({
  to,
  children,
  icon,
  className,
  underline = false,
}: TextLinkProps) {
  return (
    <Link
      to={to}
      className={
        className ??
        `flex items-center gap-3 text-lg text-offwhite ${underline ? 'underline decoration-solid' : ''}`
      }
    >
      <span>{children}</span>
      {icon ? <Icon name={icon} className="size-6" /> : null}
    </Link>
  )
}
