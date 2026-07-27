import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { LoginPrompt } from './LoginPrompt'

describe('LoginPrompt', () => {
  it('renders the prompt text and a link to /login', () => {
    render(
      <MemoryRouter>
        <LoginPrompt />
      </MemoryRouter>,
    )
    expect(screen.getByText('Já tem conta?')).toBeInTheDocument()
    const link = screen.getByRole('link', { name: /faça seu login/i })
    expect(link).toHaveAttribute('href', '/login')
  })
})
