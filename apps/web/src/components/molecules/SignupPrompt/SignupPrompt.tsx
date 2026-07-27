import { TextLink } from '../../atoms/TextLink/TextLink'

export function SignupPrompt() {
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <p className="w-full text-center text-[15px] text-offwhite">
        Ainda não tem conta?
      </p>
      <TextLink
        to="/register"
        icon="assignment"
        className="flex items-center gap-3 text-[18px] text-verde-destaque"
      >
        Crie seu cadastro!
      </TextLink>
    </div>
  )
}
