import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SpotlightCard } from './ui/SpotlightCard'
import styles from './Services.module.css'

export function Services() {
  return (
    <section id="services" className={`section ${styles.services}`} aria-labelledby="services-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal className={styles.headLeft}>
            <span className="eyebrow">What we do</span>
            <h2 id="services-title" className="sectionTitle">
              Everything you need to launch and{' '}
              <span className="gradText">grow a digital product.</span>
            </h2>
          </Reveal>

          <Reveal delay={120} variant="right" className={styles.headAside}>
            <p className="sectionLead">
              From the first wireframe to the servers it runs on, Buildora Studio brings strategy,
              design and engineering together under one roof — so you get one accountable team and
              a result that works as good as it looks.
            </p>
            <a href="#contact" className="textLink">
              Discuss your project
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <ul className={styles.grid}>
          {services.map((service, index) => {
            const ServiceIcon = service.icon
            return (
              <li key={service.id} className={styles.cell}>
                <Reveal delay={(index % 3) * 90} variant="up" className={styles.cell}>
                  <SpotlightCard as="article" className={`card cardLift ${styles.card}`}>
                    <span className={styles.index} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className={styles.cardTop}>
                      <span className={`iconTile ${styles.icon}`} aria-hidden="true">
                        <ServiceIcon size={24} strokeWidth={1.8} />
                      </span>
                    </div>

                    <div className={styles.titleRow}>
                      <h3 className={styles.title}>{service.title}</h3>
                      <span className={styles.arrow} aria-hidden="true">
                        <ArrowUpRight size={16} strokeWidth={2} />
                      </span>
                    </div>
                    <p className={styles.desc}>{service.description}</p>

                    <ul className={styles.caps} aria-label={`${service.title} capabilities`}>
                      {service.capabilities.map((capability) => (
                        <li key={capability} className={styles.cap}>
                          {capability}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal variant="fade" delay={80} className={styles.sectionFoot}>
          <span>Not sure which service you need?</span>
          <a href="#contact" className="textLink">
            Tell us the problem — we will point you in the right direction
            <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
