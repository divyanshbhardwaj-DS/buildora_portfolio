import type { CSSProperties } from 'react'
import { Check } from 'lucide-react'
import { stackLayers, whyReasons } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SpotlightCard } from './ui/SpotlightCard'
import styles from './WhyChoose.module.css'

const layerTones = ['#22e3ff', '#3d7dff', '#7c6bff', '#38e0a2']
const meterBars = [
  { label: 'LCP', height: '86%' },
  { label: 'CLS', height: '70%' },
  { label: 'INP', height: '78%' },
  { label: 'TTFB', height: '62%' },
]
const rhythmItems = ['Scope agreed', 'Weekly demo', 'Launch handover']

export function WhyChoose() {
  const [feature, performance, scalable, userCentered, communication] = whyReasons

  if (!feature || !performance || !scalable || !userCentered || !communication) return null

  const FeatureIcon = feature.icon
  const PerformanceIcon = performance.icon
  const ScalableIcon = scalable.icon
  const UserIcon = userCentered.icon
  const CommunicationIcon = communication.icon

  return (
    <section id="why-buildora" className={`section ${styles.why}`} aria-labelledby="why-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <span className="eyebrow">Why choose Buildora</span>
          </Reveal>
          <Reveal delay={90}>
            <h2 id="why-title" className="sectionTitle">
              A partner invested in what happens{' '}
              <span className="gradText">after launch, too.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className={styles.lead}>
              From the first workshop to the months after go-live, we make decisions that protect
              your investment — in speed, in clarity and in code that is a pleasure to build on.
            </p>
          </Reveal>
        </div>

        <div className={styles.grid}>
          {/* 01 — Feature card */}
          <Reveal className={`${styles.cell} ${styles.featureCell}`} variant="left">
            <SpotlightCard as="article" className={`card cardLift ${styles.card} ${styles.feature}`}>
              <div className={styles.cardTop}>
                <span className={`iconTile ${styles.icon}`} aria-hidden="true">
                  <FeatureIcon size={24} strokeWidth={1.8} />
                </span>
                <span className={styles.index}>{feature.index}</span>
              </div>
              <span className={styles.featureBadge}>Built on a modern foundation</span>
              <h3 className={styles.title}>{feature.title}</h3>
              <p className={styles.desc}>{feature.description}</p>

              <div className={styles.layers} aria-hidden="true">
                {stackLayers.map((layer, index) => (
                  <div
                    key={layer.label}
                    className={styles.layer}
                    style={{ '--tone': layerTones[index] } as CSSProperties}
                  >
                    <span className={styles.layerIndex}>0{index + 1}</span>
                    <span className={styles.layerLabel}>{layer.label}</span>
                    <span className={styles.layerDetail}>{layer.detail}</span>
                  </div>
                ))}
                <p className={styles.layersCaption}>
                  A typical Buildora stack — chosen to fit your product, not the other way round.
                </p>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 02 — Performance */}
          <Reveal className={`${styles.cell} ${styles.perfCell}`} delay={80}>
            <SpotlightCard
              as="article"
              className={`card cardLift ${styles.card} ${styles.perfCard}`}
            >
              <div className={styles.cardTop}>
                <span className={`iconTile ${styles.icon}`} aria-hidden="true">
                  <PerformanceIcon size={24} strokeWidth={1.8} />
                </span>
                <span className={styles.index}>{performance.index}</span>
              </div>
              <h3 className={styles.title}>{performance.title}</h3>
              <p className={styles.desc}>{performance.description}</p>

              <div className={styles.meters} aria-hidden="true">
                {meterBars.map((meter) => (
                  <div key={meter.label} className={styles.meter}>
                    <span className={styles.meterBar} style={{ height: meter.height }} />
                    <span className={styles.meterLabel}>{meter.label}</span>
                  </div>
                ))}
              </div>
              <p className={styles.metersCaption} aria-hidden="true">
                Core Web Vitals · performance budget from day one
              </p>
            </SpotlightCard>
          </Reveal>

          {/* 03 — Scalable */}
          <Reveal className={`${styles.cell} ${styles.scalableCell}`} delay={150}>
            <SpotlightCard
              as="article"
              className={`card cardLift ${styles.card} ${styles.scalableCard}`}
            >
              <div className={styles.cardTop}>
                <span className={`iconTile ${styles.icon}`} aria-hidden="true">
                  <ScalableIcon size={24} strokeWidth={1.8} />
                </span>
                <span className={styles.index}>{scalable.index}</span>
              </div>
              <h3 className={styles.title}>{scalable.title}</h3>
              <p className={styles.desc}>{scalable.description}</p>

              <div className={styles.planes} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 04 — User-centred */}
          <Reveal className={`${styles.cell} ${styles.userCell}`} delay={80}>
            <SpotlightCard as="article" className={`card cardLift ${styles.card}`}>
              <div className={styles.cardTop}>
                <span className={`iconTile ${styles.icon}`} aria-hidden="true">
                  <UserIcon size={24} strokeWidth={1.8} />
                </span>
                <span className={styles.index}>{userCentered.index}</span>
              </div>
              <h3 className={styles.title}>{userCentered.title}</h3>
              <p className={styles.desc}>{userCentered.description}</p>
            </SpotlightCard>
          </Reveal>

          {/* 05 — Communication */}
          <Reveal className={`${styles.cell} ${styles.commCell}`} delay={150}>
            <SpotlightCard
              as="article"
              className={`card cardLift ${styles.card} ${styles.commCard}`}
            >
              <div className={styles.cardTop}>
                <span className={`iconTile ${styles.icon}`} aria-hidden="true">
                  <CommunicationIcon size={24} strokeWidth={1.8} />
                </span>
                <span className={styles.index}>{communication.index}</span>
              </div>
              <h3 className={styles.title}>{communication.title}</h3>
              <p className={styles.desc}>{communication.description}</p>

              <ul className={styles.rhythm} aria-hidden="true">
                {rhythmItems.map((item) => (
                  <li key={item}>
                    <span>
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
