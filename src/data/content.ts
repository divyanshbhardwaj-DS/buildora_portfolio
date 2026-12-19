import {
  Blocks,
  CloudCog,
  Code2,
  Cpu,
  Gauge,
  MessagesSquare,
  PanelsTopLeft,
  PenTool,
  Rocket,
  Scaling,
  Search,
  Smartphone,
  Sparkles,
  Terminal,
  Users,
  type LucideIcon,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export interface NavItem {
  id: string
  label: string
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
]

export const sectionIds = navItems.map((item) => item.id)

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */

export const aboutContent = {
  eyebrow: 'About Buildora',
  titleBefore: 'A digital studio built to turn ambitious ideas into',
  titleHighlight: 'dependable products.',
  paragraphs: [
    'Buildora Studio is a digital development agency that partners with founders, startups and growing businesses to design and build websites, applications and cloud platforms that perform. Strategy, thoughtful design and senior-level engineering sit under one roof — so ideas move from first sketch to live product without getting lost in hand-offs.',
    'We believe great digital products are never just about looks. They should load fast, feel intuitive, rank well and run on architecture that is ready for whatever comes next. That is the standard we hold every build to — and the reason clients stay with us long after launch.',
  ],
  pillars: [
    { label: 'Strategy', detail: 'Clarity before code' },
    { label: 'Design', detail: 'Interfaces people love' },
    { label: 'Engineering', detail: 'Clean, tested, fast' },
    { label: 'Growth', detail: 'Built to scale with you' },
  ],
  mission: {
    title: 'Our Mission',
    body: 'To make world-class design and engineering accessible to businesses of every size — delivering digital products that are fast, useful and built to last.',
  },
  vision: {
    title: 'Our Vision',
    body: 'To be the technology partner businesses turn to when they want a team that cares as much about outcomes as it does about craft.',
  },
  reasons: [
    'One accountable team across strategy, design and development',
    'Clear scope, transparent milestones and plain-English updates',
    'Performance, accessibility and SEO built into every build',
    'Long-term thinking — solutions designed to scale with you',
  ],
}

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */

export interface Service {
  id: string
  title: string
  description: string
  capabilities: string[]
  icon: LucideIcon
}

export const services: Service[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Fast, responsive, search-friendly websites engineered with modern frameworks and clean, maintainable code — from marketing sites to custom WordPress builds.',
    capabilities: ['React & Next.js', 'WordPress & WooCommerce', 'Headless CMS', 'E-commerce'],
    icon: Code2,
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'Research-led interfaces and design systems that turn complex journeys into effortless, on-brand experiences your customers actually enjoy using.',
    capabilities: ['Wireframes & flows', 'UI design systems', 'Interactive prototypes', 'UX audits'],
    icon: PenTool,
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    description:
      'Modernise an outdated site with sharper visuals, smoother navigation, faster load times and a structure that turns visitors into enquiries.',
    capabilities: ['UX & content audit', 'Visual refresh', 'Platform migration', 'Core Web Vitals'],
    icon: PanelsTopLeft,
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Solutions',
    description:
      'Scalable cloud architecture, automated deployment pipelines and managed hosting that stay secure and reliable as your traffic and team grow.',
    capabilities: ['AWS architecture', 'Docker & CI/CD', 'Serverless APIs', 'Monitoring & backups'],
    icon: CloudCog,
  },
  {
    id: 'app-development',
    title: 'App Development',
    description:
      'Cross-platform applications built around real user needs — from a focused MVP to a production-ready product with dashboards, accounts and payments.',
    capabilities: ['Web applications', 'PWAs & mobile-ready UI', 'REST API integration', 'Auth & dashboards'],
    icon: Smartphone,
  },
  {
    id: 'digital-solutions',
    title: 'Digital Solutions',
    description:
      'Custom internal tools, dashboards, automations and integrations that remove busywork and connect the systems your business already runs on.',
    capabilities: ['Custom dashboards', 'Workflow automation', 'Third-party integrations', 'Analytics setup'],
    icon: Sparkles,
  },
]

/* ------------------------------------------------------------------ */
/*  Projects — real, shipped builds from the studio's GitHub           */
/* ------------------------------------------------------------------ */

export interface Project {
  id: string
  index: string
  title: string
  category: string
  /** Short availability label shown on the card and in the detail modal. */
  status: string
  summary: string
  description: string
  highlights: string[]
  stack: string[]
  /** Screenshot of the live deployment, stored in /public/projects. */
  image: string
  imageAlt: string
  /** Deployment host shown in the browser-style strip (live projects only). */
  liveHost?: string
  liveUrl?: string
  repoUrl: string
}

