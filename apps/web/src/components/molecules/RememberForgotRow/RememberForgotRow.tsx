import { Checkbox } from '../../atoms/Checkbox/Checkbox'

type RememberForgotRowProps = {
  remember: boolean
  onRememberChange: (remember: boolean) => void
  onForgotPassword?: () => void
}

export function RememberForgotRow({
  remember,
  onRememberChange,
  onForgotPassword,
}: RememberForgotRowProps) {
  return (
    <div className="flex w-full items-start justify-between">
      <Checkbox
        label="Lembrar-me"
        checked={remember}
        onChange={(event) => onRememberChange(event.target.checked)}
      />
      <button
        type="button"
        onClick={onForgotPassword}
        className="whitespace-nowrap text-[15px] text-offwhite underline"
      >
        Esqueci a senha
      </button>
    </div>
  )
}
