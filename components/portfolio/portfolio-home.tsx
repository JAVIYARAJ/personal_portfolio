'use client'

import Link from 'next/link'
import NextImage from 'next/image'
import { useRouter } from 'next/navigation'
import { ScrollStrip } from '@/components/portfolio/scroll-strip'
import type { GitHubActivity, GitHubStats, Repo } from '@/lib/github'
import { hasCaseStudy } from '@/lib/case-studies'
import { projects, type Project } from '@/lib/projects'
import type { ChangeEvent, FormEvent, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircuitBoard,
  CornerDownLeft,
  Cpu,
  Database,
  Download,
  FileText,
  GitBranch,
  Github,
  Globe,
  History,
  House,
  LayoutGrid,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Plus,
  Rocket,
  Search,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Twitter,
  UserPlus,
  Workflow,
  X,
  Zap,
} from 'lucide-react'


const emailAddress = 'javiyaraj4@gmail.com'
const resumeUrl = '/resume.pdf'
// vCard served by app/raj-javiya.vcf/route.ts — opens in Contacts on phones.
const vcardUrl = '/raj-javiya.vcf'

// Free scheduling link (Cal.com).
const bookingUrl = 'https://cal.com/raj-javiya-qkewzq/30min'

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/JAVIYARAJ', icon: Github, tile: '#101114' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/javiyaraj/', icon: Linkedin, tile: '#0a66c2' },
  { label: 'Email', href: `mailto:${emailAddress}?subject=Portfolio Inquiry`, icon: Mail, tile: '#2f5bff' },
  { label: 'X / Twitter', href: 'https://x.com/Rjcoding', icon: Twitter, tile: '#101114' },
]


const navLinks = [
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

// Everything Spotlight (⌘K) can jump to, besides the apps and actions.
const spotlightSections = [
  { id: 'home', label: 'Home', hint: 'Back to the top', icon: House },
  { id: 'projects', label: 'Work', hint: 'Everything I’ve shipped', icon: LayoutGrid },
  { id: 'about', label: 'About', hint: 'Who I am', icon: Sparkles },
  { id: 'skills', label: 'Skills', hint: 'My toolkit', icon: Layers3 },
  { id: 'experience', label: 'Journey', hint: 'Where I’ve worked', icon: History },
  { id: 'services', label: 'Services', hint: 'What you can hire me for', icon: Rocket },
  { id: 'open-source', label: 'Open source', hint: 'GitHub and badges', icon: GitBranch },
  { id: 'contact', label: 'Contact', hint: 'Send me a message', icon: MessageCircle },
]

const marqueeItems = [
  'Kotlin',
  'Jetpack Compose',
  'Flutter',
  'Dart',
  'BLoC',
  'Riverpod',
  'Hilt',
  'Room',
  'Retrofit',
  'Supabase',
  'Firebase',
  'GraphQL',
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'GitHub Actions',
  'Figma',
]

const heroStats = [
  { value: '4+', label: 'Years building apps' },
  { value: '15+', label: 'Apps shipped' },
  { value: '10K+', label: 'Active users' },
  { value: '4.8★', label: 'App Store rating' },
]

const aboutFeatures = [
  {
    title: 'Smooth performance',
    description: '60fps UIs, tuned with Baseline Profiles and the Android Studio Profiler.',
    icon: Zap,
  },
  {
    title: 'Clean Architecture',
    description: 'MVVM, unidirectional data flow, and feature-first modules that stay easy to change.',
    icon: ShieldCheck,
  },
  {
    title: 'Native & cross-platform',
    description: 'Native Android with Kotlin & Compose, and Flutter for iOS + Android from one codebase.',
    icon: Smartphone,
  },
  {
    title: 'Reliable delivery',
    description: 'Automated CI/CD with Gradle and GitHub Actions, all the way to the stores.',
    icon: Workflow,
  },
]

type SkillLevel = 'Expert' | 'Proficient' | 'Familiar'

type SkillGroup = {
  title: string
  description: string
  icon: LucideIcon
  color: string
  skills: string[]
  level: SkillLevel
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Native Android',
    description: 'Kotlin, Jetpack Compose, and the Android SDK.',
    icon: Smartphone,
    color: '#16a34a',
    level: 'Expert',
    skills: [
      'Kotlin',
      'Jetpack Compose',
      'MVVM',
      'ViewModel & StateFlow',
      'Coroutines',
      'Navigation Compose',
      'WorkManager',
      'LiveData',
      'Android SDK',
      'Java',
    ],
  },
  {
    title: 'Flutter',
    description: 'Cross-platform apps, custom widgets, and platform channels.',
    icon: CircuitBoard,
    color: '#0284c7',
    level: 'Expert',
    skills: ['Flutter', 'Dart', 'BLoC / Cubit', 'Riverpod', 'GetX / Provider', 'Shorebird (OTA)', 'Custom Animations', 'Responsive UI'],
  },
  {
    title: 'Web',
    description: 'Web platforms and admin panels with React, Next.js and Node.js.',
    icon: Globe,
    color: '#0d9488',
    level: 'Proficient',
    skills: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Vercel'],
  },
  {
    title: 'Architecture',
    description: 'Code that stays easy to test and change as the app grows.',
    icon: Layers3,
    color: '#7c3aed',
    level: 'Expert',
    skills: ['Clean Architecture', 'Feature-first Modules', 'Hilt / Dagger', 'GetIt', 'Repository Pattern', 'SOLID'],
  },
  {
    title: 'Data & APIs',
    description: 'Databases, APIs, offline-first data layers and real-time sync.',
    icon: Database,
    color: '#ea580c',
    level: 'Proficient',
    skills: ['Retrofit', 'Room', 'DataStore', 'GraphQL (Apollo)', 'Firebase', 'Supabase / PostgreSQL', 'MySQL', 'MongoDB', 'Hive / SQLite'],
  },
  {
    title: 'Testing & Delivery',
    description: 'Automated tests, profiling, and CI/CD release pipelines.',
    icon: ShieldCheck,
    color: '#db2777',
    level: 'Proficient',
    skills: [
      'JUnit & Espresso',
      'Compose UI Testing',
      'Flutter Widget Tests',
      'Android Studio Profiler',
      'Baseline Profiles',
      'GitHub Actions & Gradle',
      'Play Store & App Store',
    ],
  },
  {
    title: 'AI & Tools',
    description: 'AI-assisted workflows for faster, higher-quality delivery.',
    icon: Sparkles,
    color: '#4f46e5',
    level: 'Proficient',
    skills: ['Claude', 'Cursor', 'Antigravity', 'Gemini', 'Figma to Compose', 'Git / GitHub'],
  },
]

