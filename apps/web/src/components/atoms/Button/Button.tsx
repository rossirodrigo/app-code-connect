import type { ButtonHTMLAttributes } from 'react'
import { Icon, type IconName } from '../Icon/Icon'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: IconName
}

export function Button({
  children,
  icon,
  type = 'button',
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={
        className ??
        'flex w-full items-center justify-center gap-2 rounded-lg bg-verde-destaque px-4 py-3 text-lg font-semibold text-verde-petroleo'
      }
      {...rest}
    >
      <span>{children}</span>
      {icon ? <Icon name={icon} className="size-6" /> : null}
    </button>
  )
}
