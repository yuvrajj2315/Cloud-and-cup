import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'

import { aiEvidenceSlots, aiStages } from '../lib/data'
import { Note, Reveal, SectionLabel } from '../components/ui'

export function Intelligence() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const stage = aiStages[active]

  return (
    <section
      id="intelligence"
      className="relative scroll-mt-24 overflow-hidden bg-espresso py-24 text-cream md:py-32 lg:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(rgba(245,240,231,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(245,240,231,0.045)_1px,transparent_1px)] [background-size:72px_72px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-caramel/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionLabel index="06" tone="light">
            AI &amp; human intelligence
          </SectionLabel>
        </Reveal>

        <h2 className="display mt-7 max-w-[19ch] text-[clamp(2.5rem,1rem+5vw,5.6rem)] text-cream">
          AI suggests.
          <br />
          <span className="text-cream/45">Humans verify.</span>
          <br />
          <span className="italic text-oat">Evidence decides.</span>
        </h2>

        <div className="mt-12 grid gap-8 border-t border-cream/12 pt-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="max-w-[48ch] text-[0.98rem] leading-[1.75] text-cream/60">
              Artificial intelligence was used as an assistant, not an author. It drafted, summarised
              and suggested. Every number, claim and persona was checked by a person against the raw
              survey data before it reached this project.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-cream/40">
              <span>Generative assistance — disclosed</span>
              <span>Human authorship — retained</span>
              <span>Sources — verified</span>
            </div>
          </Reveal>
        </div>

        {/* Four-stage process */}
        <div className="mt-14 grid gap-px overflow-hidden border border-cream/12 bg-cream/12 md:grid-cols-2 lg:grid-cols-4">
          {aiStages.map((s, i) => {
            const isActive = active === i
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className={`group relative flex flex-col justify-between gap-10 p-5 text-left transition-colors duration-500 md:p-6 ${
                  isActive ? 'bg-coffee' : 'bg-espresso hover:bg-coffee/60'
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`font-mono text-[0.62rem] tracking-[0.2em] transition-colors duration-300 ${
                      isActive ? 'text-caramel' : 'text-cream/30'
                    }`}
                  >
                    {s.number}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.12em] ${
                      s.human
                        ? 'border-sage/50 text-sage'
                        : 'border-caramel/50 text-caramel'
                    }`}
                  >
                    {s.human ? 'Human' : 'AI'}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-[1.55rem] leading-[1.05] text-cream">{s.title}</h3>
                  <span
                    aria-hidden
                    className={`mt-5 block h-px w-full origin-left transition-transform duration-700 ${
                      isActive ? 'scale-x-100 bg-caramel' : 'scale-x-[0.25] bg-cream/25'
                    }`}
                  />
                </div>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage.id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid gap-8 border border-cream/12 bg-coffee/40 p-6 md:grid-cols-12 md:p-8"
          >
            <div className="md:col-span-6">
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-caramel">
                Stage {stage.number} of 04
              </p>
              <h3 className="mt-3 font-display text-[2rem] leading-none text-cream">{stage.title}</h3>
              <p className="mt-4 max-w-[46ch] text-[0.94rem] leading-[1.75] text-cream/60">{stage.body}</p>
            </div>
            <ul className="md:col-span-6 md:border-l md:border-cream/12 md:pl-8">
              {stage.detail.map((d) => (
                <li key={d} className="flex items-start gap-3 border-b border-cream/8 py-2.5 last:border-0">
                  <span
                    aria-hidden
                    className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${stage.human ? 'bg-sage' : 'bg-caramel'}`}
                  />
                  <span className="text-[0.86rem] leading-relaxed text-cream/65">{d}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        {/* Collaboration interface illustration */}
        <div className="mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <SectionLabel tone="light">The working interface</SectionLabel>
            <Note tone="light">Interface illustration — not a transcript of a real session</Note>
          </div>

          <div className="mt-6 grid gap-3 border border-cream/12 bg-coffee/30 p-4 md:grid-cols-[1fr_auto_1fr] md:gap-5 md:p-6">
            <div className="border border-cream/10 bg-espresso p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-caramel">
                  AI draft
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-cream/30">
                  <motion.span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-caramel"
                    animate={reduce ? {} : { opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  Suggested
                </span>
              </div>
              <div className="mt-5 space-y-3" aria-hidden>
                {['Persona draft — awaiting review', 'Insight summary — 4 lines', 'Suggested offer — unverified'].map(
                  (line, i) => (
                    <div key={line} className="flex items-center gap-3">
                      <span className="font-mono text-[0.6rem] text-cream/25">0{i + 1}</span>
                      <span className="flex-1 border-b border-dashed border-cream/15 pb-2 text-[0.78rem] text-cream/45">
                        {line}
                      </span>
                    </div>
                  ),
                )}
              </div>
              <p className="mt-5 font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.14em] text-cream/25">
                No personal data entered · anonymised inputs only
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 py-3 md:px-2">
              <div className="flex flex-col items-center gap-1.5">
                <span aria-hidden className="h-6 w-px bg-cream/20" />
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-sage/50 bg-sage/10 font-mono text-[0.45rem] uppercase tracking-[0.1em] text-sage">
                  Verify
                </span>
                <span aria-hidden className="h-6 w-px bg-cream/20" />
              </div>
              <span className="font-mono text-[0.45rem] uppercase tracking-[0.14em] text-cream/25">
                Human gate
              </span>
            </div>

            <div className="border border-cream/10 bg-espresso p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-sage">
                  Human review
                </span>
                <span className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-cream/30">
                  Owned by the team
                </span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {[
                  { label: 'Accept', desc: 'Sourced and defensible', tone: 'text-sage border-sage/40' },
                  { label: 'Modify', desc: 'Direction right, claim too strong', tone: 'text-caramel border-caramel/40' },
                  { label: 'Reject', desc: 'No evidence in the dataset', tone: 'text-cream/45 border-cream/20' },
                ].map((row) => (
                  <li key={row.label} className="flex items-center justify-between gap-3">
                    <span className={`rounded-full border px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] ${row.tone}`}>
                      {row.label}
                    </span>
                    <span className="flex-1 text-right text-[0.72rem] leading-snug text-cream/40">
                      {row.desc}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.14em] text-cream/25">
                Final decision rests with a person
              </p>
            </div>
          </div>
        </div>

        {/* Evidence placeholders */}
        <div className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <SectionLabel tone="light">AI integrity — evidence to be supplied</SectionLabel>
            <Note tone="light">Intentionally left blank until verified</Note>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {aiEvidenceSlots.map((slot, i) => (
              <Reveal key={slot.label} delay={i * 0.07}>
                <div className="flex h-full flex-col justify-between gap-8 border border-dashed border-cream/20 p-5 md:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-[1.35rem] leading-none text-cream/85">{slot.label}</h3>
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-cream/25">
                      0{i + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-mono text-[0.52rem] uppercase leading-[1.8] tracking-[0.14em] text-caramel/70">
                      {slot.placeholder}
                    </p>
                    <p className="mt-3 text-[0.8rem] leading-[1.7] text-cream/40">{slot.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