const experiences = [
  {
    version: 'v3.0',
    company: 'Esparkbiz',
    role: 'Senior Mobile Developer',
    duration: 'Sep 2023 – Present',
    summary:
      'Building and shipping production apps for Android and iOS with Flutter — and going native with Kotlin and Jetpack Compose when a feature needs the platform.',
    bullets: [
      'Built and shipped production Flutter apps with Clean Architecture, MVVM and feature-first modules — easier to maintain and faster to ship new features.',
      'Brought BLoC/Cubit state management to the team, improving testability and cutting state-related bugs caught in code review.',
      'Built native Android features in Kotlin, Java and Jetpack Compose wherever the app needed platform-specific capabilities.',
      'Turned Figma designs into responsive, pixel-accurate UIs with custom animations that run smoothly on Android and iOS.',
      'Integrated REST and GraphQL APIs, Supabase and Firebase (Auth, Firestore, FCM) behind a repository layer for offline resilience.',
      'Owned App Store and Play Store releases end to end — versioning, staged rollouts and release notes — on GitHub Actions CI/CD.',
      'Led architecture and code-quality reviews, joined client requirement discussions, and mentored two junior developers.',
    ],
  },
  {
    version: 'v2.0',
    company: 'Esparkbiz',
    role: 'Software Developer Intern',
    duration: 'Jan 2023 – Sep 2023',
    summary: 'Built and refactored features across production mobile apps in an Agile team.',
    bullets: [
      'Refactored core features across production apps, improving maintainability by 30%.',
      'Optimized UI rendering and async work, contributing to a 25% lift in user engagement in three months.',
      'Wrote unit and UI tests (JUnit, Compose UI testing, Flutter widget tests).',
    ],
  },
  {
    version: 'v1.0',
    company: 'Freelance',
    role: 'Independent Mobile Developer',
    duration: 'Jun 2021 – Dec 2022',
    summary: 'Built native Android modules and cross-platform app features for clients.',
    bullets: [
      'Built native Android modules and components with Kotlin and Java.',
      'Delivered MVP modules for clients, including native platform-channel bridges.',
      'Adopted Jetpack Compose early to keep UI consistent across platforms.',
    ],
  },
]

const achievements = [
  {
    title: 'GitHub Copilot “Finish-Up-A-Thon”',
    source: 'GitHub & DEV Community',
    label: 'Challenge completion badge',
    image: '/copilot-badge.png',
    imageAlt: 'GitHub Copilot Finish-Up-A-Thon Challenge Completion Badge',
    description:
      'Revived and finished a side project using GitHub Copilot, as part of a global challenge on AI-assisted engineering.',
    highlights: ['AI-assisted engineering', 'Side-project revival', 'Published on DEV'],
    links: [
      { label: 'View on DEV', href: 'https://dev.to/raj_javiya' },
      { label: 'LinkedIn post', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7479166408308711425/' },
    ],
  },
  {
    title: 'DEV Weekend Challenge',
    source: 'DEV Community',
    label: 'Weekend challenge award',
    image: '/dev-weekend-badge.png',
    imageAlt: 'DEV Weekend Challenge Completion Badge',
    description: 'Awarded for completing a DEV Weekend Challenge — planning, building, and shipping in a single weekend.',
    highlights: ['Rapid prototyping', 'Shipped in a weekend', 'Community participant'],
    links: [{ label: 'View on DEV', href: 'https://dev.to/raj_javiya' }],
  },
]

// Shown as App Store "In-App Purchases". Set `price` (e.g. 'From $499') to show it on the button instead of "Get".
type Service = {
  title: string
  description: string
  icon: LucideIcon
  color: string
  deliverables: string[]
  price?: string
}

const services: Service[] = [
  {
    title: 'Flutter app development',
    description:
      'One codebase for iOS and Android — from Figma designs to a store-ready app, or a fast MVP that can grow into the full product.',
    icon: Smartphone,
    color: '#0284c7',
    deliverables: ['iOS & Android from one codebase', 'Clean Architecture + BLoC/Cubit', 'MVP to full product'],
  },
  {
    title: 'Native Android development',
    description:
      'Kotlin and Jetpack Compose apps with MVVM — or native modules when a Flutter app needs platform-specific features.',
    icon: Cpu,
    color: '#16a34a',
    deliverables: ['Kotlin & Jetpack Compose', 'Native modules for Flutter apps', 'Retrofit, Room & FCM'],
  },
  {
    title: 'Web platforms & admin panels',
    description:
      'Dashboards and back-office tools with React and Next.js: billing, stock, reports, and role-based access for your team.',
    icon: Globe,
    color: '#0d9488',
    deliverables: ['Next.js / React', 'Role-based access & audit logs', 'Reports, billing & exports'],
  },
  {
    title: 'Backend & API integration',
    description:
      'Connect your app to REST or GraphQL APIs, Supabase or Firebase — with login, real-time updates and push notifications.',
    icon: Server,
    color: '#ea580c',
    deliverables: ['REST & GraphQL APIs', 'Supabase / Firebase / Node.js', 'Auth, real-time & push (FCM)'],
  },
  {
    title: 'Architecture & code review',
    description:
      'A review of your existing app: structure, state management and performance — with a clear plan to fix what slows your team down.',
    icon: ShieldCheck,
    color: '#7c3aed',
    deliverables: ['Codebase & architecture audit', 'State management refactor', 'Performance fixes'],
  },
  {
    title: 'App Store & Play Store release',
    description:
      'Get your app published and keep releases smooth: store listings, versioning, staged rollouts and automated CI/CD builds.',
    icon: Rocket,
    color: '#db2777',
    deliverables: ['Store submission & review', 'Staged rollouts & versioning', 'CI/CD (GitHub Actions, Codemagic)'],
  },
]
const btnPrimary =
  'pop-sm inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-bold text-background'
const btnSecondary =
  'pop-sm inline-flex items-center justify-center gap-2 rounded-full bg-card px-5 py-3 text-sm font-bold text-foreground'

const contactRow =
  'flex w-full items-center gap-4 rounded-2xl bg-card/80 p-4 text-left transition hover:bg-card'

function trackEvent(action: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { gtag?: (...args: unknown[]) => void }
  w.gtag?.('event', action, params)
}

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

// Rounded-square app icon: real icon image when we have one, otherwise a tinted tile.
function AppIcon({ project, className }: { project: Project; className: string }) {
  const Icon = project.icon

  if (project.appIcon && project.appIconWide) {
    return (
      <span aria-hidden className={`flex items-center justify-center bg-white p-1.5 ring-1 ring-black/5 ${className}`}>
        <img src={project.appIcon} alt="" className="h-auto w-full object-contain" />
      </span>
    )
  }

  if (project.appIcon) {
    return (
      <span aria-hidden className={`relative block overflow-hidden ring-1 ring-black/5 ${className}`}>
        <NextImage src={project.appIcon} alt="" fill sizes="80px" className="object-cover" />
      </span>
    )
  }

  return (
    <span
      aria-hidden
      className={`flex items-center justify-center text-white ${className}`}
      style={{ background: `linear-gradient(145deg, ${project.accent}, ${project.accent}cc)` }}
    >
      <Icon className="h-[46%] w-[46%]" strokeWidth={2} />
    </span>
  )
}
// Counts a stat like "10K+" or "4.8★" up from zero the first time it scrolls into view.
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(value)

  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/)
  const target = match ? parseFloat(match[1]) : null
  const decimals = match?.[1].split('.')[1]?.length ?? 0
  const suffix = match?.[2] ?? ''

  useEffect(() => {
    if (target === null || reduce || !inView) return
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(`${v.toFixed(decimals)}${suffix}`),
    })
    return () => controls.stop()
  }, [inView, reduce, target, decimals, suffix])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  )
}

