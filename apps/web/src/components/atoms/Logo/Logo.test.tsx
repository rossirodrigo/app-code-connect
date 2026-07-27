import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Logo } from './Logo'

describe('Logo', () => {
  it('renders the CodeConnect logo image', () => {
    render(<Logo />)
    const img = screen.getByRole('img', { name: /codeconnect/i })
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', '/images/logo.png')
  })

  it('accepts a custom className', () => {
    render(<Logo className="custom-class" />)
    expect(screen.getByRole('img')).toHaveClass('custom-class')
  })
})
