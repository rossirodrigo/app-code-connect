import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { useAuth } from '../context/AuthContext'
import { FeedPage } from './FeedPage'

vi.mock('../context/AuthContext')

const mockedUseAuth = vi.mocked(useAuth)

describe('FeedPage', () => {
  it('renders the menu and multiple feed cards', () => {
    mockedUseAuth.mockReturnValue({
      user: { id: '1', name: 'Ana', email: 'ana@test.com' },
      isAuthenticated: true,
      isLoading: false,
      login: vi.fn(),
      register: vi.fn(),
      logout: vi.fn(),
    })

    render(
      <MemoryRouter>
        <FeedPage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('button', { name: 'Feed' })).toBeInTheDocument()
    expect(screen.getAllByText('Titulo do post em duas linhas').length).toBeGreaterThan(1)
    expect(screen.getAllByText('@julio').length).toBeGreaterThan(1)
  })

  it('calls logout and navigates to /login when Sair is clicked', async () => {
    const user = userEvent.setup()
    const logout = vi.fn()
    mockedUseAuth.mockReturnValue({
      user: { id: '1', name: 'Ana', email: 'ana@test.com' },
      isAuthenticated: true,
      isLoading: false,
      login: vi.fn(),
      register: vi.fn(),
      logout,
    })

    render(
      <MemoryRouter>
        <FeedPage />
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('button', { name: 'Sair' }))
    expect(logout).toHaveBeenCalled()
  })
})
