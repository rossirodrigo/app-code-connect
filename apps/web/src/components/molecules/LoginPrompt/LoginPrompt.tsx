import { TextLink } from '../../atoms/TextLink/TextLink'

export function LoginPrompt() {
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <p className="w-full text-center text-[15px] text-offwhite">Já tem conta?</p>
      <TextLink
        to="/login"
        icon="login"
        className="flex items-center gap-3 text-[18px] text-verde-destaque"
      >
        Faça seu login!
      </TextLink>
    </div>
  )
}
