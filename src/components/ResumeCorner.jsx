import { profile } from '../data'

export default function ResumeCorner() {
  return (
    <a
      href={profile.resume}
      target="_blank"
      rel="noreferrer"
      className="label panel fixed right-3 top-3 z-20 px-3 py-1.5 text-[11px] text-muted transition-colors hover:text-cyan"
    >
      Resume (PDF)
    </a>
  )
}
