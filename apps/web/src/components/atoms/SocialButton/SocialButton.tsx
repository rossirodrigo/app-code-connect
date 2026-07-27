type SocialButtonProps = {
  label: string
  icon: string
  onClick?: () => void
}

export function SocialButton({ label, icon, onClick }: SocialButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-1"
    >
      <img src={icon} alt="" className="size-8" />
      <span className="text-[12.5px] text-offwhite">{label}</span>
    </button>
  )
}
