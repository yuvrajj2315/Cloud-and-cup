import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

import { asset } from '../lib/asset'
import { project, team } from '../lib/data'
import { Logo } from '../components/Logo'
import { CTA, Note, Reveal, SectionLabel, SplitLines } from '../components/ui'

export function Closing() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section
      id="about"
      ref={ref}
      className="relative scroll-mt-24 overflow-hidden bg-espresso text-cream"
      aria-label="Conclusion and about the project"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div className="absolute inset-[-8%]" style={{ y: reduce ? 0 : imageY }}>
          <img
            src={asset('/images/social.jpg')}
            alt="Students sharing coffee and dessert at a warm, softly lit café table in the evening"
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </motion.div>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,26,23,0.82)_0%,rgba(36,26,23,0.62)_45%,rgba(36,26,23,0.94)_100%)]"
        />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 pb-20 pt-24 md:px-8 md:pb-24 md:pt-32 lg:px-10 lg:pt-40">
        <Reveal>
          <SectionLabel index="08" tone="light">
            About the project
          </SectionLabel>
        </Reveal>

        <h2 className="display mt-8 max-w-[22ch] text-[clamp(2.3rem,1rem+4.6vw,5rem)] text-cream">
          <SplitLines text="The future of Cloud & Cup starts with understanding its customers." stagger={0.035} />
        </h2>

        <div className="mt-10 grid gap-8 border-t border-cream/18 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="max-w-[44ch] font-display text-[clamp(1.3rem,1.1rem+0.9vw,1.8rem)] leading-[1.35] text-oat/90">
              AI can generate ideas. Customers provide insights.
              <span className="italic text-cream"> Humans make the decisions.</span>
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <p className="font-display text-[2.2rem] leading-none text-cream">Thank you.</p>
            <p className="max-w-[30ch] text-[0.86rem] leading-relaxed text-cream/55 lg:text-right">
              Questions and answers are welcome — the full methodology, dataset and AI log are
              available on request.
            </p>
            <CTA href="#insights" variant="light">
              Revisit the evidence
            </CTA>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border border-cream/15 bg-cream/15 md:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <Reveal key={member.role} delay={i * 0.06} className="bg-espresso/70">
              <div className="flex h-full flex-col justify-between gap-6 p-5 md:p-6">
                <span className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-caramel/80">
                  0{i + 1}
                </span>
                <div>
                  <p className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-cream/40">
                    {member.role}
                  </p>
                  <p className="mt-2 font-display text-[1.3rem] leading-tight text-cream/80">
                    {member.name}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-cream/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Logo tone="light" size={40} wordmark={false} />
            <div>
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-cream/55">
                {project.institution}
              </p>
              <p className="mt-1 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-cream/30">
                {project.course}
              </p>
            </div>
          </div>
          <Note tone="light" className="max-w-[34ch] sm:text-right">
            Research conducted for academic purposes · Team and mentor names to be added by the
            project team
          </Note>
        </div>
      </div>
    </section>
  )
}
