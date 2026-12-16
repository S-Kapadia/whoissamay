const SIZES = {
  lg: 'text-5xl sm:text-6xl',
  md: 'text-3xl sm:text-4xl',
}

export default function SectionTitle({ children, size = 'md', className = '' }) {
  return (
    <div className={`flex flex-col items-start gap-4 ${className}`}>
      <span className="fade-line" />
      <h2 className={`${SIZES[size]} font-light text-text`}>{children}</h2>
      <span className="fade-line" />
    </div>
  )
}