type SpotlightItem = {
  id: string
  group: 'Apps' | 'Sections' | 'Actions'
  label: string
  hint: string
  icon: LucideIcon
  project?: Project
  run: () => void
}

const spotlightGroups = ['Apps', 'Sections', 'Actions'] as const

// iOS-style Spotlight search (⌘K or /) over apps, sections and quick actions.
function Spotlight({ items, onClose }: { items: SpotlightItem[]; onClose: () => void }) {
  const reduceMotion = useReducedMotion()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const q = query.trim().toLowerCase()
  const results = q ? items.filter((item) => `${item.label} ${item.hint} ${item.group}`.toLowerCase().includes(q)) : items
  const groups = spotlightGroups
    .map((group) => ({ group, items: results.filter((item) => item.group === group) }))
    .filter((g) => g.items.length > 0)
  const ordered = groups.flatMap((g) => g.items)
  const activeItem = ordered[active]

  // Same focus/scroll handling as the gallery: focus in, lock scroll, restore on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      opener?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active, query])

  const select = (item: SpotlightItem) => {
    onClose()
    // Run after the overlay unmounts so the scroll lock is released first.
    window.setTimeout(item.run, 10)
  }

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, ordered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && activeItem) {
      e.preventDefault()
      select(activeItem)
    } else if (e.key === 'Tab') {
      e.preventDefault()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.15 }}
      className="fixed inset-0 z-[999] flex items-start justify-center bg-[#0b0c0f]/40 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-xl overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-[0_30px_80px_-20px_rgba(16,17,20,0.45)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search size={18} className="shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="spotlight-results"
            aria-activedescendant={activeItem ? `spotlight-${activeItem.id}` : undefined}
            aria-label="Search apps, sections and actions"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search apps, sections and actions…"
            className="h-14 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground/70"
          />
          <kbd className="hidden rounded-md border border-border px-1.5 py-0.5 font-mono text-[0.7rem] text-muted-foreground sm:inline">
            esc
          </kbd>
        </div>

        <ul id="spotlight-results" ref={listRef} role="listbox" className="max-h-[min(60vh,26rem)] overflow-y-auto p-2">
          {groups.length === 0 ? (
            <li className="px-3 py-10 text-center text-sm text-muted-foreground">No results for “{query}”</li>
          ) : (
            groups.map(({ group, items: groupItems }) => (
              <li key={group} role="presentation">
                <p className="px-3 pb-1 pt-3 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  {group}
                </p>
                <ul role="group" aria-label={group}>
                  {groupItems.map((item) => {
                    const index = ordered.indexOf(item)
                    const selected = index === active
                    const Icon = item.icon
                    return (
                      <li
                        key={item.id}
                        id={`spotlight-${item.id}`}
                        role="option"
                        aria-selected={selected}
                        onMouseMove={() => setActive(index)}
                        onClick={() => select(item)}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 ${selected ? 'bg-accent text-accent-foreground' : 'text-foreground'}`}
                      >
                        {item.project ? (
                          <AppIcon project={item.project} className="h-8 w-8 shrink-0 rounded-[0.55rem]" />
                        ) : (
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.55rem] ${selected ? 'bg-black/10' : 'bg-secondary'}`}
                          >
                            <Icon size={16} />
                          </span>
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[0.95rem] font-semibold">{item.label}</span>
                          <span className={`block truncate text-xs ${selected ? 'text-accent-foreground/70' : 'text-muted-foreground'}`}>
                            {item.hint}
                          </span>
                        </span>
                        {selected ? <CornerDownLeft size={15} className="shrink-0" /> : null}
                      </li>
                    )
                  })}
                </ul>
              </li>
            ))
          )}
        </ul>

        <p className="hidden gap-4 border-t border-border px-4 py-2.5 text-xs text-muted-foreground sm:flex">
          <span>↑ ↓ to move</span>
          <span>↵ to open</span>
          <span>esc to close</span>
        </p>
      </motion.div>
    </motion.div>
  )
}
function GalleryModal({
  images,
  startIndex,
  onClose,
  title,
  captions,
  landscape = false,
}: {
  images: string[]
  startIndex: number
  onClose: () => void
  title: string
  captions?: string[]
  landscape?: boolean
}) {
  const [index, setIndex] = useState(startIndex)
  const reduceMotion = useReducedMotion()
  const thumbsRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef(0)

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length)
  const next = () => setIndex((i) => (i + 1) % images.length)

  useEffect(() => {
    // Capture phase + stopImmediatePropagation: the gallery can sit on top of the app sheet,
    // and Escape should close only the gallery.
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation()
        onClose()
      }
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', handler, true)
    return () => window.removeEventListener('keydown', handler, true)
  }, [onClose, images.length])

  // Move focus into the dialog on open, restore it to the opener on close (a11y),
  // and lock page scroll while it is open.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      opener?.focus?.()
    }
  }, [])

  useEffect(() => {
    const thumb = thumbsRef.current?.children[index] as HTMLElement | undefined
    thumb?.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' })
  }, [index])

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshots`}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#0b0c0f]/90 backdrop-blur-md focus:outline-none"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close screenshots"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
      >
        <X size={20} />
      </button>

      <div
        className={`relative flex w-full items-center justify-center px-12 ${landscape ? 'max-h-[72vh] sm:max-w-5xl sm:px-16' : 'h-[72vh] sm:max-w-[360px] sm:px-0'}`}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          const diff = touchStartX.current - e.changedTouches[0].clientX
          if (Math.abs(diff) > 50) {
            if (diff > 0) next()
            else prev()
          }
        }}
      >
        <button
          type="button"
          onClick={prev}
          aria-label="Previous screenshot"
          className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:-left-14"
        >
          <ChevronLeft size={20} />
        </button>

        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={images[index]}
            alt={`${title} screenshot ${index + 1}`}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className={landscape ? 'max-h-[72vh] w-full rounded-xl object-contain' : 'h-full w-auto rounded-[1.5rem] object-contain'}
          />
        </AnimatePresence>

        <button
          type="button"
          onClick={next}
          aria-label="Next screenshot"
          className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:-right-14"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div
        ref={thumbsRef}
        className="no-scrollbar mt-6 flex max-w-full gap-2.5 overflow-x-auto px-4 pb-2"
        onClick={(e) => e.stopPropagation()}
      >
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show screenshot ${i + 1}`}
            className="shrink-0"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className={`h-14 w-auto rounded-lg object-cover transition ${i === index ? 'opacity-100 ring-2 ring-white' : 'opacity-40 hover:opacity-70'}`}
            />
          </button>
        ))}
      </div>

      <p className="mt-3 px-4 text-center text-sm text-white/50">
        {index + 1} / {images.length}
        {captions?.[index] ? <span className="text-white/85"> · {captions[index]}</span> : null}
      </p>
    </motion.div>
  )
}

