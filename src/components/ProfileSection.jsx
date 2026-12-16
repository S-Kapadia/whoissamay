import { profile } from '../data'
import Frame from './Frame'
import Divider from './Divider'

const links = [
  { label: 'GitHub', href: profile.links.github },
  { label: 'LinkedIn', href: profile.links.linkedin },
  { label: 'Email', href: profile.links.email },
  { label: 'Resume (PDF)', href: profile.resume },
]

export default function ProfileSection({ isDesktop }) {
  return (
    <div className={isDesktop ? 'flex h-full items-center justify-center' : undefined}>
      <Frame className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-8 py-12 text-center">
        <span className="label text-xs text-muted">Profile</span>
        <h1 className="text-5xl sm:text-6xl">{profile.name}</h1>
        <p className="label text-sm text-cyan">{profile.school}</p>
        <Divider />
        <p className="max-w-lg text-lg text-parchment">{profile.tagline}</p>
        <nav aria-label="Profile links" className="flex flex-wrap items-center justify-center gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="label glow border border-gold/30 bg-panel px-4 py-2 text-xs text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </Frame>
    </div>
  )
}
