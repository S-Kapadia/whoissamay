import Frame from './Frame'
import Divider from './Divider'

export default function WipPanel({ title, teaser }) {
  return (
    <Frame className="flex h-full flex-col items-center justify-center gap-4 px-8 py-12 text-center">
      <span className="label text-xs text-sage">In development</span>
      <h3 className="text-3xl">{title}</h3>
      <Divider />
      <p className="max-w-sm text-muted">{teaser}</p>
      <p className="label text-xs text-gold">Check back soon</p>
    </Frame>
  )
}
