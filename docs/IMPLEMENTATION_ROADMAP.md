# IMPLEMENTATION_ROADMAP.md - Prostuti Platform

## Development Phases

### Phase 1: Foundation (Weeks 1-2)
- [ ] Set up Node.js + Express backend project
- [ ] Connect MongoDB database
- [ ] Implement JWT authentication (register, login, me)
- [ ] Create base API structure with error handling
- [ ] Set up environment variable configuration
- [ ] Implement user model with roles (student, admin)

**Chunks**:
1. BACKEND_SETUP - Create project, connect DB, basic server
2. AUTH_ENDPOINTS - Register, login, me endpoints
3. USER_MODEL - Mongoose user schema with role

**Dependencies**: None (phase 1 is foundation)

---

### Phase 2: Core Exam Infrastructure (Weeks 3-4)
- [ ] Implement exam models and CRUD endpoints
- [] MCQ question bank endpoints
- [] MCQ exam start/submit flow
- [] Written exam answer submission endpoint
- [] Exam status and progress tracking

**Chunks**:
4. EXAM_MODEL - Mongoose schemas for Exams, Questions, Answers
5. MCQ_ENDPOINTS - Start, submit, result flow
6. WRITTEN_SUBMISSION - Answer image upload endpoint
7. QUESTION_BANK - CRUD for questions and options

**Dependencies**: Phase 1 (auth + DB connection required)

---

### Phase 3: AI Integration (Weeks 5-6)
- [ ] Anthropic Claude API integration
- [] Written answer evaluation prompt engineering
- [] AI grading result parsing
- [] AI usage tracking and cost monitoring
- [ ] Complaint/review workflow for AI grades

**Chunks**:
8. CLAUDE_INTEGRATION - Anthropic API client and prompts
9. AI_EVALUATION - Endpoint to submit answers for AI grading
10. AI_USAGE_TRACKING - Token and cost tracking
11. GRADE_REVIEW workflow - Complaint and re-evaluation

**Dependencies**: Phase 2 (exam + answer submission required)

---

### Phase 4: Subscription & Payments (Weeks 7-8)
- [ ] Plan model and subscription management
- [ ] Payment gateway integration (BKASH/NAGAD)
- [ ] Credit tracking and quota enforcement
- [ ] Payment webhook handling
- [ ] Subscription upgrade/downgrade flow

**Chunks**:
12. SUBSCRIPTION_MODEL - Plans, credits, limits
13. PAYMENT_INTEGRATION - Payment gateway callbacks
14. CREDIT_QUOTA_ENFORCEMENT - Usage tracking
15. SUBSCRIPTION_FLOW - Upgrade/downgrade/cancel

**Dependencies**: Phase 1 (auth required), Phase 3 (AI usage tracking)

---

### Phase 5: Admin & Reporting (Weeks 9-10)
- [ ] Admin endpoints (users, exams, questions management)
- [ ] Notification system
- [ ] Performance reports and analytics
- [ ] Audit logs
- [ ] Content management (FAQ, website content)

**Chunks**:
16. ADMIN_ENDPOINTS - User, exam, question management
17. NOTIFICATION_SYSTEM - Student/parent notifications
18. REPORTS_ANALYTICS - Performance charts and data
19. AUDIT_LOGS - Action logging and compliance
20. CONTENT_MANAGEMENT - FAQ, website pages

**Dependencies**: Phase 1 (auth), Phase 2 (exams), Phase 4 (subscriptions)

---

### Phase 6: Production Polish (Weeks 11-12)
- [ ] Security hardening (rate limiting, input validation)
- [ ] Testing suite setup
- [ ] Build optimization and CI/CD
- [ ] Documentation completion
- [ ] Beta testing with real users
- [ ] Launch preparation

**Chunks**:
21. SECURITY_HARDENING - Rate limiting, XSS prevention, auth guards
22. TESTING_SETUP - Jest/Supertest, integration tests
23. DEPLOYMENT_PIPELINE - CI/CD, environment configs
24. BETA_TESTING - Real user feedback and bug fixes
25. LAUNCH_PREP - Final checks, monitoring, backup strategy

**Dependencies**: All previous phases

---

## Implementation Chunks Status

