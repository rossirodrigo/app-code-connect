import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FeedCard, type FeedPost } from './FeedCard'

const post: FeedPost = {
  id: '1',
  title: 'Título do post em duas linhas',
  description: 'Lorem ipsum dolor sit amet.',
  tags: ['React', 'Acessibilidade'],
  author: { handle: '@julio', avatarSrc: '/images/feed/avatar.png' },
  imageSrc: '/images/feed/card-1.png',
  likes: 12,
  shares: 3,
  comments: 7,
}

describe('FeedCard', () => {
  it('renders the post title, description, tags, and author', () => {
    render(<FeedCard post={post} />)
    expect(screen.getByText(post.title)).toBeInTheDocument()
    expect(screen.getByText(post.description)).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Acessibilidade')).toBeInTheDocument()
    expect(screen.getByText('@julio')).toBeInTheDocument()
  })

  it('renders the post actions counts', () => {
    render(<FeedCard post={post} />)
    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('7')).toBeInTheDocument()
  })
})
