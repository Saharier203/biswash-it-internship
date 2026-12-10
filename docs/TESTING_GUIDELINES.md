# TESTING_GUIDELINES.md - Prostuti Platform

## Commands

### Development Server
```bash
pnpm dev
# or: npm run dev
# Starts Vite dev server at http://localhost:8443 (default)
```

### Build
```bash
pnpm build
# or: npm run build
# Produces production build in dist/
```

### Preview
```bash
pnpm preview
# or: npm run preview
# Serves production build locally for testing
```

### Type Check
```bash
pnpm format
# or: npm run format
# Runs oxfmt code formatting check
```

### Lint (if configured)
- Check package.json for lint scripts; currently only `format` script exists
- oxfmt handles code formatting

### Backend Tests (to be added)
```bash
# After backend implementation
pnpm test
# or: npm test
# Runs Jest or Supertest integration tests
```

## Test Types

### Unit Tests
- Test individual functions (data transformations, validation, etc.)
- Mock external dependencies (DB, API calls)
- Test format: Jest with test files in `__tests__/` directories

### Integration Tests
- Test API endpoint flows (auth → exam → result)
- Test backend endpoints with real HTTP requests
- Test database operations (CRUD, queries, indexes)
- Test format: Supertest + Jest or Mocha + Chai

### End-to-End Tests
- Test complete user flows (register → login → exam → result)
- Use Cypress or Playwright
- Test scenarios:
  - Student registration and login
  - MCQ exam start and completion
  - Written exam submission (mock AI evaluation)
  - Subscription purchase flow (mock payment)
  - Admin user management
  - Complaint filing and resolution

### Manual Testing Procedures

#### New Student Onboarding
1. Visit `/register` page
2. Fill name, email, password, select class
3. Submit form
4. Verify toast message: "Welcome to student dashboard"
5. Verify redirect to `/student`
6. Check profile data persists (name shows in header)

#### MCQ Exam Flow
1. Login as student
2. Navigate to `/new` → select class, subject, chapter
3. Review instructions with question count
4. Click start exam → verify timer starts
5. Answer questions, select options
6. Click finish → verify MCQ result screen
7. Check score calculation correct
8. Navigate to `/results` → view exam history

#### Written Exam Flow
1. Login as student
2. Navigate to `/new` → select written mode
3. Take "written exam" → upload mock image (or placeholder)
4. Submit → navigate to `/evaluation` → verify AI evaluation state
5. Check result screen shows score/feedback (mock data)
6. Navigate to `/written-result` → view final result

#### Admin Flow
1. Login as admin (credentials from seed data)
2. Navigate to `/admin` → overview dashboard
3. Navigate to `/users` → list users
4. Navigate to `/exams` → manage exams
5. Create new exam → verify data stored correctly
6. Review complaints → resolve/reject

#### Payment Flow (mock)
1. Navigate to `/subscription` → view plans
2. Select Basic or Premium plan
3. Click pay → mock payment screen
4. Enter test BKASH/NAGAD details (if applicable)
5. Verify status updates to "successful"
6. Check credits added to student account

## Acceptance Criteria

### Frontend Acceptance
- [ ] All 30+ routes navigate correctly without page-not-found errors
- [ ] Hash routing works: changing `#/` updates view, `#/student` shows dashboard
- [ ] Navigation sidebar visible and functional on all pages
- [ ] Profile name displays correctly in header
- [ ] Notification bell shows unread count (mock)
- [ ] Toast messages appear for user actions
- [ ] Empty states show "no data" message with CTA
- [ ] Offline banner shows when internet disconnected
- [ ] Responsive: works on mobile (375px) and desktop (1440px)

### Backend Acceptance (after implementation)
- [ ] POST /auth/register creates user + returns JWT
- [ ] POST /auth/login returns valid JWT
- [ ] GET /auth/me returns current user with valid token
- [ ] POST /exams creates exam linked to authenticated student
- [ ] GET /exams lists user's exams with pagination
- [ ] POST /exams/:id/mcq/start returns questions with timer
- [ ] PUT /exams/:id/mcq/submit returns score and detailed results
- [ ] POST /exams/:id/written/submit accepts image upload
- [ ] GET /exams/:id/written/result returns AI score + human review if any
- [ ] POST /exams/:id/written/complaint creates complaint record
- [ ] GET /subscription returns current plan and credits
- [ ] POST /subscription/upgrade changes plan and credits
- [ ] Payment callback processes successfully (mock mode)

### AI Evaluation Acceptance
- [ ] Written answer submission creates answer record with `pending_evaluation` status
- [ ] AI grading endpoint returns `{ score, feedback, confidence }`
- [ ] Low confidence ( < 0.5) triggers complaint auto-creation
- [ ] Student can file complaint on grading result
- [ ] Admin can review and override AI score
- [ ] All grading events logged in AI Gradings collection

