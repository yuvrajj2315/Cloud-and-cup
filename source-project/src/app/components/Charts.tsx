import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'

import { Counter, cx } from './ui'
import type { ChartDatum } from '../lib/data'

/**
 * Animated horizontal bar chart built from semantic markup.
 * Bars are proportional to the full sample, labelled with the exact count,
 * and expose a hover/focus tooltip with the share of respondents.
 */
export function HorizontalBars({
  data,
  total,
  unit = 'respondents',
  tone = 'dark',
  highlight = 0,
}: {
  data: ChartDatum[]
  total: number
  unit?: string
  tone?: 'dark' | 'light'
  highlight?: number
}) {
  const ref = useRef<HTMLUListElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <ul ref={ref} className="flex flex-col gap-7">
      {data.map((item, i) => {
        const percent = Math.round((item.value / total) * 100)
        // Scaled against the whole sample, so bar length matches the printed count.
        const width = (item.value / total) * 100
        const isAccent = i === highlight
        return (
          <li
            key={item.label}
            className="group relative"
            onPointerEnter={() => setHovered(i)}
            onPointerLeave={() => setHovered(null)}
          >
            <div className="mb-2.5 flex items-end justify-between gap-4">
              <span
                className={cx(
                  'font-display text-[clamp(1.15rem,1rem+0.5vw,1.5rem)] leading-none',
                  tone === 'dark' ? 'text-espresso' : 'text-cream',
                )}
              >
                {item.label}
              </span>
              <span className="flex items-baseline gap-2 font-mono text-[0.68rem] tabular-nums tracking-[0.08em]">
                <Counter
                  to={item.value}
                  className={cx(
                    'text-[1.05rem] font-medium',
                    isAccent ? 'text-caramel' : tone === 'dark' ? 'text-espresso' : 'text-cream',
                  )}
                />
                <span className={tone === 'dark' ? 'text-espresso/40' : 'text-cream/40'}>
                  / {total}
                </span>
              </span>
            </div>
            <div
              className={cx(
                'relative h-[7px] w-full overflow-hidden rounded-full',
                tone === 'dark' ? 'bg-espresso/8' : 'bg-cream/12',
              )}
              role="meter"
              aria-valuenow={item.value}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-label={`${item.label}: ${item.value} of ${total} ${unit}`}
            >
              <motion.div
                className={cx('relative h-full rounded-full', isAccent ? 'bg-caramel' : 'bg-sage')}
                initial={reduce ? false : { width: 0 }}
                animate={inView || reduce ? { width: `${width}%` } : { width: 0 }}
                transition={{ duration: 1.25, delay: 0.12 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <span
                  aria-hidden
                  className={cx(
                    'absolute right-0 top-1/2 h-[3px] w-[3px] -translate-y-1/2 rounded-full',
                    isAccent ? 'bg-paper' : 'bg-paper',
                  )}
                />
              </motion.div>
            </div>
            <div
              aria-hidden
              className={cx(
                'pointer-events-none absolute -top-1 right-0 font-mono text-[0.58rem] uppercase tracking-[0.14em] transition-all duration-300',
                tone === 'dark' ? 'text-espresso/55' : 'text-cream/55',
                hovered === i ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0',
              )}
              style={{ top: 'auto', bottom: '-1.35rem' }}
            >
              {percent}% of sample
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/**
 * Two-part donut for the study-friendly question.
 * Uses stroke-dash arrays animated on scroll into view.
 */
export function StudyDonut({
  yes,
  maybe,
  total,
  tone = 'dark',
}: {
  yes: number
  maybe: number
  total: number
  tone?: 'dark' | 'light'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const size = 188
  const stroke = 12
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const gap = circumference * 0.012
  const yesLength = (yes / total) * circumference - gap
  const maybeLength = (maybe / total) * circumference - gap
  const yesPercent = Math.round((yes / total) * 100)

  return (
    <div ref={ref} className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-9">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label={`Study-friendly café: ${yes} yes and ${maybe} maybe out of ${total} respondents`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            className={tone === 'dark' ? 'stroke-espresso/8' : 'stroke-cream/10'}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${Math.max(yesLength, 0)} ${circumference}`}
            className="stroke-sage"
            initial={reduce ? false : { strokeDashoffset: circumference }}
            animate={inView || reduce ? { strokeDashoffset: 0 } : {}}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${Math.max(maybeLength, 0)} ${circumference}`}
            className="stroke-caramel"
            style={{ rotate: `${(yes / total) * 360}deg`, transformOrigin: '50% 50%' }}
            initial={reduce ? false : { strokeDashoffset: circumference }}
            animate={inView || reduce ? { strokeDashoffset: 0 } : {}}
            transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Counter
            to={yesPercent}
            suffix="%"
            className={cx(
              'font-display text-[2.9rem] leading-none',
              tone === 'dark' ? 'text-espresso' : 'text-cream',
            )}
          />
          <span className={cx('label mt-1', tone === 'dark' ? 'text-espresso/45' : 'text-cream/45')}>
            say yes
          </span>
        </div>
      </div>

      <ul className="flex w-full flex-col gap-4">
        {[
          { label: 'Yes', value: yes, dot: 'bg-sage' },
          { label: 'Maybe', value: maybe, dot: 'bg-caramel' },
          { label: 'No', value: total - yes - maybe, dot: 'bg-espresso/20' },
        ].map((row) => (
          <li key={row.label} className="flex items-center justify-between gap-4 border-b border-current/10 pb-2.5">
            <span className="flex items-center gap-2.5">
              <span className={cx('h-1.5 w-1.5 rounded-full', row.dot)} aria-hidden />
              <span
                className={cx(
                  'font-mono text-[0.7rem] uppercase tracking-[0.14em]',
                  tone === 'dark' ? 'text-espresso/65' : 'text-cream/60',
                )}
              >
                {row.label}
              </span>
            </span>
            <span
              className={cx(
                'font-mono text-sm tabular-nums',
                tone === 'dark' ? 'text-espresso' : 'text-cream',
              )}
            >
              {row.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
