import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialLoginOptions } from './SocialLoginOptions'

describe('SocialLoginOptions', () => {
  it('renders the divider label and both social options', () => {
    render(<SocialLoginOptions />)
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(screen.getByText('Github')).toBeInTheDocument()
    expect(screen.getByText('Gmail')).toBeInTheDocument()
  })

  it('fires onGithubClick and onGmailClick independently', async () => {
    const onGithubClick = vi.fn()
    const onGmailClick = vi.fn()
    const user = userEvent.setup()
    render(
      <SocialLoginOptions onGithubClick={onGithubClick} onGmailClick={onGmailClick} />,
    )
    await user.click(screen.getByRole('button', { name: /github/i }))
    await user.click(screen.getByRole('button', { name: /gmail/i }))
    expect(onGithubClick).toHaveBeenCalledTimes(1)
    expect(onGmailClick).toHaveBeenCalledTimes(1)
  })
})
