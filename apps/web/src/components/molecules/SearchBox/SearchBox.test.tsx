import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { SearchBox } from './SearchBox'

describe('SearchBox', () => {
  it('renders with the default placeholder', () => {
    render(<SearchBox />)
    expect(screen.getByPlaceholderText('Digite o que você procura')).toBeInTheDocument()
  })

  it('accepts user input', async () => {
    const user = userEvent.setup()
    render(<SearchBox />)
    const input = screen.getByPlaceholderText('Digite o que você procura')
    await user.type(input, 'react')
    expect(input).toHaveValue('react')
  })
})
