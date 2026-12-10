# SESSION_HANDOFF.md - Prostuti Platform

## Current Project Status
- **Audit phase completed**: Full technical audit of existing Figma Make-generated project
- **Frontend**: Complete with all 30+ routes, mock data, and one global dark design system
- **Backend**: Not implemented; requires full Node.js + Express + MongoDB setup
- **AI Integration**: Mock evaluation only; Anthropic Claude API not connected
- **Authentication**: Mock login/registration; no real auth system
- **Database**: Not set up; MongoDB models designed but not implemented
- **Payment Gateway**: Not integrated; BKASH/NAGAD or other not implemented

## Last Completed Chunk
- **Frontend**: Full-product dark design system (ADR-015). Global tokens, shared primitives, AppShell, student/exam/public/admin surfaces standardized; mobile overflow fixed; verified at 1440/768/390.
- **Audit Phase**: Full project inspection, documentation creation (11 documentation files)
- **Documentation Files Created**: 
  - AGENTS.md (root)
  - PROJECT_OVERVIEW.md
  - CURRENT_ARCHITECTURE.md
  - FRONTEND_AUDIT.md
  - DATABASE_DESIGN.md
  - API_CONTRACTS.md
  - IMPLEMENTATION_ROADMAP.md
  - ENVIRONMENT_VARIABLES.md
  - TECHNICAL_DECISIONS.md
  - SECURITY_GUIDELINES.md
  - TESTING_GUIDELINES.md
  - SESSION_HANDOFF.md (this file)

## Recent Frontend Change — Book Store, Library & Premium Subject Icons
- Added a demo book-learning surface: `src/bookData.ts` (11 books across subjects/classes, 4 demo-owned) and `src/Books.tsx` (`BookCover`, `BookStore`, `BookPreview`/reader, `Library`, `SubjectBooks`).
- New routes: `#books`, `#book/<bookId>[/<chapterIndex>]`, and `#library` (also accepts `#app/library`). Added “বই স্টোর” to `publicNav` and “আমার লাইব্রেরি” to `studentNav` in `src/data.ts`.
- Added `src/SubjectIcon.tsx`: a centralized custom SVG icon system for বাংলা, ইংরেজি, গণিত, পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান, ICT, and সাধারণ বিজ্ঞান. Each uses a pastel tile + deep subject ink + proportional radius + restrained brand-green seal. Integrated into the homepage subject cards, the new-exam subject step, and the student performance list; generic Lucide tiles were removed from those subject surfaces.
- Renamed the book data module to `src/bookData.ts` to avoid a Windows/TypeScript case collision with `src/Books.tsx`.
- Verified: `tsc --noEmit` exit 0; `vite build` passes; production preview screenshots checked at 1440px and 390px for the homepage subject grid, new-exam subject step, student `SubjectBooks`, books page, library, and reader.
- Scope note: books, ownership, progress, and pricing are demo-only. No backend, real purchase, payment, or PDF access is connected. No commit/push performed.

## Recent Frontend Change — Full-Product Dark Design System
- Replaced the public-only dark scope with a global PROSTUTI dark system in `src/index.css`. Global tokens now cover canvas `#0B0D0C`, secondary `#0E1210`, well `#111713`, panel `#121814`, panel2 `#161E18`, raised `#1A231C`, text `#F5F7F4`/`#A5AEA6`/`#737E75`, strong lines, warning/danger/info tones, and the single accent `oklch(0.83 0.24 150)`.
- Added Inter alongside Hind Siliguri, dark native `color-scheme`, branded focus rings, dark selection, and dark `option` surfaces. `.prostuti-public` now supplies only the 48px grid overlay and motion rules.
- Converted shared `ui.tsx` primitives (Btn, Badge, Tile, input, card, Table, Modal, Progress, Chart, Logo), then the AppShell/header/sidebar, student dashboard, exams, public auth/FAQ/sections, and admin destructive actions. Deliberate book-cover and subject-icon palettes were preserved.
- Fixed 390px horizontal overflow by adding `min-w-0` to shared cards and dashboard metric grids; wide tables remain horizontally scrollable inside their own container.
- Verified at 1440px, 768px, and 390px across home, login, student dashboard, new exam, instructions, MCQ, MCQ result, written, history, results, subscription, books, library, admin dashboard, admin users/review/settings, pricing, FAQ, and states. `tsc --noEmit` and `vite build` pass; no backend/API/DB/payment/auth changes.
- **Documentation note**: This supersedes the earlier “Dark public theme (scoped)” and “light dashboard purple” sections below; those entries remain as historical change history.

