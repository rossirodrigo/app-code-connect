import type { ReactNode } from 'react'
import { Symbol } from '../../atoms/Symbol/Symbol'

type AuthLayoutProps = {
  media: ReactNode
  children: ReactNode
}

export function AuthLayout({ media, children }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-grafite">
      <Symbol className="pointer-events-none absolute -left-10 -top-10 size-24 overflow-clip opacity-30 sm:size-32 lg:size-40" />
      <Symbol className="pointer-events-none absolute -bottom-10 -right-10 size-24 overflow-clip opacity-30 sm:size-32 lg:size-40" />

      <main className="relative flex min-h-screen w-full items-center justify-center px-4 py-8 sm:py-14">
        <div className="flex w-full max-w-[996px] flex-col items-center gap-8 rounded-2xl border border-grafite bg-cinza-escuro p-4 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:rounded-[32px] lg:px-[60px] lg:py-14">
          {media}
          <div className="flex w-full flex-col items-center lg:w-[410px]">
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}
