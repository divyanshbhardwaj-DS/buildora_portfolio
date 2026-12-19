import { allTechnologies } from '../data/content'
import styles from './ToolkitMarquee.module.css'

function TechGroup({ clone = false }: { clone?: boolean }) {
  return (
    <ul className={`${styles.group} ${clone ? styles.clone : ''}`} aria-hidden={clone ? 'true' : undefined}>
      {allTechnologies.map((tech) => (
        <li key={tech} className={styles.item}>
          {tech}
        </li>
      ))}
    </ul>
  )
}

/** Slim marquee band that bridges the hero and the About section. */
export function ToolkitMarquee() {
  return (
    <section className={styles.band} aria-label="Technologies we build with">
      <div className={`container ${styles.inner}`}>
        <p className={styles.label}>Tools we build with</p>
        <div className={styles.marquee}>
          <div className={styles.track}>
            <TechGroup />
            <TechGroup clone />
          </div>
        </div>
      </div>
    </section>
  )
}
