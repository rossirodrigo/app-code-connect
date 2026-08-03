import { Logo } from '../../atoms/Logo/Logo'

export function AuthHero() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl lg:h-[628px] lg:w-[407px]">
      <img
        src="/images/authhero.webp"
        alt=""
        width={407}
        height={628}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      <Logo className="absolute bottom-6 left-1/2 h-10 w-auto -translate-x-1/2" />
    </div>
  )
}
