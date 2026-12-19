import { ArrowUpRight } from 'lucide-react'
import { processSteps } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SpotlightCard } from './ui/SpotlightCard'
import styles from './Process.module.css'

export function Process() {
  return (
    <section id="process" className={`section ${styles.process}`} aria-labelledby="process-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal className={styles.headLeft}>
            <span className="eyebrow">How we work</span>
            <h2 id="process-title" className="sectionTitle">
              A clear process from{' '}
              <span className="gradText">first call to launch.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} variant="right" className={styles.headAside}>
            <p className="sectionLead">
              Four focused phases keep momentum high and surprises low. You will always know what
              is happening, what comes next and why it matters.
            </p>
          </Reveal>
        </div>

        <div className={styles.timelineWrap}>
          <div className={styles.rail} aria-hidden="true">
            <span className={styles.railBase} />
            <span className={styles.railFill} />
            <span className={styles.railPulse} />
          </div>

          <ol className={styles.timeline}>
            {processSteps.map((step, index) => {
              const StepIcon = step.icon
              return (
                <li key={step.id} className={styles.stepItem}>
                  <Reveal delay={index * 110} className={styles.stepReveal}>
                    <div className={styles.node} aria-hidden="true">
                      <span>{step.index}</span>
                    </div>

                    <SpotlightCard as="article" className={`card ${styles.card}`}>
                      <div className={styles.cardHead}>
                        <span className={`iconTile ${styles.icon}`} aria-hidden="true">
                          <StepIcon size={22} strokeWidth={1.8} />
                        </span>
                        <span className={styles.phase}>Phase {step.index}</span>
                      </div>

                      <h3 className={styles.cardTitle}>{step.title}</h3>
                      <p className={styles.cardDesc}>{step.description}</p>

                      <ul className={styles.deliverables} aria-label={`${step.title} phase deliverables`}>
                        {step.deliverables.map((item) => (
                          <li key={item}>
                            <span className={styles.bullet} aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>

        <Reveal variant="fade" delay={100} className={styles.footNote}>
          <span>Not sure where your project fits?</span>
          <a href="#contact" className="textLink">
            Tell us what you are building
            <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
