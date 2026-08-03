import { Icon } from '../../atoms/Icon/Icon'

type PostActionsProps = {
  likes: number
  shares: number
  comments: number
}

export function PostActions({ likes, shares, comments }: PostActionsProps) {
  return (
    <div className="flex items-center gap-4 text-cinza-medio">
      <span className="flex flex-col items-center gap-1">
        <Icon name="code" className="size-6" />
        <span className="text-sm">{likes}</span>
      </span>
      <span className="flex flex-col items-center gap-1">
        <Icon name="share" className="size-6" />
        <span className="text-sm">{shares}</span>
      </span>
      <span className="flex flex-col items-center gap-1">
        <Icon name="chat" className="size-6" />
        <span className="text-sm">{comments}</span>
      </span>
    </div>
  )
}
