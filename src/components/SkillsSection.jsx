import { skills } from '../data'
import Frame from './Frame'

export default function SkillsSection({ isDesktop }) {
  const grid = (
    <div className="grid w-full gap-6 sm:grid-cols-3">
      {skills.map((group) => (
        <Frame key={group.group} className="flex flex-col gap-4 px-6 py-6">
          <h3 className="label text-sm text-cyan">{group.group}</h3>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className="border border-gold/25 bg-panel px-3 py-1 text-sm text-parchment"
              >
                {item}
              </span>
            ))}
          </div>
        </Frame>
      ))}
    </div>
  )

  if (!isDesktop) return grid

  return <div className="flex h-full items-center justify-center">{grid}</div>
}
