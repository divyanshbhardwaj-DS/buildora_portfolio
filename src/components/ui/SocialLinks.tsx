import { siteConfig } from '../../config/site'
import { SocialIcon } from './SocialIcon'
import styles from './SocialLinks.module.css'

interface SocialLinksProps {
  className?: string
  size?: 'md' | 'sm'
  label?: string
}

/** Renders the social profiles configured in `src/config/site.ts`. */
export function SocialLinks({ className = '', size = 'md', label = 'Buildora Studio on social media' }: SocialLinksProps) {
  if (siteConfig.socials.length === 0) return null

  return (
    <ul className={`${styles.list} ${size === 'sm' ? styles.sm : ''} ${className}`} aria-label={label}>
      {siteConfig.socials.map((social) => (
        <li key={social.key}>
          <a
            href={social.href}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${siteConfig.name} on ${social.label} (opens in a new tab)`}
          >
            <SocialIcon name={social.key} size={size === 'sm' ? 16 : 18} />
          </a>
        </li>
      ))}
    </ul>
  )
}
