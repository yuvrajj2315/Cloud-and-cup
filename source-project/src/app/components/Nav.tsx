import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { navItems } from '../lib/data'
import { AmbientAudio } from './AmbientAudio'
import { Logo } from './Logo'
import { Magnetic } from './ui'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('home')
  const reduce = useReducedMotion()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      setScrolled(window.scrollY > 80)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.2, 0.6, 1] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    window.dispatchEvent(new Event(open ? 'kyc:lock' : 'kyc:unlock'))
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          scrolled || open
            ? 'border-b border-espresso/10 bg-cream/95'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[74px] max-w-[1500px] items-center justify-between px-5 md:px-8 lg:px-10"
        >
          <a
            href="#home"
            aria-label="Cloud & Cup — back to top"
            className="transition-opacity duration-300 hover:opacity-70"
          >
            <Logo
              tone={scrolled || open ? 'dark' : 'light'}
              size={34}
              wordmark
              wordmarkSize={10.5}
            />
          </a>

          <ul className="hidden items-center gap-6 xl:flex">
            {navItems.slice(1, 9).map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative font-mono text-[0.64rem] uppercase tracking-[0.14em] transition-colors duration-300 ${
                      scrolled ? 'text-espresso/60 hover:text-espresso' : 'text-cream/70 hover:text-cream'
                    } ${isActive && (scrolled ? 'text-espresso' : 'text-cream')}`}
                  >
                    {item.short}
                    <span
                      aria-hidden
                      className={`absolute -bottom-2 left-0 h-px bg-caramel transition-all duration-500 ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <AmbientAudio tone={scrolled || open ? 'dark' : 'light'} />
            <div className="hidden md:block">
              <Magnetic strength={6}>
                <a
                  href="#insights"
                  className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-5 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] transition-colors duration-500 ${
                    scrolled || open
                      ? 'border-espresso/25 text-espresso hover:text-cream'
                      : 'border-cream/35 text-cream hover:text-espresso'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 ${
                      scrolled || open ? 'bg-espresso' : 'bg-cream'
                    }`}
                  />
                  <span className="relative z-10">Explore the project</span>
                </a>
              </Magnetic>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative flex h-10 w-10 items-center justify-center xl:hidden"
            >
              <span className="sr-only">Menu</span>
              <span
                className={`absolute h-[1.5px] w-6 transition-all duration-500 ${open ? 'rotate-45' : '-translate-y-1.5'} ${scrolled || open ? 'bg-espresso' : 'bg-cream'}`}
              />
              <span
                className={`absolute h-[1.5px] w-6 transition-all duration-500 ${open ? '-rotate-45' : 'translate-y-1.5'} ${scrolled || open ? 'bg-espresso' : 'bg-cream'}`}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-espresso px-6 pb-10 pt-28"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ul className="flex flex-col">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.045, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-cream/10"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.6rem] tracking-[0.2em] text-caramel/80">
                        {item.index}
                      </span>
                      <span className="font-display text-[clamp(1.7rem,7vw,2.4rem)] leading-none text-cream transition-colors duration-300 group-hover:text-caramel">
                        {item.label}
                      </span>
                    </span>
                    <span className="font-mono text-cream/25 transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-4 border-t border-cream/10 pt-6">
              <p className="label text-cream/40">UPES · School of Business</p>
              <a
                href="#insights"
                onClick={() => setOpen(false)}
                className="inline-flex w-fit items-center gap-3 rounded-full bg-cream px-6 py-3.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-espresso"
              >
                Explore the project
                <span aria-hidden>→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
