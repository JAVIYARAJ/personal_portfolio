// Long-form write-ups shown on /projects/[slug]. Keyed by project slug (see lib/projects.ts).
// Keep numbers here in step with the project's stats and impact line.

export type CaseStudy = {
  role: string
  // What I owned on the project, as short bullet points.
  responsibilities: string[]
  // The situation before: who it is for and what was hard for them.
  problem: string
  // Key product and engineering decisions, in the order they matter.
  approach: { title: string; body: string }[]
  // Hard parts and how they were solved.
  challenges: { title: string; body: string }[]
  results: string[]
}

export const caseStudies: Record<string, CaseStudy> = {

  splitease: {
    role: 'Solo developer · Personal project',
    responsibilities: [
      'Product, UI and UX design across 36 screens',
      'Flutter app with Clean Architecture, flutter_bloc, GetIt and fpdart',
      'Supabase backend: Postgres schema, row-level security and 45 RPC functions',
      'Real-time friend requests with Supabase Realtime',
      'Personal finance features: recurring bills, category budgets and spending analytics',
    ],
    problem:
      'Splitting money is simple for one dinner, but it gets messy over a month of rent, groceries, cabs and trips. People forget who paid, splits are rarely equal, and asking a friend for money is awkward when you are not sure of the exact amount. On top of that, most people track their own spending in a second app. SplitEase keeps a running, accurate balance with every friend and group, lets you settle up in one tap, and tracks personal expenses and budgets in the same place.',
    approach: [
      {
        title: 'Money logic in the database',
        body: 'Every create, update, delete and settle-up runs as one transactional Postgres RPC on Supabase (45 in total). A single expense touches the expense, every participant’s share, attachments and the activity feed, so either all of it is saved or none of it is.',
      },
      {
        title: 'Four ways to split',
        body: 'Expenses can be split equally, by exact amounts, by percentage or by shares, with any member as the payer. A dedicated SplitBloc owns all four modes and keeps the numbers correct as members are added, removed or switched between modes.',
      },
      {
        title: 'Groups, friends and settle-up',
        body: 'Groups have admin and member roles, and people join with an invite code or QR code. Each friend and group has its own dashboard with balances and shared history. Settle-up records a payment in a few taps and warns you before you pay more than you owe.',
      },
      {
        title: 'Personal finance in the same app',
        body: 'Personal expenses, recurring bills with reminders, monthly category budgets and fl_chart analytics with a drill-down into the transactions behind each category, all next to your shared balances.',
      },
      {
        title: 'Clean Architecture, built to extend',
        body: 'About 43k lines of Dart across 12 feature modules, each split into data, domain and presentation. The domain layer is pure Dart, each operation is its own usecase (65 of them), and errors are returned as Either values with fpdart instead of thrown. GetIt wires it together and flutter_bloc drives 33 blocs and cubits.',
      },
    ],
    challenges: [
      {
        title: 'Balances that never go stale',
        body: 'One expense changes the dashboard, the group, the friend page, the activity feed and analytics. A cross-screen refresh bus with ID-scoped flags means only the screens that were affected refetch when you return to them.',
      },
      {
        title: 'Fewer round-trips',
        body: 'Group and friend dashboards each load from a single server-side RPC, and long lists like the activity feed use paginated RPCs with infinite scroll and skeleton loaders.',
      },
      {
        title: 'Friend requests that feel live',
        body: 'A Supabase Realtime subscription, filtered on the server to the current user’s pending requests, shows new requests instantly without polling.',
      },
      {
        title: 'Safe by default',
        body: 'Row-level security limits users to data they are part of, deleted expenses can be restored, and feature flags let unfinished features ship switched off.',
      },
    ],
    results: [
      'Built solo: 12 feature modules, 36 screens, 65 usecases and 45 backend RPCs',
      '~43k lines of Dart since January 2026',
      'Grew from a split tracker into a personal finance app without rewriting earlier features',
      'One Flutter codebase for iOS and Android, with no custom backend server to run',
    ],
  },

  'pocket-score': {
    role: 'Solo developer · Own product · 2026',
    responsibilities: [
      'Designed, built and released the app on Google Play on my own',
      'Ball-by-ball scoring with a live scoreboard and a locked in-match flow so matches are always ended cleanly',
      'Per-match player stats that roll up into career profiles, with automated career-milestone notifications',
      'Groups with member management and group matches, plus guest players and invite links',
      'Social feed generated from match events, with likes, comments, reporting and per-user settings',
      'Supabase backend, FCM push notifications and Codemagic builds for the Play Store',
    ],
    problem:
      'Box cricket, gully cricket and tennis-ball matches between friends are usually scored on paper, in a notes app, or not at all, so stats are lost and arguments are never settled. The scorer is often also playing, so recording a ball has to be one tap, mistakes have to be undoable, and a match must not be lost if the app closes. Not everyone playing has the app either, but their runs and wickets still need to count.',
    approach: [
      {
        title: 'One bloc for every cricket rule',
        body: 'ScoreBloc models the full innings: striker, non-striker, bowler, partnership, extras, fall of wickets and the ball-by-ball log. Every rule is an event, so wides, no-balls, wickets, retirements and super overs are handled in one place instead of in button handlers.',
      },
      {
        title: 'Live scores in real time',
        body: 'The scorer’s phone saves every ball to Supabase, and group members follow the match live through Supabase Realtime, with scorecard, graphs and overs views.',
      },
      {
        title: 'Groups that include non-users',
        body: 'Players join a group by code, link or QR code. Guest players can be scored without having the app, and their stats move to their own profile if they join later.',
      },
      {
        title: 'Security in the database',
        body: 'A 24-table PostgreSQL schema with Row-Level Security enabled on every table, so access rules hold no matter which screen or client makes the request.',
      },
      {
        title: 'Notifications people control',
        body: 'A Supabase Edge Function triggers Firebase Cloud Messaging, with device-token management and per-user notification preferences.',
      },
    ],
    challenges: [
      {
        title: 'Never losing a match',
        body: 'The in-match flow is locked so a match is always ended deliberately, and if the app closes mid-match the scorer picks up exactly where they left off.',
      },
      {
        title: 'Exact undo',
        body: 'Each state keeps a history of previous states, so undoing a ball restores the snapshot exactly instead of trying to recalculate backwards.',
      },
      {
        title: 'Play Store policy and operations',
        body: 'Added in-app account deletion to meet Play Store policy, a remote maintenance mode, and reporting for moderating the social feed.',
      },
    ],
    results: [
      'Released on Google Play as com.pocketscore.app',
      'Ran a closed-testing programme with real users before release',
      'A 24-table PostgreSQL schema with Row-Level Security on every table',
      'Play Store builds automated with Codemagic CI/CD',
    ],
  },



  'krushna-forge': {
    role: 'Full-stack developer · Client project',
    responsibilities: [
      'Sole developer, working directly with the business owner',
      'Design and front end in Next.js, React and Tailwind, desktop-first and usable on a phone',
      'Supabase database: 21 tables, 65 functions and 37 migrations',
      'GST bill print that matches the client’s existing printed bills exactly',
      'Security audit and hardening before real data went in',
    ],
    problem:
      'Krushna Forge is a forging job-work unit in Rajkot. It takes job orders from parties, forges the pieces, bills them with GST and collects payment. That work lived in registers, Excel sheets and a separate billing program, so nobody could say at a glance what was in production, what was billed, who owed money or whether the month made a profit. This is live accounting data, so totals had to be exact to the paisa, invoice numbers had to be gapless, and the owner, who is not technical, needed simple screens and plain-language errors.',
    approach: [
      {
        title: 'One flow from order to profit',
        body: 'Order → daily production → GST bill → payment → balance → P&L. Expenses, supplier dues and staff salary feed into the same P&L, and the Home screen shows today’s production, receivables, supplier dues, this month’s P&L and the order pipeline.',
      },
      {
        title: 'Business rules live in Postgres',
        body: 'Every write goes through a database function that checks the input and enforces the rules, and signed-in users have no direct access to tables. The browser cannot skip a rule, which keeps the front end simple and the data trustworthy.',
      },
      {
        title: 'GST bills that match the client’s own',
        body: 'Bills are made from completed orders with CGST/SGST or IGST per line, HSN codes, round-off and amount in words. The print is an SVG drawn at the exact coordinates of the client’s existing A4 PDF bill, with or without letterhead. Checked against a real ₹96,151 bill, it matched exactly.',
      },
      {
        title: 'Payments, balances and ledgers',
        body: 'Payments by cash, UPI, bank or cheque are allocated to specific bills, and leftover money is kept as party credit. Company Balance shows outstanding and advance per party with ageing, and each party ledger has a running balance, CSV export and a WhatsApp reminder.',
      },
      {
        title: 'Year-wise, like accounting software',
        body: 'One company-wide financial year (April–March) scopes every module and report. A staff salary sheet handles weekly offs, overtime and advances, and a read-only audit log records every change in plain language (“Rate: ₹42 → ₹45”) with who made it.',
      },
    ],
    challenges: [
      {
        title: 'Invoice numbers that never skip',
        body: 'A counter per financial year is taken inside the same transaction that creates the bill, so numbers like KF/52 are gapless and never repeat. Each bill also freezes a copy of the seller and party details, so editing the company profile never changes an old bill.',
      },
      {
        title: 'Numbers that always agree',
        body: 'The dashboard, balances and P&L all sum money in SQL from the same helper functions. The app only displays the results, so no two screens can show different totals.',
      },
      {
        title: 'Rules that can’t be broken',
        body: 'Database triggers and unique indexes block over-production, double billing and cancelling a paid bill, not just UI checks.',
      },
      {
        title: 'Two people, one record',
        body: 'Every update sends the version it last saw. A stale write is rejected with a clear “changed on another device” message instead of silently overwriting someone else’s work.',
      },
      {
        title: 'Protecting real business data',
        body: 'Sign-ups are off, every database function checks for a live user, new tables and functions get no access until granted, bill photos sit in a private bucket behind short-lived links, and strict security headers and a CSV formula-injection guard are in place.',
      },
    ],
    results: [
      'One system from order to profit, with 12 connected modules replacing registers and spreadsheets',
      'GST bills identical to the client’s existing ones, with gapless numbering',
      'Production, receivables, supplier dues and monthly profit on one screen',
      'Every change traceable in the audit log',
      '~15.5k lines of TypeScript and ~9.8k lines of SQL, security-audited before real data went in',
    ],
  },

  'feature-gate-pro': {
    role: 'Author & maintainer · Open source',
    responsibilities: [
      'Public API design: one FlagFlow class with typed getters',
      'Merge engine over REST, Firebase Remote Config and local JSON providers',
      'Audience targeting and stable percentage rollouts',
      'Reactive widgets and a drop-in QA debug dashboard',
      'Test suite, docs and 14 releases on pub.dev',
    ],
    problem:
      'Most Flutter apps wire Firebase Remote Config straight into their widgets. That works until the team needs a second source of flags from their own backend, a safe offline default, a flag for one country or app version, a 10% rollout, or a way for QA to test the “off” path without touching production config. Each of these usually ends up as custom code spread through the app, and forcing a Firebase version on every app that installs a package causes version conflicts.',
    approach: [
      {
        title: 'One engine, one clear order',
        body: 'Apps list their providers in priority order. Every flag resolves the same way: runtime override, then each provider in turn, then the cached or registered default, then the caller’s default. If a provider’s targeting rejects the user, the engine moves on to the next provider instead of returning “off”, so a local default can still apply.',
      },
      {
        title: 'Adapters instead of dependencies',
        body: 'Firebase is reached through callbacks the app passes in, so the package depends only on http and shared_preferences. REST, Firebase and local JSON providers share a small FlagProvider interface, so teams can plug in any other source.',
      },
      {
        title: 'Targeting and rollouts from config',
        body: 'Rules live in the flag config, with operators like ==, in and >= over country, platform, app version and custom attributes, so changing an audience needs no new build. A "rollout": 15 value turns the feature on for 15% of users.',
      },
      {
        title: 'Widgets that keep up',
        body: 'FeatureFlagWidget and FeatureFlagBuilder read the value synchronously on first build, with no flicker, then rebuild when the flag changes. A listenToChanges: false option keeps a layout from shifting mid-session.',
      },
      {
        title: 'Built for QA',
        body: 'A drop-in debug screen shows the user context and every flag, and lets a tester force a flag on or off. Overrides live only in memory, so a device can’t get stuck in a strange state after a restart.',
      },
    ],
    challenges: [
      {
        title: 'Stable rollouts without a server',
        body: 'Buckets come from a 32-bit FNV-1a hash of the flag key and user ID, mapped to 1–100. The same user lands in the same bucket on every device, and including the flag key means one user is not in the first 10% of every flag.',
      },
      {
        title: 'Remote Config only returns strings',
        body: 'A parser detects booleans, numbers and JSON, and unwraps a value-plus-metadata object so targeting and rollout rules can sit next to the value.',
      },
      {
        title: 'Networks fail',
        body: 'The REST provider retries with exponential backoff and a timeout, then fails quietly so the next provider takes over. No provider ever throws, and typed getters return a safe default instead of crashing on a bad cast.',
      },
      {
        title: 'Refresh without request storms',
        body: 'A mutex makes simultaneous refresh calls share one fetch. Two post-launch releases fixed widgets not rebuilding after a background refresh for flags that exist only in a remote provider.',
      },
      {
        title: 'Testing time-based code',
        body: 'Refresh timers and retry backoff are tested with fake_async and HTTP with a mock client, so the suite is fast and gives the same result every time.',
      },
    ],
    results: [
      'Published on pub.dev as feature_gate_pro, with 14 releases from 1.0.0 to 1.2.5',
      '~1,400 lines of SDK code and 67 test cases across 14 test files',
      'Only two runtime dependencies: http and shared_preferences',
      'Runs on all six Flutter platforms; MIT licensed and open source',
    ],
  },

  orbit: {
    role: 'Solo developer · Personal project',
    responsibilities: [
      'Product and UI design across 16 modules, with a plain-CSS design system and runtime themes',
      'React 19 + Vite front end, hosted on Vercel',
      'Supabase backend: 120+ migrations of schema, RPC functions, triggers and pg_cron jobs',
      '7 Supabase Edge Functions for Google Calendar, Cloudinary signing, email and the admin API',
      'Browser-side encrypted secrets vault',
      'A separate admin console for users, workspaces and broadcasts',
    ],
    problem:
      'A small dev team usually spreads its work across seven or eight tools: GitHub for code, Vercel for deploys, Google Calendar for meetings, a task board, a notes app, a time tracker and a password manager for API keys. Each switch costs attention, and nothing links a task to its branch, its meetings or the time spent on it. Bringing all of that into one app meant real team permissions enforced by the database, secrets the server can never read, and two-way calendar sync that never loses data.',
    approach: [
      {
        title: 'One workspace, 16 modules',
        body: 'Projects, a Kanban board with custom statuses, subtasks, comments, attachments and time tracking; a calendar with two-way Google sync; GitHub and Vercel hubs; Markdown notes; a learning tracker; a Project Hub for scope, invoices and contracts; and analytics. A task can have its own GitHub branch, logged time and linked notes.',
      },
      {
        title: 'Every read and write through Postgres RPCs',
        body: 'The client never queries tables directly. Each RPC checks workspace membership and role, so the Owner, Admin, Member and Viewer roles and a 20+ key permission matrix (editable from the UI) hold even if someone calls the API directly.',
      },
      {
        title: 'A vault the server can’t read',
        body: 'Secrets are encrypted in the browser with AES-256-GCM, using a key derived from a master password with PBKDF2 at 310,000 iterations. Supabase only stores ciphertext, and an encrypted verifier checks the password without storing it.',
      },
      {
        title: 'Automations in the database',
        body: 'Owners set “when X, then Y” rules: status-change alerts, a time summary when a task is done, and daily nudges for stale tasks. They run from a Postgres trigger, so they fire no matter which screen changed the task.',
      },
      {
        title: 'Keyboard-first, flag-controlled',
        body: 'A ⌘K command palette, shortcuts and global search make the app fast to move around. Firebase Remote Config can turn each module on or off without a redeploy, and every module defaults to on if the fetch fails.',
      },
    ],
    challenges: [
      {
        title: 'Two-way Google Calendar sync',
        body: 'Orbit pushes changes with etag If-Match, retries on a 412 conflict with a fresh etag, recreates events deleted in Google, and pulls Google-side edits back by timestamp. When a token refresh fails, the user gets a “reconnect Google Calendar” notification.',
      },
      {
        title: 'Keeping third-party secrets off the browser',
        body: 'GitHub and Google tokens are stored AES-GCM encrypted and used only inside edge functions, and Cloudinary uploads use server-signed URLs so the API secret never reaches the client.',
      },
      {
        title: 'Reminders with nobody online',
        body: 'A pg_cron job runs every minute and turns due calendar reminders into in-app notifications, even when no one has the app open.',
      },
      {
        title: 'Nudges that don’t nag',
        body: 'A task’s last activity counts edits, comments and logged time, and a nudge log makes sure the same nudge is never sent twice.',
      },
      {
        title: 'Hardening the database',
        body: 'Fixed every function’s search_path, removed anonymous execute rights on security-definer functions, switched functions to invoker where possible, and indexed unindexed foreign keys.',
      },
    ],
    results: [
      'A 16-module team platform built and shipped solo in about a month',
      '~27k lines of React, 120+ database migrations and 7 edge functions',
      'Live at orbit-sand-alpha.vercel.app',
      'Replaces a daily set of tools: task board, calendar, notes, timer, deploy dashboard and password manager',
    ],
  },
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies[slug]
}

export function hasCaseStudy(slug: string) {
  return slug in caseStudies
}
