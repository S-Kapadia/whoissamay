import { useState } from 'react'
import { projects } from '../data'
import Frame from './Frame'
import Divider from './Divider'
import InventoryList from './InventoryList'
import WipPanel from './WipPanel'

function ProjectDetail({ item }) {
  if (item.status === 'wip') {
    return <WipPanel title={item.name} teaser={item.teaser} />
  }

  return (
    <Frame className="flex h-full flex-col items-start gap-2 px-10 py-10 text-left">
      <h3 className="text-3xl">{item.name}</h3>
      <div className="flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span key={tag} className="label border border-cyan/30 px-2 py-0.5 text-[11px] text-cyan">
            {tag}
          </span>
        ))}
      </div>
      <Divider className="my-4" />
      <ul className="flex flex-col gap-3">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-parchment">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/70" aria-hidden="true" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      {item.link && (
        <a
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="label glow mt-4 border border-gold/30 bg-panel px-4 py-2 text-xs text-gold"
        >
          View project
        </a>
      )}
    </Frame>
  )
}

export default function ProjectsSection({ isDesktop }) {
  const [selectedId, setSelectedId] = useState(projects[0].id)
  const selected = projects.find((item) => item.id === selectedId) ?? projects[0]

  if (!isDesktop) {
    return (
      <div className="flex flex-col gap-6">
        {projects.map((item) => (
          <div key={item.id}>
            <ProjectDetail item={item} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid h-full grid-cols-[minmax(0,280px)_1fr] gap-6">
      <InventoryList
        ariaLabel="Projects"
        items={projects}
        selectedId={selectedId}
        onSelect={setSelectedId}
        renderItem={(item) => (
          <>
            <div className="flex items-center justify-between gap-2">
              <span className="text-base text-parchment">{item.name}</span>
              {item.status === 'wip' && (
                <span className="label rounded-none border border-sage/40 px-1.5 py-0.5 text-[10px] text-sage">
                  In development
                </span>
              )}
            </div>
          </>
        )}
      />
      <ProjectDetail item={selected} />
    </div>
  )
}
