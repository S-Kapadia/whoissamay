import { profile } from '../data'

export default function ResumeCorner() {
  return (
    <a
      href={profile.resume}
      target="_blank"
      rel="noreferrer"
      className="label glow fixed right-3 top-3 z-20 border border-gold/40 bg-panel px-3 py-1.5 text-xs text-gold backdrop-blur-sm"
    >
      Resume (PDF)
    </a>
  )
}