## Features Completed (Frontend Only)
- ✅ React 19 + Vite 8 + TypeScript 5.9.3 application
- ✅ Tailwind CSS 4 with a global dark theme (`#0B0D0C` canvas, green accent, Inter + Hind Siliguri)
- ✅ 30+ application routes with hash-based navigation
- ✅ AppShell layout with sidebar, header, main content areas
- ✅ Student navigation: dashboard, new exam, history, results, performance, sheets, subscription, profile, settings, notifications, support, states
- ✅ Admin navigation: overview, users, classes, subjects, chapters, questions, rubrics, generate, review, complaints, plans, payments, usage, reports, content, audit, settings
- ✅ Public pages: home, about, features, how, pricing, contact
- ✅ Authentication mock: login/register/forgot (saves mock profile to state)
- ✅ MCQ exam flow: start, answer questions, finish with result
- ✅ Written exam screen (image upload concept only)
- ✅ AI evaluation screen (mock data only)
- ✅ Subscription and payment mock screens
- ✅ Admin overview with mock data
- ✅ Support/complaints interface
- ✅ System states sample component
- ✅ Custom UI component library (Badge, Btn, CTA, Empty, Field, Head, Icon, Logo, Modal, Nav, Table, Pager, Search, Password, Chart, Tile, Badge, Head, Progress, Table, Pager, Search, Password, Chart)
- ✅ Mock data: subjects, classes, chapters, 15 question banks, 6 exam samples, 3 plans, 8 FAQ
- ✅ Bengali language UI throughout
- ✅ Offline detection and banner
- ✅ Toast notifications for user feedback

## Recent Frontend Change — Vercel pnpm Lockfile Sync
- **Symptom**: Vercel build failed with `ERR_PNPM_OUTDATED_LOCKFILE`. `pnpm-lock.yaml` was missing `bcryptjs@^3.0.3`, `jsonwebtoken@^9.0.3`, and `lucide-react@^1.89.0`, and its `typescript` specifier was `^5.7.0` while `package.json` declares `^5.9.3`.
- **Fix**: Regenerated the root `pnpm-lock.yaml` with pnpm 10.34.3 (pinned in `.mise.toml`) via `corepack prepare pnpm@10.34.3 --activate` then `pnpm install`. Only the lockfile changed; `package.json` dependency versions and all project config were preserved. `package-lock.json` was left untouched because pnpm remains the package manager.
- **Verified**: `pnpm install --frozen-lockfile` reports the lockfile is up to date; `pnpm build` (Vite production build) passes; `tsc --noEmit` exits 0.
- **Note**: No commit or push was performed — changes are staged in the working tree for review.

## Recent Frontend Change — Dark Public Theme + Wrong-Directory Fix
- **Symptom**: Dark redesign was edited but never appeared on localhost.
- **Root cause**: Edits were applied to a stale duplicate project at `E:\src\`, `E:\package.json`, `E:\vite.config.ts` (no `node_modules`). The real app runs from `E:\প্রস্তুতি শিক্ষা প্ল্যাটফর্ম\` (has `node_modules`, `.git`, `dist`), served by the Vite dev server on port `8443`.
- **Fix applied** (real files only):
  - `src/index.css` — added a scoped `.prostuti-public` dark theme: deep `#050706` background, 48px grid, `oklch(0.83 0.24 150)` neon-green accent, dark/glass surfaces, and chart recoloring. Scoped so dashboards and auth stay light.
  - `src/Public.tsx` — dark `Public` shell (sticky glass header, dark footer), dark `DashboardArt`, redesigned dark `Home` (radial glow hero + green gradient headline), and dark pricing highlight card.
