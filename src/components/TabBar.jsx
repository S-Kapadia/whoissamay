export default function TabBar({ tabs, activeTab, onSelect, tabRefs }) {
  return (
    <div
      role="tablist"
      aria-label="Portfolio sections"
      className="flex items-center justify-center gap-0 py-6"
    >
      {tabs.map((tab, index) => {
        const isActive = tab.id === activeTab
        return (
          <div key={tab.id} className="flex items-center">
            {index > 0 && <span className="mx-3 text-xs text-muted/50" aria-hidden="true">&middot;</span>}
            <button
              ref={(el) => {
                if (tabRefs) tabRefs.current[tab.id] = el
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={0}
              onClick={() => onSelect(tab.id)}
              className={`label pb-1.5 text-xs transition-colors ${
                isActive ? 'text-text' : 'text-muted hover:text-text'
              }`}
              style={{ letterSpacing: '0.25em' }}
            >
              {tab.label}
              <span
                className={`mt-1.5 block h-px transition-opacity ${
                  isActive ? 'bg-cyan opacity-100' : 'opacity-0'
                }`}
              />
            </button>
          </div>
        )
      })}
    </div>
  )
}
