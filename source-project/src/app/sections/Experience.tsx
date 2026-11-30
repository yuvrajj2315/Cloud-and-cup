import { motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'

import { pillars } from '../lib/data'
import { Note, Reveal, SectionLabel, SectionTitle } from '../components/ui'
import { StudentJourney } from './StudentJourney'

export function Experience() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const current = pillars[active]

  return (
    <section id="experience" className="relative scroll-mt-24 bg-cream py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="05">The Cloud &amp; Cup experience</SectionLabel>
            </Reveal>
            <SectionTitle className="mt-7">
              <span className="block">Insight becomes</span>
              <span className="mt-1 block italic text-coffee/55">an interior.</span>
            </SectionTitle>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <p className="max-w-[42ch] text-[0.98rem] leading-[1.7] text-espresso/65">
                Five pillars, each one traceable to a response in the dataset — menu, pricing,
                space, service and growth.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ul className="border-t border-espresso/15">
              {pillars.map((pillar, i) => {
                const isActive = active === i
                return (
                  <Reveal as="li" key={pillar.name} delay={i * 0.05} className="border-b border-espresso/15">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onPointerEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-pressed={isActive}
                      className="group grid w-full grid-cols-[auto_1fr] items-start gap-4 py-5 text-left md:gap-7 md:py-6"
                    >
                      <span
                        className={`mt-2 font-mono text-[0.6rem] tracking-[0.14em] transition-colors duration-300 ${
                          isActive ? 'text-caramel' : 'text-espresso/30'
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <span className="grid gap-3 md:grid-cols-[0.9fr_1.4fr] md:gap-6">
                        <span
                          className={`font-display text-[clamp(1.7rem,1.3rem+1.2vw,2.4rem)] leading-none transition-colors duration-300 ${
                            isActive ? 'text-espresso' : 'text-espresso/55 group-hover:text-espresso/80'
                          }`}
                        >
                          {pillar.name}
                        </span>
                        <motion.span
                          className="block overflow-hidden"
                          initial={false}
                          animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <span className="block text-[0.9rem] leading-[1.7] text-espresso/65">
                            {pillar.body}
                          </span>
                          <span className="mt-1.5 block font-mono text-[0.54rem] uppercase tracking-[0.14em] text-caramel">
                            {pillar.evidence}
                          </span>
                        </motion.span>
                      </span>
                    </button>
                  </Reveal>
                )
              })}
            </ul>
            <Note className="mt-5">Hover or tap a pillar to preview it</Note>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-oat lg:sticky lg:top-28">
              {pillars.map((pillar, i) => (
                <motion.img
                  key={pillar.name}
                  src={pillar.image}
                  alt={`${pillar.name} — ${pillar.line}`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.05 }}
                  transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(36,26,23,0.78)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-caramel">
                  Pillar {current.index}
                </p>
                <p className="mt-2 font-display text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-[1.1] text-cream">
                  {current.line}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 md:mt-28">
        <StudentJourney />
      </div>
    </section>
  )
}
