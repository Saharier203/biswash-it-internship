# CURRENT_ARCHITECTURE.md - Prostuti Platform

## Verified Frontend Architecture

### Framework
- **React 19** with React DOM 19
- **Vite 8** as build tool and dev server
- **TypeScript 5.7** with strict mode
- **Tailwind CSS 4** for styling
- **Global dark design system (ADR-015)**: `src/index.css` defines the PROSTUTI tokens (`#0B0D0C` canvas, `#0E1210` secondary, `#111713` well, `#121814` panel, `#161E18` panel2, `#1A231C` raised, `oklch(0.83 0.24 150)` accent) and the Inter + Hind Siliguri font stack. `.prostuti-public` is now only the public grid/motion layer.

### Plugins & Tools
- `@vitejs/plugin-react` – React Fast Refresh & Babel transformation
- `oxfmt` – Code formatting
- Custom Figma Make plugins (figma-site-configuration, figma-make-kit-plugin, etc.)

### Routing
- **Hash-based routing** using `location.hash`
- Route determined by `current()` function in App.tsx
- Public pages: home, about, features, how, pricing, contact, books, book preview/reader, faq, privacy, terms
- Student pages: dashboard, new exam, history, results, performance, sheets, subscription, profile, account, notifications, support, states
- Admin pages: overview, users, classes, subjects, chapters, questions, rubrics, generate, review, complaints, plans, payments, usage, reports, content, audit, settings

### State Management
- **React useState/useEffect** throughout App.tsx
- Central store in App component containing:
  - `route`, `profile`, `exams`, `pick`, `run`, `toast`, `read`, `all`, `complaints`, `payments`, `logs`, `offline`
- No external state manager (Redux, Zustand, etc.)

### Component Hierarchy
- **AppShell** – Layout wrapper with navigation, header, sidebar
- **Public** – Public page component
- **Auth** – Login/register/forgot password
- **StudentDash** – Student dashboard
- **NewExam** – Exam creation flow
- **Instructions** – Exam instructions
- **MCQ** – MCQ examination screen
- **MCQResult** – MCQ result screen
- **Written** – Written exam screen
- **Evaluation** – AI evaluation screen
- **WrittenResult** – Written result screen
- **History** – Exam history
- **Performance** – Performance analytics
- **Subscription** – Subscription plans
- **Pay** – Payment page
- **Settings** – User settings
- **Notifications** – Notifications management
- **Support** – Support/complaints
- **States** – System state samples
- **Admin** – Admin overview
- **UI components**: Badge, Btn, CTA, Empty, Field, Head, Icon, Input, Logo, Modal, Nav, Table, Pager, Search, Password, Chart, Tile

### Folder Structure (src/)
```
src/
  App.tsx          – Main application component with routing
  data.ts          – Mock data: subjects, classes, chapters, quizMap, exams, plans, navs, features, faq
  Exams.tsx        – Exam components: MCQ, Written, Evaluation, WrittenResult, NewExam, Instructions
  Student.tsx      – Student dashboard and related components
  Admin.tsx        – Admin component
  ui.tsx           – UI component library (Badge, Btn, CTA, Empty, Field, Head, Icon, Logo, Modal, Nav, Table, Pager, Search, Password, Chart, Tile, Badge, Head, Progress, Empty, Modal, Table, Pager, Search, Password, Chart)
  index.css        – Global styles, Tailwind import, theme customization
  main.tsx         – Root rendering
  Public.tsx       – Public page component
  Books.tsx        – Book store, reader/preview, and student library
  bookData.ts      – Demo book catalog, types, and ownership/progress data
  SubjectIcon.tsx  – Centralized custom subject icon system
  data.ts          – Mock data and types
```

### Main Modules (from App.tsx routing logic)
1. **Authentication**: Login/register (mock, no backend)
2. **Profile Management**: Student profile, settings
3. **Exam Creation**: New exam, MCQ or written mode
4. **MCQ Exam Taking**: Question display, answer selection, timing
5. **Written Exam**: Image upload, submission
6. **AI Evaluation**: Mock evaluation only
7. **Result Display**: MCQ and written result screens
8. **Exam History**: Past exams list
9. **Performance Analytics**: Charts and charts
10. **Subscription & Payment**: Plan selection, mock payments
11. **Admin Overview**: User/exam management (mock data)
12. **Support/Complaints**: Query submission

### Important Dependencies (package.json)
- `react`: ^19.0.0
- `react-dom`: ^19.0.0
- `@types/node`: ^22.0.0
- `@types/react`: ^19.0.0
- `@types/react-dom`: ^19.0.0
- `@vitejs/plugin-react`: ^6.0.0
- `tailwindcss`: ^4.0.0
- `@tailwindcss/vite`: ^4.0.0
- `oxfmt`: ^0.76.0
- `typescript`: ^5.7.0
- `vite`: ^8.1.7

### Current Implementation Status
- ✅ Frontend UI built with all pages and navigation
- ✅ Mock data populated (subjects, classes, chapters, exams, plans, faq)
- ✅ MCQ exam functionality with instant results
- ✅ Written exam screen (image upload mock)
- ✅ AI evaluation mock (no real API connection)
- ✅ Subscription and payment mock screens
- ✅ Admin overview with mock data
- ✅ Navigation and routing between all pages
- ✅ **Backend set up with Express + TypeScript + MongoDB + Mongoose**
- ❌ Real AI evaluation (Anthropic Claude API not integrated)
- ❌ Authentication system (no JWT-based auth yet)
- ❌ Payment processing (no gateway integrated)
- ❌ File storage for answer images (not yet configured)
- ❌ Parent profiles (design pending)

### Backend Architecture (Chunk 1: BACKEND_SETUP)
- **Framework**: Node.js with Express
- **Language**: TypeScript
- **ODM**: MongoDB with Mongoose
- **Structure**: `backend/src/` with modules `config`, `controllers`, `middleware`, `routes`, `services`, `utils`
- **Entry points**: `app.ts` (Express configuration), `server.ts` (HTTP server + MongoDB connection)
- **Key middleware**: Helmet security headers, CORS, rate limiting (100 req/15min), pino-http logging, Zod env validation
- **API prefix**: `/api/v1`
- **Health endpoint**: `GET /api/v1/health` – reports app status, DB connection status, environment
- **Error handling**: Centralized error-handling middleware, not-found handler
- **Graceful shutdown**: SIGINT/SIGTERM handlers close MongoDB connection and HTTP server
- **Environment validation**: Zod schema validates `NODE_ENV`, `PORT`, `MONGODB_URI`, `FRONTEND_URL`, `LOG_LEVEL`
- **Dependencies**: `express`, `mongoose`, `dotenv`, `cors`, `helmet`, `zod`, `express-rate-limit`, `pino`, `pino-http`
- **Type checking**: `tsc --noEmit` configured, `tsconfig.json` with `strict: true`