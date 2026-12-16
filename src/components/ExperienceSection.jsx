import { useState } from 'react'
import { experience } from '../data'
import Panel from './Panel'
import SectionTitle from './SectionTitle'
import InventoryList from './InventoryList'

function ExperienceDetail({ item }) {
  return (
    <>
      <h3 className="text-2xl font-light text-text sm:text-3xl">{item.org}</h3>
      <p className="label mt-2 text-[11px] text-muted">{item.role}</p>
      <p className="mt-1 text-sm text-muted">
        {item.period} &middot; {item.location}
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-text">
            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted/60" aria-hidden="true" />
            <span className="text-[15px] leading-relaxed">{bullet}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

export default function ExperienceSection({ isDesktop }) {
  const [selectedId, setSelectedId] = useState(experience[0].id)
  const selected = experience.find((item) => item.id === selectedId) ?? experience[0]

  if (!isDesktop) {
    return (
      <div className="flex flex-col gap-10">
        <SectionTitle size="md">Experience</SectionTitle>
        <div className="flex flex-col gap-6">
          {experience.map((item) => (
            <Panel key={item.id} className="px-6 py-7">
              <ExperienceDetail item={item} />
            </Panel>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <SectionTitle size="md">Experience</SectionTitle>
      <div className="grid grid-cols-[minmax(0,260px)_1fr] gap-8">
        <InventoryList
          ariaLabel="Experience"
          items={experience}
          selectedId={selectedId}
          onSelect={setSelectedId}
          renderItem={(item) => (
            <>
              <div className="text-[15px]">{item.org}</div>
              <div className="label mt-1 text-[10px] text-muted">{item.period}</div>
            </>
          )}
        />
        <Panel key={selected.id} className="enter-anim px-10 py-10">
          <ExperienceDetail item={selected} />
        </Panel>
      </div>
    </div>
  )
}
