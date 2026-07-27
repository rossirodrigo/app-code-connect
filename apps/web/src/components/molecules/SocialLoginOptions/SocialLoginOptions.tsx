import { Divider } from '../../atoms/Divider/Divider'
import { SocialButton } from '../../atoms/SocialButton/SocialButton'

type SocialLoginOptionsProps = {
  onGithubClick?: () => void
  onGmailClick?: () => void
}

export function SocialLoginOptions({
  onGithubClick,
  onGmailClick,
}: SocialLoginOptionsProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-2">
      <Divider>ou entre com outras contas</Divider>
      <div className="flex items-center justify-center gap-6">
        <SocialButton label="Github" icon="/images/github.svg" onClick={onGithubClick} />
        <SocialButton label="Gmail" icon="/images/google.svg" onClick={onGmailClick} />
      </div>
    </div>
  )
}
