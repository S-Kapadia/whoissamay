const STARS = [
  { top: '6%', left: '12%', size: 1.5, opacity: 0.35 },
  { top: '10%', left: '22%', size: 1, opacity: 0.25 },
  { top: '15%', left: '8%', size: 1.5, opacity: 0.45, flicker: true },
  { top: '8%', left: '38%', size: 1, opacity: 0.3 },
  { top: '20%', left: '46%', size: 1.5, opacity: 0.3 },
  { top: '13%', left: '58%', size: 1, opacity: 0.4 },
  { top: '24%', left: '66%', size: 1.5, opacity: 0.25, flicker: true },
  { top: '9%', left: '74%', size: 1, opacity: 0.35 },
  { top: '17%', left: '84%', size: 1.5, opacity: 0.3 },
  { top: '28%', left: '92%', size: 1, opacity: 0.25 },
  { top: '30%', left: '30%', size: 1, opacity: 0.2 },
  { top: '33%', left: '14%', size: 1, opacity: 0.25 },
]

export default function Landscape() {
  return (
    <div className="landscape" aria-hidden="true">
      <div className="landscape-sky" />

      {STARS.map((star, index) => (
        <span
          key={index}
          className={`landscape-star${star.flicker ? ' landscape-star--flicker' : ''}`}
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
          }}
        />
      ))}

      <svg
        className="landscape-hill landscape-hill--far"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0 220 Q 180 160 360 200 T 720 190 T 1080 210 T 1440 180 V320 H0 Z"
          fill="#2a3b36"
        />
      </svg>

      <svg
        className="landscape-hill landscape-hill--mid"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0 260 Q 220 190 440 240 T 860 230 T 1280 250 T 1440 230 V320 H0 Z"
          fill="#22302d"
        />
      </svg>

      <svg
        className="landscape-hill landscape-hill--near"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0 300 Q 260 250 520 285 T 980 275 T 1440 290 V320 H0 Z"
          fill="#1a2523"
        />
      </svg>
    </div>
  )
}
