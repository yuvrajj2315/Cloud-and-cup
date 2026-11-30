import { motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { timeline } from '../lib/data'
import { Note, Reveal, SectionLabel, SectionTitle } from '../components/ui'

export function Timeline() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const reduce = useReducedMotion()

  const sync = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 0)
    setCanPrev(el.scrollLeft > 8)
    setCanNext(el.scrollLeft < max - 8)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    sync()
    el.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      el.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [sync])

  const scrollBy = (direction: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: direction * Math.min(el.clientWidth * 0.75, 520), behavior: 'smooth' })
  }

  return (
    <section id="timeline" className="relative scroll-mt-24 overflow-hidden bg-oat/40 py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <SectionLabel index="07.1">Launch timeline</SectionLabel>
            </Reveal>
            <SectionTitle className="mt-6">
              <span className="block">Research first.</span>
              <span className="mt-1 block italic text-coffee/55">Then the room.</span>
            </SectionTitle>
          </div>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                disabled={!canPrev}
                aria-label="Previous timeline stages"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/25 text-espresso transition-all duration-300 hover:border-espresso hover:bg-espresso hover:text-cream disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-espresso"
              >
                <span aria-hidden>←</span>
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                disabled={!canNext}
                aria-label="Next timeline stages"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/25 text-espresso transition-all duration-300 hover:border-espresso hover:bg-espresso hover:text-cream disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-espresso"
              >
                <span aria-hidden>→</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-12 md:mt-16">
        <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
          <div className="relative h-px w-full bg-espresso/15">
            <motion.div
              className="absolute inset-y-0 left-0 bg-caramel"
              style={{ width: `${Math.max(progress * 100, 6)}%` }}
              transition={{ duration: reduce ? 0 : 0.2 }}
            />
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-0 flex snap-x snap-mandatory gap-0 overflow-x-auto pb-4 pt-0"
          tabIndex={0}
          aria-label="Launch timeline, horizontally scrollable"
        >
          <div className="flex min-w-max">
            {timeline.map((item, i) => (
              <Reveal key={item.step} delay={i * 0.05}>
                <article className="group relative flex w-[76vw] max-w-[320px] snap-start flex-col gap-6 border-r border-espresso/12 px-5 py-8 transition-colors duration-500 hover:bg-cream/50 md:w-[300px] md:px-7 md:py-10 lg:w-[320px]">
                  <div className="flex items-center justify-between">
                    <span className="relative -mt-[2.15rem] flex h-11 w-11 items-center justify-center rounded-full border border-espresso/20 bg-cream font-mono text-[0.58rem] tracking-[0.1em] text-espresso transition-colors duration-500 group-hover:border-caramel group-hover:bg-caramel group-hover:text-cream">
                      {item.step}
                    </span>
                    <span className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-espresso/35">
                      {item.phase}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-[1.8rem] leading-none text-espresso">{item.title}</h3>
                    <p className="mt-3 max-w-[24ch] text-[0.84rem] leading-[1.7] text-espresso/60">
                      {item.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-4 flex max-w-[1500px] items-center justify-between gap-4 px-5 md:px-8 lg:px-10">
        <Note>Scroll or use the arrows · Stage 01 is complete, the rest is proposed</Note>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-espresso/35 tabular-nums">
          {String(Math.round(progress * 100)).padStart(2, '0')}%
        </span>
      </div>
    </section>
  )
}
