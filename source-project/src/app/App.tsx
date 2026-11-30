import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { SmoothScroll } from './components/SmoothScroll'
import { Business } from './sections/Business'
import { Closing } from './sections/Closing'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Insights } from './sections/Insights'
import { Intelligence } from './sections/Intelligence'
import { Market } from './sections/Market'
import { Problem } from './sections/Problem'
import { Research } from './sections/Research'
import { Responsible } from './sections/Responsible'
import { Timeline } from './sections/Timeline'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 })
  const reduce = useReducedMotion()
  if (reduce) return null
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-caramel"
      style={{ scaleX }}
    />
  )
}

export function App() {
  return (
    <div className="grain min-h-screen bg-cream">
      <a
        href="#problem"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:font-mono focus:text-[0.7rem] focus:uppercase focus:tracking-[0.14em] focus:text-cream"
      >
        Skip to content
      </a>
      <Preloader />
      <SmoothScroll />
      <ScrollProgress />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Problem />
        <Research />
        <Insights />
        <Market />
        <Experience />
        <Intelligence />
        <Business />
        <Timeline />
        <Responsible />
        <Closing />
      </main>
      <Footer />
    </div>
  )
}
