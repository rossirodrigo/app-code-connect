import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Symbol } from './Symbol'

describe('Symbol', () => {
  it('renders as a decorative, non-interactive element', () => {
    const { container } = render(<Symbol />)
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument()
  })

  it('accepts a custom className for positioning per breakpoint', () => {
    const { container } = render(<Symbol className="absolute bottom-0 right-0 h-20 w-20" />)
    expect(container.firstChild).toHaveClass('h-20', 'w-20')
  })
})
