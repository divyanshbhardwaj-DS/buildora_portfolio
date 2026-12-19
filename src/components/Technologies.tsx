import { Layers } from 'lucide-react'
import { techGroups } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SpotlightCard } from './ui/SpotlightCard'
import styles from './Technologies.module.css'

export function Technologies() {
  return (
    <section id="technologies" className={`section ${styles.tech}`} aria-labelledby="tech-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <span className="eyebrow">Our technology stack</span>
          </Reveal>
          <Reveal delay={90}>
            <h2 id="tech-title" className="sectionTitle">
              Modern tools, chosen for <span className="gradText">fit — not fashion.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className={styles.headLead}>
              We stay fluent in the technologies behind today&apos;s best digital products — and we
              pick the right combination for your goals, budget and roadmap.
            </p>
          </Reveal>
        </div>

        <div className={styles.grid}>
          {techGroups.map((group, index) => {
            const GroupIcon = group.icon
            return (
              <Reveal key={group.id} delay={(index % 2) * 100} className={styles.cell}>
                <SpotlightCard as="article" className={`card cardLift ${styles.card}`}>
                  <div className={styles.cardHead}>
                    <span className={`iconTile ${styles.icon}`} aria-hidden="true">
                      <GroupIcon size={22} strokeWidth={1.8} />
                    </span>
                    <span className={styles.count}>
                      {String(group.items.length).padStart(2, '0')} tools
                    </span>
                  </div>

                  <h3 className={styles.title}>{group.title}</h3>
                  <p className={styles.blurb}>{group.blurb}</p>

                  <ul className={styles.items} aria-label={`${group.title} technologies`}>
                    {group.items.map((item) => (
                      <li key={item} className={styles.item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>

        <Reveal variant="fade" delay={100}>
          <div className={styles.callout}>
            <span className={styles.calloutIcon} aria-hidden="true">
              <Layers size={18} strokeWidth={1.9} />
            </span>
            <p>
              <strong>Already have a stack?</strong> We also build with WordPress, WooCommerce and
              PHP, and we are happy to adapt to the tools your team already relies on.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
