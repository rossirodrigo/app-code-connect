import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as authService from '../services/authService'
import { getToken } from '../services/tokenStorage'
import { AuthProvider, useAuth } from './AuthContext'

vi.mock('../services/authService')

const mockedAuthService = vi.mocked(authService, true)

function TestConsumer() {
  const { user, isAuthenticated, isLoading, login, register, logout } = useAuth()
  return (
    <div>
      <span data-testid="loading">{String(isLoading)}</span>
      <span data-testid="authenticated">{String(isAuthenticated)}</span>
      <span data-testid="user">{user ? user.name : 'none'}</span>
      <button
        onClick={() => login({ email: 'ana@test.com', password: 'secret1' })}
      >
        login
      </button>
      <button
        onClick={() =>
          register({ name: 'Ana', email: 'ana@test.com', password: 'secret1' })
        }
      >
        register
      </button>
      <button onClick={logout}>logout</button>
    </div>
  )
}

describe('AuthContext', () => {
  afterEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('starts unauthenticated with no stored token', async () => {
    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>,
    )

    await waitFor(() => expect(screen.getByTestId('loading')).toHaveTextContent('false'))
    expect(screen.getByTestId('authenticated')).toHaveTextContent('false')
    expect(mockedAuthService.getMe).not.toHaveBeenCalled()
  })

  it('rehydrates the user from a stored token on mount', async () => {
    localStorage.setItem('cc.token', 'stored-token')
    mockedAuthService.getMe.mockResolvedValueOnce({
      id: '1',
      name: 'Ana',
      email: 'ana@test.com',
    })

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>,
    )

    await waitFor(() => expect(screen.getByTestId('user')).toHaveTextContent('Ana'))
    expect(screen.getByTestId('authenticated')).toHaveTextContent('true')
  })

  it('clears the token when rehydration fails', async () => {
    localStorage.setItem('cc.token', 'stale-token')
    mockedAuthService.getMe.mockRejectedValueOnce(new Error('unauthorized'))

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>,
    )

    await waitFor(() => expect(screen.getByTestId('loading')).toHaveTextContent('false'))
    expect(screen.getByTestId('authenticated')).toHaveTextContent('false')
    expect(getToken()).toBeNull()
  })

  it('login stores the token and user', async () => {
    const user = userEvent.setup()
    mockedAuthService.login.mockResolvedValueOnce({
      accessToken: 'new-token',
      user: { id: '1', name: 'Ana', email: 'ana@test.com' },
    })

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>,
    )
    await waitFor(() => expect(screen.getByTestId('loading')).toHaveTextContent('false'))

    await user.click(screen.getByRole('button', { name: 'login' }))

    await waitFor(() => expect(screen.getByTestId('user')).toHaveTextContent('Ana'))
    expect(getToken()).toBe('new-token')
  })

  it('logout clears the token and user', async () => {
    const user = userEvent.setup()
    mockedAuthService.login.mockResolvedValueOnce({
      accessToken: 'new-token',
      user: { id: '1', name: 'Ana', email: 'ana@test.com' },
    })

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>,
    )
    await waitFor(() => expect(screen.getByTestId('loading')).toHaveTextContent('false'))
    await user.click(screen.getByRole('button', { name: 'login' }))
    await waitFor(() => expect(screen.getByTestId('authenticated')).toHaveTextContent('true'))

    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'logout' }))
    })

    expect(screen.getByTestId('authenticated')).toHaveTextContent('false')
    expect(getToken()).toBeNull()
  })
})
