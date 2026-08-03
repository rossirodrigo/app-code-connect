import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { SearchFilters } from './SearchFilters'

describe('SearchFilters', () => {
  it('renders the search box and active filters', () => {
    render(<SearchFilters filters={['Front-end', 'React']} />)
    expect(screen.getByPlaceholderText('Digite o que você procura')).toBeInTheDocument()
    expect(screen.getByText('Front-end')).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('removes a filter when its remove button is clicked', async () => {
    const user = userEvent.setup()
    render(<SearchFilters filters={['Front-end', 'React']} />)
    const [removeButton] = screen.getAllByRole('button', { name: /Remover filtro/ })
    await user.click(removeButton)
    expect(screen.queryByText('Front-end')).not.toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('clears all filters when "Limpar tudo" is clicked', async () => {
    const user = userEvent.setup()
    render(<SearchFilters filters={['Front-end', 'React']} />)
    await user.click(screen.getByText('Limpar tudo'))
    expect(screen.queryByText('Front-end')).not.toBeInTheDocument()
    expect(screen.queryByText('React')).not.toBeInTheDocument()
    expect(screen.queryByText('Limpar tudo')).not.toBeInTheDocument()
  })
})
