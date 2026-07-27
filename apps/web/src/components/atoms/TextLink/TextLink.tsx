import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type TextLinkProps = {
  to: string
  children: ReactNode
  icon?: string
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
        `flex items-center gap-3 text-[18px] text-offwhite ${underline ? 'underline decoration-solid' : ''}`
      }
    >
      <span>{children}</span>
      {icon ? <span className="material-icons text-[24px]">{icon}</span> : null}
    </Link>
  )
}
