type LogoProps = {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <img
      src="/images/logo.png"
      alt="CodeConnect"
      width={128}
      height={40}
      className={className ?? 'h-10 w-auto'}
    />
  )
}
