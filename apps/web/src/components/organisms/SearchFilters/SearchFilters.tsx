import { useState } from 'react'
import { Tag } from '../../atoms/Tag/Tag'
import { SearchBox } from '../../molecules/SearchBox/SearchBox'

type SearchFiltersProps = {
  filters: string[]
}

export function SearchFilters({ filters }: SearchFiltersProps) {
  const [activeFilters, setActiveFilters] = useState(filters)

  const removeFilter = (filter: string) => {
    setActiveFilters((current) => current.filter((item) => item !== filter))
  }

  const clearAll = () => setActiveFilters([])

  return (
    <div className="flex w-full flex-col gap-4">
      <SearchBox />
      <div className="flex w-full flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          {activeFilters.map((filter) => (
            <Tag
              key={filter}
              variant="filter-selected"
              onRemove={() => removeFilter(filter)}
            >
              {filter}
            </Tag>
          ))}
        </div>
        {activeFilters.length > 0 ? (
          <button
            type="button"
            onClick={clearAll}
            className="whitespace-nowrap text-lg text-cinza-medio"
          >
            Limpar tudo
          </button>
        ) : null}
      </div>
    </div>
  )
}
