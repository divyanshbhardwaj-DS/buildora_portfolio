# Buildora Studio — Portfolio Website

A fast, accessible, single-page portfolio and agency site for **Buildora Studio**, a digital development agency. Built with React 19, TypeScript, Vite and hand-written CSS Modules, with a dark midnight-navy + electric blue/cyan visual identity.

> **Content honesty note:** every project in "Featured Projects" is a real, open-source build published on the studio's GitHub profile ([`Divyanshbhardwaj-DS`](https://github.com/Divyanshbhardwaj-DS)) with a live deployment, a source repository, and a screenshot captured from the live site. There are no invented testimonials, client counts, metrics or case-study results on this site. See [Content & asset notes](#content--asset-notes) for what still needs real business input.

---

## Quick start

Requirements: Node.js **20.19+ or 22.12+** (tested on Node 22.23) and npm.

```bash
npm install        # install dependencies
npm run dev        # start the local dev server (http://localhost:5173)
npm run build      # type-check and build for production into dist/
npm run preview    # serve the production build locally (http://localhost:4173)
npm run lint       # run oxlint
npm run typecheck  # run TypeScript project build without emitting
```

Other scripts: `npm run preview -- --port 4173 --strictPort`.

---

## Configuration

All runtime-configurable values live in [`src/config/site.ts`](src/config/site.ts) and can be overridden with environment variables. Copy [`.env.example`](.env.example) to `.env.local` and edit as needed. Environment variables are inlined at **build time**, so rebuild/redeploy after changing them.

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_SITE_URL` | Public site origin | `https://buildorastudio.com` (placeholder, unverified) |
| `VITE_CONTACT_EMAIL` | Enquiry inbox / displayed email | `buildora.studio01@gmail.com` |
| `VITE_CONTACT_ENDPOINT` | Optional JSON form backend (POST) | _(empty → mailto fallback)_ |
| `VITE_SOCIAL_GITHUB` | GitHub profile URL | `https://github.com/Divyanshbhardwaj-DS` |
| `VITE_SOCIAL_INSTAGRAM` | Instagram profile URL | `https://instagram.com/buildorastudio` |
| `VITE_SOCIAL_FACEBOOK` | Facebook page URL | `https://facebook.com/buildorastudio` |
| `VITE_SOCIAL_LINKEDIN` | LinkedIn URL | _(empty → icon hidden)_ |
| `VITE_SOCIAL_X` | X (Twitter) URL | _(empty → icon hidden)_ |

### Contact form behaviour

- **Client-side validation** on blur and submit (name, valid email, project type, budget, message 10–1200 characters), with inline messages wired via `aria-describedby`, `aria-invalid`, focus moved to the first invalid field, and `role="alert"` error states.
- **Spam protection:** a hidden honeypot field (`company`). Submissions that fill it silently receive a fake success state and are never sent.
- **With `VITE_CONTACT_ENDPOINT` set:** the form POSTs JSON to the endpoint (15 s timeout) and shows a success panel on a 2xx response.
- **Without an endpoint (default):** the form opens a pre-filled `mailto:` draft addressed to `VITE_CONTACT_EMAIL` and shows a "One last step" panel where the visitor can reopen the draft, copy the message details to the clipboard, or start over.
- **On failure:** an inline alert keeps all form values intact so the visitor can retry or email directly.

To receive real submissions without a backend, point `VITE_CONTACT_ENDPOINT` at a form service (e.g. Formspree, Basin, Web3Forms) or your own API. The payload shape is:

```json
{ "name": "…", "email": "…", "projectType": "…", "budget": "…", "message": "…", "_gotcha": "" }
```

CORS must allow `POST` from your site's origin with `Content-Type: application/json`.

---

## Project structure

