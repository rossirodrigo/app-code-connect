import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { FeedTabs } from './FeedTabs'

describe('FeedTabs', () => {
  it('renders each tab', () => {
    render(<FeedTabs tabs={['Recentes', 'Populares']} activeIndex={0} />)
    expect(screen.getByText('Recentes')).toBeInTheDocument()
    expect(screen.getByText('Populares')).toBeInTheDocument()
  })

  it('marks the active tab as selected', () => {
    render(<FeedTabs tabs={['Recentes', 'Populares']} activeIndex={1} />)
    expect(screen.getByRole('tab', { name: 'Populares' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('tab', { name: 'Recentes' })).toHaveAttribute(
      'aria-selected',
      'false',
    )
  })

  it('calls onSelect with the clicked tab index', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<FeedTabs tabs={['Recentes', 'Populares']} activeIndex={0} onSelect={onSelect} />)
    await user.click(screen.getByText('Populares'))
    expect(onSelect).toHaveBeenCalledWith(1)
  })
})
