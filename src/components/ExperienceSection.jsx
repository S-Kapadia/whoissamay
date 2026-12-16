import { useState } from 'react'
import { experience } from '../data'
import Frame from './Frame'
import Divider from './Divider'
import InventoryList from './InventoryList'

function ExperienceDetail({ item }) {
  return (
    <>
      <h3 className="text-3xl">{item.org}</h3>
      <p className="label text-sm text-cyan">{item.role}</p>
      <p className="text-sm text-muted">
        {item.period} &middot; {item.location}
      </p>
      <Divider className="my-4" />
      <ul className="flex flex-col gap-3 text-left">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-parchment">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/70" aria-hidden="true" />
            <span>{bullet}</span>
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
      <div className="flex flex-col gap-6">
        {experience.map((item) => (
          <Frame key={item.id} className="flex flex-col items-center gap-3 px-6 py-8 text-center">
            <ExperienceDetail item={item} />
          </Frame>
        ))}
      </div>
    )
  }

  return (
    <div className="grid h-full grid-cols-[minmax(0,280px)_1fr] gap-6">
      <InventoryList
        ariaLabel="Experience"
        items={experience}
        selectedId={selectedId}
        onSelect={setSelectedId}
        renderItem={(item) => (
          <>
            <div className="text-base text-parchment">{item.org}</div>
            <div className="label text-[11px] text-muted">{item.period}</div>
          </>
        )}
      />
      <Frame className="flex flex-col items-start gap-2 px-10 py-10 text-left">
        <ExperienceDetail item={selected} />
      </Frame>
    </div>
  )
}