```text
.
├── index.html                  # SEO metadata, Open Graph/Twitter, JSON-LD, icons, noscript fallback
├── public/
│   ├── favicon.svg             # Brand mark
│   ├── apple-touch-icon.png    # 180×180 (rendered from the logo)
│   ├── og-image.png            # 1200×630 social share card
│   ├── projects/               # Live-site screenshots for the five featured projects (1440×900)
│   ├── site.webmanifest        # PWA manifest (name, theme colour, icon)
│   ├── robots.txt              # Allow all + sitemap reference
│   └── sitemap.xml             # Single-URL sitemap
├── src/
│   ├── App.tsx                 # Skip link, Navbar, <main> sections, Footer
│   ├── main.tsx                # Font imports, global CSS, StrictMode mount
│   ├── config/site.ts          # Env-driven site configuration
│   ├── data/content.ts         # All copy, services, projects, tech stack, process, form options
│   ├── styles/global.css       # Design tokens, resets, buttons, cards, utilities, reduced-motion rules
│   ├── hooks/                  # useDialog (focus trap/Escape/scroll lock), useScrollSpy, useScrolled,
│   │                           # useScrollParallax, usePrefersReducedMotion
│   ├── lib/contact.ts          # Validation, mailto builder, endpoint/mailto submission logic
│   └── components/
│       ├── Navbar.tsx          # Fixed glass nav, scroll progress bar, scroll-spy, mobile overlay menu
│       ├── Hero/               # Headline, CTAs, animated orb + particle canvas visuals, magnetic buttons
│       ├── ToolkitMarquee.tsx  # Infinite technology ticker
│       ├── About.tsx           # Intro, mission, vision, why work with us, pillars
│       ├── Services.tsx        # Six service cards with capabilities
│       ├── Projects.tsx        # Real project cards (live screenshots) + GitHub profile card
│       ├── ProjectModal.tsx    # Dialog with case study details, live/source links, focus trap
│       ├── WhyChoose.tsx       # Five differentiators
│       ├── Process.tsx         # Discover → Design → Develop → Deploy timeline
│       ├── Technologies.tsx    # Grouped stack (Frontend, Backend & CMS, Data & Cloud, Design & Tooling)
│       ├── Contact.tsx         # Info column + validated enquiry form with status/result panels
│       ├── Footer.tsx          # Brand, sitemap links, social icons, dynamic year, back-to-top
│       └── ui/                 # Logo, Reveal, Magnetic, SpotlightCard, SocialIcon, SocialLinks
└── .env.example
```

### Editing content

Nearly all copy lives in [`src/data/content.ts`](src/data/content.ts) — nav items, about copy, services, projects, differentiators, process steps, technology groups, and contact form options. Contact details, social URLs and the form endpoint live in [`src/config/site.ts`](src/config/site.ts) and are driven by environment variables.

Each entry in `projects` holds the card copy and case-study details (`title`, `category`, `summary`, `description`, `highlights`, `stack`), a screenshot in `public/projects/` (`image`, `imageAlt`), and links (`liveUrl`, `repoUrl`) that are verified live. To feature another repository, add an entry with a fresh screenshot and only include URLs that resolve.

---

## Design & engineering notes

- **Stack:** React 19 + TypeScript 7 + Vite 8 + `lucide-react` icons + self-hosted variable fonts (`Inter`, `Space Grotesk`, `JetBrains Mono` via `@fontsource-variable/*`, bundled locally — no external font requests). Styling is hand-written CSS with custom properties in `global.css` and per-component CSS Modules; no CSS framework.
- **Visual language:** deep black/midnight navy surfaces, electric blue → cyan gradients, fine grid/noise textures, subtle glows, selective glass panels, mono uppercase eyebrow labels, display typography with tight tracking.
- **Motion & interaction:** IntersectionObserver reveal animations (`Reveal`), rAF-throttled scroll hooks, scroll progress bar, hero canvas particle field + animated orb, pointer-tracking spotlight cards, magnetic CTA buttons, parallax accents, hover states on cards and links, smooth anchor scrolling.
- **`prefers-reduced-motion: reduce`:** all reveal animations resolve to fully visible content immediately, marquees and animated visuals stop, parallax/magnetic effects are disabled and smooth scrolling is turned off. Canvas visuals also respect the media query.
- **Accessibility:** semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, one `h1`, labelled sections/regions, visible `:focus-visible` rings, mobile menu and project modal built as focus-trapped dialogs (`role="dialog"`, `aria-modal`, Escape to close, backdrop click, background scroll lock, focus restored to the trigger, `aria-expanded` on the menu button), `aria-current="location"` on the active nav item, descriptive `aria-label`s on icon-only links, and live regions (`role="status"` / `role="alert"`) for form results and errors.
- **Responsive:** fluid type and spacing with per-section breakpoints between 1100 px and 420 px. Verified at 320, 360, 390, 768, 1024, 1440 and 1920 px wide with no horizontal overflow.
- **SEO:** descriptive title and meta description, canonical URL, Open Graph + Twitter cards with a generated 1200×630 image, `ProfessionalService` JSON-LD, `robots.txt`, `sitemap.xml`, web manifest, theme-color, and a `<noscript>` message.
- **Performance:** no heavy animation or UI libraries; CSS animations and transforms, canvas visuals pause off-screen / for reduced motion, fonts self-hosted with `font-display: swap`, production bundle ≈ 100 kB gzip JS + 19 kB gzip CSS (plus 5 lazy-loaded project screenshots).

