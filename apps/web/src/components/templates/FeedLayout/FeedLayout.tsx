import type { ReactNode } from 'react'

type FeedLayoutProps = {
  menu: ReactNode
  children: ReactNode
}

export function FeedLayout({ menu, children }: FeedLayoutProps) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-grafite">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 lg:flex-row lg:items-start lg:gap-10 lg:py-14">
        <div className="lg:sticky lg:top-14">{menu}</div>
        <main className="flex w-full flex-col gap-14">{children}</main>
      </div>
    </div>
  )
}
