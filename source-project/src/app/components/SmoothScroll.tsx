import Lenis from 'lenis'
import { useEffect } from 'react'

/**
 * Weighted, inertia-based scrolling for the whole document, with anchor links
 * resolved through it. Disabled entirely for reduced-motion users, and held
 * still while the opening sequence or the mobile menu owns the page.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Keep the weighted feel but stay glued to the input: a low lerp (and a
    // long duration) is what makes smooth scrolling read as "lag".
    const lenis = new Lenis({
      lerp: 0.17,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      autoRaf: false,
      anchors: false,
    })

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    const introPlayed = sessionStorage.getItem('kyc-intro') === 'played'
    if (!introPlayed) lenis.stop()

    const onIntroDone = () => lenis.start()
    window.addEventListener('kyc:intro-done', onIntroDone)

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest('a[href^="#"]')
      if (!anchor) return
      const id = anchor.getAttribute('href')
      if (!id || id === '#') return
      const target = document.querySelector(id)
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target as HTMLElement, { offset: -78, duration: 0.85 })
      history.replaceState(null, '', id)
    }
    document.addEventListener('click', onClick)

    const onVisibility = () => (document.hidden ? lenis.stop() : lenis.start())
    document.addEventListener('visibilitychange', onVisibility)

    const lock = () => lenis.stop()
    const unlock = () => lenis.start()
    window.addEventListener('kyc:lock', lock)
    window.addEventListener('kyc:unlock', unlock)

    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('click', onClick)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('kyc:lock', lock)
      window.removeEventListener('kyc:unlock', unlock)
      window.removeEventListener('kyc:intro-done', onIntroDone)
      lenis.destroy()
    }
  }, [])

  return null
}
