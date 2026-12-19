import { useRef, type CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { heroHighlights } from '../../data/content'
import { useScrollParallax } from '../../hooks/useScrollParallax'
import { Magnetic } from '../ui/Magnetic'
import { ParticleField } from './ParticleField'
import { HeroOrb } from './HeroOrb'
import styles from './Hero.module.css'

interface FloatingChip {
  className: string
  badge: string
  title: string
  detail: string
}

const floatingChips: FloatingChip[] = [
  { className: styles.chip1 ?? '', badge: 'N', title: 'Next.js', detail: 'Hybrid rendering' },
  { className: styles.chip2 ?? '', badge: 'TS', title: 'TypeScript', detail: 'Type-safe code' },
  { className: styles.chip3 ?? '', badge: 'R', title: 'React', detail: 'Interface library' },
  { className: styles.chip4 ?? '', badge: 'AWS', title: 'AWS', detail: 'Cloud infrastructure' },
]

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Hero() {
  const visualRef = useRef<HTMLDivElement>(null)
  const glowARef = useRef<HTMLDivElement>(null)
  const glowBRef = useRef<HTMLDivElement>(null)

  useScrollParallax(visualRef, 26)
  useScrollParallax(glowARef, 70)
  useScrollParallax(glowBRef, -50)

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <ParticleField className={styles.particles ?? ''} />
      <div className={styles.gridOverlay} aria-hidden="true" />
      <div ref={glowARef} className={styles.glowA} aria-hidden="true" />
      <div ref={glowBRef} className={styles.glowB} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.content}>
            <div className={`${styles.badge} ${styles.fadeUp}`} style={delay(40)}>
              <span className="eyebrow">Buildora Studio · Digital Development Agency</span>
            </div>

            <h1 id="hero-title" className={styles.title}>
              <span className={styles.titleLine}>
                <span>We Build</span>
              </span>
              <span className={styles.titleLine}>
                <span className="gradText">Digital Experiences</span>
              </span>
              <span className={styles.titleLine}>
                <span>
                  That Grow{' '}
                  <span className={styles.titleAccent}>
                    Businesses<i className={styles.titleDot}>.</i>
                  </span>
                </span>
              </span>
            </h1>

            <p className={`${styles.lead} ${styles.fadeUp}`} style={delay(500)}>
              Buildora Studio is a full-service digital development agency. We design, build and
              scale high-performance websites, apps and cloud solutions that look exceptional, feel
              effortless and <strong>move your business forward.</strong>
            </p>

            <div className={`${styles.actions} ${styles.fadeUp}`} style={delay(620)}>
              <Magnetic strength={10}>
                <a href="#contact" className="btn btn--primary btn--lg">
                  Get Started
                  <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={7}>
                <a href="#projects" className="btn btn--ghost btn--lg">
                  Explore Our Work
                  <ArrowDown size={17} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </Magnetic>
            </div>

            <ul className={`${styles.highlights} ${styles.fadeUp}`} style={delay(740)}>
              {heroHighlights.map((highlight) => (
                <li key={highlight}>
                  <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div ref={visualRef} className={styles.visual}>
            <div className={styles.orbWrap}>
              <HeroOrb />
              <div className={styles.chips} aria-hidden="true">
                {floatingChips.map((chip) => (
                  <span key={chip.title} className={`${styles.chip} ${chip.className}`}>
                    <span className={styles.chipBadge}>{chip.badge}</span>
                    <span className={styles.chipText}>
                      <strong>{chip.title}</strong>
                      <em>{chip.detail}</em>
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className={styles.scrollCue} aria-label="Scroll down to the About section">
        <span className={styles.mouse} aria-hidden="true" />
        Scroll
      </a>
    </section>
  )
}
