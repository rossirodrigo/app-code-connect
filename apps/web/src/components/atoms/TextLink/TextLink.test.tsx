import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { TextLink } from './TextLink'

describe('TextLink', () => {
  it('renders its text and points to the given href', () => {
    render(
      <MemoryRouter>
        <TextLink to="/register">Crie seu cadastro!</TextLink>
      </MemoryRouter>,
    )
    const link = screen.getByRole('link', { name: /crie seu cadastro/i })
    expect(link).toHaveAttribute('href', '/register')
  })

  it('renders an optional icon', () => {
    render(
      <MemoryRouter>
        <TextLink to="/register" icon="assignment">
          Crie seu cadastro!
        </TextLink>
      </MemoryRouter>,
    )
    expect(screen.getByTestId('icon-assignment')).toBeInTheDocument()
  })
})
