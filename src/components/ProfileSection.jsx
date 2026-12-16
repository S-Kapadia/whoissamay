import { profile } from '../data'
import SectionTitle from './SectionTitle'

const links = [
  { label: 'GitHub', href: profile.links.github },
  { label: 'LinkedIn', href: profile.links.linkedin },
  { label: 'Email', href: profile.links.email },
  { label: 'Resume (PDF)', href: profile.resume },
]

export default function ProfileSection() {
  return (
    <div className="flex max-w-xl flex-col items-start gap-6">
      <SectionTitle size="lg">{profile.name}</SectionTitle>
      <p className="label text-xs text-muted">{profile.school}</p>
      <p className="text-lg font-light text-text">{profile.tagline}</p>
      <nav aria-label="Profile links" className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-2">
        {links.map((link, index) => (
          <span key={link.label} className="flex items-center gap-3">
            {index > 0 && <span className="text-muted/50" aria-hidden="true">&middot;</span>}
            <a
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="text-sm text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-cyan hover:decoration-cyan"
            >
              {link.label}
            </a>
          </span>
        ))}
      </nav>
    </div>
  )
}
