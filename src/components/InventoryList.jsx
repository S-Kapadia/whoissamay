import { useRef } from 'react'

export default function InventoryList({ items, selectedId, onSelect, renderItem, ariaLabel }) {
  const itemRefs = useRef({})

  const moveSelection = (delta) => {
    const index = items.findIndex((item) => item.id === selectedId)
    const nextIndex = (index + delta + items.length) % items.length
    const nextItem = items[nextIndex]
    onSelect(nextItem.id)
    itemRefs.current[nextItem.id]?.focus()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      moveSelection(1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      moveSelection(-1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      onSelect(items[0].id)
      itemRefs.current[items[0].id]?.focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      onSelect(items[items.length - 1].id)
      itemRefs.current[items[items.length - 1].id]?.focus()
    }
  }

  return (
    <ul
      role="listbox"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className="flex flex-col gap-2"
    >
      {items.map((item) => {
        const isSelected = item.id === selectedId
        return (
          <li key={item.id} role="presentation">
            <button
              ref={(el) => {
                itemRefs.current[item.id] = el
              }}
              type="button"
              role="option"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onSelect(item.id)}
              data-active={isSelected}
              className={`glow w-full border border-gold/15 bg-panel px-4 py-3 text-left transition-colors ${
                isSelected ? 'text-parchment' : 'text-muted hover:text-parchment'
              }`}
            >
              {renderItem(item, isSelected)}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