| ID | Chunk Name | Status | Dependencies |
|---|---|---|---|
| 1 | BACKEND_SETUP | COMPLETED | None |
| 2 | AUTH_ENDPOINTS | NOT_STARTED | 1 |
| 3 | USER_MODEL | NOT_STARTED | 1 |
| 4 | EXAM_MODEL | NOT_STARTED | 1 |
| 5 | MCQ_ENDPOINTS | NOT_STARTED | 4 |
| 6 | WRITTEN_SUBMISSION | NOT_STARTED | 4 |
| 7 | QUESTION_BANK | NOT_STARTED | 4 |
| 8 | CLAUDE_INTEGRATION | NOT_STARTED | 2, 5 |
| 9 | AI_EVALUATION | NOT_STARTED | 6, 8 |
| 10 | AI_USAGE_TRACKING | NOT_STARTED | 8 |
| 11 | GRADE_REVIEW workflow | NOT_STARTED | 9, 10 |
| 12 | SUBSCRIPTION_MODEL | NOT_STARTED | 1 |
| 13 | PAYMENT_INTEGRATION | NOT_STARTED | 12 |
| 14 | CREDIT_QUOTA_ENFORCEMENT | NOT_STARTED | 2, 12, 3 |
| 15 | SUBSCRIPTION_FLOW | NOT_STARTED | 12, 14 |
| 16 | ADMIN_ENDPOINTS | NOT_STARTED | 2, 4, 7 |
| 17 | NOTIFICATION_SYSTEM | NOT_STARTED | 2 |
| 18 | REPORTS_ANALYTICS | NOT_STARTED | 2, 15 |
| 19 | AUDIT_LOGS | NOT_STARTED | 2 |
| 20 | CONTENT_MANAGEMENT | NOT_STARTED | 2 |
| 21 | SECURITY_HARDENING | NOT_STARTED | 1, 2, 16 |
| 22 | TESTING_SETUP | NOT_STARTED | 1 |
| 23 | DEPLOYMENT_PIPELINE | NOT_STARTED | 1, 2 |
| 24 | BETA_TESTING | NOT_STARTED | 21, 22, 23 |
| 25 | LAUNCH_PREP | NOT_STARTED | 21, 22, 23, 24 |

---

## Known Blockers

1. **Backend does not exist**: All frontend is mock data; requires full backend implementation
2. **No real authentication**: Current login just saves mock profile to state
3. **No AI evaluation**: Written answer AI grading not connected
4. **No payment gateway**: No BKASH/NAGAD integration
5. **Database schema finalization**: MongoDB models still being refined
6. **Question bank population**: 150+ questions needed from Bangladesh curriculum

---

## Test Status

- [ ] No tests currently written for frontend or backend
- [ ] Will add unit tests after Phase 1 completion
- [ ] Integration tests will cover auth → exam → subscription flow
- [ ] Manual testing required for AI evaluation flow

---

## Remaining Tasks After This Audit

1. Create backend project structure
2. Implement authentication endpoints
3. Design and implement MongoDB models
4. Implement MCQ exam flow endpoints
5. Implement written exam submission + AI evaluation
6. Implement subscription and payment flows
7. Build admin API endpoints
8. Integrate frontend with real backend
9. Test all flows end-to-end
10. Beta launch with pilot group of students

---

## Important Decisions Made

1. **Express + MongoDB** chosen over other stacks for rapid development and Bangladesh developer familiarity
2. **JWT auth** with role-based access control (student/parent/admin)
3. **Anthropic Claude API** for AI grading (chosen over OpenAI for Bengali language support)
4. **BKASH/NAGAD** for payments (most common in Bangladesh)
5. **Hash-based routing** preserved from Figma Make frontend (no router rewrite)
6. **MongoDB over SQL** for flexible schema (questions, answers, AI results vary greatly)
7. **Private object storage** for answer images (not public CDN)
8. **Complaint workflow** for AI grading review (human override always possible)

---

## Frontend Change Log

- **Full-product dark design system (ADR-015)**: Superseded the public-only dark theme. `src/index.css` now sets global `@theme` tokens for canvas `#0B0D0C`, secondary `#0E1210`, well `#111713`, panel `#121814`, panel2 `#161E18`, raised `#1A231C`, strong lines, warning/danger/info tones, and the single accent `oklch(0.83 0.24 150)`; adds Inter + Hind Siliguri, dark `color-scheme`, focus rings, selection, and native option colors. `src/ui.tsx` primitives (buttons, badges, tiles, inputs, cards, tables, modals, progress, charts, logo) now use those tokens. `src/App.tsx` shell/header/sidebar, `src/Student.tsx`, `src/Exams.tsx`, `src/Public.tsx`, and `src/Admin.tsx` destructive actions were standardized. Public-only `.prostuti-public` now provides just the 48px grid overlay and motion. Mobile overflow was fixed with `min-w-0` on shared cards and metric grids. Verified at 1440px, 768px, and 390px across public, auth, student, exam, book/library, and admin routes; `tsc --noEmit` and `vite build` pass.

