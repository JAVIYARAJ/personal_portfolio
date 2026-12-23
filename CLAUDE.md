# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server on localhost:3000
npm run build    # Production build
npm run lint     # ESLint check
```

There are no tests.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

- `RESEND_API_KEY` — Resend API key; form submissions are emailed to javiyaraj4@gmail.com

Without this, the contact form returns a 500 (by design, not a crash).

## Architecture

This is a **Next.js 16 / React 19** single-page portfolio. The entire visible site is rendered by one large client component:

**`components/portfolio/portfolio-home.tsx`** — page data as module-level constants, the components (`Heading`, `ScreenWall` hero backdrop, `Showcase` with its sticky phone, `SkillTabs`, `Journey`, `Spotlight`, `AppListing`, `AppSheet`, `GalleryModal`) and all interaction state. This is intentionally a single file; do not split it unless asked.

**`lib/projects.ts`** — the `projects` list (shared by the home page and the case-study pages).

**`lib/case-studies.ts`** + **`app/projects/[slug]/page.tsx`** — long-form case study per project, keyed by slug and statically generated at `/projects/<slug>`. A project gets a page (and a "Read the case study" button on its listing, plus a sitemap entry) only when it has an entry in `caseStudies`.

**`app/api/contact/route.ts`** — Next.js Route Handler. Validates the incoming form payload, silently drops honeypot submissions (`website` field non-empty), then sends an email via Resend to javiyaraj4@gmail.com.

**`lib/site.ts`** — the public site URL (`siteUrl`). Metadata, sitemap, robots and the OG image all read it; change it here when moving to a custom domain.

**`app/opengraph-image.tsx`** — the link-preview image. `next/og` only accepts ttf/otf/woff fonts, so Inter is vendored in `assets/fonts/`. Some `icon.png` files under `public/projects/` are really JPEGs; the OG image detects the type from the file bytes.

## Design System

Tailwind CSS v4 (no `tailwind.config.js`; config lives in `app/globals.css` via `@theme inline`). Light only: mint-white background, emerald `accent` (use `text-accent-foreground` on it). Fonts load with `next/font` in `app/layout.tsx`: Sora (`--font-heading`), Instrument Serif italic (`--font-serif`, for emphasis via `<em>` in `.section-title`), native sans for body.

## Animations

Framer Motion `<motion.div>` with `useReducedMotion()` — all animations are gated (never branch rendered markup on `useReducedMotion()`; it is unknown during SSR and causes hydration errors — use CSS `motion-reduce:` instead) so they become instant for users who prefer reduced motion. The pattern in `portfolio-home.tsx` is the `<Reveal>` wrapper component which handles `whileInView` fade-up on scroll. Follow this pattern for any new animated elements.

## Path Alias

`@/*` maps to the repo root (see `tsconfig.json`). Use `@/components/...`, `@/lib/...`, etc.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
