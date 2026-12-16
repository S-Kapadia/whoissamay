const LINE_PATHS = [
  'M -20 40 Q 60 10, 140 40 T 300 40',
  'M -20 90 Q 60 55, 140 90 T 300 90',
  'M -20 140 Q 60 105, 140 140 T 300 140',
  'M -20 190 Q 60 230, 140 190 T 300 190',
  'M -20 240 Q 60 280, 140 240 T 300 240',
]

export default function TopoBackground() {
  return (
    <svg className="topo-bg" aria-hidden="true" focusable="false">
      <defs>
        <pattern
          id="topo-contours"
          width="300"
          height="280"
          patternUnits="userSpaceOnUse"
        >
          {LINE_PATHS.map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke="#edc870"
              strokeWidth="1"
              opacity="0.08"
            />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="#10161d" />
      <rect width="100%" height="100%" fill="url(#topo-contours)" />
    </svg>
  )
}
