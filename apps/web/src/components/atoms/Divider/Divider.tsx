import type { ReactNode } from 'react'

type DividerProps = {
  children?: ReactNode
}

export function Divider({ children }: DividerProps) {
  if (!children) {
    return <hr className="w-full border-t border-cinza-medio" />
  }

  return (
    <div className="flex w-full items-center gap-4">
      <hr className="h-0 flex-1 border-t border-cinza-medio" />
      <span className="whitespace-nowrap text-[15px] text-offwhite">
        {children}
      </span>
      <hr className="h-0 flex-1 border-t border-cinza-medio" />
    </div>
  )
}
