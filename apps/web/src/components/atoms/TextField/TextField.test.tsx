import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TextField } from './TextField'

describe('TextField', () => {
  it('renders the label associated with the input', () => {
    render(<TextField label="Email ou usuário" value="" onChange={() => {}} />)
    expect(
      screen.getByLabelText('Email ou usuário'),
    ).toBeInTheDocument()
  })

  it('supports different input types, e.g. password', () => {
    render(<TextField label="Senha" type="password" value="" onChange={() => {}} />)
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
  })

  it('is a controlled input that fires onChange', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<TextField label="Email ou usuário" value="" onChange={onChange} />)
    await user.type(screen.getByLabelText('Email ou usuário'), 'a')
    expect(onChange).toHaveBeenCalled()
  })

  it('reflects the given value', () => {
    render(
      <TextField label="Email ou usuário" value="usuario123" onChange={() => {}} />,
    )
    expect(screen.getByLabelText('Email ou usuário')).toHaveValue('usuario123')
  })
})
