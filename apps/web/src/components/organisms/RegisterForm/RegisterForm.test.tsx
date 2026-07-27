import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { RegisterForm } from './RegisterForm'

function renderForm(onSubmit?: (values: unknown) => void) {
  return render(
    <MemoryRouter>
      <RegisterForm onSubmit={onSubmit} />
    </MemoryRouter>,
  )
}

describe('RegisterForm', () => {
  it('renders name, email and password fields, and the submit button', () => {
    renderForm()
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /cadastrar/i })).toBeInTheDocument()
  })

  it('updates field values as the user types', async () => {
    const user = userEvent.setup()
    renderForm()
    const nameInput = screen.getByLabelText('Nome')
    await user.type(nameInput, 'Ana Souza')
    expect(nameInput).toHaveValue('Ana Souza')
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
    await user.type(screen.getByLabelText('Nome'), 'Ana Souza')
    await user.type(screen.getByLabelText('Email'), 'ana@example.com')
    await user.type(screen.getByLabelText('Senha'), 'secret')
    await user.click(screen.getByRole('button', { name: /cadastrar/i }))
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Ana Souza',
      email: 'ana@example.com',
      password: 'secret',
      remember: false,
    })
  })
})
