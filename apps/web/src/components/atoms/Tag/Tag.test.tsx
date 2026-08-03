import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Tag } from './Tag'

describe('Tag', () => {
  it('renders its label', () => {
    render(<Tag>React</Tag>)
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('does not render a remove button by default', () => {
    render(<Tag>React</Tag>)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('renders a remove button and calls onRemove when clicked', async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()
    render(
      <Tag variant="filter-selected" onRemove={onRemove}>
        Front-end
      </Tag>,
    )

    await user.click(screen.getByRole('button'))
    expect(onRemove).toHaveBeenCalled()
  })
})
