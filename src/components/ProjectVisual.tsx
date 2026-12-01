import type { ProjectMotif } from '@/types'

interface ProjectVisualProps {
  motif: ProjectMotif
  title: string
}

const accent = 'rgb(var(--c-accent))'
const line = 'rgb(var(--c-line))'
const faint = 'rgb(var(--c-faint))'

/** Abstract, editorial plates. These are custom graphics, not simulated screenshots. */
export function ProjectVisual({ motif, title }: ProjectVisualProps) {
  const patternId = `grid-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  return (
    <svg
      viewBox="0 0 600 360"
      className="h-full w-full"
      role="img"
      aria-label={`Abstract visual for ${title}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id={patternId} width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke={line} strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="600" height="360" fill={`url(#${patternId})`} opacity="0.55" />
      <rect width="600" height="360" fill="transparent" />

      {motif === 'nodes' && (
        <g>
          <path d="M90 250L200 140L310 210L430 95L520 170" fill="none" stroke={faint} strokeWidth="1" opacity="0.55" />
          <path d="M90 250L250 285L370 230L520 170" fill="none" stroke={line} strokeWidth="1.5" />
          {[
            [90, 250],
            [200, 140],
            [310, 210],
            [430, 95],
            [520, 170],
            [250, 285],
            [370, 230],
          ].map(([cx, cy], index) => (
            <circle
              key={index}
              cx={cx}
              cy={cy}
              r={index === 3 || index === 5 ? 8 : 5}
              fill={index === 3 || index === 5 ? accent : 'rgb(var(--c-surface))'}
              stroke={index === 3 || index === 5 ? accent : faint}
              strokeWidth="1.5"
            />
          ))}
          <circle cx="430" cy="95" r="28" fill="none" stroke={accent} strokeWidth="1" opacity="0.4" />
        </g>
      )}

      {motif === 'pages' && (
        <g>
          <rect x="150" y="70" width="230" height="240" rx="2" fill="rgb(var(--c-surface))" stroke={line} transform="rotate(-8 265 190)" />
          <rect x="205" y="58" width="230" height="240" rx="2" fill="rgb(var(--c-surface))" stroke={faint} transform="rotate(4 320 178)" />
          <rect x="250" y="74" width="220" height="226" rx="2" fill="rgb(var(--c-raised))" stroke={accent} strokeWidth="1.5" />
          <path d="M276 120H444M276 142H410M276 164H432M276 186H370" stroke={faint} strokeWidth="1" opacity="0.65" />
          <circle cx="408" cy="252" r="18" fill="none" stroke={accent} strokeWidth="1.5" />
        </g>
      )}

      {motif === 'grid' && (
        <g>
          {Array.from({ length: 20 }).map((_, index) => {
            const x = 120 + (index % 5) * 78
            const y = 62 + Math.floor(index / 5) * 62
            const highlighted = index === 6 || index === 12 || index === 18
            return (
              <rect
                key={index}
                x={x}
                y={y}
                width="62"
                height="46"
                rx="1"
                fill={highlighted ? 'rgb(var(--c-accent) / 0.14)' : 'rgb(var(--c-surface))'}
                stroke={highlighted ? accent : line}
                strokeWidth="1"
              />
            )
          })}
        </g>
      )}

      {motif === 'layers' && (
        <g>
          {[0, 1, 2, 3].map((index) => (
            <path
              key={index}
              d={`M${150 + index * 22} ${225 - index * 40} L${320 + index * 22} ${155 - index * 40} L${490 + index * 22} ${225 - index * 40} L${320 + index * 22} ${295 - index * 40} Z`}
              fill={index === 3 ? 'rgb(var(--c-accent) / 0.13)' : 'rgb(var(--c-surface))'}
              stroke={index === 3 ? accent : line}
              strokeWidth="1.2"
            />
          ))}
        </g>
      )}

      {motif === 'signal' && (
        <g>
          <path d="M60 180H540" stroke={line} strokeWidth="1" />
          <path d="M60 180L110 168L150 184L196 96L238 238L282 126L324 190L372 158L414 210L462 120L520 172L540 164" fill="none" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="196" cy="96" r="5" fill={accent} />
          <circle cx="462" cy="120" r="5" fill={accent} />
          <rect x="88" y="258" width="424" height="34" rx="1" fill="rgb(var(--c-surface))" stroke={line} />
          <rect x="88" y="258" width="268" height="34" fill="rgb(var(--c-accent) / 0.14)" />
        </g>
      )}

      {motif === 'scatter' && (
        <g>
          <path d="M100 280V70M100 280H510" stroke={line} strokeWidth="1" />
          <path d="M120 258L490 100" stroke={accent} strokeWidth="1.5" strokeDasharray="5 5" />
          {[
            [140, 246],
            [172, 222],
            [196, 232],
            [228, 196],
            [250, 206],
            [282, 160],
            [316, 178],
            [340, 146],
            [372, 152],
            [404, 124],
            [436, 132],
            [470, 104],
          ].map(([cx, cy], index) => (
            <circle key={index} cx={cx} cy={cy} r="4.5" fill={index % 3 === 0 ? accent : 'rgb(var(--c-muted))'} opacity="0.85" />
          ))}
        </g>
      )}

      {motif === 'orbit' && (
        <g>
          {[54, 96, 138].map((r, index) => (
            <ellipse
              key={r}
              cx="300"
              cy="180"
              rx={r * 1.45}
              ry={r}
              fill="none"
              stroke={index === 1 ? accent : line}
              strokeWidth="1.2"
              transform={`rotate(${index * 24} 300 180)`}
              opacity={index === 1 ? 0.9 : 0.7}
            />
          ))}
          <circle cx="300" cy="180" r="12" fill="rgb(var(--c-surface))" stroke={accent} strokeWidth="1.5" />
          <circle cx="478" cy="180" r="6" fill={accent} />
          <circle cx="176" cy="122" r="5" fill="rgb(var(--c-muted))" />
        </g>
      )}

      {motif === 'invoice' && (
        <g>
          <rect x="170" y="45" width="260" height="270" rx="2" fill="rgb(var(--c-surface))" stroke={line} />
          <path d="M198 90H402M198 110H320" stroke={faint} strokeWidth="1" />
          {[0, 1, 2, 3, 4].map((index) => (
            <g key={index}>
              <path d={`M198 ${154 + index * 26}H${330 - index * 10}`} stroke={line} strokeWidth="4" />
              <path d={`M372 ${154 + index * 26}H402`} stroke={line} strokeWidth="4" />
            </g>
          ))}
          <path d="M198 292H402" stroke={accent} strokeWidth="1.5" />
          <circle cx="392" cy="268" r="26" fill="none" stroke={accent} strokeWidth="1.4" opacity="0.8" />
          <path d="M380 268L389 277L405 259" fill="none" stroke={accent} strokeWidth="1.6" />
        </g>
      )}
    </svg>
  )
}
