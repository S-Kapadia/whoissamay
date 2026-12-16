import { skills } from '../data'
import Panel from './Panel'
import SectionTitle from './SectionTitle'

export default function SkillsSection() {
  return (
    <div className="flex max-w-2xl flex-col gap-8">
      <SectionTitle size="md">Skills</SectionTitle>
      <Panel className="flex flex-col gap-6 px-10 py-10">
        {skills.map((group) => (
          <div key={group.group} className="flex flex-col gap-1.5 sm:flex-row sm:gap-4">
            <span className="label w-28 shrink-0 text-[11px] text-muted">{group.group}</span>
            <p className="text-[15px] text-text">{group.items.join(', ')}</p>
          </div>
        ))}
      </Panel>
    </div>
  )
}