export const projects: Project[] = [
  {
    id: 'glass-innovations',
    index: '01',
    title: 'Complete Glass Innovations',
    category: 'Business Website',
    status: 'Live',
    summary:
      'A conversion-focused site for a family-owned Melbourne glazier — Three.js hero, service-aware quote flow and a private admin dashboard.',
    description:
      'Built for Complete Glass Innovations, a family-owned Melbourne glazier specialising in frameless splashbacks, shower screens, balustrades and same-day glass repairs. The front end pairs a hand-built HTML, CSS and JavaScript interface with a Three.js hero scene, an interactive card deck and 3D tilt effects. Behind it, a Node.js and Express server stores enquiries in SQLite, handles photo uploads for pet-door jobs, rate-limits quote requests and serves a password-protected admin panel — with optional SMTP email and Twilio SMS alerts, all containerised with Docker Compose.',
    highlights: [
      'Service-aware quote form for showers, pet doors, mirrors and splashbacks, with optional photo upload',
      'Three.js hero scene, interactive card deck and 3D tilt effects on a vanilla JS front end',
      'Express API with SQLite storage, rate limiting, an admin dashboard and optional email/SMS alerts',
    ],
    stack: ['JavaScript', 'Three.js', 'Node.js', 'Express', 'SQLite', 'Docker'],
    image: '/projects/glass-innovations.jpg',
    imageAlt:
      'Homepage of the Complete Glass Innovations website with a full-screen glass hero, headline and quote buttons.',
    liveHost: 'glass-inovation.vercel.app',
    liveUrl: 'https://glass-inovation.vercel.app',
    repoUrl: 'https://github.com/divyanshbhardwaj-DS/Glass_Inovation',
  },
  {
    id: 'hyderabad-darbar',
    index: '02',
    title: 'Hyderabad Darbar',
    category: 'Restaurant Website',
    status: 'Live',
    summary:
      'A six-page marketing and ordering site for an authentic Hyderabadi restaurant in Dandenong, Melbourne.',
    description:
      'A modern, mobile-first website for Hyderabad Darbar, an authentic Hyderabadi restaurant in Dandenong. Built with React 19, TypeScript, React Router 7 and Tailwind CSS v4, it spans six routes — Home, Menu, About, Gallery, Catering and Contact — and is driven by a typed menu of eight categories with prices, dietary flags and signature dishes. Framer Motion reveals and Lenis smooth scrolling add polish (both respect reduced motion), while a sticky mobile call/order bar, click-to-call, Google Maps and Restaurant JSON-LD turn visits into orders.',
    highlights: [
      'Six routed pages backed by a typed menu of eight categories, prices and dish flags',
      'Sticky mobile call/order bar, catering enquiry, click-to-call and Google Maps links',
      'Restaurant JSON-LD, Open Graph metadata and reduced-motion-aware scrolling and reveals',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion'],
    image: '/projects/hyderabad-darbar.jpg',
    imageAlt:
      'Homepage of the Hyderabad Darbar restaurant website with a biryani hero image and menu and order buttons.',
    liveHost: 'restrosite-beta.vercel.app',
    liveUrl: 'https://restrosite-beta.vercel.app',
    repoUrl: 'https://github.com/divyanshbhardwaj-DS/Restro',
  },
  {
    id: 'dss-4pm-spike',
    index: '03',
    title: 'DSS-1.0 — The 4 PM Spike',
    category: 'AI Decision Support',
    status: 'Live',
    summary:
      'An offline-first, deterministic Human-AI decision support system for managing campus electricity demand during the 16:00–20:00 peak.',
    description:
      'Built for the AI Synergy Hackathon 2026 (Case 05), DSS-1.0 helps campus energy managers and electricians understand and manage the evening peak-demand window. Three role-based portals — electrician, management and administrator — sit on a FastAPI backend with JWT auth and SQLite/PostgreSQL storage. A deterministic, advisory-only rule engine never switches equipment automatically; it grades data completeness, assesses evidence, explains every recommendation and records overrides in an append-only audit log. Datasets can be imported from CSV, XLSX or JSON, and offline ML forecasts run behind a strict data-suitability gate.',
    highlights: [
      'Three role portals covering field inspection, campus-wide review and account administration',
      'Deterministic, advisory-only decision engine with a 90% completeness gate and 13-point explanations',
      'Dataset import/export, offline ML estimates and an immutable audit trail — 14 automated tests passing',
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'PostgreSQL', 'scikit-learn', 'JavaScript'],
    image: '/projects/dss-4pm-spike.jpg',
    imageAlt:
      'Landing page of DSS-1.0, the Campus Energy Decision Support System, showing electrician, management and administrator portals.',
    liveHost: '4pmspike.vercel.app',
    liveUrl: 'https://4pmspike.vercel.app',
    repoUrl: 'https://github.com/divyanshbhardwaj-DS/4PM-Spike',
  },
  {
    id: 'campusclub-events',
    index: '04',
    title: 'CampusClub Event Manager',
    category: 'Event Management Platform',
    status: 'Live',
    summary:
      'A full-stack college club events platform where students discover and register for events, and admins run everything from a protected dashboard.',
    description:
      'CampusClub is a student events platform for a college club, built with React 18 and Tailwind CSS on the front end and Node.js, Express and SQLite on the back end. Students search and filter events by category, check venue and deadline details and register in seconds with inline validation and duplicate-registration prevention. A JWT-protected admin area adds a stats dashboard, event creation and editing, a registration search table and toast feedback, all backed by a REST API and a seeded SQLite database.',
    highlights: [
      'Student discovery with live search, category filters, event details and validated registration',
      'JWT-protected admin dashboard with stats, event CRUD and registration search and filters',
      'Express REST API with SQLite (better-sqlite3), seed data, a custom 404 page and toast feedback',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Express', 'SQLite', 'JWT'],
    image: '/projects/campusclub-events.jpg',
    imageAlt:
      'Homepage of the CampusClub college event platform with a purple hero, event imagery and a call to explore events.',
    liveHost: 'event-manager-hazel-tau.vercel.app',
    liveUrl: 'https://event-manager-hazel-tau.vercel.app',
    repoUrl: 'https://github.com/divyanshbhardwaj-DS/Event-Manager',
  },
  {
    id: 'virtual-hookah-bar',
    index: '05',
    title: 'Virtual Hookah Bar',
    category: 'Interactive AR Experience',
    status: 'Live',
    summary:
      'A browser-based shisha lounge that uses hand and face tracking to bring a virtual pipe to your lips and exhale simulated smoke.',
    description:
      'Virtual Hookah Bar is a real-time computer-vision experiment that runs entirely in the browser. Built with React 19, TypeScript, Tailwind CSS v4 and MediaPipe Tasks Vision, it tracks your hand to pick up a virtual pipe and follows facial gestures to detect an inhale and render thick, organic smoke plumes on exhale. Four lounge pieces — Classic Sultan, Obsidian Royale, Cyber Shisha and Minimalist Frost — can be explored with the camera or in a no-camera simulation mode, and all camera processing stays on the device.',
    highlights: [
      'Hand and face landmark tracking with MediaPipe Tasks Vision in real time',
      'Inhale and exhale gestures drive bubbling water and simulated smoke plumes',
      'Camera-free simulation mode, four lounge pieces and fully client-side processing',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'MediaPipe'],
    image: '/projects/virtual-hookah-bar.jpg',
    imageAlt:
      'Landing page of Virtual Hookah Bar with a dark hero, gradient headline, virtual lounge buttons and four shisha cards.',
    liveHost: 'hookah-bar-alpha.vercel.app',
    liveUrl: 'https://hookah-bar-alpha.vercel.app',
    repoUrl: 'https://github.com/divyanshbhardwaj-DS/Hookah_Bar',
  },
]

/* ------------------------------------------------------------------ */
/*  Why choose Buildora                                                */
/* ------------------------------------------------------------------ */

export interface Reason {
  id: string
  index: string
  title: string
  description: string
  icon: LucideIcon
}

export const whyReasons: Reason[] = [
  {
    id: 'modern-technology',
    index: '01',
    title: 'Modern Technology',
    description:
      'We build with proven, current tools — React, Next.js, TypeScript, Node.js, Python and AWS — chosen for fit, not fashion. Your product ships on a foundation that stays relevant.',
    icon: Cpu,
  },
  {
    id: 'performance',
    index: '02',
    title: 'Performance-Focused Development',
    description:
      'Core Web Vitals, lean bundles and optimised assets are part of the build, not an afterthought.',
    icon: Gauge,
  },
  {
    id: 'scalable',
    index: '03',
    title: 'Scalable Solutions',
    description:
      'Clean architecture, sensible data models and cloud-ready deployments that grow with your roadmap.',
    icon: Scaling,
  },
  {
    id: 'user-centered',
    index: '04',
    title: 'User-Centered Design',
    description:
      'Every decision starts with the people who will use the product — clarity, accessibility and flow come first.',
    icon: Users,
  },
  {
    id: 'communication',
    index: '05',
    title: 'Reliable Communication',
    description:
      'Clear scope, regular demos and a single point of contact from kickoff to launch and beyond.',
    icon: MessagesSquare,
  },
]

export const stackLayers = [
  { label: 'Interface', detail: 'React · Next.js · TypeScript', tone: 'cyan' },
  { label: 'Logic', detail: 'Node.js · Python · REST APIs', tone: 'blue' },
  { label: 'Data', detail: 'MongoDB · REST APIs', tone: 'indigo' },
  { label: 'Cloud', detail: 'AWS · Docker · CI/CD', tone: 'teal' },
]

/* ------------------------------------------------------------------ */
/*  Process                                                            */
/* ------------------------------------------------------------------ */

export interface ProcessStep {
  id: string
  index: string
  title: string
  description: string
  deliverables: string[]
  icon: LucideIcon
}

export const processSteps: ProcessStep[] = [
  {
    id: 'discover',
    index: '01',
    title: 'Discover',
    description:
      'We start by understanding your business, audience and goals. Together we define the scope, priorities and success criteria before a line of code is written.',
    deliverables: ['Stakeholder workshop', 'Technical & UX audit', 'Scope and roadmap'],
    icon: Search,
  },
  {
    id: 'design',
    index: '02',
    title: 'Design',
    description:
      'Content structure, wireframes and polished UI come together into a clickable prototype — so you can see and feel the product before development begins.',
    deliverables: ['Sitemap & wireframes', 'UI design system', 'Interactive prototype'],
    icon: PenTool,
  },
  {
    id: 'develop',
    index: '03',
    title: 'Develop',
    description:
      'We build in short, reviewable cycles with clean, typed code, responsive layouts and performance budgets baked in from day one.',
    deliverables: ['Clean, typed codebase', 'QA & accessibility checks', 'Regular demo builds'],
    icon: Terminal,
  },
  {
    id: 'deploy',
    index: '04',
    title: 'Deploy',
    description:
      'Launch is just the start. We ship to a secure, monitored cloud environment, hand over documentation and stay close for support and improvements.',
    deliverables: ['Zero-downtime launch', 'Analytics & monitoring', 'Handover and support'],
    icon: Rocket,
  },
]

/* ------------------------------------------------------------------ */
/*  Technologies                                                       */
/* ------------------------------------------------------------------ */

export interface TechGroup {
  id: string
  title: string
  blurb: string
  icon: LucideIcon
  items: string[]
}

export const techGroups: TechGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    blurb: 'Interfaces that feel instant and look sharp on every screen.',
    icon: Blocks,
    items: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & CMS',
    blurb: 'APIs, logic and content platforms built to stay reliable.',
    icon: Terminal,
    items: ['Node.js', 'Express.js', 'Python', 'REST APIs', 'WordPress', 'WooCommerce', 'PHP'],
  },
  {
    id: 'cloud',
    title: 'Data & Cloud',
    blurb: 'Infrastructure and pipelines that scale as you grow.',
    icon: CloudCog,
    items: ['MongoDB', 'AWS', 'Docker', 'Serverless', 'CI/CD'],
  },
  {
    id: 'design',
    title: 'Design & Tooling',
    blurb: 'From the first wireframe to the final deployed build.',
    icon: PenTool,
    items: ['Figma', 'Git', 'GitHub', 'Vite', 'Lighthouse'],
  },
]

/** Flat list used by the decorative marquees. */
export const allTechnologies = Array.from(new Set(techGroups.flatMap((group) => group.items)))

/* ------------------------------------------------------------------ */
/*  Contact form options                                               */
/* ------------------------------------------------------------------ */

export const projectTypes = [
  'Website Development',
  'UI/UX Design',
  'Website Redesign',
  'Cloud Solutions',
  'App Development',
  'Digital Solution / Automation',
  'Something else',
]

export const budgetRanges = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $7,000',
  '$7,000 – $15,000',
  '$15,000+',
  'Not sure yet',
]

export const heroHighlights = ['Design-led', 'Performance-first', 'Built to scale']
