import { AxiosError } from 'axios'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { useAuth } from '../context/AuthContext'
import { LoginPage } from './LoginPage'

vi.mock('../context/AuthContext')

const mockedUseAuth = vi.mocked(useAuth)

function setupAuth(login = vi.fn()) {
  mockedUseAuth.mockReturnValue({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    login,
    register: vi.fn(),
    logout: vi.fn(),
  })
  return login
}

async function fillAndSubmit() {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Email ou usuário'), 'ana@test.com')
  await user.type(screen.getByLabelText('Senha'), 'secret1')
  await user.click(screen.getByRole('button', { name: /login/i }))
}

describe('LoginPage', () => {
  it('renders the login heading, form fields and submit button', () => {
    setupAuth()
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  it('calls login with email mapped from the identifier field', async () => {
    const login = setupAuth()
    login.mockResolvedValueOnce(undefined)

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    )

    await fillAndSubmit()

    expect(login).toHaveBeenCalledWith({ email: 'ana@test.com', password: 'secret1' })
  })

  it('shows an error message on invalid credentials', async () => {
    const login = setupAuth()
    login.mockRejectedValueOnce(
      new AxiosError('Unauthorized', undefined, undefined, undefined, {
        status: 401,
        data: {},
        statusText: 'Unauthorized',
        headers: {},
        config: {} as never,
      }),
    )

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    )

    await fillAndSubmit()

    expect(await screen.findByText('Email ou senha inválidos.')).toBeInTheDocument()
  })
})
