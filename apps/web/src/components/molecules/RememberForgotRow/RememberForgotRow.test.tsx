import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { RememberForgotRow } from './RememberForgotRow'

describe('RememberForgotRow', () => {
  it('renders the remember-me checkbox and forgot-password link', () => {
    render(<RememberForgotRow remember={false} onRememberChange={() => {}} />)
    expect(screen.getByLabelText('Lembrar-me')).toBeInTheDocument()
    expect(screen.getByText('Esqueci a senha')).toBeInTheDocument()
  })

  it('toggles remember-me and calls onRememberChange', async () => {
    const onRememberChange = vi.fn()
    const user = userEvent.setup()
    render(<RememberForgotRow remember={false} onRememberChange={onRememberChange} />)
    await user.click(screen.getByLabelText('Lembrar-me'))
    expect(onRememberChange).toHaveBeenCalledWith(true)
  })

  it('calls onForgotPassword when the link is clicked', async () => {
    const onForgotPassword = vi.fn()
    const user = userEvent.setup()
    render(
      <RememberForgotRow
        remember={false}
        onRememberChange={() => {}}
        onForgotPassword={onForgotPassword}
      />,
    )
    await user.click(screen.getByText('Esqueci a senha'))
    expect(onForgotPassword).toHaveBeenCalledTimes(1)
  })
})
