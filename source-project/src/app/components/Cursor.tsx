import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

/** Two-part cursor: a caramel dot and a lagging ring that grows over
 *  interactive elements. Disabled on touch and for reduced motion. */
export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.35 })
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.35 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine || reduce) return
    setEnabled(true)
    document.body.classList.add('has-custom-cursor')

    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, [role="button"], [data-cursor]',
      ) as HTMLElement | null
      if (target) {
        setHovering(true)
        setLabel(target.dataset.cursor || null)
      } else {
        setHovering(false)
        setLabel(null)
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      document.body.classList.remove('has-custom-cursor')
    }
  }, [reduce, x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[80] h-1.5 w-1.5 rounded-full bg-caramel"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovering ? 2.4 : 1 }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[79] flex items-center justify-center rounded-full border border-espresso/25 text-espresso"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? (label ? 84 : 40) : 26,
          height: hovering ? (label ? 84 : 40) : 26,
          backgroundColor: hovering ? 'rgba(185,130,85,0.12)' : 'rgba(185,130,85,0)',
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {label && (
          <span className="label text-[0.5rem] leading-tight text-espresso/80">{label}</span>
        )}
      </motion.div>
    </>
  )
}
