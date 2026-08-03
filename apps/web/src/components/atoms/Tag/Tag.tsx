import type { ReactNode } from 'react'
import { Icon } from '../Icon/Icon'

type TagProps = {
  children: ReactNode
  variant?: 'filter' | 'filter-selected' | 'card'
  onRemove?: () => void
  className?: string
}

const variantClasses: Record<NonNullable<TagProps['variant']>, string> = {
  filter: 'bg-cinza-claro text-cinza-escuro',
  'filter-selected': 'bg-cinza-medio text-cinza-escuro',
  card: 'bg-cinza-escuro text-cinza-claro',
}

export function Tag({ children, variant = 'filter', onRemove, className }: TagProps) {
  return (
    <span
      className={
        className ??
        `flex items-center gap-2 rounded px-2 py-1 text-lg ${variantClasses[variant]}`
      }
    >
      <span>{children}</span>
      {onRemove ? (
        <button type="button" onClick={onRemove} aria-label={`Remover filtro ${children}`}>
          <Icon name="close" className="size-4" />
        </button>
      ) : null}
    </span>
  )
}
