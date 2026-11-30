import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { Logo } from './Logo'

/** Cinematic brand-film opening: the mark draws itself, the counter runs,
 *  then two panels part to reveal the café. Plays once per session. */
export function Preloader() {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    return sessionStorage.getItem('kyc-intro') === 'played'
  })
  const start = useRef<number>(0)

  useEffect(() => {
    if (done) {
      document.body.style.overflow = ''
      return
    }
    document.body.style.overflow = 'hidden'
    let frame = 0
    const tick = (now: number) => {
      if (!start.current) start.current = now
      const progress = Math.min((now - start.current) / 1750, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * 100))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        sessionStorage.setItem('kyc-intro', 'played')
        window.setTimeout(() => setDone(true), 420)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      document.body.style.overflow = ''
    }
  }, [done])

  useEffect(() => {
    if (!done) return
    document.body.style.overflow = ''
    window.scrollTo(0, 0)
    window.dispatchEvent(new Event('kyc:intro-done'))
  }, [done])

  return (
    <AnimatePresence>
      {!done && !reduce && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-espresso"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 } }}
          aria-hidden
        >
          <div className="relative z-10 flex flex-col items-center gap-7 px-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="scale-125 md:scale-150"
            >
              <Logo tone="light" size={54} wordmark wordmarkSize={11} animate />
            </motion.div>
            <motion.span
              aria-hidden
              className="h-10 w-px origin-top bg-gradient-to-b from-caramel/70 to-transparent"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.p
              className="font-mono text-[0.6rem] uppercase tracking-[0.42em] text-cream/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              UPES · School of Business
            </motion.p>
            <div className="mt-2 h-px w-40 overflow-hidden bg-cream/15 md:w-56">
              <motion.div
                className="h-full bg-caramel"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.75, ease: 'easeInOut' }}
              />
            </div>
            <span className="font-mono text-[0.62rem] tabular-nums tracking-[0.28em] text-cream/40">
              {String(count).padStart(3, '0')}
            </span>
          </div>

          <motion.div
            className="absolute inset-x-0 top-0 z-0 h-1/2 bg-coffee"
            initial={{ y: 0 }}
            exit={{ y: '-100%', transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] } }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 z-0 h-1/2 bg-coffee"
            initial={{ y: 0 }}
            exit={{ y: '100%', transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] } }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
