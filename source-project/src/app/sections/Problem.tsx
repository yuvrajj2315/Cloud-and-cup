import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'

import { asset } from '../lib/asset'
import { hypotheses, problemIssues } from '../lib/data'
import { Lede, Note, Reveal, SectionLabel, SplitLines } from '../components/ui'

export function Problem() {
  const imageRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const [open, setOpen] = useState(0)

  return (
    <section id="problem" className="relative scroll-mt-24 bg-cream py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="01">The problem</SectionLabel>
            </Reveal>
            <h2 className="display mt-7 text-[clamp(2.6rem,1rem+6vw,6.4rem)] text-espresso">
              <SplitLines text="A café is more than coffee." />
              <span className="mt-1 block italic text-coffee/55">
                <SplitLines text="It is an experience." delay={0.25} />
              </span>
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-5 lg:pb-3">
            <Reveal delay={0.15}>
              <Lede>
                Before a single menu item was priced, we asked what a café is actually competing
                for on a campus: the study hour, the group catch-up, the quiet reset between
                lectures. Four hypotheses framed the research.
              </Lede>
            </Reveal>
            <Reveal delay={0.25}>
              <Note>
                Hypotheses — tested through a 15-response survey, not yet validated at campus scale
              </Note>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div
              ref={imageRef}
              className="relative aspect-[4/5] overflow-hidden bg-oat md:aspect-[3/4] lg:sticky lg:top-28"
            >
              <motion.div
                className="absolute inset-[-8%]"
                style={{ y: reduce ? 0 : imageY }}
                initial={reduce ? false : { clipPath: 'inset(0% 0% 100% 0%)' }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src={asset('/images/study.jpg')}
                  alt="Two students working at a sage-green banquette in a bright café with charging cables and iced coffee"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(36,26,23,0.55)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                <p className="max-w-[16rem] font-display text-[1.15rem] leading-tight text-cream">
                  The study hour is the product.
                </p>
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-cream/60">
                  Fig. 01
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="border-t border-espresso/15">
              {hypotheses.map((item, i) => {
                const isOpen = open === i
                return (
                  <Reveal as="li" key={item.number} delay={i * 0.06} className="border-b border-espresso/15">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 py-6 text-left md:gap-6"
                    >
                      <span className="mt-1 font-mono text-[0.62rem] tracking-[0.16em] text-caramel">
                        {item.number}
                      </span>
                      <span>
                        <span className="label block text-espresso/40">{item.label}</span>
                        <span className="mt-2 block font-display text-[clamp(1.5rem,1.1rem+1.1vw,2.15rem)] leading-[1.1] text-espresso transition-colors duration-300 group-hover:text-coffee">
                          {item.title}
                        </span>
                        <motion.span
                          className="block overflow-hidden"
                          initial={false}
                          animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <span className="block max-w-[46ch] pt-3 text-[0.94rem] leading-[1.7] text-espresso/65">
                            {item.body}
                          </span>
                        </motion.span>
                      </span>
                      <span
                        aria-hidden
                        className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-espresso/20 text-espresso/70 transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`}
                      >
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                          <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                  </Reveal>
                )
              })}
            </ul>

            <div className="mt-12">
              <SectionLabel>The two issues that matter</SectionLabel>
              <div className="mt-6 grid gap-px overflow-hidden bg-espresso/15 sm:grid-cols-2">
                {problemIssues.map((issue, i) => (
                  <Reveal key={issue.index} delay={i * 0.08} className="bg-cream">
                    <div className="group h-full bg-cream p-6 transition-colors duration-500 hover:bg-oat/50 md:p-7">
                      <span className="font-mono text-[0.6rem] tracking-[0.2em] text-caramel">
                        {issue.index}
                      </span>
                      <h3 className="mt-4 font-display text-[1.9rem] leading-none text-espresso">
                        {issue.title}
                      </h3>
                      <p className="mt-3 text-[0.9rem] leading-[1.7] text-espresso/65">{issue.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 bg-espresso py-16 md:mt-28 md:py-24">
        <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <Reveal>
                <span aria-hidden className="font-display text-5xl leading-none text-caramel">“</span>
                <blockquote className="font-display text-[clamp(1.7rem,1rem+3.2vw,3.9rem)] leading-[1.08] text-cream">
                  We don&rsquo;t want to build just another café. We want to build a café{' '}
                  <span className="italic text-oat">students actually need.</span>
                </blockquote>
              </Reveal>
            </div>
            <div className="lg:col-span-3 lg:pb-2">
              <Reveal delay={0.15}>
                <p className="font-mono text-[0.6rem] uppercase leading-[1.9] tracking-[0.18em] text-cream/40">
                  Project premise
                  <br />
                  UPES · School of Business
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
