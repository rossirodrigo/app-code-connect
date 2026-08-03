import { Tag } from '../../atoms/Tag/Tag'
import { PostActions } from '../../molecules/PostActions/PostActions'
import { PostAuthor } from '../../molecules/PostAuthor/PostAuthor'

export type FeedPost = {
  id: string
  title: string
  description: string
  tags: string[]
  author: {
    handle: string
    avatarSrc: string
  }
  imageSrc: string
  likes: number
  shares: number
  comments: number
}

type FeedCardProps = {
  post: FeedPost
}

export function FeedCard({ post }: FeedCardProps) {
  return (
    <article className="flex w-full flex-col">
      <div className="flex h-60 items-start rounded-t-lg bg-cinza-medio p-6">
        <img
          src={post.imageSrc}
          alt=""
          className="size-full rounded-lg object-cover shadow-lg"
        />
      </div>
      <div className="flex flex-col gap-4 rounded-b-lg bg-cinza-escuro p-4">
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-cinza-claro">{post.title}</h3>
          <p className="text-sm text-cinza-claro">{post.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Tag key={tag} variant="card">
              {tag}
            </Tag>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <PostActions likes={post.likes} shares={post.shares} comments={post.comments} />
          <PostAuthor handle={post.author.handle} avatarSrc={post.author.avatarSrc} />
        </div>
      </div>
    </article>
  )
}
