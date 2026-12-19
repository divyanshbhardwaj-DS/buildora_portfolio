export type SocialKey = 'github' | 'instagram' | 'facebook' | 'linkedin' | 'x'

export interface SocialLink {
  key: SocialKey
  label: string
  href: string
}

const env = import.meta.env

/**
 * Central, environment-driven configuration.
 * Anything that may change per deployment (email, socials, form endpoint, domain)
 * lives here so it can be updated without touching UI components.
 */
export const siteConfig = {
  name: 'Buildora Studio',
  shortName: 'Buildora',
  tagline: 'We build websites that build brands.',
  url: (env.VITE_SITE_URL ?? 'https://buildorastudio.com').replace(/\/+$/, ''),
  email: env.VITE_CONTACT_EMAIL ?? 'buildora.studio01@gmail.com',
  /** Optional form backend. When empty, the form falls back to a pre-filled email draft. */
  contactEndpoint: env.VITE_CONTACT_ENDPOINT ?? '',
  responseTime: 'We usually reply within 2 business days.',
  socials: [
    { key: 'github', label: 'GitHub', href: env.VITE_SOCIAL_GITHUB ?? 'https://github.com/Divyanshbhardwaj-DS' },
    { key: 'instagram', label: 'Instagram', href: env.VITE_SOCIAL_INSTAGRAM ?? 'https://instagram.com/buildorastudio' },
    { key: 'facebook', label: 'Facebook', href: env.VITE_SOCIAL_FACEBOOK ?? 'https://facebook.com/buildorastudio' },
    { key: 'linkedin', label: 'LinkedIn', href: env.VITE_SOCIAL_LINKEDIN ?? '' },
    { key: 'x', label: 'X', href: env.VITE_SOCIAL_X ?? '' },
  ].filter((social): social is SocialLink => social.href.trim().length > 0),
} as const

export type SiteConfig = typeof siteConfig
