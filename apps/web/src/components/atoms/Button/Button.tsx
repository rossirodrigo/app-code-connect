import type { ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: string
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
      {icon ? <span className="material-icons text-[24px]">{icon}</span> : null}
    </button>
  )
}
