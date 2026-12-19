import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type RGB = [number, number, number]

const BLUE: RGB = [54, 122, 255]
const CYAN: RGB = [34, 227, 255]
const ICE: RGB = [150, 242, 255]

const rgba = ([r, g, b]: RGB, alpha: number) => `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`

const mix = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
]

interface OrbitRing {
  rx: number
  ry: number
  tilt: number
  rotSpeed: number
  satSpeed: number
  satOffset: number
  color: RGB
  offset: number
}

/**
 * Signature hero visual: a dotted, slowly rotating data sphere wrapped in
 * glowing orbital rings with trailing satellites and a drifting halo.
 * Mouse movement adds a soft parallax; animation pauses off-screen.
 */
export function HeroOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const host = hostRef.current
    if (!canvas || !host) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0
    let running = false
    let inView = true
    let time = 1.35
    let last = 0
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    /* Fibonacci-distributed points on a unit sphere. */
    const POINT_COUNT = 250
    const spherePoints = Array.from({ length: POINT_COUNT }, (_, i) => {
      const y = 1 - (i / (POINT_COUNT - 1)) * 2
      const radius = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = i * 2.399963229728653
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        accent: i % 11 === 0,
      }
    })

    /* Slow-drifting halo particles around the orb. */
    const halo = Array.from({ length: 44 }, (_, i) => ({
      angle: (i / 44) * Math.PI * 2 + Math.random() * 0.4,
      radius: 0.44 + Math.random() * 0.36,
      speed: (0.05 + Math.random() * 0.12) * (i % 2 === 0 ? 1 : -1),
      size: 0.6 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
      squash: 0.55 + Math.random() * 0.4,
      accent: i % 6 === 0,
    }))

    const resize = () => {
      const rect = host.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const ellipsePoint = (ring: OrbitRing, phi: number, cx: number, cy: number, scale: number) => {
      const lx = Math.cos(phi) * ring.rx * scale
      const ly = Math.sin(phi) * ring.ry * scale
      const cos = Math.cos(ring.tilt)
      const sin = Math.sin(ring.tilt)
      return { x: cx + lx * cos - ly * sin, y: cy + lx * sin + ly * cos }
    }

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height / 2
      const size = Math.min(width, height)
      const R = size * 0.255
      const dotScale = Math.max(0.72, Math.min(2.1, R / 118))
      const px = pointer.x
      const py = pointer.y

      const rings: OrbitRing[] = [
        { rx: 1.44, ry: 0.46, tilt: -0.42 + Math.sin(t * 0.05) * 0.05, rotSpeed: 0.07, satSpeed: 0.52, satOffset: 0.5, color: CYAN, offset: 16 },
        { rx: 1.62, ry: 0.4, tilt: 0.38 + Math.cos(t * 0.04) * 0.06, rotSpeed: -0.05, satSpeed: -0.4, satOffset: 2.4, color: BLUE, offset: 22 },
        { rx: 1.22, ry: 0.72, tilt: 1.08 + Math.sin(t * 0.045) * 0.05, rotSpeed: 0.035, satSpeed: 0.31, satOffset: 4.3, color: ICE, offset: 12 },
      ]

      /* 1 — Ambient glow behind everything */
      const pulse = 1 + Math.sin(t * 1.15) * 0.04
      const glowR = R * 2.25 * pulse
      const glow = ctx.createRadialGradient(cx + px * 6, cy + py * 6, 0, cx + px * 6, cy + py * 6, glowR)
      glow.addColorStop(0, rgba(BLUE, 0.3))
      glow.addColorStop(0.42, rgba(CYAN, 0.11))
      glow.addColorStop(0.74, rgba(BLUE, 0.035))
      glow.addColorStop(1, rgba(BLUE, 0))
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      /* 2 — Outer dashed instrument ring */
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(t * 0.035)
      ctx.beginPath()
      ctx.setLineDash([2 * dotScale, 11 * dotScale])
      ctx.lineDashOffset = -t * 6
      ctx.strokeStyle = 'rgba(132, 196, 255, 0.3)'
      ctx.lineWidth = 1.2
      ctx.arc(0, 0, size * 0.455, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      /* 3 — Back halves of the orbital rings + faint halo */
      rings.forEach((ring) => {
        const rx = cx + px * ring.offset
        const ry = cy + py * (ring.offset * 0.78)
        ctx.save()
        ctx.beginPath()
        ctx.ellipse(rx, ry, ring.rx * R, ring.ry * R, ring.tilt, Math.PI, Math.PI * 2)
        ctx.strokeStyle = rgba(ring.color, 0.2)
        ctx.lineWidth = 1.1
        ctx.stroke()
        ctx.restore()
      })

      halo.forEach((dot) => {
        const angle = dot.angle + t * dot.speed
        const dist = dot.radius * R * 2.2
        const hx = cx + Math.cos(angle) * dist + px * 20
        const hy = cy + Math.sin(angle) * dist * dot.squash + py * 16
        const twinkle = 0.45 + 0.55 * Math.sin(t * 1.4 + dot.phase)
        const color = dot.accent ? CYAN : ICE
        ctx.beginPath()
        ctx.fillStyle = rgba(color, (dot.accent ? 0.62 : 0.3) * twinkle)
        ctx.arc(hx, hy, dot.size * dotScale * (dot.accent ? 1.2 : 0.85), 0, Math.PI * 2)
        ctx.fill()
      })

      /* 4 — Soft silhouette of the sphere */
      const body = ctx.createRadialGradient(cx - R * 0.25 + px * 6, cy - R * 0.3 + py * 5, R * 0.1, cx + px * 6, cy + py * 5, R * 1.12)
      body.addColorStop(0, rgba(BLUE, 0.24))
      body.addColorStop(0.6, rgba(BLUE, 0.07))
      body.addColorStop(1, rgba(BLUE, 0))
      ctx.fillStyle = body
      ctx.beginPath()
      ctx.arc(cx + px * 6, cy + py * 5, R * 1.12, 0, Math.PI * 2)
      ctx.fill()

      /* 5 — Dotted sphere (lat-long rotation with perspective) */
      const yaw = t * 0.21
      const pitch = -0.34 + py * 0.1
      const cosYaw = Math.cos(yaw)
      const sinYaw = Math.sin(yaw)
      const cosPitch = Math.cos(pitch)
      const sinPitch = Math.sin(pitch)
      const sx = cx + px * 7
      const sy = cy + py * 5

      for (const point of spherePoints) {
        const x1 = point.x * cosYaw - point.z * sinYaw
        const z1 = point.x * sinYaw + point.z * cosYaw
        const y2 = point.y * cosPitch - z1 * sinPitch
        const z2 = point.y * sinPitch + z1 * cosPitch

        const perspective = 3.1 / (3.1 - z2)
        const x = sx + x1 * R * perspective
        const y = sy + y2 * R * perspective
        const depth = (z2 + 1) / 2
        const tint = Math.min(1, Math.max(0, (x1 + 1) / 2 + (depth - 0.5) * 0.25))
        const color = mix(BLUE, CYAN, tint)
        const alpha = 0.16 + depth * depth * 0.82
        const radius = (point.accent ? 1.55 : 0.95) * (0.62 + depth * 1.05) * dotScale

        if (point.accent && depth > 0.55) {
          const haloGradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 5)
          haloGradient.addColorStop(0, rgba(CYAN, 0.36 * depth))
          haloGradient.addColorStop(1, rgba(CYAN, 0))
          ctx.fillStyle = haloGradient
          ctx.beginPath()
          ctx.arc(x, y, radius * 5, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.beginPath()
        ctx.fillStyle = rgba(color, alpha)
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      /* 6 — Energy core */
      const coreR = R * 0.52 * pulse
      const core = ctx.createRadialGradient(cx + px * 7, cy + py * 5, 0, cx + px * 7, cy + py * 5, coreR)
      core.addColorStop(0, 'rgba(235, 250, 255, 0.34)')
      core.addColorStop(0.32, rgba(CYAN, 0.16))
      core.addColorStop(0.7, rgba(BLUE, 0.05))
      core.addColorStop(1, rgba(BLUE, 0))
      ctx.fillStyle = core
      ctx.beginPath()
      ctx.arc(cx + px * 7, cy + py * 5, coreR, 0, Math.PI * 2)
      ctx.fill()

      /* 7 — Front halves of rings, satellites and comet trails */
      rings.forEach((ring) => {
        const rx = cx + px * ring.offset
        const ry = cy + py * (ring.offset * 0.78)
        const tilt = ring.tilt + t * ring.rotSpeed

        const gradient = ctx.createLinearGradient(rx - ring.rx * R, ry, rx + ring.rx * R, ry)
        gradient.addColorStop(0, rgba(ring.color, 0.05))
        gradient.addColorStop(0.35, rgba(ring.color, 0.62))
        gradient.addColorStop(0.65, rgba(ring.color, 0.5))
        gradient.addColorStop(1, rgba(ring.color, 0.06))

        ctx.save()
        ctx.beginPath()
        ctx.ellipse(rx, ry, ring.rx * R, ring.ry * R, tilt, 0, Math.PI)
        ctx.strokeStyle = gradient
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.restore()

        const rotatedRing = { ...ring, tilt }
        const phiNow = t * ring.satSpeed + ring.satOffset

        /* Comet trail */
        for (let i = 16; i >= 1; i -= 1) {
          const phi = phiNow - Math.sign(ring.satSpeed) * i * 0.034
          const pos = ellipsePoint(rotatedRing, phi, rx, ry, R)
          const fade = 1 - i / 17
          ctx.beginPath()
          ctx.fillStyle = rgba(ring.color, fade * 0.5)
          ctx.arc(pos.x, pos.y, 2.1 * fade * dotScale, 0, Math.PI * 2)
          ctx.fill()
        }

        /* Satellite */
        const sat = ellipsePoint(rotatedRing, phiNow, rx, ry, R)
        const satGlow = ctx.createRadialGradient(sat.x, sat.y, 0, sat.x, sat.y, 18 * dotScale)
        satGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)')
        satGlow.addColorStop(0.2, rgba(ring.color, 0.85))
        satGlow.addColorStop(0.55, rgba(ring.color, 0.25))
        satGlow.addColorStop(1, rgba(ring.color, 0))
        ctx.fillStyle = satGlow
        ctx.beginPath()
        ctx.arc(sat.x, sat.y, 18 * dotScale, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.fillStyle = '#ffffff'
        ctx.arc(sat.x, sat.y, 2.3 * dotScale, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    const loop = (now: number) => {
      if (!running) return
      if (!last) last = now
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      time += dt

      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06

      drawFrame(time)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (running || reducedMotion || !inView || document.hidden) return
      running = true
      last = 0
      raf = requestAnimationFrame(loop)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reducedMotion) return
      const rect = host.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
      if (Math.abs(relX) > 2.2 || Math.abs(relY) > 2.2) return
      pointer.tx = Math.max(-1, Math.min(1, relX))
      pointer.ty = Math.max(-1, Math.min(1, relY))
    }

    const onPointerLeave = () => {
      pointer.tx = 0
      pointer.ty = 0
    }

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }

    resize()
    pointer.x = 0
    pointer.y = 0
    pointer.tx = 0
    pointer.ty = 0

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (!running) drawFrame(time)
    })
    resizeObserver.observe(host)

    let intersectionObserver: IntersectionObserver | undefined
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true
          if (inView) start()
          else stop()
        },
        { threshold: 0.02 },
      )
      intersectionObserver.observe(host)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibility)

    if (reducedMotion) {
      drawFrame(time)
    } else {
      start()
    }

    return () => {
      stop()
      resizeObserver.disconnect()
      intersectionObserver?.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reducedMotion])

  return (
    <div ref={hostRef} style={{ position: 'relative', width: '100%', height: '100%' }}>
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        role="img"
        aria-label="Animated illustration of a glowing digital sphere encircled by orbiting rings and particles."
      />
    </div>
  )
}
