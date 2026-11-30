import { motion, useReducedMotion } from 'motion/react'

type Tone = 'dark' | 'light'

/**
 * The mark: a cloud gathering where the steam would rise from a cup,
 * held inside the existing seal. Drawn on a 64-unit grid so it stays
 * legible at favicon size.
 */
const CLOUD =
  'M22.5 26C22.5 23.2 24.8 21 27.6 21C27.9 17.1 31.2 14.2 35.1 14.2C38.2 14.2 40.9 16.1 42 18.8C44.4 19.5 45.8 21.7 45.4 24.3C45.2 25.8 44 26 42.4 26Z'
const BOWL = 'M20.7 33.5h22v4.6a11 11 0 0 1-22 0v-4.6Z'
const HANDLE = 'M42.7 35.6h2.6a5.1 5.1 0 0 1 0 10.2h-2.6'
const SAUCER = 'M22.5 52h20'

export function LogoMark({
  tone = 'dark',
  size = 40,
  animate = false,
  className = '',
}: {
  tone?: Tone
  size?: number
  animate?: boolean
  className?: string
}) {
  const stroke = tone === 'dark' ? '#241A17' : '#F5F0E7'
  const reduce = useReducedMotion()
  const draw = animate && !reduce
  // The seal and the saucer are dropped at small sizes so the cloud and the
  // cup stay crisp on a favicon, a nav bar and a footer alike.
  const detailed = size >= 44

  const line = (delay: number, duration = 1) => ({
    initial: draw ? { pathLength: 0, opacity: 0 } : false,
    animate: draw ? { pathLength: 1, opacity: 1 } : undefined,
    transition: draw
      ? {
          pathLength: { duration, delay, ease: [0.16, 1, 0.3, 1] as const },
          opacity: { duration: 0.2, delay },
        }
      : undefined,
  })

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Cloud & Cup"
      className={`shrink-0 ${className}`}
    >
      {detailed && (
        <motion.circle
          cx="32"
          cy="32"
          r="23"
          stroke={stroke}
          strokeOpacity="0.26"
          strokeWidth="1.1"
          {...line(0, 1.4)}
        />
      )}
      <g
        stroke={stroke}
        strokeWidth={detailed ? 1.7 : 2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* the cloud, resting where the steam would be */}
        <motion.path d={CLOUD} {...line(0.1, 1.2)} />
        {/* cup bowl */}
        <motion.path d={BOWL} {...line(0.5)} />
        {/* handle */}
        <motion.path d={HANDLE} {...line(0.72, 0.7)} />
        {/* saucer — desktop sizes only */}
        {detailed && <motion.path d={SAUCER} strokeOpacity="0.7" {...line(0.86, 0.6)} />}
      </g>
    </svg>
  )
}

/** Full lockup: mark + editorial two-line wordmark. */
export function Logo({
  tone = 'dark',
  size = 40,
  className = '',
  animate = false,
  wordmark = true,
  wordmarkSize = 11,
}: {
  tone?: Tone
  size?: number
  className?: string
  animate?: boolean
  wordmark?: boolean
  wordmarkSize?: number
}) {
  const color = tone === 'dark' ? 'var(--color-espresso)' : 'var(--color-cream)'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark tone={tone} size={size} animate={animate} />
      {wordmark && (
        <span className="flex flex-col justify-center leading-none" style={{ color }}>
          <span
            className="font-display uppercase"
            style={{ fontSize: wordmarkSize, letterSpacing: '0.3em', lineHeight: 1.25 }}
          >
            Cloud
          </span>
          <span
            className="font-display italic"
            style={{ fontSize: wordmarkSize * 1.28, letterSpacing: '0.14em', lineHeight: 1.05 }}
          >
            {'& Cup'}
          </span>
        </span>
      )}
    </span>
  )
}
