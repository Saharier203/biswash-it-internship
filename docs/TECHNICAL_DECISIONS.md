# TECHNICAL_DECISIONS.md - Prostuti Platform

## Architecture Decision Records (ADRs)

### ADR-001: Frontend Framework Selection
- **Date**: 2024 (Figma Make generation)
- **Context**: Project generated via Figma Make; existing React codebase already established
- **Decision**: Preserve existing React 19 + Vite 8 + TypeScript 5.7 stack
- **Reason**: Minimize migration risk; Figma Make output already optimized for this stack; team familiarity
- **Alternatives considered**: Next.js, Svelte, Vue 3
- **Trade-offs**: Limited to Vite/plugins ecosystem; cannot use Next.js features (SSR, SSG) without rewrite
- **Status**: CONFIRMED - Do not change

### ADR-002: Hash-Based Routing
- **Date**: Initial project creation
- **Context**: Figma Make generates hash-based routing (`location.hash`); App.tsx route logic depends on it
- **Decision**: Preserve hash-based routing; do not switch to React Router
- **Reason**: Minimal changes required; existing route logic works; avoids prop drilling and extra bundle size
- **Alternatives considered**: React Router v6, wouter, page.js
- **Trade-offs**: Less feature-rich than React Router; limited nested routing; manual hash management
- **Status**: CONFIRMED - Preserve existing routing approach

### ADR-003: Tailwind CSS v4
- **Date**: Initial project setup
- **Context**: package.json specifies tailwindcss ^4.0.0 and @tailwindcss/vite ^4.0.0
- **Decision**: Use Tailwind CSS v4 as declared; customize theme in index.css
- **Reason**: Latest stable; integrates with Vite 8; modern CSS approach
- **Alternatives considered**: CSS Modules, Styled Components, SCSS
- **Trade-offs**: CSS Modules require build config changes; Styled Components add runtime; Tailwind requires utility class learning
- **Status**: CONFIRMED - Theme customized in index.css (fonts, colors)

### ADR-004: MongoDB over SQL
- **Date**: Phase 1 design (pending implementation)
- **Context**: Need database for users, exams, answers, subscriptions
- **Decision**: MongoDB (document store) over PostgreSQL/MySQL
- **Reason**: Flexible schema for varying question types; easier AI result storage; good aggregation for reports; Node.js native driver works well
- **Alternatives considered**: PostgreSQL, MySQL, Firebase Firestore
- **Trade-offs**: No ACID joins; denormalization required; but acceptable for startup MVP
- **Status**: PLANNED - Will implement Mongoose models in Phase 1

### ADR-005: Anthropic Claude over OpenAI
- **Date**: Phase 3 design (pending implementation)
- **Context**: AI grading of Bengali-written answers
- **Decision**: Anthropic Claude API over OpenAI GPT-4/Flash
- **Reason**: Better Bengali language support; cost-effective for grading tasks; preferred by Bangladeshi education context
- **Alternatives considered**: OpenAI GPT-4o, GPT-4 Flash
- **Trade-offs**: Smaller context window than GPT-4o; different prompt formatting; but better regional language support
- **Status**: PLANNED - Will integrate in Phase 3

### ADR-006: BKASH/NAGAD over Stripe
- **Date**: Phase 4 design (pending implementation)
- **Context**: Payment collection from Bangladeshi students
- **Decision**: BKASH and NAGAD over Stripe or PayPal
- **Reason**: Most popular payment methods in Bangladesh; Stripe not fully available; PayPal not widely used locally
- **Alternatives considered**: Stripe, PayPal, local bank transfer only
- **Trade-offs**: Requires separate integration with each provider; more complex API handling; but higher conversion local users
- **Status**: PLANNED - Will implement in Phase 4

### ADR-007: Private Object Storage for Answer Images
- **Date**: Phase 2/3 design (pending implementation)
- **Context**: Written exam answer images need storage
- **Decision**: Private object storage (S3/AWS or similar) with signed URLs, not public CDN
- **Reason**: Student answer images are PII (personally identifiable); must not be publicly indexable; signed URLs provide time-limited access
- **Alternatives considered**: Public CDN (Cloudflare Images), local disk storage, base64 in DB
- **Trade-offs**: Additional cost for storage + data transfer; operational complexity; but required for privacy compliance
- **Status**: PLANNED - Will configure in Phase 3

