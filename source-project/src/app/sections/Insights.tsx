import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'

import { answerGaps, chartData, personas } from '../lib/data'
import { HorizontalBars, StudyDonut } from '../components/Charts'
import { Counter, Lede, Note, Reveal, SectionLabel, SectionTitle } from '../components/ui'

const personaAccent: Record<string, string> = {
  caramel: 'bg-caramel',
  sage: 'bg-sage',
  oat: 'bg-oat',
  coffee: 'bg-coffee',
}

function ChartFrame({
  tag,
  title,
  question,
  children,
  insight,
  note,
  delay = 0,
  tone = 'dark',
}: {
  tag: string
  title: string
  question: string
  children: React.ReactNode
  insight: string
  note?: string
  delay?: number
  tone?: 'dark' | 'light'
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <figure
        className={`flex h-full flex-col justify-between gap-8 p-6 md:p-8 ${
          tone === 'dark' ? 'bg-paper' : 'bg-coffee'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-caramel">{tag}</span>
            <span
              className={`font-mono text-[0.54rem] uppercase tracking-[0.16em] ${
                tone === 'dark' ? 'text-espresso/35' : 'text-cream/35'
              }`}
            >
              n = 15
            </span>
          </div>
          <figcaption className="mt-5">
            <h3
              className={`font-display text-[1.65rem] leading-none ${
                tone === 'dark' ? 'text-espresso' : 'text-cream'
              }`}
            >
              {title}
            </h3>
            <p
              className={`mt-2 text-[0.8rem] leading-relaxed ${
                tone === 'dark' ? 'text-espresso/50' : 'text-cream/50'
              }`}
            >
              {question}
            </p>
          </figcaption>
          <div className="mt-8">{children}</div>
        </div>
        <div
          className={`border-t pt-4 ${
            tone === 'dark' ? 'border-espresso/12' : 'border-cream/12'
          }`}
        >
          <p
            className={`text-[0.78rem] leading-[1.65] ${
              tone === 'dark' ? 'text-espresso/60' : 'text-cream/55'
            }`}
          >
            {insight}
          </p>
          {note && <Note tone={tone} className="mt-2.5">{note}</Note>}
        </div>
      </figure>
    </Reveal>
  )
}

export function Insights() {
  const [selected, setSelected] = useState<string | null>(null)
  const persona = personas.find((p) => p.id === selected) ?? null
  const gridRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  return (
    <section id="insights" className="relative scroll-mt-24 bg-cream py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="03">Customer insights</SectionLabel>
            </Reveal>
            <SectionTitle className="mt-7">
              <span className="block">What fifteen students</span>
              <span className="mt-1 block italic text-coffee/55">actually told us.</span>
            </SectionTitle>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <Lede>
                Four questions from the questionnaire, shown exactly as answered. Hover a bar to see
                its share of the sample.
              </Lede>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden border border-espresso/12 bg-espresso/12 sm:grid-cols-2 md:mt-16">
          <ChartFrame
            tag="Fig. 01 — Preferred order"
            title={chartData.order.title}
            question={chartData.order.question}
            insight={chartData.order.insight}
          >
            <HorizontalBars data={chartData.order.data} total={chartData.order.total} highlight={0} />
          </ChartFrame>

          <ChartFrame
            tag="Fig. 02 — Selection criteria"
            title={chartData.criteria.title}
            question={chartData.criteria.question}
            insight={chartData.criteria.insight}
            delay={0.08}
          >
            <HorizontalBars data={chartData.criteria.data} total={chartData.criteria.total} />
          </ChartFrame>

          <ChartFrame
            tag="Fig. 03 — Study-friendly café"
            title={chartData.study.title}
            question={chartData.study.question}
            insight={chartData.study.insight}
            delay={0.12}
            tone="light"
          >
            <StudyDonut yes={11} maybe={4} total={15} tone="light" />
          </ChartFrame>

          <ChartFrame
            tag="Fig. 04 — Preferred offers"
            title={chartData.offers.title}
            question={chartData.offers.question}
            insight={chartData.offers.insight}
            note={answerGaps.join(' · ')}
            delay={0.18}
          >
            <HorizontalBars data={chartData.offers.data} total={chartData.offers.total} highlight={0} />
          </ChartFrame>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-espresso/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Note>Source — structured Google Form · 15 UPES student responses · preliminary</Note>
          <Note>Charts reflect raw counts, not percentages of a campus population</Note>
        </div>
      </div>

      {/* Personas — cinematic dark chapter */}
      <div className="mt-20 bg-espresso py-20 md:mt-28 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionLabel index="03.1" tone="light">
                  Tentative personas
                </SectionLabel>
              </Reveal>
              <h3 className="display mt-6 text-[clamp(2.2rem,1rem+3.6vw,4.4rem)] text-cream">
                Four people we think
                <br />
                <span className="italic text-oat/75">we&rsquo;re designing for.</span>
              </h3>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <p className="max-w-[42ch] text-[0.95rem] leading-[1.7] text-cream/60">
                  These are AI-assisted persona hypotheses built from survey fields — not validated
                  customer segments. Each one names the evidence it was drawn from.
                </p>
                <p className="mt-4 font-mono text-[0.56rem] uppercase leading-[1.8] tracking-[0.16em] text-caramel/70">
                  AI-assisted hypothesis · Not a validated segment
                </p>
              </Reveal>
            </div>
          </div>

          <div ref={gridRef} className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
            {personas.map((p, i) => {
              const isSelected = selected === p.id
              return (
                <Reveal key={p.id} delay={i * 0.06}>
                  <button
                    type="button"
                    onClick={() => setSelected(isSelected ? null : p.id)}
                    aria-expanded={isSelected}
                    aria-controls="persona-detail"
                    className={`group relative flex h-full w-full flex-col justify-between gap-8 overflow-hidden border p-5 text-left transition-colors duration-500 md:p-6 ${
                      isSelected
                        ? 'border-caramel/60 bg-coffee'
                        : 'border-cream/12 bg-espresso hover:border-cream/30'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span
                        aria-hidden
                        className={`mt-1 h-2 w-2 rounded-full ${personaAccent[p.colour]}`}
                      />
                      <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-cream/35">
                        0{i + 1}/04
                      </span>
                    </div>
                    <div>
                      <h4 className="font-display text-[1.7rem] leading-[1.02] text-cream">{p.name}</h4>
                      <p className="mt-3 text-[0.82rem] leading-[1.65] text-cream/55">{p.summary}</p>
                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-cream/10 pt-3">
                        <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-caramel/80">
                          {p.spend}
                        </span>
                        <span
                          aria-hidden
                          className={`flex h-6 w-6 items-center justify-center rounded-full border border-cream/20 text-cream/60 transition-transform duration-500 ${isSelected ? 'rotate-45' : 'group-hover:rotate-90'}`}
                        >
                          <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </button>
                </Reveal>
              )
            })}
          </div>

          <AnimatePresence initial={false} mode="wait">
            {persona && (
              <motion.div
                id="persona-detail"
                key={persona.id}
                initial={reduce ? false : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-4 grid gap-8 border border-cream/12 bg-coffee/60 p-6 md:grid-cols-12 md:p-8">
                  <div className="md:col-span-4">
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-caramel">
                      {persona.tag}
                    </p>
                    <h4 className="mt-3 font-display text-[2.2rem] leading-none text-cream">
                      {persona.name}
                    </h4>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {persona.signals.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-cream/20 px-3 py-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-cream/55"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:col-span-5">
                    <p className="font-display text-[1.25rem] leading-[1.45] text-cream/85">
                      {persona.detail}
                    </p>
                  </div>
                  <div className="md:col-span-3">
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-cream/35">
                      Evidence in the dataset
                    </p>
                    <ul className="mt-3 space-y-2">
                      {persona.evidence.map((e) => (
                        <li key={e} className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-cream/60">
                          <span aria-hidden className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-sage" />
                          {e}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-cream/30">
              Click a profile to expand · Hypotheses to be tested with a larger sample
            </p>
            <div className="flex items-center gap-6 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-cream/40">
              <span>
                <Counter to={15} className="text-cream/80" /> responses
              </span>
              <span>
                <Counter to={4} className="text-cream/80" /> personas
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
