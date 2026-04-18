
# CyberRange — Cybersecurity Learning + Services Platform (MVP)

A platform combining **learning content, CTF-style labs, a services marketplace, and bug bounty workflows**, with full RBAC and Stripe subscriptions.

## Tech foundation
- TanStack Start (React 19, SSR) + Tailwind + shadcn/ui
- Lovable Cloud (Supabase) for auth, DB, storage, RLS
- Stripe for subscriptions (Free / Pro / Elite)
- Dark, hacker-inspired theme (mono accents, terminal green, slate base)

---

## User roles (separate `user_roles` table, enum: `student | instructor | researcher | client | admin`)

- **Student** — consumes courses, solves CTFs, tracks progress
- **Instructor** — authors courses & challenges, sees engagement
- **Researcher** — submits bug bounty reports against company programs
- **Company Client** — requests VAPT/consulting services, runs bug bounty programs
- **Admin** — moderates content, triages reports, manages services

Role checks via `has_role()` security definer function. Route guards via `_authenticated` + role-scoped layout routes (`_admin`, `_instructor`, etc.).

---

## MVP feature scope

### 1. Public marketing site
- Landing, Courses catalog, Labs catalog, Services storefront, Pricing, About, Contact
- Each as its own SSR route with unique meta tags

### 2. Auth & onboarding
- Email/password signup → role selection (Student / Instructor / Researcher / Client)
- Profile (display name, bio, avatar, skills)
- Leaked-password protection enabled

### 3. Learning
- Courses → Modules → Lessons (markdown content, embedded video URLs, code blocks)
- Difficulty tiers: Beginner / Intermediate / Advanced
- Tracks: Web Security, Network, Crypto, Forensics, Red Team, Blue Team, Bug Bounty
- Progress tracking (lesson completion, % per course)
- Quiz at end of module

### 4. CTF-style labs (static)
- Challenge cards with: category, difficulty, points, description, downloadable file or hosted target URL
- **Flag submission** — server-side validated against hashed flag, anti-bruteforce per-user attempt log
- Per-user solve history, points, leaderboard (global + weekly)
- Writeups unlocked after solve

### 5. Bug bounty
- Companies publish **programs** (scope, rewards, rules)
- Researchers submit **reports** (title, severity, CVSS, steps, PoC attachment)
- Triage workflow: New → Triaged → Accepted/Duplicate/Rejected → Resolved → Paid
- Researcher reputation score & rank

### 6. Services marketplace
- Service catalog: VAPT, Web Pentest, Cloud Audit, Training, Consulting
- Client requests quote → admin responds → engagement created with status updates
- File exchange (scoped storage bucket per engagement)

### 7. Subscriptions (Stripe)
- **Free** — 3 courses, easy CTFs, browse services
- **Pro** ($/mo) — all courses, all CTFs, leaderboard badges
- **Elite** ($$/mo) — Pro + early labs, bug bounty private programs, certification exam vouchers
- Stripe Checkout + webhook → updates `subscriptions` table → gates content via RLS

### 8. Dashboards (per role)
- **Student** — progress, points, current learning path, recent solves
- **Instructor** — courses authored, student engagement, ratings
- **Researcher** — submitted reports, earnings, reputation
- **Client** — bug bounty programs, incoming reports, service engagements
- **Admin** — moderation queue, report triage, user management

---

## Database schema (high level)

- `profiles` (id → auth.users, display_name, bio, avatar, country)
- `user_roles` (user_id, role enum) — separate table, RLS-protected
- `subscriptions` (user_id, stripe_customer_id, tier, status, current_period_end)
- `courses` / `modules` / `lessons` (with `tier_required`, `instructor_id`)
- `lesson_progress` (user_id, lesson_id, completed_at)
- `quizzes` / `quiz_attempts`
- `challenges` (id, category, difficulty, points, flag_hash, file_url, tier_required)
- `challenge_solves` (user_id, challenge_id, solved_at, points_awarded)
- `flag_attempts` (user_id, challenge_id, attempt_at) — for rate-limit detection
- `bounty_programs` (client_id, scope, rewards, rules, status)
- `bounty_reports` (program_id, researcher_id, severity, cvss, status, payout)
- `report_comments` (report_id, author_id, body)
- `services` (slug, title, description, base_price)
- `service_requests` (client_id, service_id, status, notes)
- `engagements` (request_id, status, files bucket prefix)
- `audit_logs` (actor_id, action, target, ip, created_at)

All tables: RLS on. Policies use `has_role()` + ownership checks. Storage buckets scoped by user/engagement.

---

## Security considerations
- Server-side flag validation only (never expose `flag_hash`); compare via server function
- Per-user submission throttling logged in `flag_attempts`; UI lockout on excessive failures (no backend rate limiting infra yet)
- All role checks server-side via `has_role()` — never client-trusted
- File uploads (PoCs, engagement files) → private storage buckets with signed URLs, MIME + size validation
- Zod schemas on every server function input (length caps, regex)
- Audit log for sensitive actions (role changes, report status changes, payouts)
- Lab content download is signed-URL gated by subscription tier
- HIBP leaked-password check enabled
- No real exploit infrastructure in MVP — only static challenges & vulnerable downloadable apps with EULA acceptance

---

## Roadmap

**MVP (this build)**
Auth + 4 roles, courses, static CTFs with flags & leaderboard, bug bounty submission flow, services storefront + requests, Stripe subscriptions, role dashboards.

**Phase 2**
- Browser-based guided terminal labs (xterm.js + scripted checks)
- Certifications with proctored exams + verifiable certificate (PDF + public verify URL)
- Discussion forums per challenge/course
- Instructor revenue share
- Public researcher profiles & hall of fame

**Phase 3 (advanced scaling)**
- On-demand container labs (Docker orchestrator on dedicated infra outside Worker)
- Red vs Blue team live tournaments
- AI tutor (hint system) via Lovable AI Gateway
- Enterprise SSO (SAML) for corporate training
- Mobile app

---

## Monetization
1. **Subscriptions** — Free / Pro / Elite (live in MVP)
2. **Certifications** — paid exam vouchers (Phase 2)
3. **Corporate** — VAPT, training packages, private bug bounty programs (MVP via service requests, expanded in Phase 2)
4. **Marketplace fee** — % cut on bug bounty payouts (Phase 2)

---

## Unique differentiators
- **One platform, four personas** — learners, hunters, instructors, and clients all transact in one place
- **Learn → Hunt → Earn** path — finish bug bounty track, unlock private programs
- **Service-backed learning** — instructors are real practitioners listed in the services marketplace
- **Transparent reputation** — researcher rank visible to clients when scoping programs

---

## Implementation order (after approval)
1. Cloud + auth + roles + RLS scaffolding
2. Public marketing routes + theme
3. Courses + lessons + progress
4. CTF challenges + flag submission + leaderboard
5. Bug bounty programs + reports
6. Services storefront + requests
7. Stripe subscriptions + tier gating
8. Role dashboards + admin moderation
