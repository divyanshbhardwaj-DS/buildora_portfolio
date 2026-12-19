import type { ElementType, PointerEvent, ReactNode } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  as?: ElementType
}

/**
 * Card container with a cursor-following radial highlight.
 * Pointer position is written to CSS custom properties (--mx / --my)
 * and consumed by `.spotlight::before` in the global stylesheet.
 */
export function SpotlightCard({ children, className = '', as: Tag = 'div' }: SpotlightCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <Tag className={`spotlight ${className}`} onPointerMove={handlePointerMove}>
      {children}
    </Tag>
  )
}