### ADR-008: JWT Authentication with Role-Based Access
- **Date**: Phase 1 design (pending implementation)
- **Context**: Need secure authentication for students, admins
- **Decision**: JWT bearer tokens with role claims; RBAC on server side
- **Reason**: Stateless auth; works with distributed services; well-understood pattern; can embed role in token payload
- **Alternatives considered**: Session cookies (server-side sessions), OAuth 2.0, Passport.js
- **Trade-offs**: JWTs can be large; token revocation requires blacklist; but simpler than session stores
- **Status**: PLANNED - Will implement in Phase 1

### ADR-009: Complaint/Review Workflow for AI Grading
- **Date**: Phase 3 design (pending implementation)
- **Context**: AI grading may be wrong; students may dispute
- **Decision**: Built-in complaint workflow with human review trail
- **Reason**: AI errors happen; regulatory/ethical requirement for human override; maintains trust; audit log for compliance
- **Alternatives considered**: No review process (AI final), manual re-grade only
- **Trade-offs**: Adds complexity to flow; requires admin workload; but essential for education platform credibility
- **Status**: PLANNED - Will implement in Phase 3

### ADR-010: Hash-Route Preservation from Figma Make
- **Date**: Post-audit review
- **Context**: Existing App.tsx uses `location.hash` for routing; 30+ routes mapped
- **Decision**: Preserve exact hash routing from Figma Make; do not rewrite to React Router
- **Reason**: Frontend is complete and working; rewriting routing would risk breaking 30+ page mappings; Figma Make output constraint
- **Alternatives considered**: React Router v6, wouter, custom router
- **Trade-offs**: Limited deep routing; manual scroll management; but zero risk of breaking existing page mappings
- **Status**: CONFIRMED - Preserve; document routes in FRONTEND_AUDIT.md

### ADR-011: Lucide as the Icon System
- **Date**: Frontend refinement
- **Context**: `src/ui.tsx` previously shipped hand-drawn inline SVG paths for ~35 UI icons (including a generic "book" mark used as the logo), which looked inconsistent and amateurish.
- **Decision**: Adopt `lucide-react` for all UI icons. A single `icons` map inside `ui.tsx` translates the existing string names (`arrow`, `check`, `spark`, …) to Lucide components, so no call sites change. The logo's fake book mark was removed in favour of a clean text wordmark.
- **Reason**: Lucide is the de-facto professional React icon set (shadcn/ui, Vercel); consistent 24px grid, 1.75 stroke, tree-shakeable, `currentColor` theming, React 19 compatible.
- **Alternatives considered**: Heroicons, Phosphor, react-icons (bundles many packs), continuing hand-drawn paths.
- **Trade-offs**: Adds one dependency; ~3KB gzip for the used icons. Keep the `Icon`/`name` API as the abstraction so the set can be swapped later.
- **Status**: DONE - `src/ui.tsx` maps names to Lucide; decorative corner icon removed from `DashboardArt`.

### ADR-012: Single Accent Green (`oklch(0.83 0.24 150)`)
- **Date**: Frontend refinement
- **Context**: The public dark theme had accumulated several green variants (`#A3E635`, `#B7F34A`, `#4ade80`, `#EAFBC8`, `#9bd5be`, mint `#ddf6ec`/`#12624b`, multiple `rgba(163,230,53,α)` tints) plus button hover/active lightness variants (`oklch(0.88 …)`, `oklch(0.76 …)`), producing an inconsistent accent.
- **Decision**: Standardize every accent green to exactly `oklch(0.83 0.24 150)`. Variations are allowed only through opacity (`/ α`) or neutral white/black overlay layers. The light dashboards keep their purple accent; only green accents were unified.
- **Reason**: One exact token guarantees visual consistency, simplifies theming, and avoids subtle hue drift between Tailwind arbitrary values, SVG attributes, and CSS.
- **Alternatives considered**: Keeping per-surface greens; using `color-mix` lightness ramps; switching to named green utilities.
- **Trade-offs**: `tones[1]` and `tones[0]` now share the same treatment in the public theme (slightly less chip variety); acceptable for consistency.
- **Status**: DONE - Applied across `src/index.css`, `src/Public.tsx`, `src/ui.tsx`, `src/Exams.tsx`. Dashboard accent scope superseded by ADR-015; the single-green rule still applies everywhere.