- **Verified**: `npm run build` passes; dev servers on `8443` and `5174` serve the dark theme; student/admin dashboards and auth are unaffected.
- **Important**: Do NOT edit `E:\src`, `E:\package.json`, `E:\vite.config.ts` — that is a stale duplicate. Only edit files under `E:\প্রস্তুতি শিক্ষা প্ল্যাটফর্ম\`.

## Recent Frontend Change — Motion Design (Public Site)
- Added a scoped motion system in `src/index.css` (all within `.prostuti-public`, reduced-motion aware):
  - Hero entrance (`hero-in` / `@keyframes heroRise`) with staggered delays: eyebrow → headline → description → CTAs → illustration.
  - New animated `MolecularIllustration` in the hero right column: floating glowing core, counter-rotating orbital rings, pulsing nodes, drifting particles, breathing glow. `DashboardArt` remains in the "তোমার অগ্রগতি" section.
  - Scroll reveal via `[data-reveal]` + `.is-in` driven by an `IntersectionObserver` in `Public` (once only, 28px rise, ~0.72s, ~100ms stagger on card grids).
  - Hover/micro-interactions: lime buttons brighten + lift + green shadow + active scale; secondary buttons; preview cards lift (features, subjects, testimonials, `DashboardArt`); pricing cards lift with glow on the Premium plan; sticky nav gains opacity on scroll (`nav-glass.is-scrolled`); workflow connecting line draws on reveal.
- `src/Public.tsx`: added `MolecularIllustration`, hero entrance classes, reveal attributes on sections/cards, nav scroll state, and the observer hook (`useEffect`/`useRef`).
- **Motion stays CSS + IntersectionObserver; no animation library was added.** `prefers-reduced-motion` disables continuous motion and shows revealed content immediately.
- **Verified**: `npm run build` passes; dev server on `8443` serves `heroRise`, `[data-reveal]`, orbital and scoped hover rules.

## Recent Frontend Change — Lucide Icon System + Logo Cleanup
- Added `lucide-react` (~1.89) and replaced the hand-drawn inline SVG `paths` map in `src/ui.tsx` with a professional icon set.
- The existing `Icon`/`name` API is unchanged: an `icons` map translates the internal names (`arrow`, `check`, `spark`, `book`, …) to Lucide components, so every call site in `Public`, `Student`, `Admin`, `Exams`, and `App` works without changes.
- Removed the fake "book" logo mark from `Logo` — it is now a clean text wordmark (`প্রস্তুতি.`) that adapts to light/dark/admin contexts.
- Removed the stray decorative spark icon in the corner of the `DashboardArt` preview.
- **Verified**: `npm run build` passes (Lucide tree-shaken, ~3KB gzip added); dev server on `8443` serves the Lucide-based `ui.tsx`; no `const paths` remains.
- If a new icon name is ever used, add it to the `icons` map in `src/ui.tsx` (unknown names fall back to `FileText`).

### Hero Title Glow (MindSync-style)
- `src/index.css` adds `.prostuti-public .title-glow` — a static `text-shadow` using the exact source green `oklch(0.83 0.24 150)` at `/ 0.55` and `/ 0.45`.
- Applied to the homepage hero `<h1>` in `src/Public.tsx` (`hero-in title-glow`), plus one restrained static hero-area radial in the same color (`/ 0.16`). Heading base stays white; the pre-existing lime accent span is untouched.
- No animation on the glow, so it is inherently `prefers-reduced-motion` safe. Layout, font sizes, spacing and responsive behavior unchanged.
- **Button backgrounds**: Public primary buttons (`.prostuti-public .bg-brand`) use the single accent `oklch(0.83 0.24 150)` at rest, on hover, and on click. Feedback is achieved with a neutral white overlay (`rgba(255,255,255,0.14)`) on hover and a neutral black overlay (`rgba(0,0,0,0.18)`) on click — no alternate lightness greens. Secondary/outline buttons and the dashboard purple theme are intentionally unchanged.

## Recent Frontend Change — Project-Wide Single-Green Standardization
- **Goal**: Every brand green in the frontend now resolves to one exact color: `oklch(0.83 0.24 150)`. No other green hue or lightness variant is used for accents.
- **`src/index.css`**: `.prostuti-public` `--color-brand` / `--color-lav` and all `#A3E635`, `rgba(163,230,53,α)` values (`.bg-lav`, `.text-brand`, chart recolor rules, `.particle`, border/preview/price hover shadows, button hover/active) converted to `oklch(0.83 0.24 150)` with variation only via opacity or neutral white/black overlays.
- **`src/Public.tsx`**: All `#A3E635`, `#B7F34A`, `#4ade80`, `#EAFBC8`, `#9bd5be`, and `rgba(163,230,53,α)` occurrences (hero eyebrow/CTAs, `DashboardArt`, `MolecularIllustration` nodes/rings/core, section glows, pricing highlight, CTA band, register nav button) converted to the same green. Tailwind arbitrary classes use underscores (`bg-[oklch(0.83_0.24_150_/_0.16)]`); inline SVG/`style` values use real spaces.
- **`src/ui.tsx`**: The success `tones[1]` mint pair (`#ddf6ec`/`#12624b`) now uses `bg-lav text-brand`, so it is the single accent in the public theme and the existing purple accent in light dashboards. Also fixed a TypeScript conflict by aliasing the Lucide `Search` import to `SearchIcon` (the local `Search` input component had been shadowing it in the `icons` map).
- **`src/Exams.tsx`**: Answered-question palette chip (`#ddf6ec`/`#12624b`) now uses `oklch(0.83 0.24 150)` with dark text.
- **Preserved**: Dark charcoal neutrals (`#050706`, `#0A0E0B`, `#0E1210`, `#121814`, `#161E18`, `#0B0D0C`, `#A5AEA6`, `#737E75`, `#F5F7F4`), purple dashboard theme, and non-green semantic reds/ambers/blues.
- **Verified**: `tsc --noEmit` passes; `npm run build` passes (CSS 42.64 kB, JS 392.20 kB); built CSS contains `oklch(83% .24 150)` and none of the old green literals.

