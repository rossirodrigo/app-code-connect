import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FeedLayout } from './FeedLayout'

describe('FeedLayout', () => {
  it('renders the menu and content', () => {
    render(
      <FeedLayout menu={<nav>Menu content</nav>}>
        <p>Feed content</p>
      </FeedLayout>,
    )
    expect(screen.getByText('Menu content')).toBeInTheDocument()
    expect(screen.getByText('Feed content')).toBeInTheDocument()
  })
})
