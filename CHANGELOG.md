# CHANGELOG.md - Prostuti Platform

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Demo book store, book preview/reader, personal library, and subject-linked book strip (`src/bookData.ts`, `src/Books.tsx`)
- Centralized premium subject icon system with custom inline SVGs (`src/SubjectIcon.tsx`)
- Subject icons in the homepage subject grid, new-exam subject step, and student performance list
- Full technical audit of existing Figma Make-generated project
- Created 11 documentation files under `/docs/` directory
- Verified existing technology stack: React 19, Vite 8, TypeScript 5.7, Tailwind CSS 4
- Documented all 30+ frontend routes, components, and mock data
- Identified backend integration gaps (auth, DB, AI, payments)
- Created implementation roadmap with 25 chunks in 6 phases
- Established environment variable requirements and .gitignore strategy
- Documented MongoDB schema design (20 collections)
- Created API contract specifications
- Documented technical decisions (10 ADRs)
- Created security guidelines
- Created testing guidelines

### Changed
- Added `#books`, `#book/<id>[/<chapter>]`, and `#library` routes plus “বই স্টোর” / “আমার লাইব্রেরি” nav entries
- Public shell now passes `arg`/`sub` route segments to book pages
- Renamed book data module to `src/bookData.ts` to avoid Windows/TypeScript case collision with `src/Books.tsx`
- Updated AGENTS.md at repository root with session instructions
- Modified ENVIRONMENT_VARIABLES.md with .gitignore strategy and .env.example placeholder policy
- Updated FRONTEND_AUDIT.md to distinguish mock-phase vs genuine missing functionality
- Reviewed DATABASE_DESIGN.md - retained ParentProfiles and CurriculumVersions as separate collections with rationale
- Added developer quick-start section to SESSION_HANDOFF.md
- Added backup and recovery documentation (planned)

### Fixed
- Avoided Windows module-case collision between `books.ts` and `Books.tsx` by renaming the data module to `bookData.ts`

## [1.0.0] - 2026-12-09

### Added
- Initial project setup (Figma Make generation)
- Frontend application with 30+ routes and hash-based navigation
- UI component library (Badge, Btn, CTA, Empty, Field, Head, Icon, Logo, Modal, Nav, Table, Pager, Search, Password, Chart, Tile)
- Mock data: subjects, classes, chapters, 15 question banks, 6 exam samples, 3 plans, 8 FAQ
- Package configuration: package.json, vite.config.ts, tsconfig.json
- Index.html with figma comment slots
- README.md and AGENTS.md

### Changed
- (None yet)

### Deprecated
- (None yet)

### Removed
- (None yet)

### Fixed
- (None yet)

## [1.1.0] - 2026-12-10 (BACKEND_SETUP)

### Added
- Backend project at `backend/` directory
- Express + TypeScript + MongoDB + Mongoose application
- Zod environment variable validation
- MongoDB connection with graceful shutdown
- Centralized error-handling middleware and not-found handler
- JSON body parsing with size limit
- CORS configuration with adjustable origin
- Helmet security headers
- Basic API rate limiting (100 requests/15min window)
- Structured request logging with pino-http
- Health-check endpoint `GET /api/v1/health`
- `.env.example` with placeholder values (no real secrets)
- `tsconfig.json` configured for strict TypeScript checking
- `package.json` with 15 production and 6 development dependencies

### Changed
- Updated `docs/CURRENT_ARCHITECTURE.md` with backend architecture section
- Updated `docs/IMPLEMENTATION_ROADMAP.md` – chunk 1 status: COMPLETED
- Updated `docs/SESSION_HANDOFF.md` – quick-start guide, next chunk recommendation
- Updated `docs/TESTING_GUIDELINES.md` – backend testing procedures
- Created `CHANGELOG.md` at repository root

### Fixed
- (None yet)

### Deprecated
- (None yet)

### Removed
- (None yet)