---

## Verification checklist

Run after any change:

```bash
npm run lint       # 0 warnings / 0 errors
npm run build      # tsc -b + vite build
npm run preview    # smoke-test the production build
```

Manually confirm before going live:

- [ ] Replace the placeholder domain in `index.html`, `public/robots.txt` and `public/sitemap.xml` (and set `VITE_SITE_URL`).
- [ ] Set a real `VITE_CONTACT_ENDPOINT` (or keep the mailto fallback) and send a test enquiry.
- [ ] Add any additional social profiles via `VITE_SOCIAL_*`.
- [ ] Re-check that each live demo and repository link in `projects` still resolves.

---

## Content & asset notes

- **Logo:** no logo file existed in the repository. The Buildora Studio logo is recreated as an inline SVG component ([`src/components/ui/Logo.tsx`](src/components/ui/Logo.tsx)) from the described brand direction: black/navy rounded tile, white "Buildora / Studio" wordmark, and an electric blue → cyan "B" monogram. `public/favicon.svg`, `public/apple-touch-icon.png` and the share card use the same mark. Swap in the official SVG/PNG files if you have them.
- **Brand details:** the contact email is `buildora.studio01@gmail.com` (override with `VITE_CONTACT_EMAIL`). The GitHub link points to the studio's real GitHub profile (`https://github.com/Divyanshbhardwaj-DS`). The Instagram and Facebook defaults are placeholders — replace them with the studio's real profiles (or set `VITE_SOCIAL_INSTAGRAM` / `VITE_SOCIAL_FACEBOOK`). The domain `https://buildorastudio.com` is a placeholder and has **not** been verified as registered or live — update the canonical/OG/JSON-LD/sitemap URLs before deploying.
- **Email & social:** LinkedIn and X are intentionally hidden until URLs are configured.
- **Featured projects:** five real projects from the studio's GitHub, each with a live deployment and a source repository — Complete Glass Innovations (`glass-inovation.vercel.app`), Hyderabad Darbar (`restrosite-beta.vercel.app`), DSS-1.0 — The 4 PM Spike (`4pmspike.vercel.app`), CampusClub Event Manager (`event-manager-hazel-tau.vercel.app`) and Virtual Hookah Bar (`hookah-bar-alpha.vercel.app`). Descriptions and "What's inside" highlights are sourced from each repository's README; screenshots in `public/projects/` are captured from the live deployments at 1440×900. The card links open the live site and GitHub source in a new tab, and no invented results or metrics are shown.
- **Social share image:** `public/og-image.png` is a self-contained 1200×630 card generated from the site's brand system.

---

## Deployment

This is a static single-page site — deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, S3/CloudFront, etc.).

1. Set any `VITE_*` environment variables in your host's build settings.
2. Build command: `npm run build`; output directory: `dist`.
3. Update the domain references listed in the checklist above.
4. Optional: add long-cache headers for `/assets/*` (filenames are content-hashed). `index.html` is a single page with hash anchors, so no SPA rewrite rules are required.

---

## Remaining follow-ups

- Official logo/brand assets and a verified production domain.
- Real form backend endpoint (Formspree/own API) plus spam protection beyond the honeypot if traffic grows.
- Real case-study outcomes and metrics, if the owners of the featured projects want to publish them.
- Optional additions when real material exists: analytics, a privacy policy page, and real Instagram/Facebook/LinkedIn/X profiles.
