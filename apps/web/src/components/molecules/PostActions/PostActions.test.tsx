import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PostActions } from './PostActions'

describe('PostActions', () => {
  it('renders the likes, shares, and comments counts', () => {
    render(<PostActions likes={12} shares={3} comments={7} />)
    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('7')).toBeInTheDocument()
    expect(screen.getByTestId('icon-code')).toBeInTheDocument()
    expect(screen.getByTestId('icon-share')).toBeInTheDocument()
    expect(screen.getByTestId('icon-chat')).toBeInTheDocument()
  })
})
