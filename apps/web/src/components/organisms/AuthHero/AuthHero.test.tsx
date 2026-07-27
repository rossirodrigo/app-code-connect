import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthHero } from './AuthHero'

describe('AuthHero', () => {
  it('renders the hero image and the CodeConnect logo', () => {
    render(<AuthHero />)
    expect(screen.getByRole('img', { name: /codeconnect/i })).toBeInTheDocument()
  })
})
