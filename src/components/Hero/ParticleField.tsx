import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  alpha: number
  phase: number
  speed: number
  hue: number
}

/**
 * Decorative ambient particle field rendered behind the hero content.
 * - density adapts to viewport area
 * - pauses when off-screen or when the tab is hidden
 * - renders a single static frame under prefers-reduced-motion
 */
export function ParticleField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const host = canvas.parentElement ?? canvas
    let width = 0
    let height = 0
    let raf = 0
    let running = false
    let inView = true
    let particles: Particle[] = []
    const pointer = { x: -9999, y: -9999, active: false }

    const rand = (min: number, max: number) => min + Math.random() * (max - min)

    const seed = () => {
      const count = Math.min(58, Math.max(24, Math.round((width * height) / 32000)))
      particles = Array.from({ length: count }, (_, index) => ({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-0.1, 0.1),
        vy: rand(-0.17, -0.035),
        r: rand(0.6, 1.8),
        alpha: rand(0.16, 0.5),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.004, 0.011),
        hue: index % 3 === 0 ? 190 : 218,
      }))
    }

    const resize = () => {
      const rect = host.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      if (!running) draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx
          p.y += p.vy
          p.phase += p.speed
          if (p.y < -12) {
            p.y = height + 12
            p.x = rand(0, width)
          }
          if (p.x < -12) p.x = width + 12
          if (p.x > width + 12) p.x = -12
        }

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase)
        ctx.beginPath()
        ctx.fillStyle = `hsla(${p.hue}, 100%, 74%, ${(p.alpha * twinkle).toFixed(3)})`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      /* Delicate constellation lines that follow the pointer. */
      if (pointer.active && !reducedMotion) {
        const reach = 150
        for (const p of particles) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < reach) {
            const alpha = (1 - dist / reach) * 0.2
            ctx.strokeStyle = `rgba(96, 186, 255, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.stroke()
          }
        }
      }
    }

    const loop = () => {
      if (!running) return
      draw()
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (running || reducedMotion || !inView || document.hidden) return
      running = true
      raf = requestAnimationFrame(loop)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }

    resize()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)

    let intersectionObserver: IntersectionObserver | undefined
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true
          if (inView) start()
          else stop()
        },
        { threshold: 0 },
      )
      intersectionObserver.observe(canvas)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibility)

    if (reducedMotion) draw()
    else start()

    return () => {
      stop()
      resizeObserver.disconnect()
      intersectionObserver?.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
