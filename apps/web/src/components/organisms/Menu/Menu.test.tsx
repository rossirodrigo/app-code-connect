import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Menu } from './Menu'

describe('Menu', () => {
  it('renders the Feed, Perfil, Sobre nós, and Sair items', () => {
    render(<Menu onLogout={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Feed' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Perfil' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sobre nós' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sair' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Publicar' })).toBeInTheDocument()
  })

  it('calls onLogout when Sair is clicked', async () => {
    const user = userEvent.setup()
    const onLogout = vi.fn()
    render(<Menu onLogout={onLogout} />)
    await user.click(screen.getByRole('button', { name: 'Sair' }))
    expect(onLogout).toHaveBeenCalled()
  })

  it('calls onNavigateFeed when Feed is clicked', async () => {
    const user = userEvent.setup()
    const onNavigateFeed = vi.fn()
    render(<Menu onLogout={vi.fn()} onNavigateFeed={onNavigateFeed} />)
    await user.click(screen.getByRole('button', { name: 'Feed' }))
    expect(onNavigateFeed).toHaveBeenCalled()
  })

  it('marks Feed as the active nav item', () => {
    render(<Menu onLogout={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Feed' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })
})
