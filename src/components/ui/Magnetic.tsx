import { useRef, type PointerEvent, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

interface MagneticProps {
  children: ReactNode
  /** Maximum pixel offset towards the cursor. */
  strength?: number
  className?: string
}

/**
 * Subtle magnetic hover effect for CTAs. Only responds to fine mouse pointers
 * and is disabled when reduced motion is preferred.
 */
export function Magnetic({ children, strength = 9, className = '' }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  const handleMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    const x = Math.max(-1, Math.min(1, relX)) * strength
    const y = Math.max(-1, Math.min(1, relY)) * strength * 0.7
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
  }

  const handleLeave = () => {
    const el = ref.current
    if (el) el.style.transform = ''
  }

  return (
    <span
      ref={ref}
      className={`magnetic ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
    >
      {children}
    </span>
  )
}
