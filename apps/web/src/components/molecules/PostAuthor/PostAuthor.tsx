type PostAuthorProps = {
  handle: string
  avatarSrc: string
}

export function PostAuthor({ handle, avatarSrc }: PostAuthorProps) {
  return (
    <div className="flex items-center gap-2">
      <img
        src={avatarSrc}
        alt={handle}
        width={32}
        height={32}
        className="size-8 rounded-full"
      />
      <span className="text-sm font-semibold text-cinza-medio">{handle}</span>
    </div>
  )
}
