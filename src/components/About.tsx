import { Check, Compass, Eye } from 'lucide-react'
import { aboutContent } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SpotlightCard } from './ui/SpotlightCard'
import styles from './About.module.css'

export function About() {
  const { eyebrow, titleBefore, titleHighlight, paragraphs, pillars, mission, vision, reasons } =
    aboutContent

  return (
    <section id="about" className={`section ${styles.about}`} aria-labelledby="about-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal className={styles.headLeft}>
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="about-title" className={styles.headTitle}>
              {titleBefore} <span className="gradText">{titleHighlight}</span>
            </h2>
          </Reveal>
          <Reveal delay={120} variant="right">
            <p className={styles.headCopy}>{paragraphs[0]}</p>
          </Reveal>
        </div>

        <div className={styles.body}>
          <Reveal className={styles.left} variant="left">
            <p className={styles.copy}>{paragraphs[1]}</p>

            <ul className={styles.pillars}>
              {pillars.map((pillar, index) => (
                <li key={pillar.label} className={styles.pillar}>
                  <span className={styles.pillarIndex}>0{index + 1}</span>
                  <h3 className={styles.pillarLabel}>{pillar.label}</h3>
                  <p className={styles.pillarDetail}>{pillar.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className={styles.pvStack}>
            <Reveal delay={100} variant="right">
              <SpotlightCard className={`card cardLift ${styles.pvCard}`}>
                <span className={styles.pvIcon} aria-hidden="true">
                  <Compass size={24} strokeWidth={1.8} />
                </span>
                <div>
                  <span className={styles.pvTag}>What drives us</span>
                  <h3 className={styles.pvTitle}>{mission.title}</h3>
                  <p className={styles.pvBody}>{mission.body}</p>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={190} variant="right">
              <SpotlightCard className={`card cardLift ${styles.pvCard}`}>
                <span className={styles.pvIcon} aria-hidden="true">
                  <Eye size={24} strokeWidth={1.8} />
                </span>
                <div>
                  <span className={styles.pvTag}>Where we are headed</span>
                  <h3 className={styles.pvTitle}>{vision.title}</h3>
                  <p className={styles.pvBody}>{vision.body}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>

        <Reveal className={styles.reasonsWrap} variant="scale">
          <SpotlightCard className={`card ${styles.reasons}`}>
            <div className={styles.reasonsIntro}>
              <span className={styles.reasonsEyebrow}>The Buildora difference</span>
              <h3 className={styles.reasonsTitle}>Why businesses work with us</h3>
              <p className={styles.reasonsText}>
                No bloated teams, no mystery process. You get a focused partner who keeps things
                clear, builds things properly and stays invested in the outcome.
              </p>
            </div>

            <ul className={styles.reasonsList}>
              {reasons.map((reason) => (
                <li key={reason} className={styles.reason}>
                  <span className={styles.reasonCheck} aria-hidden="true">
                    <Check size={14} strokeWidth={2.6} />
                  </span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}
