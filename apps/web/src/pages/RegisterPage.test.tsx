import { AxiosError } from 'axios'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { useAuth } from '../context/AuthContext'
import { RegisterPage } from './RegisterPage'

vi.mock('../context/AuthContext')

const mockedUseAuth = vi.mocked(useAuth)

function setupAuth(register = vi.fn()) {
  mockedUseAuth.mockReturnValue({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    login: vi.fn(),
    register,
    logout: vi.fn(),
  })
  return register
}

async function fillAndSubmit() {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Nome'), 'Ana')
  await user.type(screen.getByLabelText('Email'), 'ana@test.com')
  await user.type(screen.getByLabelText('Senha'), 'secret1')
  await user.click(screen.getByRole('button', { name: /cadastrar/i }))
}

describe('RegisterPage', () => {
  it('renders the register heading, form fields and submit button', () => {
    setupAuth()
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Cadastro' })).toBeInTheDocument()
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /cadastrar/i })).toBeInTheDocument()
  })

  it('calls register with the form values', async () => {
    const register = setupAuth()
    register.mockResolvedValueOnce(undefined)

    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    )

    await fillAndSubmit()

    expect(register).toHaveBeenCalledWith({
      name: 'Ana',
      email: 'ana@test.com',
      password: 'secret1',
    })
  })

  it('shows an error message when the email is already registered', async () => {
    const register = setupAuth()
    register.mockRejectedValueOnce(
      new AxiosError('Conflict', undefined, undefined, undefined, {
        status: 409,
        data: {},
        statusText: 'Conflict',
        headers: {},
        config: {} as never,
      }),
    )

    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>,
    )

    await fillAndSubmit()

    expect(await screen.findByText('Este email já está cadastrado.')).toBeInTheDocument()
  })
})
