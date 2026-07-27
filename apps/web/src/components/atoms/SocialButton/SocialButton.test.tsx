import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialButton } from './SocialButton'

describe('SocialButton', () => {
  it('renders its label', () => {
    render(<SocialButton label="Github" icon="/images/github.svg" />)
    expect(screen.getByText('Github')).toBeInTheDocument()
  })

  it('fires onClick when clicked', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(<SocialButton label="Gmail" icon="/images/google.svg" onClick={onClick} />)
    await user.click(screen.getByRole('button', { name: /gmail/i }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
