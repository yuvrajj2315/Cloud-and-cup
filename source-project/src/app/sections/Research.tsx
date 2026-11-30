import { motion, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'

import { methodology, researchLimits } from '../lib/data'
import { Counter, Lede, Note, Reveal, SectionLabel, SectionTitle } from '../components/ui'

export function Research() {
  const trackRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)

  return (
    <section id="research" className="relative scroll-mt-24 overflow-hidden bg-oat/40 py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="02">Research methodology</SectionLabel>
            </Reveal>
            <SectionTitle className="mt-7">
              <span className="block">A small sample,</span>
              <span className="mt-1 block italic text-coffee/55">studied closely.</span>
            </SectionTitle>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <Lede>
                A structured questionnaire, fifteen active UPES students and ten operational
                variables — read together rather than in isolation.
              </Lede>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-espresso/15 bg-espresso/15 sm:grid-cols-4 md:mt-20">
          {[
            { value: 15, label: 'Student responses', suffix: '' },
            { value: 10, label: 'Operational variables', suffix: '' },
            { value: 5, label: 'Method stages', suffix: '' },
            { value: 3, label: 'Competitors mapped', suffix: '' },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.07} className="bg-cream">
              <div className="flex h-full flex-col justify-between gap-6 p-5 md:p-6">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-espresso/40">
                  0{i + 1}
                </span>
                <div>
                  <Counter
                    to={stat.value}
                    className="font-display text-[clamp(2.6rem,2rem+2.4vw,3.8rem)] leading-none text-espresso tabular-nums"
                  />
                  <p className="mt-2 font-mono text-[0.6rem] uppercase leading-[1.6] tracking-[0.14em] text-espresso/55">
                    {stat.label}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Horizontal research pipeline */}
        <div className="mt-20 md:mt-24">
          <div className="flex items-baseline justify-between gap-6">
            <SectionLabel>The pipeline</SectionLabel>
            <Note className="hidden sm:block">Click a stage</Note>
          </div>

          <div
            ref={trackRef}
            className="no-scrollbar relative mt-8 overflow-x-auto pb-2"
            role="list"
            aria-label="Research pipeline stages"
          >
            <div className="relative flex min-w-[860px] items-stretch gap-0">
              <div aria-hidden className="absolute left-0 right-0 top-[22px] h-px bg-espresso/15" />
              <motion.div
                aria-hidden
                className="absolute left-0 top-[22px] h-px bg-caramel"
                initial={reduce ? false : { width: 0 }}
                whileInView={{ width: `${((active + 1) / methodology.length) * 100}%` }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
              {methodology.map((stage, i) => {
                const isActive = active === i
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="listitem"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group relative flex-1 pr-6 text-left first:pl-0 last:pr-0"
                  >
                    <span className="flex items-center">
                      <span
                        className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border font-mono text-[0.6rem] tracking-[0.1em] transition-all duration-500 ${
                          isActive
                            ? 'border-caramel bg-caramel text-cream'
                            : 'border-espresso/25 bg-cream text-espresso/60 group-hover:border-espresso/50'
                        }`}
                      >
                        {stage.step}
                      </span>
                    </span>
                    <span
                      className={`mt-5 block font-display text-[1.5rem] leading-none transition-colors duration-300 ${isActive ? 'text-espresso' : 'text-espresso/60 group-hover:text-espresso'}`}
                    >
                      {stage.title}
                    </span>
                    <motion.span
                      className="block overflow-hidden"
                      initial={false}
                      animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className="block max-w-[30ch] pt-3 text-[0.86rem] leading-[1.7] text-espresso/65">
                        {stage.body}
                      </span>
                    </motion.span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <div aria-hidden className="h-px flex-1 bg-espresso/15" />
            <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-espresso/35">
              Questionnaire → responses → analysis → insights → decisions
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="border-l-2 border-caramel pl-5 md:pl-6">
              <p className="font-display text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] leading-[1.25] text-espresso">
                Fifteen responses describe a direction. They do not describe a campus.
              </p>
              <Note className="mt-4">
                Every finding on this site is presented as a preliminary hypothesis.
              </Note>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {researchLimits.map((limit, i) => (
                <Reveal as="li" key={limit} delay={i * 0.05}>
                  <div className="flex items-start gap-3 border-t border-espresso/12 py-3">
                    <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-sage" />
                    <span className="text-[0.85rem] leading-[1.7] text-espresso/65">{limit}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
