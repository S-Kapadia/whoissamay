export default function TabBar({ tabs, activeTab, onSelect, tabRefs }) {
  return (
    <div
      role="tablist"
      aria-label="Portfolio sections"
      className="flex items-center justify-center gap-8 border-b border-gold/20 py-5"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab
        return (
          <button
            key={tab.id}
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
            className={`label glow relative border border-transparent px-2 pb-2 text-sm transition-colors ${
              isActive ? 'text-gold' : 'text-muted hover:text-parchment'
            }`}
            data-active={isActive}
          >
            {tab.label}
            <span
              className={`absolute inset-x-0 -bottom-[21px] h-0.5 transition-opacity ${
                isActive ? 'bg-gold opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        )
      })}
    </div>
  )
}
