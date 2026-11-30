import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

import { Logo } from '../components/Logo'
import { asset } from '../lib/asset'
import { CTA, SplitLines } from '../components/ui'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Translate-only parallax: continuously re-scaling a full-bleed image forces
  // the browser to re-rasterise it every frame, which is the main source of
  // scroll jank on large screens.
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-10%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.2, 0.55])
  // Hold the hero performance until the opening curtains have parted.
  const intro = useRef(
    typeof window !== 'undefined' && sessionStorage.getItem('kyc-intro') !== 'played' ? 2.25 : 0.1,
  ).current

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-espresso text-cream"
      aria-label="Cloud & Cup — introduction"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: imageY }}>
          <img
            src={asset('/images/hero.jpg')}
            alt="Students working on laptops in a warm, sunlit café with a coffee cup in the foreground"
            className="h-full w-full scale-[1.06] object-cover object-[58%_center]"
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,26,23,0.72)_0%,rgba(36,26,23,0.18)_38%,rgba(36,26,23,0.62)_78%,#241A17_100%)]"
        />
        <motion.div aria-hidden className="absolute inset-0 bg-espresso" style={{ opacity: overlayOpacity }} />
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-full bg-[linear-gradient(90deg,rgba(36,26,23,0.65)_0%,rgba(36,26,23,0.1)_55%,transparent_100%)]"
        />
      </div>

      {/* editorial frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-4 bottom-24 top-24 z-[5] hidden border border-cream/15 md:inset-x-6 md:block lg:inset-x-8"
      >
        <span className="absolute -left-px -top-px h-3 w-3 border-l border-t border-caramel/70" />
        <span className="absolute -right-px -top-px h-3 w-3 border-r border-t border-caramel/70" />
        <span className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-caramel/70" />
        <span className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-caramel/70" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center px-5 pb-10 pt-32 md:px-8 lg:px-10">
        <motion.div style={{ y: contentY }} className="max-w-[1080px]">
          <motion.div
            className="mb-8 flex items-center gap-4"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <Logo tone="light" size={42} wordmark={false} animate />
            <span aria-hidden className="h-px w-10 bg-cream/30" />
            <span className="label text-cream/65">Student café research · 2026</span>
          </motion.div>

          <h1 className="display text-[clamp(3.1rem,11.4vw,10.4rem)] text-cream">
            <span className="block">
              <SplitLines text="CLOUD" delay={intro + 0.15} stagger={0.12} onMount />
            </span>
            <span className="block italic text-oat">
              <SplitLines text="& CUP." delay={intro + 0.35} stagger={0.12} onMount />
            </span>
          </h1>

          <motion.div
            className="mt-8 max-w-[34rem] border-l border-caramel/60 pl-5 md:mt-10 md:pl-7"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: intro + 1.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-display text-[clamp(1.35rem,1rem+1.4vw,2.1rem)] leading-[1.24] text-cream/90">
              A café is more than coffee.
              <br />
              <span className="italic text-oat/80">It&rsquo;s an experience built around people.</span>
            </p>
          </motion.div>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4 md:mt-11"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: intro + 1.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <CTA href="#insights" variant="light">
              Explore our research
            </CTA>
            <CTA href="#experience" variant="light" className="border-cream/20">
              Discover the concept
            </CTA>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 border-t border-cream/15 bg-espresso/70">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8 lg:px-10">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-cream/50">
            UPES — School of Business
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cream/55">
            <span>
              <span className="text-caramel">15</span> responses
            </span>
            <span>
              <span className="text-caramel">10</span> variables
            </span>
            <span>
              <span className="text-caramel">03</span> competitors
            </span>
            <span className="hidden sm:inline">Built on evidence, not assumption</span>
          </div>
          <a
            href="#problem"
            className="group inline-flex items-center gap-3 self-start font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cream/60 transition-colors hover:text-cream md:self-auto"
          >
            <span className="relative flex h-7 w-4 items-start justify-center overflow-hidden rounded-full border border-cream/30">
              <motion.span
                aria-hidden
                className="mt-1 h-2 w-[2px] rounded-full bg-caramel"
                animate={reduce ? {} : { y: [0, 10, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
            Scroll
          </a>
        </div>
      </div>
    </section>
  )
}
