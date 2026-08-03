import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PostAuthor } from './PostAuthor'

describe('PostAuthor', () => {
  it('renders the handle and avatar', () => {
    render(<PostAuthor handle="@julio" avatarSrc="/images/feed/avatar.png" />)
    expect(screen.getByText('@julio')).toBeInTheDocument()
    expect(screen.getByRole('img')).toHaveAttribute('src', '/images/feed/avatar.png')
  })
})
