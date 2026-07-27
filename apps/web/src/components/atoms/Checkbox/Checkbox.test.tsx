import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('renders its label', () => {
    render(<Checkbox label="Lembrar-me" checked={false} onChange={() => {}} />)
    expect(screen.getByLabelText('Lembrar-me')).toBeInTheDocument()
  })

  it('reflects the checked state', () => {
    render(<Checkbox label="Lembrar-me" checked onChange={() => {}} />)
    expect(screen.getByLabelText('Lembrar-me')).toBeChecked()
  })

  it('fires onChange when toggled', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<Checkbox label="Lembrar-me" checked={false} onChange={onChange} />)
    await user.click(screen.getByLabelText('Lembrar-me'))
    expect(onChange).toHaveBeenCalledTimes(1)
  })
})
