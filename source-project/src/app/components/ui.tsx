import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export const EASE = [0.16, 1, 0.3, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

/** Fades and lifts children into view once. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'span' | 'p'
}) {
  const reduce = useReducedMotion()
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </Comp>
  )
}

/** Word-by-word editorial reveal. The full sentence stays readable to screen readers. */
export function SplitLines({
  text,
  className = '',
  delay = 0,
  stagger: step = 0.055,
  onMount = false,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  /** Animate immediately instead of waiting for the viewport (above-the-fold use). */
  onMount?: boolean
}) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  if (reduce) return <span className={className}>{text}</span>

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: step, delayChildren: delay } },
  }
  const wordVariant = {
    hidden: { y: '110%', opacity: 0 },
    show: { y: '0%', opacity: 1, transition: { duration: 1, ease: EASE } },
  }

  return (
    <span className={className} aria-label={text}>
      <motion.span
        aria-hidden
        className="inline"
        initial="hidden"
        animate={onMount ? 'show' : undefined}
        whileInView={onMount ? undefined : 'show'}
        viewport={onMount ? undefined : { once: true, amount: 0.2 }}
        variants={container}
      >
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden align-bottom pb-[0.06em]"
          >
            <motion.span variants={wordVariant} className="inline-block will-change-transform">
              {word}
              {i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  )
}

/** Animated count-up that only runs once on view. */
export function Counter({
  to,
  duration = 1.7,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
}: {
  to: number
  duration?: number
  prefix?: string
  suffix?: string
  decimals?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(v),
    })
    return () => controls.stop()
  }, [inView, to, duration, reduce])

  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

/** Buttons/links that lean towards the pointer. */
export function Magnetic({
  children,
  strength = 10,
  className = '',
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 200, damping: 18, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 200, damping: 18, mass: 0.4 })

  return (
    <motion.span
      ref={ref}
      className={cx('inline-block', className)}
      style={reduce ? undefined : { x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse' || !ref.current) return
        const rect = ref.current.getBoundingClientRect()
        rawX.set(((e.clientX - (rect.left + rect.width / 2)) / rect.width) * strength * 2)
        rawY.set(((e.clientY - (rect.top + rect.height / 2)) / rect.height) * strength * 2)
      }}
      onPointerLeave={() => {
        rawX.set(0)
        rawY.set(0)
      }}
    >
      {children}
    </motion.span>
  )
}

type CTAProps = {
  href: string
  children: ReactNode
  variant?: 'solid' | 'outline' | 'light'
  className?: string
  onClick?: () => void
}

export function CTA({ href, children, variant = 'solid', className = '', onClick }: CTAProps) {
  const base =
    'group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500 font-mono'
  const styles = {
    solid: 'bg-espresso text-cream hover:text-espresso',
    outline: 'border border-espresso/25 text-espresso hover:text-cream',
    light: 'border border-cream/35 text-cream hover:text-espresso',
  }[variant]
  const fill = variant === 'solid' ? 'bg-caramel' : variant === 'outline' ? 'bg-espresso' : 'bg-cream'

  return (
    <Magnetic>
      <a href={href} onClick={onClick} className={cx(base, styles, className)}>
        <span
          aria-hidden
          className={cx(
            'absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100',
            fill,
          )}
        />
        <span className="relative z-10">{children}</span>
        <svg
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
        >
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </Magnetic>
  )
}

export function SectionLabel({
  index,
  children,
  tone = 'dark',
  className = '',
}: {
  index?: string
  children: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <div className={cx('flex items-center gap-4', className)}>
      {index && (
        <span className={cx('label', tone === 'dark' ? 'text-caramel' : 'text-caramel')}>{index}</span>
      )}
      <span
        aria-hidden
        className={cx('h-px w-8', tone === 'dark' ? 'bg-espresso/25' : 'bg-cream/30')}
      />
      <span className={cx('label', tone === 'dark' ? 'text-espresso/60' : 'text-cream/60')}>
        {children}
      </span>
    </div>
  )
}

export function SectionTitle({
  children,
  tone = 'dark',
  className = '',
}: {
  children: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <h2
      className={cx(
        'display text-[clamp(2.4rem,1.2rem+4.6vw,5.4rem)]',
        tone === 'dark' ? 'text-espresso' : 'text-cream',
        className,
      )}
    >
      {children}
    </h2>
  )
}

export function Lede({
  children,
  tone = 'dark',
  className = '',
}: {
  children: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <p
      className={cx(
        'max-w-[46ch] text-[clamp(1rem,0.94rem+0.3vw,1.15rem)] leading-[1.7]',
        tone === 'dark' ? 'text-espresso/70' : 'text-cream/65',
        className,
      )}
    >
      {children}
    </p>
  )
}

/** Small monospace note used for sourcing and caveats. */
export function Note({
  children,
  tone = 'dark',
  className = '',
}: {
  children: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <p
      className={cx(
        'font-mono text-[0.66rem] uppercase leading-[1.7] tracking-[0.13em]',
        tone === 'dark' ? 'text-espresso/45' : 'text-cream/40',
        className,
      )}
    >
      {children}
    </p>
  )
}
