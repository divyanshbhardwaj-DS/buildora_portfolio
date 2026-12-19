/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  readonly VITE_CONTACT_EMAIL?: string
  /** Optional JSON endpoint (Formspree, Web3Forms, or your own API) that accepts a POST. */
  readonly VITE_CONTACT_ENDPOINT?: string
  readonly VITE_SOCIAL_GITHUB?: string
  readonly VITE_SOCIAL_INSTAGRAM?: string
  readonly VITE_SOCIAL_FACEBOOK?: string
  readonly VITE_SOCIAL_LINKEDIN?: string
  readonly VITE_SOCIAL_X?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
