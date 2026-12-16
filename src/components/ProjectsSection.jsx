import { useState } from 'react'
import { projects } from '../data'
import Panel from './Panel'
import SectionTitle from './SectionTitle'
import InventoryList from './InventoryList'
import WipPanel from './WipPanel'

function ProjectDetail({ item }) {
  if (item.status === 'wip') {
    return <WipPanel title={item.name} teaser={item.teaser} />
  }

  return (
    <Panel className="flex h-full flex-col items-start gap-5 px-10 py-10">
      <h3 className="text-2xl font-light text-text sm:text-3xl">{item.name}</h3>
      <p className="text-xs text-muted">
        {item.tags.map((tag, index) => (
          <span key={tag}>
            {index > 0 && <span className="px-1.5 text-muted/50">&middot;</span>}
            {tag}
          </span>
        ))}
      </p>
      <ul className="flex flex-col gap-3">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-text">
            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted/60" aria-hidden="true" />
            <span className="text-[15px] leading-relaxed">{bullet}</span>
          </li>
        ))}
      </ul>
      {item.link && (
        <a
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-cyan hover:decoration-cyan"
        >
          View project
        </a>
      )}
    </Panel>
  )
}

export default function ProjectsSection({ isDesktop }) {
  const [selectedId, setSelectedId] = useState(projects[0].id)
  const selected = projects.find((item) => item.id === selectedId) ?? projects[0]

  if (!isDesktop) {
    return (
      <div className="flex flex-col gap-10">
        <SectionTitle size="md">Projects</SectionTitle>
        <div className="flex flex-col gap-6">
          {projects.map((item) => (
            <div key={item.id}>
              <ProjectDetail item={item} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <SectionTitle size="md">Projects</SectionTitle>
      <div className="grid grid-cols-[minmax(0,260px)_1fr] gap-8">
        <InventoryList
          ariaLabel="Projects"
          items={projects}
          selectedId={selectedId}
          onSelect={setSelectedId}
          renderItem={(item) => (
            <div className="flex flex-col gap-1">
              <span className="text-[15px]">{item.name}</span>
              {item.status === 'wip' && (
                <span className="flex items-center gap-1.5 text-[11px] text-sage">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
                  In development
                </span>
              )}
            </div>
          )}
        />
        <div key={selected.id} className="enter-anim h-full">
          <ProjectDetail item={selected} />
        </div>
      </div>
    </div>
  )
}
