import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { asset } from '../lib/asset'
import { project } from '../lib/data'
import { Note, Reveal, SectionLabel } from '../components/ui'

const steps = [
  {
    step: 'Discover',
    index: '01',
    body: 'A student offer or a friend brings them in. The first impression is the room, not the menu.',
    detail: 'Campus offers · Social media · Word of mouth',
    image: asset('/images/social.jpg'),
  },
  {
    step: 'Order',
    index: '02',
    body: 'The cold drink anchors the order, with a sandwich close behind. Speed and consistency decide the review.',
    detail: 'Cold drinks 10 · Sandwiches 4 · Dessert 1',
    image: asset('/images/order.jpg'),
  },
  {
    step: 'Study or socialise',
    index: '03',
    body: 'Seating, power and calm keep them for the second hour. This is where the café earns its place.',
    detail: 'Study-friendly 11 yes · 4 maybe',
    image: asset('/images/study.jpg'),
  },
  {
    step: 'Return',
    index: '04',
    body: 'Loyalty, a remembered order and a seat they trust turn a first visit into a habit.',
    detail: 'Student discounts 10 of 15',
    image: asset('/images/craft.jpg'),
  },
]

export function StudentJourney() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [horizontal, setHorizontal] = useState(false)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 32, mass: 0.25 })
  const x = useTransform(smooth, [0.06, 0.94], [0, -distance])
  const progress = useTransform(smooth, [0, 1], ['0%', '100%'])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    const sync = () => setHorizontal(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!horizontal) return
    const measure = () => {
      const track = trackRef.current
      if (!track) return
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth + 64))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [horizontal])

  return (
    <div
      ref={sectionRef}
      className="relative bg-coffee"
      style={horizontal ? { height: '260vh' } : undefined}
    >
      <div className={horizontal ? 'sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden' : 'overflow-hidden py-16'}>
        <div className="mx-auto w-full max-w-[1500px] px-5 md:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel tone="light">The student journey</SectionLabel>
              <h3 className="display mt-5 text-[clamp(2.1rem,1rem+3vw,3.8rem)] text-cream">
                Four moments the café
                <br />
                <span className="italic text-oat/75">has to win.</span>
              </h3>
            </div>
            <Note tone="light" className="max-w-[26ch] lg:text-right">
              Scroll to move through the journey
            </Note>
          </div>
        </div>

        <div className={horizontal ? 'mt-8 overflow-hidden' : 'mt-8 overflow-x-auto pb-4'}>
          <motion.div
            ref={trackRef}
            style={horizontal && !reduce ? { x } : undefined}
            className={horizontal ? 'flex w-max gap-6 pl-[max(2.5rem,calc((100vw-1500px)/2+2.5rem))] pr-16 will-change-transform' : 'flex w-max snap-x snap-mandatory gap-4 px-5 md:px-8'}
          >
            {steps.map((item, i) => (
              <Reveal
                key={item.step}
                delay={i * 0.06}
                className={horizontal ? 'w-[440px] xl:w-[520px]' : 'w-[78vw] max-w-[340px] snap-start'}
              >
                <article className="group relative flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-espresso">
                    <img
                      src={item.image}
                      alt={`${item.step} — ${item.body}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,26,23,0.05)_40%,rgba(36,26,23,0.65)_100%)]"
                    />
                    <span className="absolute left-4 top-4 font-mono text-[0.58rem] tracking-[0.2em] text-cream/70">
                      {item.index} / 04
                    </span>
                    <span className="absolute bottom-4 left-4 font-display text-[2rem] leading-none text-cream">
                      {item.step}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-5 pt-5">
                    <p className="max-w-[42ch] text-[0.88rem] leading-[1.7] text-cream/55">{item.body}</p>
                    <div className="flex items-center justify-between gap-4 border-t border-cream/12 pt-3">
                      <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-caramel/80">
                        {item.detail}
                      </span>
                      <span aria-hidden className="text-cream/25 transition-transform duration-500 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </motion.div>
        </div>

        {horizontal && (
          <div className="mx-auto mt-8 w-full max-w-[1500px] px-5 md:px-8 lg:px-10">
            <div className="flex items-center gap-5">
              <div className="relative h-px flex-1 bg-cream/15">
                <motion.div className="absolute inset-y-0 left-0 bg-caramel" style={{ width: progress }} />
              </div>
              <span className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-cream/40">
                {project.tagline}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
