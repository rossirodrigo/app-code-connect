type FeedTabsProps = {
  tabs: string[]
  activeIndex: number
  onSelect?: (index: number) => void
}

export function FeedTabs({ tabs, activeIndex, onSelect }: FeedTabsProps) {
  return (
    <div className="flex items-center justify-center gap-6" role="tablist">
      {tabs.map((tab, index) => {
        const isActive = index === activeIndex
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect?.(index)}
            className={`px-1 text-xl ${
              isActive
                ? 'font-semibold text-verde-destaque underline'
                : 'text-cinza-medio'
            }`}
          >
            {tab}
          </button>
        )
      })}
    </div>
  )
}
