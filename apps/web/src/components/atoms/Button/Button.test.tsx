import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('renders its label', () => {
    render(<Button>Login</Button>)
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  it('renders an optional trailing icon', () => {
    render(<Button icon="arrow_forward">Login</Button>)
    expect(screen.getByTestId('icon-arrow_forward')).toBeInTheDocument()
  })

  it('fires onClick when clicked', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(<Button onClick={onClick}>Login</Button>)
    await user.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('defaults to type="button"', () => {
    render(<Button>Login</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })
})
