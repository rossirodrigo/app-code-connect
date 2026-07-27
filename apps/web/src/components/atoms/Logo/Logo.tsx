type LogoProps = {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <img
      src="/images/logo.png"
      alt="CodeConnect"
      className={className ?? 'h-10 w-auto'}
    />
  )
}
