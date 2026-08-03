import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { useAuth } from '../context/AuthContext'
import { DashboardPage } from './DashboardPage'

vi.mock('../context/AuthContext')

const mockedUseAuth = vi.mocked(useAuth)

describe('DashboardPage', () => {
  it('renders the authenticated user name and email', () => {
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
        <DashboardPage />
      </MemoryRouter>,
    )

    expect(screen.getByText(/Ana/)).toBeInTheDocument()
    expect(screen.getByText('ana@test.com')).toBeInTheDocument()
  })

  it('calls logout when the logout button is clicked', async () => {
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
        <DashboardPage />
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('button', { name: 'Sair' }))
    expect(logout).toHaveBeenCalled()
  })
})