### Security Acceptance
- [ ] Unauthenticated requests to protected endpoints return 401
- [ ] Invalid JWT returns error; valid JWT grants access
- [ ] Rate limiting headers present on all responses
- [ ] File upload restricted to JPEG/PNG, max 10MB
- [ ] Rate limiter blocks after 100 req/min per IP (development tolerance)
- [ ] Passwords never stored in plain text (bcrypt hashed)

## Test Data

### Seed Data
- 6 sample exams in `initialExams` (from data.ts)
- 3 subscription plans (Free, Basic, Premium)
- 8 FAQ entries
- Admin credentials: to be determined (seed script)

### Test Users
| Role | Email | Password | Notes |
|---|---|---|---|
| student | student@test.com | password123 | Default student |
| admin | admin@test.com | admin123 | Admin access |
| parent | parent@test.com | parent123 | Linked student |

### Test MCQ Questions
- From quizMap in data.ts (chapter → question bank)
- 15 question banks with 3-5 questions each
- Options and correct answers defined

### Test Written Answers
- Mock image data (base64 placeholder)
- Evaluation prompts engineered for Claude API
- Expected JSON output: `{ score: number, feedback: string, confidence: number }`

## Running Tests

### Frontend Tests (if any exist)
```bash
# Check if test script exists in package.json
pnpm test
# Currently only "dev", "build", "preview", "format" scripts exist
```

### Backend Tests
```bash
# From backend directory
1. Ensure MongoDB is running (local or Atlas)
2. Set .env with MONGODB_URI, NODE_ENV=test
3. Type check: pnpm typecheck (or: npm run typecheck)
4. Run typecheck: npx tsc --noEmit
5. Start server: node src/server.ts
6. Test health endpoint: curl http://localhost:8080/api/v1/health
7. Test missing env: unset MONGODB_URI → server should fail with clear error
8. Test DB disconnect: temporarily stop MongoDB → health endpoint returns 503
9. Test graceful shutdown: send SIGTERM → server closes connections then exits

# Sample verification commands:
# $ curl -s http://localhost:8080/api/v1/health | jq .
# $ MONGODB_URI= nodemon src/server.ts  # should fail with clear error
# $ kill -SIGTERM <pid>  # should gracefully shut down
```

### Continuous Integration
- Add GitHub Actions or similar CI workflow
- Run on every push to main branch
- Steps:
  1. `pnpm install`
  2. `pnpm build`
  3. `pnpm format` (oxfmt check)
  4. `pnpm test` (backend tests)
  5. Upload coverage report

## Frontend Visual Verification (Current)

- Build and preview: `corepack pnpm exec tsc --noEmit`, `corepack pnpm build`, then `corepack pnpm exec vite preview --port 8444`.
- Check public, auth, student, exam, book/library, and admin routes at 1440px, 768px, and 390px.
- Assert `document.documentElement.scrollWidth === visualViewport.width` at 390px on dashboard pages; only intentional table containers may scroll horizontally.
- Confirm dark surfaces, readable muted text, branded focus rings, and that no legacy light/purple literals remain (`#4738bd`, `#efedff`, `#e5e6ef`, `#f7f8fc`, `#171c37`, `#515b73`, `#211b46`, `#e5e0fc`, `#6959de20`).

## Coverage Requirements

### Minimum Test Coverage
- **Unit tests**: 80% overall coverage
- **Integration tests**: Critical paths covered (auth, exam flow, payment)
- **E2E tests**: Happy paths for all 30+ routes

### Coverage Areas (minimum)
- [ ] Authentication: register, login, me, logout (100%)
- [ ] Exam: create, list, start MCQ, submit MCQ, written submit (100%)
- [ ] Subscription: view, upgrade (80%)
- [ ] AI evaluation: submit, parse result, complaint (80%)
- [ ] Error handling: 401, 404, 422, 500 (100%)

## Known Test Gaps (Post-Audit)

- ❌ No unit tests currently exist in the project
- ❌ No integration tests for frontend or backend
- ❌ No E2E tests (Cypress/Playwright)
- ❌ Mock data used extensively; real backend tests will replace mocks
- ❌ AI evaluation cannot be tested without Anthropic API key
- ❌ Payment gateway cannot be tested without merchant accounts

### Will be resolved during implementation:
- Phase 1: Backend unit tests for auth and DB models
- Phase 2: Integration tests for MCQ flow
- Phase 3: AI evaluation end-to-end with mock Anthropic responses
- Phase 4: Payment flow tests with mocked gateway responses