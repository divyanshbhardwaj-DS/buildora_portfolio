import { useCallback, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../config/site'
import { projects, type Project } from '../data/content'
import { ProjectModal } from './ProjectModal'
import { Reveal } from './ui/Reveal'
import { SocialIcon } from './ui/SocialIcon'
import { SpotlightCard } from './ui/SpotlightCard'
import styles from './Projects.module.css'

const GITHUB_URL =
  siteConfig.socials.find((social) => social.key === 'github')?.href ??
  'https://github.com/divyanshbhardwaj-DS'
const GITHUB_LABEL = GITHUB_URL.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
const TOTAL = String(projects.length).padStart(2, '0')

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const closeModal = useCallback(() => setActiveProject(null), [])

  return (
    <section id="projects" className={`section ${styles.projects}`} aria-labelledby="projects-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal className={styles.headMain}>
            <span className="eyebrow">Featured projects</span>
            <h2 id="projects-title" className="sectionTitle">
              Selected work, <span className="gradText">built and shipped.</span>
            </h2>
          </Reveal>

          <Reveal delay={120} variant="right" className={styles.headAside}>
            <p className="sectionLead">
              Real projects from our GitHub — business websites, an AI decision-support platform, a
              campus events app and an interactive AR experiment. Open any card for the case notes,
              live site and source code.
            </p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`textLink ${styles.headLink}`}
            >
              Explore more repositories on GitHub
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              <span className="srOnly">(opens in a new tab)</span>
            </a>
          </Reveal>
        </div>

        <ul className={styles.grid}>
          {projects.map((project, index) => (
            <li key={project.id} className={styles.gridItem}>
              <Reveal delay={(index % 2) * 110} variant="up" className={styles.cell}>
                <SpotlightCard as="article" className={`card cardLift ${styles.card}`}>
                  <div className={styles.chrome}>
                    <span className={styles.dots} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className={styles.liveTag}>{project.liveUrl ? 'Live project' : 'Open source'}</span>
                    <span className={styles.chromeAddr} aria-hidden="true">
                      {project.liveHost ?? GITHUB_LABEL}
                    </span>
                    <span className={styles.indexBadge}>
                      {project.index} / {TOTAL}
                    </span>
                  </div>

                  <div className={styles.media}>
                    <div className={styles.shotWrap}>
                      <img
                        className={styles.shot}
                        src={project.image}
                        alt={project.imageAlt}
                        width={1440}
                        height={900}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>

                  <div className={styles.body}>
                    <span className={styles.category}>{project.category}</span>
                    <h3 className={styles.title}>{project.title}</h3>
                    <p className={styles.summary}>{project.summary}</p>
                    <ul className={styles.stack} aria-label={`${project.title} technology stack`}>
                      {project.stack.map((tech) => (
                        <li key={tech} className="chip">
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <div className={styles.footer}>
                      <span className={styles.viewLabel}>
                        View project
                        <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <span className={styles.footNote}>
                        {project.liveUrl ? 'Live demo + source' : 'Open source'}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={styles.hitArea}
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget
                      setActiveProject(project)
                    }}
                    aria-label={`View details for ${project.title}`}
                  />
                </SpotlightCard>
              </Reveal>
            </li>
          ))}

          <li className={styles.gridItem}>
            <Reveal delay={110} variant="up" className={styles.cell}>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`card cardLift ${styles.moreCard}`}
              >
                <span className={styles.moreBg} aria-hidden="true" />
                <span className={`iconTile ${styles.moreIcon}`} aria-hidden="true">
                  <SocialIcon name="github" size={26} />
                </span>
                <span className={styles.moreEyebrow}>Open source on GitHub</span>
                <span className={styles.moreTitle}>More builds in the repositories</span>
                <span className={styles.moreText}>
                  Autonomous AI agents, real-time chat with video calls, mobility platforms,
                  skill-swap boards and data projects — explore the rest of the code on GitHub.
                </span>
                <span className={styles.moreLink}>
                  {GITHUB_LABEL}
                  <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
                  <span className="srOnly">(opens in a new tab)</span>
                </span>
              </a>
            </Reveal>
          </li>
        </ul>

        <Reveal delay={80} variant="fade" className={styles.sectionFoot}>
          <span>Have a product idea of your own?</span>
          <a href="#contact" className="textLink">
            Let&apos;s turn it into reality
            <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <ProjectModal project={activeProject} onClose={closeModal} returnFocusRef={triggerRef} />
    </section>
  )
}
