import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Icon } from './Icon'

describe('Icon', () => {
  it('renders the requested icon as a decorative svg', () => {
    render(<Icon name="arrow_forward" />)
    const icon = screen.getByTestId('icon-arrow_forward')
    expect(icon.tagName.toLowerCase()).toBe('svg')
    expect(icon).toHaveAttribute('aria-hidden', 'true')
  })

  it.each([
    'arrow_forward',
    'assignment',
    'login',
    'search',
    'feed',
    'account_circle',
    'logout',
    'code',
    'share',
    'chat',
    'close',
    'info',
  ] as const)(
    'renders the %s icon',
    (name) => {
      render(<Icon name={name} />)
      expect(screen.getByTestId(`icon-${name}`)).toBeInTheDocument()
    },
  )

  it('applies a custom className', () => {
    render(<Icon name="login" className="size-4 text-verde-destaque" />)
    expect(screen.getByTestId('icon-login')).toHaveClass('size-4', 'text-verde-destaque')
  })
})
