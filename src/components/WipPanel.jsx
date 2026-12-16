import Panel from './Panel'

export default function WipPanel({ title, teaser }) {
  return (
    <Panel className="flex h-full flex-col items-start gap-4 px-10 py-10">
      <span className="flex items-center gap-2 text-xs text-sage">
        <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
        In development
      </span>
      <h3 className="text-2xl font-light text-text sm:text-3xl">{title}</h3>
      <p className="max-w-sm text-[15px] text-muted">{teaser}</p>
      <p className="label mt-2 text-[11px] text-muted">Check back soon</p>
    </Panel>
  )
}
