import { useRef, type RefObject } from 'react'
import { ArrowUpRight, Check, Info, X } from 'lucide-react'
import { projects, type Project } from '../data/content'
import { useDialog } from '../hooks/useDialog'
import { SocialIcon } from './ui/SocialIcon'
import styles from './ProjectModal.module.css'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
  returnFocusRef?: RefObject<HTMLElement | null>
}

const TOTAL = String(projects.length).padStart(2, '0')

export function ProjectModal({ project, onClose, returnFocusRef }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  useDialog(project !== null, onClose, panelRef, returnFocusRef)

  if (!project) return null

  const hasLive = Boolean(project.liveUrl)

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
      >
        <div className={styles.modalBar}>
          <span className={styles.barTag}>
            {hasLive ? 'Live project' : 'Open source'} · {project.category}
          </span>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.media}>
          <img
            className={styles.mediaImg}
            src={project.image}
            alt={project.imageAlt}
            width={1440}
            height={900}
          />
        </div>

        <div className={styles.content}>
          <div className={styles.topMeta}>
            <span className="eyebrow">{project.liveHost ?? 'github.com/divyanshbhardwaj-DS'}</span>
            <span className={styles.num}>
              {project.index} / {TOTAL}
            </span>
          </div>

          <h3 id="project-modal-title" className={styles.title}>
            {project.title}
          </h3>
          <p className={styles.desc}>{project.description}</p>

          <div className={styles.cols}>
            <div>
              <h4 className={styles.subTitle}>What&apos;s inside</h4>
              <ul className={styles.highlights}>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>
                    <span aria-hidden="true">
                      <Check size={13} strokeWidth={2.8} />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={styles.subTitle}>Technology stack</h4>
              <ul className={styles.stack} aria-label="Technology stack">
                {project.stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
              <p className={styles.disclaimer}>
                <Info size={15} aria-hidden="true" />
                <span>
                  Screenshot captured from the live deployment. The live site and source code open
                  in a new tab.
                </span>
              </p>
            </div>
          </div>

          <div className={styles.actions}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                Visit live site
                <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
                <span className="srOnly">(opens in a new tab)</span>
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn ${hasLive ? 'btn--ghost' : 'btn--primary'} ${styles.repoBtn}`}
            >
              <SocialIcon name="github" size={17} />
              View source code
              <span className="srOnly">(opens in a new tab)</span>
            </a>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Back to projects
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
