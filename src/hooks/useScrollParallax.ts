import { useEffect, type RefObject } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Subtle scroll-linked parallax. Writes a `--parallax-y` custom property
 * on the element so CSS stays in control of how it is applied.
 */
export function useScrollParallax<T extends HTMLElement>(
  ref: RefObject<T | null>,
  strength = 36,
): void {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reduced) {
      el.style.removeProperty('--parallax-y')
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return
      const centerOffset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight
      const y = Math.max(-1.2, Math.min(1.2, centerOffset)) * strength
      el.style.setProperty('--parallax-y', `${y.toFixed(2)}px`)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ref, strength, reduced])
}
