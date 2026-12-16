export default function Divider({ className = '' }) {
  return (
    <div
      className={`flex items-center justify-center gap-2 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-8 bg-gold/30" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" />
      <span className="h-px w-8 bg-gold/30" />
    </div>
  )
}
