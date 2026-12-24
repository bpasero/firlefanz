// © 2026 Benjamin Pasero. All rights reserved.
// https://github.com/bpasero/firlefanz

// Seasonal decorations for "Das Nachtlicht". All of them are decorative only
// (aria-hidden, no pointer events) and rest in a calm, visible state when
// motion is reduced.

const TILE = 240
const SAG = 20
const TOP = 7
const GREENS = ['#2f5d3f', '#3f7550', '#244a33', '#4c8459']
const BULBS = ['#ffd27a', '#e8604c', '#ffe9b8', '#7fb98a', '#f2a65a']

/** Deterministic pseudo-random number in [0, 1). */
function rand(i: number, n: number): number {
  const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453
  return x - Math.floor(x)
}

/** Height of the swag at x: one gentle dip per tile, so tiles join seamlessly. */
function swagY(x: number): number {
  return TOP + SAG * Math.sin((Math.PI * x) / TILE)
}

const NEEDLES = GREENS.map((color, c) => {
  let d = ''
  for (let i = c; i < 230; i += GREENS.length) {
    const x = (i / 230) * TILE
    const y = swagY(x)
    const angle = rand(i, 1) * Math.PI * 2
    const len = 5 + rand(i, 2) * 5
    d += `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(angle) * len).toFixed(1)} ${(Math.sin(angle) * len).toFixed(1)}`
  }
  return { color, d }
})

const LIGHTS = BULBS.map((color, i) => {
  const x = ((i + 0.5) / BULBS.length) * TILE
  return { color, x, y: swagY(x) + 9 }
})

/** Fir garland with softly twinkling lights; fills the width of its parent. */
export function Garland({ className = '', count = 6 }: { className?: string; count?: number }) {
  return (
    <div aria-hidden className={`pointer-events-none flex overflow-hidden ${className}`}>
      {Array.from({ length: count }, (_, tile) => (
        <svg key={tile} width={TILE} height={48} viewBox={`0 0 ${TILE} 48`} className="shrink-0" overflow="visible">
          {NEEDLES.map((n) => (
            <path key={n.color} d={n.d} stroke={n.color} strokeWidth={1.8} strokeLinecap="round" fill="none" />
          ))}
          {LIGHTS.map((l, i) => (
            <g key={l.color}>
              <circle
                className="nl-anim"
                cx={l.x}
                cy={l.y}
                r={9}
                fill={l.color}
                opacity={0.28}
                style={{ animation: `xmTwinkle ${5 + (i % 3)}s ease-in-out ${-((tile * 1.7 + i * 1.3) % 6)}s infinite` }}
              />
              <rect x={l.x - 1.6} y={l.y - 6} width={3.2} height={3} rx={0.8} fill="#6b4a2a" />
              <ellipse cx={l.x} cy={l.y} rx={3} ry={4} fill={l.color} />
            </g>
          ))}
        </svg>
      ))}
    </div>
  )
}

const FLAKES = Array.from({ length: 34 }, (_, i) => ({
  left: rand(i, 1) * 100,
  rest: rand(i, 2) * 100,
  size: 3 + rand(i, 3) * 5,
  dur: 22 + rand(i, 4) * 20,
  opacity: 0.45 + rand(i, 5) * 0.45,
  drift: (rand(i, 6) - 0.5) * 90,
}))

/** Slow snowfall behind the content, fixed to the viewport. */
export function Snow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className={`nl-anim absolute rounded-full bg-white ${i >= 18 ? 'hidden sm:block' : ''}`}
          style={{
            left: `${f.left}%`,
            top: `${f.rest}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            filter: 'blur(0.4px)',
            ['--rest']: `${f.rest}vh`,
            ['--drift']: `${f.drift}px`,
            // A negative delay starts each flake mid-fall, so snow is there at once.
            animation: `xmSnow ${f.dur}s linear ${-(f.rest / 100) * f.dur}s infinite`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

/** Santa hat that sits on the rim of the round mascot locket. */
export function SantaHat({ size }: { size: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 80"
      className="nl-anim pointer-events-none absolute"
      style={{
        width: size * 0.8,
        left: size * -0.13,
        top: size * -0.34,
        transform: 'rotate(-20deg)',
        transformOrigin: '50% 85%',
        animation: 'xmHatWiggle 3.2s ease-in-out infinite',
      }}
    >
      <path d="M16 60C20 30 42 8 66 10c16 2 24 16 25 32-8-10-14-13-18-11 6 9 9 19 10 29z" fill="#c23b32" />
      <path d="M73 31c-6-6-14-8-22-6 10 2 17 10 21 35h11c-1-10-4-20-10-29z" fill="#9c2b26" />
      <rect x="8" y="55" width="82" height="18" rx="9" fill="#fffaf0" />
      <circle cx="91" cy="45" r="9" fill="#fffaf0" />
    </svg>
  )
}

/** Uneven strip of snow lying on top of a shelf ledge. */
export function SnowCap({ nightMode }: { nightMode: boolean }) {
  const fill = nightMode ? '%23dfe6e6' : '%23ffffff'
  const svg = `%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='14'%3E%3Cpath d='M0 3Q45 -1 90 3T180 3V8Q168 14 156 8T128 8Q112 16 98 8T64 8Q52 12 42 8T16 8Q8 11 0 8Z' fill='${fill}'/%3E%3C/svg%3E`
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 -top-1 h-3.5"
      style={{ backgroundImage: `url("data:image/svg+xml,${svg}")`, backgroundRepeat: 'repeat-x' }}
    />
  )
}
