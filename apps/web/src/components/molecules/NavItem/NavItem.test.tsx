import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { NavItem } from './NavItem'

describe('NavItem', () => {
  it('renders the icon and label', () => {
    render(<NavItem icon="feed" label="Feed" />)
    expect(screen.getByTestId('icon-feed')).toBeInTheDocument()
    expect(screen.getByText('Feed')).toBeInTheDocument()
  })

  it('marks the current page when active', () => {
    render(<NavItem icon="feed" label="Feed" active />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-current', 'page')
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<NavItem icon="logout" label="Sair" onClick={onClick} />)
    await user.click(screen.getByRole('button', { name: 'Sair' }))
    expect(onClick).toHaveBeenCalled()
  })
})
