import { useId } from 'react'
import styles from './Logo.module.css'

interface LogoProps {
  size?: 'md' | 'lg'
  className?: string
  /** Hide the wordmark and render only the mark (e.g. compact contexts). */
  markOnly?: boolean
}

/**
 * Buildora Studio brand lockup.
 * The mark is a faceted "B" built from rounded strokes with an electric
 * blue → cyan gradient on a deep navy tile, echoing the studio's logo.
 */
export function Logo({ size = 'md', className = '', markOnly = false }: LogoProps) {
  const uid = useId().replace(/:/g, '')

  return (
    <span className={`${styles.logo} ${size === 'lg' ? styles.lg : ''} ${className}`}>
      <svg
        className={styles.mark}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#0e1d44" />
            <stop offset="0.55" stopColor="#070d20" />
            <stop offset="1" stopColor="#03050c" />
          </linearGradient>
          <linearGradient id={`${uid}-edge`} x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#5b9bff" stopOpacity="0.65" />
            <stop offset="0.5" stopColor="#2f6bff" stopOpacity="0.18" />
            <stop offset="1" stopColor="#22e3ff" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id={`${uid}-stroke`} x1="14" y1="11" x2="33" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#3f7dff" />
            <stop offset="0.55" stopColor="#249dff" />
            <stop offset="1" stopColor="#22e3ff" />
          </linearGradient>
          <radialGradient id={`${uid}-halo`} cx="0.78" cy="0.16" r="0.6">
            <stop offset="0" stopColor="#2f9bff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#2f9bff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0.75" y="0.75" width="42.5" height="42.5" rx="12.5" fill={`url(#${uid}-bg)`} />
        <rect x="0.75" y="0.75" width="42.5" height="42.5" rx="12.5" fill={`url(#${uid}-halo)`} />
        <rect x="0.75" y="0.75" width="42.5" height="42.5" rx="12.5" stroke={`url(#${uid}-edge)`} strokeWidth="1.5" />

        {/* Stylised "B" built from rounded strokes */}
        <path
          d="M15 12h8a4.6 4.6 0 0 1 0 9.2h-8M15 21.2h9a5.4 5.4 0 0 1 0 10.8h-9M15 12v20"
          stroke={`url(#${uid}-stroke)`}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Accent spark */}
        <circle cx="32.4" cy="11.4" r="1.9" fill="#22e3ff" />
        <circle cx="32.4" cy="11.4" r="4.2" fill="#22e3ff" opacity="0.18" />
      </svg>

      {!markOnly && (
        <span className={styles.word}>
          <span className={styles.wordMain}>Buildora</span>
          <span className={styles.wordSub}>Studio</span>
        </span>
      )}
    </span>
  )
}
