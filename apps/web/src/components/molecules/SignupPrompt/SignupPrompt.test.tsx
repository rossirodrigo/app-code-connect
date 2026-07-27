import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { SignupPrompt } from './SignupPrompt'

describe('SignupPrompt', () => {
  it('renders the prompt text and a link to /register', () => {
    render(
      <MemoryRouter>
        <SignupPrompt />
      </MemoryRouter>,
    )
    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    const link = screen.getByRole('link', { name: /crie seu cadastro/i })
    expect(link).toHaveAttribute('href', '/register')
  })
})