// App Store–style listing: icon + name, info row, swipeable screenshots, details. Shown inside AppSheet.
function AppListing({ project }: { project: Project }) {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const info = [
    ...project.stats,
    { label: 'Platform', value: project.platform },
    { label: 'Built for', value: project.type },
  ]

  return (
    <>
      {/* Portal to <body>: the sheet's transform would otherwise trap the fixed overlay inside this card. */}
      {mounted
        ? createPortal(
            <AnimatePresence>
              {galleryIndex !== null && project.mockups ? (
                <GalleryModal
                  images={project.mockups}
                  startIndex={galleryIndex}
                  title={project.name}
                  captions={project.mockupCaptions}
                  landscape={project.landscapeMockups}
                  onClose={() => setGalleryIndex(null)}
                />
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}

      <article className="surface-card-strong overflow-hidden">
        <div className="p-5 sm:p-8">
          {/* Header */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pr-10 sm:flex-nowrap sm:gap-5">
            <AppIcon
              project={project}
              className="h-16 w-16 shrink-0 rounded-[1.1rem] shadow-sm sm:h-20 sm:w-20 sm:rounded-[1.35rem]"
            />
            <div className="min-w-0 flex-1">
              <h3 id={`app-${project.slug}-title`} className="text-xl font-bold tracking-[-0.02em] text-foreground sm:text-2xl">
                {project.name}
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground sm:text-base">{project.category}</p>
              {project.inProgress ? (
                <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#d97706]/10 px-2.5 py-0.5 text-xs font-semibold text-[#b45309]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d97706]" />
                  In development
                </p>
              ) : null}
            </div>
            {/* Store / project links, together in the top-right */}
            {project.links.length > 0 ? (
              <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:shrink-0 sm:justify-end">
                {project.links.map((link) => {
                  const LinkIcon = link.icon
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-4 py-2 text-sm font-bold text-accent transition hover:bg-accent/15"
                    >
                      <LinkIcon size={15} />
                      {link.label}
                      <ArrowUpRight size={14} />
                    </a>
                  )
                })}
              </div>
            ) : null}
          </div>

          {/* Info row */}
          <dl className="mt-6 grid grid-cols-2 gap-y-4 border-y border-border py-4 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-border sm:py-3.5">
            {info.map((item) => (
              <div key={item.label} className="min-w-0 px-2 text-center">
                <dt className="truncate text-[0.68rem] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="mt-1 truncate text-[0.95rem] font-semibold text-foreground sm:text-lg">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Screenshots */}
        {project.mockups ? (
          <div className="border-y border-border bg-secondary py-5">
            <p className="px-5 pb-3 text-sm font-semibold text-foreground sm:px-8">
              {project.mockupCaptions ? 'Workflow' : 'Screenshots'}
              <span className="ml-2 font-normal text-muted-foreground">· swipe or use the arrows, tap to enlarge</span>
            </p>
            <ScrollStrip className="snap-x snap-mandatory gap-3 scroll-px-5 px-5 sm:scroll-px-8 sm:px-8">
              {project.mockups.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setGalleryIndex(i)}
                  aria-label={`Enlarge ${project.name} screenshot ${i + 1}`}
                  className={`shrink-0 snap-start text-left transition hover:-translate-y-1 ${project.landscapeMockups ? 'w-[82vw] max-w-[34rem] sm:w-[34rem]' : ''}`}
                >
                  <img
                    src={src}
                    alt={project.mockupCaptions?.[i] ?? `${project.name} screenshot ${i + 1}`}
                    loading="lazy"
                    className={
                      project.landscapeMockups
                        ? 'aspect-[16/9] w-full rounded-xl border border-black/5 object-cover shadow-[0_8px_24px_-12px_rgba(16,17,20,0.35)]'
                        : 'h-[320px] w-auto rounded-[1.25rem] object-contain sm:h-[400px]'
                    }
                  />
                  {project.mockupCaptions?.[i] ? (
                    <p className="mt-2.5 flex items-start gap-2 text-sm text-foreground/80">
                      <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground text-[0.65rem] font-bold text-background">
                        {i + 1}
                      </span>
                      {project.mockupCaptions[i]}
                    </p>
                  ) : null}
                </button>
              ))}
            </ScrollStrip>
          </div>
        ) : null}

        {/* Details */}
        <div className={`grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10 ${project.mockups ? '' : 'pt-0 sm:pt-0'}`}>
          <div className="space-y-5">
            <p className="text-[0.975rem] leading-7 text-foreground/80 sm:text-[1.05rem] sm:leading-8">
              {project.description}
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-secondary px-3 py-1 text-[0.8rem] font-medium text-foreground/80">
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-accent/[0.06] p-4 ring-1 ring-accent/10">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-accent">What I did</p>
              <p className="mt-1.5 text-[0.95rem] leading-7 text-foreground/85">{project.impact}</p>
            </div>
            {hasCaseStudy(project.slug) ? (
              <Link
                href={`/projects/${project.slug}`}
                onClick={() => trackEvent('case_study_open', { project: project.slug })}
                className={`${btnPrimary} w-full`}
              >
                Read the case study
                <ArrowRight size={16} />
              </Link>
            ) : null}
          </div>
        </div>
      </article>
    </>
  )
}

// Full listing as a modal sheet over the page (slides up from the bottom on phones).
function AppSheet({ project, onClose }: { project: Project; onClose: () => void }) {
  const reduceMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // Same focus + scroll-lock handling as GalleryModal.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      opener?.focus?.()
    }
  }, [])

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`app-${project.slug}-title`}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="fixed inset-0 z-[900] overflow-y-auto overscroll-contain bg-[#0b0c0f]/55 backdrop-blur-sm focus:outline-none"
      onClick={onClose}
    >
      <div className="flex min-h-full items-end justify-center sm:items-center sm:px-6 sm:py-12">
        <motion.div
          initial={{ y: reduceMotion ? 0 : 48, opacity: reduceMotion ? 1 : 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: reduceMotion ? 0 : 48, opacity: reduceMotion ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 w-full max-w-4xl sm:mt-0 [&>article]:rounded-b-none sm:[&>article]:rounded-b-[inherit]"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.name}`}
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground/70 transition hover:bg-border hover:text-foreground sm:right-5 sm:top-5"
          >
            <X size={18} />
          </button>
          <AppListing project={project} />
        </motion.div>
      </div>
    </motion.div>,
    document.body
  )
}