### ADR-013: Custom Subject Icon System
- **Date**: Frontend refinement
- **Context**: Subject cards and subject selection used generic Lucide tiles with tone colors, so subjects had no recognizable visual identity. A premium, art-directed system was required without introducing generated images or a large icon dependency.
- **Decision**: Add one centralized `src/SubjectIcon.tsx` component with custom inline SVGs for each subject (বাংলা, ইংরেজি, গণিত, পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান, ICT, সাধারণ বিজ্ঞান). All icons share a pastel tile, deep subject ink, proportional corner radius, 1.7px strokes, and a small brand-green seal. Use it in the homepage subject grid, new-exam subject step, and student performance list.
- **Reason**: A single hand-built system keeps visual complexity, dimensions, containers, and alignment consistent across light dashboards and the dark public site. Pastel tiles read on both themes; no external assets are needed.
- **Alternatives considered**: Per-subject Lucide icons, emoji, AI-generated 3D objects, miniature book covers as icons.
- **Trade-offs**: The subject-to-glyph map is maintained manually; new subjects need a new glyph. Bangla/English glyphs depend on the loaded Bengali/serif fonts.
- **Status**: DONE — integrated and visually checked at desktop/mobile widths.

### ADR-014: Demo-Only Book Store and Library
- **Date**: Frontend refinement
- **Context**: The platform needs to demonstrate a book-learning experience before a backend, payments, and content licensing exist.
- **Decision**: Ship a clearly labelled demo catalog in `src/bookData.ts` with mock ownership and progress. Provide preview/reader and library routes, but do not simulate successful purchases, payment capture, or real PDF access. Access buttons explain the demo status.
- **Reason**: Demonstrates the product direction without misleading users or implying unavailable transactions/licensing.
- **Alternatives considered**: Fake purchase success, hiding book features until backend exists, embedding real copyrighted textbooks.
- **Trade-offs**: Ownership and progress are static demo values until backend integration.
- **Status**: DONE — demo labels present in store, reader, library, and dashboard strip.

### ADR-015: Full-Product Dark Design System
- **Date**: Frontend refinement
- **Context**: The public site had a scoped dark theme while auth, student, exam, and admin surfaces remained light with legacy purple tokens and hardcoded surfaces. This produced two visual systems and made new UI work inconsistent.
- **Decision**: Move the dark PROSTUTI system into global Tailwind `@theme` tokens and base styles. Use canvas `#0B0D0C`, secondary `#0E1210`, well `#111713`, panel `#121814`, panel2 `#161E18`, raised `#1A231C`, text `#F5F7F4`/`#A5AEA6`/`#737E75`, strong lines, semantic warning/danger/info tones, and the single accent `oklch(0.83 0.24 150)`. Convert shared `ui.tsx` primitives first, then shell and page-specific hardcodes. Keep deliberate book-cover and subject-icon palettes.
- **Reason**: One token source converts most token-based screens automatically, keeps all routes visually consistent, and makes future pages inherit the system without page-level overrides. Shared primitives guarantee consistent buttons, inputs, cards, tables, modals, and charts.
- **Alternatives considered**: Keeping the scoped public theme and layering dark panels per page; CSS overrides for each legacy class; a second parallel component library.
- **Trade-offs**: `card` and metric grids need `min-w-0` to avoid grid min-content blowout on mobile; admin data tables still scroll horizontally by design; intentional illustration and book-cover colors remain page-local.
- **Status**: DONE — verified at 1440px, 768px, and 390px across public, auth, student, exam, book/library, and admin routes; `tsc --noEmit` and `vite build` pass. Supersedes the light-dashboard portion of ADR-012 and the scoped-theme history.

## Summary of Decisions

| ADR ID | Decision Key | Status |
|---|---|---|
| ADR-001 | Preserve React 19 + Vite 8 + TS 5.7 | Confirmed |
| ADR-002 | Hash-based routing | Confirmed |
| ADR-003 | Tailwind CSS v4 | Confirmed |
| ADR-004 | MongoDB over SQL | Planned |
| ADR-005 | Anthropic Claude over OpenAI | Planned |
| ADR-006 | BKASH/NAGAD over Stripe | Planned |
| ADR-007 | Private storage for images | Planned |
| ADR-008 | JWT + RBAC auth | Planned |
| ADR-009 | AI grading complaint workflow | Planned |
| ADR-010| Preserve Figma Make hash routes | Confirmed |
| ADR-011 | Lucide icon system | Done |
| ADR-012 | Single accent green `oklch(0.83 0.24 150)` | Done |
| ADR-013 | Custom centralized subject icon system | Done |
| ADR-014 | Demo-only book store and library | Done |
| ADR-015 | Full-product dark design system | Done |