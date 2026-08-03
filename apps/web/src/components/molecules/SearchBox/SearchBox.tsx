import type { InputHTMLAttributes } from 'react'
import { Icon } from '../../atoms/Icon/Icon'

type SearchBoxProps = InputHTMLAttributes<HTMLInputElement>

export function SearchBox({ className, placeholder, ...rest }: SearchBoxProps) {
  return (
    <div
      className={
        className ?? 'flex w-full items-center gap-4 rounded bg-cinza-escuro px-4 py-2'
      }
    >
      <Icon name="search" className="size-8 shrink-0 text-cinza-claro" />
      <input
        type="search"
        placeholder={placeholder ?? 'Digite o que você procura'}
        className="w-full min-w-0 bg-transparent text-xl text-cinza-claro outline-none placeholder:text-cinza-claro"
        {...rest}
      />
    </div>
  )
}