- **Book store + library (demo)**: Added `src/bookData.ts` (11 demo books, 4 demo-owned titles) and `src/Books.tsx` (`BookCover`, `BookStore`, `BookPreview`/reader, `Library`, `SubjectBooks`). New routes: `#books`, `#book/<id>[/<chapter>]`, `#library` (plus `#app/library`); public/student nav entries added. Ownership, progress, pricing, and PDF access are explicitly demo-only; no payment or purchase flow is implied. `tsc --noEmit` and `vite build` pass.
- **Premium subject icon system**: Added `src/SubjectIcon.tsx` with one custom inline-SVG system per subject: pastel tile, deep subject ink, proportional radius, 1.7px strokes, and a restrained brand-green seal. Integrated into the public subject grid, the new-exam subject step, and the student performance list; generic Lucide tiles were removed from those subject surfaces. No new icon/illustration dependency. Visual checks at 1440px and 390px via a production preview.
- **Windows module-case fix**: Book data lives in `src/bookData.ts` (not `books.ts`) because TypeScript on Windows treats `books.ts` and `Books.tsx` as the same module path with different casing.
- **Dark public theme (scoped)**: `src/index.css` adds a `.prostuti-public` token set + utilities; `src/Public.tsx` (public shell, Home, DashboardArt, pricing) is styled dark (`#050706` bg, `#A3E635` accent, 48px grid, lime glows). Student/admin dashboards and the auth screen remain light. `npm run build` passes.
- **Repo hygiene**: Canonical project root is `E:\প্রস্তুতি শিক্ষা প্ল্যাটফর্ম\`. A stale duplicate (`E:\src`, `E:\package.json`, `E:\vite.config.ts`) exists at the drive root and must not be edited.
- **Motion design (public site)**: `src/index.css` adds a reduced-motion-aware motion system (`hero-in` entrance, `.float-y`, `.orbit-spin*`, `.node-pulse`, `.particle`, `.glow-breathe`, `[data-reveal]`, button/preview/pricing/nav hover states, workflow `.step-line`). `src/Public.tsx` adds an animated `MolecularIllustration` hero visual, staggered hero entrance, `[data-reveal]` scroll reveals via `IntersectionObserver`, and nav scroll state. CSS + IntersectionObserver only; no animation library. `npm run build` passes.
- **Icon system**: Replaced hand-drawn inline SVG icons with `lucide-react` (ADR-011). `src/ui.tsx` keeps the `Icon`/`name` API via an `icons` map, so all screens pick up the professional set automatically. The fake book logo mark was removed in favour of a text wordmark, and a stray corner icon was removed from `DashboardArt`. `npm run build` passes.
- **Hero title glow**: Added `.prostuti-public .title-glow` in `src/index.css` — a static green `text-shadow` using the exact source color `oklch(0.83 0.24 150)` at `/ 0.55` and `/ 0.45`. Applied to the homepage hero `<h1>` in `src/Public.tsx`, plus one restrained static hero-area radial using the same color. Layout/typography unchanged; `npm run build` passes.
- **Brand button color**: Public primary buttons (`.prostuti-public .bg-brand`: CTAs, register, form submits) use the single accent `oklch(0.83 0.24 150)` at rest, hover, and active. Hover/active feedback uses neutral white/black overlay layers (`box-shadow: inset …`) rather than alternate lightness greens. Secondary/outline and dashboard purple buttons are unchanged. `npm run build` passes.
- **Project-wide single-green standardization**: All accent greens across `src/index.css`, `src/Public.tsx`, `src/ui.tsx` (`tones[1]`), and `src/Exams.tsx` now resolve to exactly `oklch(0.83 0.24 150)`; `#A3E635`, `#B7F34A`, `#4ade80`, `#EAFBC8`, `#9bd5be`, `#ddf6ec`/`#12624b`, and `rgba(163,230,53,α)` were removed. Variation is opacity/neutral-overlay only. Also aliased Lucide `Search` to `SearchIcon` in `ui.tsx` to fix a TS name shadowing error. `tsc --noEmit` and `npm run build` pass.
- **pnpm lockfile sync (Vercel `ERR_PNPM_OUTDATED_LOCKFILE`)**: Regenerated the root `pnpm-lock.yaml` with the project-pinned pnpm 10.34.3 (from `.mise.toml`, via `corepack prepare pnpm@10.34.3 --activate`). Added the missing `bcryptjs@3.0.3`, `jsonwebtoken@9.0.3`, and `lucide-react@1.89.0` entries (plus their transitive deps) and updated the `typescript` specifier from `^5.7.0` to `^5.9.3` to match `package.json`; existing resolved versions were preserved. Package manager stays pnpm (`package-lock.json` untouched). `pnpm install --frozen-lockfile`, `pnpm build`, and `tsc --noEmit` pass.