const tones = ['tone-blue', 'tone-tangerine', 'tone-sun', 'tone-pink', 'tone-mint']
const tone = (i: number) => tones[i % tones.length]

function Heading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <Reveal>
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="section-title mt-5">{children}</h2>
    </Reveal>
  )
}

// Raj's local time; filled in after mount because it differs from the server render.
function LocalTime() {
  const [time, setTime] = useState('—')

  useEffect(() => {
    const tick = () =>
      setTime(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }).format(new Date()))
    tick()
    const timer = window.setInterval(tick, 15000)
    return () => window.clearInterval(timer)
  }, [])

  return <span className="tabular-nums">{time}</span>
}

// Card colour per app, taken from its icon where that differs from the project accent.
const brandColors: Record<string, string> = {
  'pocket-score': '#0a8a5f',
  dyshez: '#e50570',
  splitease: '#1fbcd8',
  'krushna-forge': '#454b8c',
}

// Projects are full-colour cards that stack on top of each other while scrolling.
function ProjectStack({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <ol className="mt-12 space-y-6">
      {projects.map((project, i) => {
        const shots = project.mockups?.slice(0, project.landscapeMockups ? 1 : 2)
        return (
          <li key={project.slug} id={`app-${project.slug}`} className="scroll-mt-24 lg:sticky" style={{ top: `${6 + i * 0.9}rem` }}>
            <article
              className="pop grid overflow-hidden lg:h-[32rem] lg:grid-cols-2"
              style={{ background: `color-mix(in srgb, ${brandColors[project.slug] ?? project.accent} 42%, #fffdf8)` }}
            >
              <div className="flex flex-col p-6 sm:p-10">
                <div className="flex items-center gap-4">
                  <AppIcon project={project} className="h-14 w-14 shrink-0 rounded-2xl border-2 border-foreground" />
                  <p className="text-sm font-semibold">
                    {project.category}
                    <br />
                    <span className="opacity-75">{project.platform} · {project.type}</span>
                  </p>
                </div>
                <h3 className="mt-6 font-[family:var(--font-heading)] text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
                  {project.name}
                </h3>
                <p className="mt-4 max-w-md text-lg leading-7 opacity-90">{project.impact}</p>
                <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-2">
                  {project.tags.slice(0, 4).map((tag) => (
                    <li key={tag} className="rounded-lg bg-white/80 px-2.5 py-1 text-xs font-semibold">
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto">
                  <button type="button" onClick={() => onOpen(project.slug)} aria-haspopup="dialog" aria-label={`Explore ${project.name}`} className={btnPrimary}>
                    Explore
                    <ArrowUpRight size={16} />
                  </button>
                  {hasCaseStudy(project.slug) ? (
                    <Link href={`/projects/${project.slug}`} onClick={() => trackEvent('case_study_open', { project: project.slug })} className={btnSecondary}>
                      Case study
                    </Link>
                  ) : null}
                </div>
              </div>
              <div className="flex h-72 items-start justify-center gap-4 overflow-hidden px-6 lg:h-full lg:pt-10">
                {shots ? (
                  shots.map((src, n) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${project.name} app screenshot ${n + 1}`}
                      loading="lazy"
                      className={`rounded-[1.6rem] border-2 border-foreground ${project.landscapeMockups ? 'w-full self-center' : `w-[46%] max-w-[15rem] ${n === 0 ? '-rotate-3' : 'mt-10 rotate-3'}`}`}
                    />
                  ))
                ) : (
                  <AppIcon project={project} className="h-44 w-44 rotate-6 self-center rounded-[2.5rem] border-2 border-foreground" />
                )}
              </div>
            </article>
          </li>
        )
      })}
    </ol>
  )
}

function SkillGrid() {
  const dots = ['#2b4bff', '#ff6a2b', '#e9a800', '#e8559d', '#1f9d68']

  return (
    <div className="pop mt-12 divide-y-2 divide-foreground overflow-hidden bg-card">
      {skillGroups.map((group, i) => (
        <article key={group.title} className="grid gap-5 p-6 sm:p-8 lg:grid-cols-[18rem_1fr] lg:gap-10">
          <div>
            <h3 className="flex items-center gap-3 font-[family:var(--font-heading)] text-2xl font-extrabold">
              <span aria-hidden className="h-3.5 w-3.5 rounded-[4px]" style={{ background: dots[i % dots.length] }} />
              {group.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{group.description}</p>
          </div>
          <ul className="flex flex-wrap content-center gap-2.5">
            {group.skills.map((skill) => (
              <li key={skill} className="rounded-xl bg-secondary px-4 py-2 text-sm font-semibold">
                {skill}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

// Pick a service on the left, read what you get on the right.
function ServicePicker({ requested, onRequest }: { requested: string | null; onRequest: (service: Service) => void }) {
  const [active, setActive] = useState(0)
  const service = services[active]
  const Icon = service.icon
  const added = requested === service.title

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[22rem_1fr]">
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0">
        {services.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`flex shrink-0 items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left font-bold transition ${i === active ? 'bg-foreground text-background' : 'bg-secondary hover:bg-[#ffe2a8]'}`}
          >
            {item.title}
            <ArrowRight size={18} className={`hidden shrink-0 lg:block ${i === active ? '' : 'opacity-0'}`} />
          </button>
        ))}
      </div>
      <div aria-live="polite" className="pop flex flex-col bg-card p-7 sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
          <Icon size={26} />
        </span>
        <h3 className="mt-6 font-[family:var(--font-heading)] text-3xl font-extrabold leading-tight sm:text-4xl">{service.title}</h3>
        <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">{service.description}</p>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2">
          {service.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-3 rounded-2xl bg-secondary p-4 text-sm font-semibold">
              <Check size={18} className="shrink-0 text-accent" />
              {d}
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => onRequest(service)} aria-label={`Start ${service.title} — opens the contact form`} className={`${btnPrimary} mt-8 self-start`}>
          {added ? 'Added' : (service.price ?? 'Start this project')}
          {added ? <Check size={16} /> : <ArrowRight size={16} />}
        </button>
      </div>
    </div>
  )
}

function Journey() {
  return (
    <ol className="mt-12 grid items-start gap-6 lg:grid-cols-3">
      {experiences.map((item, i) => (
        <li key={item.version} className={`pop p-6 sm:p-7 ${tone(i + 2)}`}>
          <p className="text-sm font-bold">{item.duration}</p>
          <h3 className="mt-4 font-[family:var(--font-heading)] text-2xl font-extrabold leading-tight">{item.role}</h3>
          <p className="font-bold opacity-80">{item.company}</p>
          <p className="mt-4 leading-7">{item.summary}</p>
          <details className="group mt-5 border-t-2 border-current pt-4">
            <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
              What I did
              <Plus size={20} className="transition group-open:rotate-45" />
            </summary>
            <ul className="mt-3 space-y-3 text-sm leading-6">
              {item.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <Check size={16} className="mt-1 shrink-0" />
                  {bullet}
                </li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ol>
  )
}

export default function PortfolioHome({
  repos = [],
  githubStats = { repoCount: 0 },
  activity = [],
}: {
  repos: Repo[]
  githubStats: GitHubStats
  activity?: GitHubActivity[]
}) {
  const reduceMotion = useReducedMotion()
  const router = useRouter()
  const { scrollYProgress } = useScroll()
  const [spotlightOpen, setSpotlightOpen] = useState(false)
  // Slug of the app whose full listing is open in the sheet.
  const [openApp, setOpenApp] = useState<string | null>(null)
  const openProject = projects.find((project) => project.slug === openApp)
  const closeApp = useCallback(() => setOpenApp(null), [])

  // "View full listing" links and shared #app-<slug> URLs open the listing they point at.
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1)
      if (hash.startsWith('app-')) setOpenApp(hash.slice(4))
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])
  const [modKey, setModKey] = useState('⌘')
  const closeSpotlight = useCallback(() => setSpotlightOpen(false), [])
  const [requestedService, setRequestedService] = useState<string | null>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string; message?: string }>({})
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  })

  // ⌘K / Ctrl+K toggles Spotlight; "/" opens it when not typing in a field.
  useEffect(() => {
    if (!/Mac|iPhone|iPad/i.test(navigator.userAgent)) setModKey('Ctrl ')
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSpotlightOpen((open) => !open)
        return
      }
      const target = e.target as HTMLElement | null
      if (e.key === '/' && !(target instanceof Element && target.closest('input, textarea, [contenteditable="true"]'))) {
        e.preventDefault()
        setSpotlightOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    if (name in formErrors) {
      setFormErrors((current) => ({ ...current, [name]: undefined }))
    }
  }

  const handleCopyEmail = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return

    try {
      await navigator.clipboard.writeText(emailAddress)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const validateForm = () => {
    const errors: typeof formErrors = {}
    if (!formData.name.trim()) errors.name = 'Name is required.'
    if (!formData.email.trim()) {
      errors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Enter a valid email address.'
    }
    if (!formData.message.trim()) errors.message = 'Message is required.'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (submitting) return
    if (!validateForm()) return

    setSubmitting(true)
    setErrorMessage(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const payload = await response
          .json()
          .catch(() => ({ error: 'Something went wrong. Please try again.' }))

        throw new Error(payload.error || 'Something went wrong. Please try again.')
      }

      trackEvent('contact_submit', { location: 'contact_form' })
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '', website: '' })
      window.setTimeout(() => setSubmitted(false), 4000)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = (hasError?: string) =>
    `w-full rounded-2xl border-2 bg-secondary/60 px-4 text-[0.95rem] text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:bg-card focus:ring-4 ${
      hasError ? 'border-destructive focus:ring-destructive/10' : 'border-transparent focus:border-accent focus:ring-accent/15'
    }`

  const jumpTo = (id: string) => {
    if (id.startsWith('app-')) setOpenApp(id.slice(4))
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${id}`)
  }

  const servicePrefix = 'Hi Raj, I’m interested in '

  // "Get" on an in-app purchase: pre-fill the contact message with that service and jump to the form.
  const requestService = (service: Service) => {
    setRequestedService(service.title)
    setFormData((current) => ({
      ...current,
      // Never overwrite a message the visitor wrote themselves.
      message:
        !current.message.trim() || current.message.startsWith(servicePrefix)
          ? `${servicePrefix}${service.title.toLowerCase()}. Here’s a bit about my project:\n\n`
          : current.message,
    }))
    setFormErrors((current) => ({ ...current, message: undefined }))
    trackEvent('service_get_click', { service: service.title })
    jumpTo('contact')
    window.setTimeout(() => messageRef.current?.focus({ preventScroll: true }), reduceMotion ? 0 : 600)
  }

  const openExternal = (href: string) => window.open(href, '_blank', 'noopener,noreferrer')

  const spotlightItems: SpotlightItem[] = [
    ...projects.flatMap((project): SpotlightItem[] => [
      {
        id: `app-${project.slug}`,
        group: 'Apps',
        label: project.name,
        hint: project.category,
        icon: project.icon,
        project,
        run: () => jumpTo(`app-${project.slug}`),
      },
      ...(hasCaseStudy(project.slug)
        ? [
            {
              id: `case-${project.slug}`,
              group: 'Apps' as const,
              label: `${project.name} case study`,
              hint: 'Read the full story',
              icon: FileText,
              run: () => {
                trackEvent('case_study_open', { project: project.slug, location: 'spotlight' })
                router.push(`/projects/${project.slug}`)
              },
            },
          ]
        : []),
    ]),
    ...spotlightSections.map(
      (section): SpotlightItem => ({
        id: `section-${section.id}`,
        group: 'Sections',
        label: section.label,
        hint: section.hint,
        icon: section.icon,
        run: () => jumpTo(section.id),
      })
    ),
    {
      id: 'action-resume',
      group: 'Actions',
      label: 'Open resume',
      hint: 'PDF',
      icon: Download,
      run: () => {
        trackEvent('resume_open', { location: 'spotlight' })
        openExternal(resumeUrl)
      },
    },
    {
      id: 'action-book',
      group: 'Actions',
      label: 'Book a free call',
      hint: '30 minutes on Cal.com',
      icon: CalendarDays,
      run: () => {
        trackEvent('book_call_click', { location: 'spotlight' })
        openExternal(bookingUrl)
      },
    },
    {
      id: 'action-vcard',
      group: 'Actions',
      label: 'Save my contact',
      hint: 'Add Raj to your Contacts (vCard)',
      icon: UserPlus,
      run: () => {
        trackEvent('vcard_download', { location: 'spotlight' })
        window.location.href = vcardUrl
      },
    },
    {
      id: 'action-email',
      group: 'Actions',
      label: 'Email me',
      hint: emailAddress,
      icon: Mail,
      run: () => {
        window.location.href = `mailto:${emailAddress}?subject=Portfolio Inquiry`
      },
    },
    ...socialLinks
      .filter((link) => !link.href.startsWith('mailto:'))
      .map(
        (link): SpotlightItem => ({
          id: `action-${link.label}`,
          group: 'Actions',
          label: link.label,
          hint: link.href.replace(/^https:\/\//, ''),
          icon: link.icon,
          run: () => openExternal(link.href),
        })
      ),
  ]
  const playUrl = projects.find((p) => p.slug === 'pocket-score')?.links.find((l) => l.label === 'Google Play')?.href
  const heroShots = ['split-ease/mockup-1', 'pocket-score/mockup-1', 'dyshez/mockup-1', 'pocket-score/mockup-3', 'split-ease/mockup-3']
  const heroPose = ['hidden sm:block -rotate-6 mt-16', '-rotate-3 mt-6', 'rotate-0', 'rotate-3 mt-6', 'hidden sm:block rotate-6 mt-16']

  return (
    <div className="relative overflow-x-clip">
      <a href="#main-content" className="sr-only z-[210] rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>

      <AnimatePresence>{spotlightOpen ? <Spotlight items={spotlightItems} onClose={closeSpotlight} /> : null}</AnimatePresence>

      <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-foreground bg-background">
        <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 -bottom-2 h-1.5 origin-left bg-accent" />
        <div className="shell flex h-[4.5rem] items-center justify-between gap-3">
          <a href="#home" className="pop-sm -rotate-2 whitespace-nowrap rounded-full bg-[#ffc93c] px-4 py-1.5 font-[family:var(--font-heading)] text-lg font-extrabold transition hover:rotate-0">
            Raj Javiya
          </a>

          <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="rounded-full px-4 py-2 text-sm font-bold transition hover:bg-foreground hover:text-background">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setSpotlightOpen(true)} aria-label="Search the site" title={`Search (${modKey}K)`} className="hidden h-11 w-11 items-center justify-center rounded-full border-2 border-foreground transition hover:bg-secondary sm:flex">
              <Search size={17} />
            </button>
            <a href={resumeUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('resume_open', { location: 'header' })} className="pop-sm inline-flex h-11 items-center gap-2 rounded-full bg-accent px-4 text-sm font-bold text-accent-foreground">
              <Download size={15} />
              Resume
            </a>
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-label="Menu" className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background lg:hidden">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav aria-label="Menu" className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t-2 border-foreground bg-background lg:hidden">
            {[...navLinks, { id: 'services', label: 'Services' }].map((link, i) => (
              <a key={link.id} href={`#${link.id}`} onClick={() => setMenuOpen(false)} className={`flex items-center justify-between border-b-2 border-foreground px-6 py-5 font-[family:var(--font-heading)] text-3xl font-extrabold ${tone(i)}`}>
                {link.label}
                <ArrowUpRight size={24} />
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="main-content">
        <section id="home" className="overflow-hidden border-b-2 border-foreground pt-28 sm:pt-36">
          <div className="shell text-center">
            {playUrl ? (
              <a href={playUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('app_download_click', { location: 'hero', app: 'pocket-score' })} className="rise pop-sm inline-flex items-center gap-2 rounded-full bg-[#86e3b4] px-4 py-1.5 text-sm font-bold">
                Pocket Score is on Google Play
                <ArrowUpRight size={15} />
              </a>
            ) : null}
            <h1 className="rise mx-auto mt-8 max-w-5xl font-[family:var(--font-heading)] text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]" style={{ animationDelay: '0.1s' }}>
              I turn <span className="highlight bg-[#ff9fce]">ideas</span> into apps that <span className="highlight bg-[#ffc93c]">ship</span>.
            </h1>
            <p className="rise mx-auto mt-7 max-w-lg text-lg font-medium leading-8 text-muted-foreground" style={{ animationDelay: '0.2s' }}>
              Senior mobile developer in India. Flutter and native Android, plus the web platforms behind them.
            </p>
            <div className="rise mt-8 flex flex-wrap justify-center gap-4" style={{ animationDelay: '0.3s' }}>
              <a href="#projects" className="pop-sm inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-bold text-accent-foreground">
                See the work
                <ArrowRight size={18} />
              </a>
              <a href={bookingUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('book_call_click', { location: 'hero' })} className="pop-sm inline-flex items-center gap-2 rounded-full bg-card px-7 py-4 font-bold">
                <CalendarDays size={18} />
                Book a free call
              </a>
            </div>
          </div>
          <div aria-hidden className="rise mx-auto mt-14 flex h-[19rem] max-w-6xl items-start justify-center gap-3 px-3 sm:h-[24rem] sm:gap-5" style={{ animationDelay: '0.4s' }}>
            {heroShots.map((src, i) => (
              <img key={src} src={`/projects/${src}.webp`} alt="" className={`pop w-[31%] sm:w-[19%] ${heroPose[i]}`} />
            ))}
          </div>
        </section>

        <div className="border-b-2 border-foreground bg-foreground py-4 text-background">
          <div className="marquee">
            <div className="marquee-track flex">
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0">
                  {marqueeItems.map((item) => (
                    <li key={item} className="flex items-center gap-6 whitespace-nowrap pr-6 font-[family:var(--font-heading)] text-xl font-bold">
                      {item}
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#ffc93c]" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <section id="projects" className="section-shell">
          <div className="shell">
            <Heading eyebrow="Selected work">Things I’ve shipped.</Heading>
            <ProjectStack onOpen={setOpenApp} />
            <AnimatePresence>{openProject ? <AppSheet key={openProject.slug} project={openProject} onClose={closeApp} /> : null}</AnimatePresence>
          </div>
        </section>

        <section id="about" className="section-shell tone-sun border-y-2 border-foreground">
          <div className="shell">
            <Heading eyebrow="About">Hi, I’m Raj.</Heading>
            <p className="mt-6 max-w-3xl font-[family:var(--font-heading)] text-2xl font-bold leading-snug sm:text-3xl">
              I care about apps that feel smooth to use and code that stays easy to change.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
              {heroStats.map((stat, i) => (
                <div key={stat.label} className={`pop flex flex-col-reverse p-6 ${i % 2 ? 'bg-card' : 'tone-blue'}`}>
                  <dt className="mt-2 text-sm font-bold">{stat.label}</dt>
                  <dd className="font-[family:var(--font-heading)] text-5xl font-extrabold tracking-[-0.04em]">
                    <CountUp value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {aboutFeatures.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="pop bg-card p-6">
                    <Icon size={28} />
                    <h3 className="mt-5 font-[family:var(--font-heading)] text-lg font-extrabold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                  </div>
                )
              })}
            </div>
            <p className="mt-8 font-bold">
              Based in India, where it’s <LocalTime /> right now.
            </p>
          </div>
        </section>

        <section id="skills" className="section-shell">
          <div className="shell">
            <Heading eyebrow="Skills">My toolbox.</Heading>
            <SkillGrid />
          </div>
        </section>

        <section id="experience" className="section-shell border-t-2 border-foreground">
          <div className="shell">
            <Heading eyebrow="Journey">Where I’ve worked.</Heading>
            <Journey />
          </div>
        </section>

        <section id="services" className="section-shell border-t-2 border-foreground">
          <div className="shell">
            <Heading eyebrow="Services">Need something built?</Heading>
            <ServicePicker requested={requestedService} onRequest={requestService} />
          </div>
        </section>

        <section id="open-source" className="section-shell">
          <div className="shell">
            <Heading eyebrow="Open source and badges">Built in public.</Heading>
            <p className="mt-5 font-semibold text-muted-foreground">
              {githubStats.repoCount > 0 ? `${githubStats.repoCount}+ repositories · ` : ''}8K+ commits
              {activity[0] ? ` · latest: ${activity[0].action.toLowerCase()} ${activity[0].repo}` : ''}
            </p>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => {
                const body = (
                  <>
                    <span className="flex items-center justify-between gap-3">
                      <span className="truncate font-[family:var(--font-heading)] text-lg font-extrabold">{repo.name}</span>
                      {repo.private ? null : <ArrowUpRight size={18} className="shrink-0" />}
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm text-muted-foreground">{repo.description}</span>
                    <span className="mt-auto flex items-center gap-3 pt-4 text-xs font-bold">
                      <span className="inline-flex items-center gap-1">
                        <Star size={13} />
                        {repo.stars}
                      </span>
                      {repo.language === 'Unknown' ? null : repo.language}
                    </span>
                  </>
                )
                return (
                  <li key={repo.name}>
                    {repo.private ? (
                      <div className="pop flex h-full flex-col bg-card p-5">{body}</div>
                    ) : (
                      <a href={repo.url} target="_blank" rel="noreferrer" className="pop pop-hover flex h-full flex-col bg-card p-5">
                        {body}
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {achievements.map((item) => (
                <article key={item.title} className="pop tone-mint flex gap-5 p-6">
                  <NextImage src={item.image} alt={item.imageAlt} width={80} height={80} className="h-20 w-20 shrink-0 object-contain" />
                  <div>
                    <p className="text-xs font-bold">{item.source}</p>
                    <h3 className="mt-1 font-[family:var(--font-heading)] text-lg font-extrabold leading-snug">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6">{item.description}</p>
                    <div className="mt-3 flex flex-wrap gap-4">
                      {item.links.map((link) => (
                        <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-bold underline underline-offset-4">
                          {link.label}
                          <ArrowUpRight size={14} />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell border-t-2 border-foreground">
          <div className="shell">
            <Heading eyebrow="Contact">Let’s make something.</Heading>
            <div className="pop mt-12 grid overflow-hidden bg-card lg:grid-cols-[0.8fr_1.2fr]">
              <div className="flex flex-col gap-3 border-b-2 border-foreground bg-[#ffe9b8] p-6 sm:p-9 lg:border-b-0 lg:border-r-2">
                <p className="mb-3 text-lg font-semibold leading-8">Tell me about your app or idea. I usually reply within a day.</p>
                <button type="button" onClick={handleCopyEmail} className={contactRow}>
                  {copiedEmail ? <Check size={20} /> : <Mail size={20} />}
                  <span className="min-w-0">
                    <span className="block text-sm font-bold">{copiedEmail ? 'Copied!' : 'Copy my email'}</span>
                    <span className="block truncate text-sm text-muted-foreground">{emailAddress}</span>
                  </span>
                </button>
                <a href={bookingUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('book_call_click', { location: 'contact' })} className={contactRow}>
                  <CalendarDays size={20} />
                  <span>
                    <span className="block text-sm font-bold">Book a free call</span>
                    <span className="block text-sm text-muted-foreground">30 minutes</span>
                  </span>
                </a>
                <a href={vcardUrl} onClick={() => trackEvent('vcard_download', { location: 'contact' })} className={contactRow}>
                  <UserPlus size={20} />
                  <span>
                    <span className="block text-sm font-bold">Save my contact</span>
                    <span className="block text-sm text-muted-foreground">Adds me to your phone</span>
                  </span>
                </a>
              </div>

            <form onSubmit={handleSubmit} noValidate className="relative p-6 sm:p-9">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid content-start gap-2 text-sm font-bold">
                  Your name
                  <input type="text" name="name" autoComplete="name" value={formData.name} onChange={handleInputChange} placeholder="Jane Smith" aria-invalid={!!formErrors.name} className={`h-12 ${inputClass(formErrors.name)}`} />
                  {formErrors.name ? <span className="text-xs text-destructive">{formErrors.name}</span> : null}
                </label>
                <label className="grid content-start gap-2 text-sm font-bold">
                  Email
                  <input type="email" name="email" autoComplete="email" value={formData.email} onChange={handleInputChange} placeholder="you@company.com" aria-invalid={!!formErrors.email} className={`h-12 ${inputClass(formErrors.email)}`} />
                  {formErrors.email ? <span className="text-xs text-destructive">{formErrors.email}</span> : null}
                </label>
              </div>
              <label className="mt-4 grid gap-2 text-sm font-bold">
                Message
                <textarea ref={messageRef} name="message" value={formData.message} onChange={handleInputChange} rows={6} placeholder="Tell me about your app idea or project…" aria-invalid={!!formErrors.message} className={`resize-y py-3 ${inputClass(formErrors.message)}`} />
                {formErrors.message ? <span className="text-xs text-destructive">{formErrors.message}</span> : null}
              </label>

              {/* Honeypot */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" value={formData.website} onChange={handleInputChange} tabIndex={-1} autoComplete="off" />
              </div>

              {errorMessage ? (
                <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {errorMessage}
                </p>
              ) : null}

              {submitted ? (
                <p role="status" className="mt-5 flex items-center gap-3 rounded-xl border-2 border-foreground bg-[#86e3b4] px-4 py-3.5 font-bold">
                  <Check size={18} />
                  Message sent! Thanks, I&apos;ll reply soon.
                </p>
              ) : (
                <button type="submit" disabled={submitting} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-4 font-bold text-accent-foreground transition hover:bg-accent-2 disabled:cursor-not-allowed disabled:opacity-70">
                  <Send size={17} />
                  {submitting ? 'Sending…' : 'Send message'}
                </button>
              )}
            </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-foreground bg-foreground text-background">
        <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-[family:var(--font-heading)] text-3xl font-extrabold">Raj Javiya</p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-background/70">Senior mobile developer building Flutter and native Android apps.</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-background/10 px-4 py-2 text-sm font-semibold">
              <span className="h-2 w-2 rounded-full bg-[#86e3b4]" />
              Available for freelance
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="text-sm font-bold text-[#ffc93c]">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[...navLinks, { id: 'services', label: 'Services' }].map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-background/70 transition hover:text-background">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-sm font-bold text-[#ffc93c]">Connect</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {socialLinks.map((item) => {
                const Icon = item.icon
                const external = !item.href.startsWith('mailto:')
                return (
                  <li key={item.label}>
                    <a href={item.href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className="inline-flex items-center gap-2.5 text-background/70 transition hover:text-background">
                      <Icon size={15} />
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
        <div className="border-t border-background/15">
          <div className="shell flex items-center justify-between gap-4 py-5">
            <p className="text-sm text-background/60">© {new Date().getFullYear()} Raj Javiya</p>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })} className="inline-flex items-center gap-2 text-sm font-semibold transition hover:text-[#ffc93c]">
              Back to top
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
