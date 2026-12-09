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
- **Status**: DONE - Applied across `src/index.css`, `src/Public.tsx`, `src/ui.tsx`, `src/Exams.tsx`.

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