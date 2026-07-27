import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { LoginForm } from './LoginForm'

function renderForm(onSubmit?: (values: unknown) => void) {
  return render(
    <MemoryRouter>
      <LoginForm onSubmit={onSubmit} />
    </MemoryRouter>,
  )
}

describe('LoginForm', () => {
  it('renders identifier and password fields, and the submit button', () => {
    renderForm()
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  it('updates field values as the user types', async () => {
    const user = userEvent.setup()
    renderForm()
    const identifierInput = screen.getByLabelText('Email ou usuário')
    await user.type(identifierInput, 'usuario123')
    expect(identifierInput).toHaveValue('usuario123')
  })

  it('toggles the remember-me checkbox', async () => {
    const user = userEvent.setup()
    renderForm()
    const checkbox = screen.getByLabelText('Lembrar-me')
    expect(checkbox).not.toBeChecked()
    await user.click(checkbox)
    expect(checkbox).toBeChecked()
  })

  it('calls onSubmit with the current field values', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()
    renderForm(onSubmit)
    await user.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await user.type(screen.getByLabelText('Senha'), 'secret')
    await user.click(screen.getByRole('button', { name: /login/i }))
    expect(onSubmit).toHaveBeenCalledWith({
      identifier: 'usuario123',
      password: 'secret',
      remember: false,
    })
  })
})