## Files Created (During Audit)
```
AGENTS.md                    ← Root-level (mandatory)
docs/
  PROJECT_OVERVIEW.md
  CURRENT_ARCHITECTURE.md
  FRONTEND_AUDIT.md
  DATABASE_DESIGN.md
  API_CONTRACTS.md
  IMPLEMENTATION_ROADMAP.md
  ENVIRONMENT_VARIABLES.md
  TECHNICAL_DECISIONS.md
  SECURITY_GUIDELINES.md
  TESTING_GUIDELINES.md
  SESSION_HANDOFF.md
```

## Files Preserved (Do Not Modify)
- `src/App.tsx` – Main application component (routing logic)
- `src/data.ts` – Mock data and types (preserve exactly)
- `src/ui.tsx` – UI component library (preserve exactly)
- `src/index.css` – Global styles and theme customization
- `src/main.tsx` – Root rendering
- `index.html` – HTML template with figma comment slots
- `package.json` – Dependencies (preserve exact versions)
- `vite.config.ts` – Vite configuration (preserve exactly)
- `tsconfig.json` – TypeScript configuration (preserve exactly)
- `public/index.html` → actually `index.html` at root
- `public/favicon.png` – Favicon
- `pnpm-lock.yaml` – Lockfile (keep synchronized with `package.json`; regenerate with `.mise.toml`'s pnpm 10.34.3)

## Features Requiring Backend Implementation

### 1. Authentication System
- **Status**: Mock only (saves profile to React state)
- **Required Backend**: 
  - JWT-based authentication
  - User model with bcrypt passwords
  - Register, login, logout, forgot-password, reset-password endpoints
  - Role-based access (student/parent/admin)
  - Token refresh mechanism
- **Priority**: HIGH (Phase 1)

### 2. MongoDB Database
- **Status**: Designed in DATABASE_DESIGN.md; not implemented
- **Required Backend**:
  - Mongoose models for all 20+ collections
  - Connection with `MONGODB_URI` environment variable
  - CRUD endpoints for exams, questions, answers, users, subscriptions
  - Query isolation by userId/studentId
- **Priority**: HIGH (Phase 1)

### 3. MCQ Exam Backend Flow
- **Status**: Frontend works with mock `exams` state
- **Required Backend**:
  - POST /exams (create exam)
  - GET /exams (list user's exams)
  - POST /exams/:id/mcq/start (initiate exam session)
  - PUT /exams/:id/mcq/submit (calculate score)
  - GET /exams/:id/mcq/result (return results)
  - Question bank storage and retrieval
- **Priority**: HIGH (Phase 2)

### 4. Written Exam + AI Evaluation
- **Status**: Frontend has mock Evaluation screen
- **Required Backend**:
  - POST /exams/:id/written/submit (upload answer image)
  - GET /exams/:id/written/result (AI grade + human review)
  - Anthropic Claude API integration
  - AI grading prompt engineering
  - Complaint/review workflow
- **Priority**: HIGH (Phase 3)

### 5. Subscription & Payments
- **Status**: Mock plans and payment screens
- **Required Backend**:
  - Subscription model with credit tracking
  - Payment gateway integration (BKASH/NAGAD)
  - Webhook handlers for payment callbacks
  - Credit quota enforcement
  - Upgrade/downgrade/cancel flow
- **Priority**: HIGH (Phase 4)

### 6. Admin Endpoints
- **Status**: Mock admin navigation showing "page not found" for many routes
- **Required Backend**:
  - User management (list, suspend, view details)
  - Exam management (create, view all, update status)
  - Question bank CRUD
  - Subscription management for all users
  - Report generation
  - Audit logging
- **Priority**: MEDIUM (Phase 5)

### 7. Notification System
- **Status**: Frontend bell component with mock unread count
- **Required Backend**:
  - Notification model in MongoDB
  - Broadcast endpoints for admin
  - User notification retrieval + mark-read
  - Email/SMS integration (optional)
- **Priority**: MEDIUM (Phase 5)

## Pending Tasks (In Dependency Order)

### Phase 1: Foundation (Weeks 1-2)
1. [ ] Set up Node.js + Express project structure
2. [ ] Connect MongoDB with Mongoose
3. [ ] Implement JWT authentication (register, login, me)
4. [ ] Create user model with role enforcement
5. [ ] Set up environment variables (.env, .env.example)
6. [ ] Implement error handling middleware
7. [ ] Basic API structure with consistent response format

**Deliverable**: Working backend that accepts authenticated API calls

### Phase 2: Core Exam Infrastructure (Weeks 3-4)
8. [ ] Mongoose models: Exam, Question, QuestionOption, Answer
9. [ ] MCQ exam endpoints (start, submit, result)
10. [ ] Question bank CRUD (admin) + public read
11. [ ] Written answer upload endpoint
12. [ ] Exam progress tracking (in-progress status)
13. [ ] Exam completion and score storage

**Deliverable**: MCQ exams can be created and taken with real database persistence

### Phase 3: AI Integration (Weeks 5-6)
14. [ ] Anthropic Claude API client integration
15. [ ] Written answer evaluation prompt + API call
16. [ ] AI grading result parsing (score, feedback, confidence)
17. [ ] AI usage tracking (tokens, cost)
18. [ ] Grade complaint/review workflow
19. [ ] Auto-review trigger when confidence < 0.5

**Deliverable**: Written answers evaluated by AI with human override capability

### Phase 4: Subscription & Payments (Weeks 7-8)
20. [ ] Subscription model with plan types (free/basic/premium)
21. [ ] Credit tracking and quota enforcement
22. [ ] BKASH payment integration (sandbox)
23. [ ] NAGAD payment integration (sandbox)
24. [ ] Payment webhook/callback handler
25. [ ] Subscription upgrade/downgrade/cancel flow
26. [ ] Credits remaining display on student dashboard

**Deliverable**: Students can subscribe and pay; credits tracked accurately

### Phase 5: Admin & Reporting (Weeks 9-10)
27. [ ] Admin API endpoints (users, exams, questions management)
28. [ ] Notification system (student + admin)
29. [ ] Performance reports and analytics endpoints
30. [ ] Audit log collection and retrieval
31. [ ] Content management (FAQ, website pages)
32. [ ] Role-based access control enforcement

**Deliverable**: Admin can manage the platform; reports generated; audit trail maintained

### Phase 6: Production Polish (Weeks 11-12)
33. [ ] Security hardening (rate limiting, input validation, Helmet.js)
34. [ ] Testing suite setup (Jest + integration tests)
35. [ ] CI/CD pipeline (GitHub Actions or similar)
36. [ ] Beta testing with real pilot group of students
37. [ ] Launch preparation (monitoring, backup strategy)
38. [ ] Final documentation update and handoff

**Deliverable**: Production-ready platform ready for beta launch

## Important Decisions (From TECHNICAL_DECISIONS.md)

1. **Preserve React 19 + Vite 8 + TS 5.7** – Do not migrate framework
2. **Hash-based routing** – Keep Figma Make routing; do not add React Router
3. **Tailwind CSS v4** – Keep; customize theme in index.css
4. **MongoDB over SQL** – Document collection design
5. **Anthropic Claude over OpenAI** – For Bengali language support
6. **BKASH/NAGAD over Stripe** – For Bangladesh context
7. **Private object storage** – For answer image privacy
8. **JWT + RBAC auth** – Stateless with role claims
9. **AI grading complaint workflow** – Human override always possible
10. **Preserve Figma Make hash routes** – Zero risk of breaking page mappings

## Known Blockers (Require Decisions from Project Owner)

1. **MongoDB URI**: Need connection string (MongoDB Atlas or local)
2. **Anthropic API key**: Need Anthropic account + API key for AI grading
3. **Payment provider credentials**: BKASH app key+secret OR NAGAD merchant ID+key
4. **Admin seed credentials**: What email/password for default admin account
5. **School/organization name**: For branding in UI (currently "প্রস্তুতি")
6. **Support email**: For contact form and notifications
7. **Support phone**: For student/parent assistance (if including in UI)
8. **BKASH sandbox vs production**: Which environment to use initially
9. **NAGAD test credentials**: Are test mode credentials available
10. **Email service**: For password reset emails and notifications (SendGrid, Mailgun, or local SMTP)
11. **SMS service**: For OTP or notification SMS (Clickatell or similar)
12. **CORS origin**: Production frontend URL for API calls
13. **CSP configuration**: Content Security Policy settings
14. **Data retention policy**: How long to keep exam data after subscription ends
15. **Complaint resolution timeline**: How many days for admin to review grading complaints

## Next Implementation Chunk (EXACT)

### Chunk 1: BACKEND_SETUP — **COMPLETED**
- Created backend project structure at `backend/`
- Installed initial dependencies: `express`, `mongoose`, `dotenv`, `cors`, `helmet`, `zod`, `express-rate-limit`, `pino`, `pino-http`
- Implemented Express application with:
  - Zod environment variable validation
  - MongoDB connection with Mongoose
  - Graceful shutdown on SIGINT/SIGTERM
  - Centralized error-handling middleware
  - Not-found middleware
  - JSON body parsing with size limit
  - CORS configuration
  - Helmet security headers
  - Basic API rate limiting
  - Structured request logging with pino-http
  - Health-check endpoint `GET /api/v1/health`
- Created `.env.example` with placeholder values (no real secrets)
- Verified TypeScript type checking configuration

**Next chunk: Chunk 2: AUTH_ENDPOINTS**
- Implement JWT-based authentication (register, login, me endpoints)
- Create User Mongoose model with role enforcement (student/parent/admin)
- Hash passwords with bcrypt
- Token generation and validation
- Add auth routes under `/api/v1/auth`
- Update SESSION_HANDOFF.md and IMPLEMENTATION_ROADMAP.md

**Exact next step**: 
1. Create `backend/src/models/User.ts` with Mongoose schema
2. Create `backend/src/controllers/AuthController.ts` with register/login/me methods
3. Create `backend/src/middleware/AuthMiddleware.ts` with JWT verification
4. Create `backend/src/routes/AuthRoutes.ts` and register under `/api/v1/auth`
5. Set up bcryptjs for password hashing
6. Test auth flow end-to-end
7. Report success/failure back to continue

## Information Required from Project Owner Before Implementation

| Variable | Required Value | Source |
|---|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string OR local `mongodb://localhost:27017/prostuti` | Project owner to provide |
| `ANTHROPIC_API_KEY` | Key from Anthropic dashboard | Project owner to provide |
| `BKASH_APP_KEY` + `BKASH_APP_SECRET` | From BKASH merchant portal (sandbox preferred) | Project owner to provide |
| `NAGAD_MERCHANT_ID` + `NAGAD_API_KEY` | From NAGAD partner dashboard | Project owner to provide |
| Default **admin email** | e.g. `admin@prostuti.edu.bd` | Project owner to decide |
| Default **admin password** | To be bcrypt'd | Project owner to decide |
| **CORS origin** | e.g. `https://prostuti.vercel.app` | Project owner to provide |
| **Payment method** | BKASH or NAGAD (or both) | Project owner to decide |
| **Support email** | For password reset, notifications | Project owner to provide |
| **Environment**: development vs production | Affects which .env file loads | Project owner to decide |

## Files That May Need Changes (During Implementation)

These frontend files may need minor adjustments once backend is connected:
- `src/App.tsx` – May need to replace mock `useState` data with API fetch calls
- `src/data.ts` – May add real question data or keep as fallback mocks
- `src/Exams.tsx` – May replace mock component imports with API-call-driven components
- `src/Student.tsx` – May add API loading states, error handling
- `src/Public.tsx` – May keep as-is (public pages don't need auth)

**However**: Do not modify these files DURING the audit phase. Changes will be made in Phase 1 implementation chunk.

## Final Notes

- This project is a Figma Make generation; frontend is complete and functional with mock data
- Backend is the primary gap; all 30+ frontend routes need real API endpoints
- Preserve the existing Bengali language and frontend functionality; use the global dark design tokens (ADR-015) for any new UI
- Do not remove or rename existing frontend components; add backend connections alongside
- The implementation roadmap has 25 chunks in dependency order; start with chunk 1
- All documentation is now inside `/docs/` and will be version-controlled with Git
- AGENTS.md at root is ready for future OpenCode sessions
- SESSION_HANDOFF.md contains the exact next implementation chunk (BACKEND_SETUP)

---

## Developer Quick-Start

### Prerequisites
- Node.js 22 (or as specified in `.mise.toml`)
- pnpm 10.34.3 (or npm 10)
- MongoDB Atlas account or local MongoDB 6+ instance
- Anthropic Claude API key (for AI grading)
- BKASH merchant account OR NAGAD partner dashboard credentials (for payments)
- Text editor or IDE (VS Code recommended)

### Installation

#### 1. Frontend (existing – no changes needed)
```bash
# From project root
pnpm install
pnpm dev          # starts Vite dev server at http://localhost:8443
pnpm build        # produces production build
pnpm format       # runs oxfmt code formatting check
```

#### 2. Backend (to be created in Phase 1)
```bash
# From project root
mkdir backend
cd backend
pnpm init -y
pnpm add express mongoose bcryptjs jsonwebtoken cors helmet express-rate-limit
# Set .env with required variables (see ENVIRONMENT_VARIABLES.md)
node server.js    # starts Express server (default port 8080)
```

#### 3. Verify Both Servers Run
- Frontend: http://localhost:8443
- Backend: http://localhost:8080
- Test: Try authenticated API calls (once auth endpoints are implemented)
```

### How to Resume Work

1. **Read AGENTS.md** (root) – mandatory before every session
2. **Read docs/SESSION_HANDOFF.md** – contains current status and next chunk
3. **Read IMPLEMENTATION_ROADMAP.md** – see phase/chunk status and dependencies
4. **Check pending owner decisions** (from SESSION_HANDOFF.md):
   - MongoDB URI
   - Anthropic API key
   - Payment provider credentials
   - Admin credentials
5. **Start with the next chunk** as listed in the roadmap

### Typical Resume Flow
- **If continuing from audit phase**: Create `backend/` directory, install dependencies, set up `.env.example`, connect MongoDB – **Chunk 1: BACKEND_SETUP**
- **If continuing after Phase 1**: Implement auth endpoints – **Chunk 2: AUTH_ENDPOINTS**
- **If continuing after Phase 2**: Implement MCQ exam flow – **Chunk 5: MCQ_ENDPOINTS**
- And so on through the 25-chunk roadmap.

### Commands Summary
| Action | Command |
|---|---|
| Install deps | `pnpm install` |
| Dev server | `pnpm dev` |
| Build | `pnpm build` |
| Format | `pnpm format` |
| Start backend | `cd backend && node server.js` |
| Test backend | (will depend on implemented endpoints) |
```