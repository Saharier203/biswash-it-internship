# FRONTEND_AUDIT.md - Prostuti Platform

## Existing Routes and Pages

| Page Name | Route | User Role | Status |
|---|---|---|---|
| Home | '' | Public | Implemented |
| About | 'about' | Public | Implemented |
| Features | 'features' | Public | Implemented |
| How | 'how' | Public | Implemented |
| Pricing | 'pricing' | Public | Implemented |
| Contact | 'contact' | Public | Implemented |
| Login | 'login' | Public | Implemented (mock) |
| Register | 'register' | Public | Implemented (mock) |
| Forgot | 'forgot' | Public | Implemented (mock) |
| Student Dashboard | 'student' | Student | Implemented |
| New Exam | 'new' | Student | Implemented |
| Instructions | 'instructions' | Student | Implemented |
| MCQ Exam | 'mcq' | Student | Implemented (with run state) |
| MCQ Result | 'mcq-result' | Student | Implemented |
| Written Exam | 'written' | Student | Implemented |
| Evaluation | 'evaluation' | Student | Implemented |
| Written Result | 'written-result' | Student | Implemented |
| History | 'history' | Student | Implemented |
| Results | 'results' | Student | Implemented (via History) |
| Performance | 'performance' | Student | Implemented |
| Sheets | 'sheets' | Student | Implemented |
| Subscription | 'subscription' | Student | Implemented |
| Profile | 'profile'/'account' | Student | Implemented |
| Settings | 'settings' | Student | Implemented |
| Notifications | 'notifications' | Student | Implemented |
| Support | 'support' | Student | Implemented |
| States | 'states' | Student | Implemented |
| Admin Overview | 'admin' | Admin | Implemented (mock) |
| Admin Users | 'users' | Admin | Implemented (mock) |
| Admin Classes | 'classes' | Admin | Implemented (mock) |
| Admin Subjects | 'subjects' | Admin | Implemented (mock) |
| Admin Chapters | 'chapters' | Admin | Implemented (mock) |
| Admin Questions | 'questions' | Admin | Implemented (mock) |
| Admin Rubrics | 'rubrics' | Admin | Implemented (mock) |
| Admin Generate | 'generate' | Admin | Implemented (mock) |
| Admin Review | 'review' | Admin | Implemented (mock) |
| Admin Complaints | 'complaints' | Admin | Implemented (mock) |
| Admin Plans | 'plans' | Admin | Implemented (mock) |
| Admin Payments | 'payments' | Admin | Implemented (mock) |
| Admin Usage | 'usage' | Admin | Implemented (mock) |
| Admin Reports | 'reports' | Admin | Implemented (mock) |
| Admin Content | 'content' | Admin | Implemented (mock) |
| Admin Audit | 'audit' | Admin | Implemented (mock) |
| Admin Settings | 'settings' (admin) | Admin | Implemented (mock) |

## Components

### UI Library (ui.tsx)
- **Badge** – Colored status badge
- **Btn** – Button with variants (primary, outline, soft, ghost, danger)
- **CTA** – Call-to-action button
- **Empty** – State when no data available
- **Field** – Form label wrapper
- **Head** – Page header with title and badge
- **Icon** – SVG icon from path definitions
- **Logo** – Platform logo
- **Modal** – Dialog wrapper with showModal/close
- **Nav** – Navigation link
- **CTA** – Call-to-action component
- **Input** – Input field styling
- **Card** – Card layout class
- **Field** – Form field label
- **Badge** – Status badge
- **Head** – Page header
- **Progress** – Progress bar
- **Table** – Data table with headings and rows
- **Pager** – Pagination component
- **Search** – Search input with icon
- **Password** – Toggle password field
- **Chart** – Canvas-based performance chart
- **Tile** – Grid tile component

### Key Application Components (App.tsx)
- **AppShell** – Layout wrapper with sidebar, header, main content
- **Public** – Public pages container
- **Auth** – Authentication pages (login/register/forgot)
- **StudentDash** – Student dashboard
- **NewExam** – Exam creation flow
- **Instructions** – Exam instructions
- **MCQ** – MCQ examination interface
- **MCQResult** – MCQ results display
- **Written** – Written exam interface
- **Evaluation** – AI evaluation interface
- **WrittenResult** – Written result with recheck option
- **History** – Exam history listing
- **Performance** – Performance analytics
- **Subscription** – Subscription plans
- **Pay** – Payment page
- **Settings** – User settings
- **Notifications** – Notifications management
- **Support** – Support/complaints interface
- **States** – System state samples
- **Admin** – Admin overview component

## Mock Data and Hardcoded Values

### data.ts
- **subjects**: ['বাংলা','ইংরেজি','গণিত','পদার্থবিজ্ঞান','রসায়ন','জীববিজ্ঞান','তথ্য ও যোগাযোগ প্রযুক্তি','সাধারণ বিজ্ঞান']
- **classes**: ['ষষ্ঠ','সপ্তম','অষ্টম','নবম','দশম','একাদশ','দ্বাদশ']
- **chapters**: 8 chapters across subjects (paired per subject)
- **quizMap**: Map of chapter names to quiz questions (populated from banks)
- **question banks**: 15 arrays of Q&A for different subjects/topics
- **features**: 6 feature items with icons
- **plans**: 3 tiers (Free, Basic, Premium) with price, limits, credits
- **faq**: 8 frequently asked questions
- **exam types**: MCQ and written exams with sample data

### Mock exam data (initialExams)
- 6 sample exams with IDs, titles, subjects, kinds (MCQ/written)
- MCQ exams have scores and status
- Written exams include demo flags and "new image needed" status
- Pre-populated quiz answers for MCQ

### Hardcoded Values (App.tsx)
- `samplePayment`: Mock payment object (id: 1234567, student: 'সুমাইয়া')
- `sampleComplaint`: Mock complaint object
- `extras` map: Page name to Bangla label mapping
- `publicPages`: Array of public page names
- `tones`: Color tone indices for UI components
- System status messages (all in Bengali)

## Existing Interactions

### Navigation
- Hash-based route change via `window.addEventListener('hashchange')`
- AppShell provides consistent header/sidebar/layout
- Admin/student sidebar differentiation
- Profile menu with name initials
- Notification bell with unread count

### Exam Flow
1. Student selects class, subject, chapter → NewExam
2. Instructions displayed with question count
3. MCQ exam starts with timer
4. Student answers questions, can flag questions
5. Exam finishes → MCQ result with score
6. Written exam: Student types/photos answers → submission → Evaluation screen
7. AI evaluation (mock) → Written result

### Form Interactions
- **Login/Register**: Forms with name input, toast on success
- **Settings**: Profile save, exam data reset
- **Payment**: Mock payment method selection
- **Subscription**: Plan selection with credit calculation
- **Complaints**: Text input, status tracking

### State Management Interactions
- `useEffect` listeners for hashchange, online/offline
- Exam state transitions (pick → start → run → finish → result)
- Toast messages for user feedback
- Profile persistence via saveProfile
- Offline mode detection

## Missing Functionality

### Mock-Phase Functionality (Intentional – will be replaced by backend)
- [x] **Mock data persistence**: All exam results, profiles, and subscription data stored in React state (`App.tsx` useState) – will be migrated to MongoDB via backend APIs
- [x] **Mock authentication**: Login/register saves mock profile to state – will be replaced by JWT-based auth backend
- [x] **Mock AI evaluation**: Evaluation screen displays mock data – will be replaced by Anthropic Claude API integration
- [x] **Mock written image upload**: Conceptual only – will connect to real image upload endpoint with private storage
- [x] **Mock payment processing**: All payment data is mock – will integrate BKASH/NAGAD gateway
- [x] **Mock subscription limits**: No actual usage tracking – will enforce quota endpoints

### Genuine Missing Functionality (Requires Implementation)
- ❌ **No backend**: All API calls must be implemented (Phase 1–6 roadmap)
- ❌ **No real authentication**: No JWT auth, password hashing, or token management – backend required
- ❌ **No AI evaluation**: No Anthropic Claude integration – requires API key and prompt engineering (Phase 3)
- ❌ **No payment gateway**: No BKASH/NAGAD integration – requires merchant accounts and webhooks (Phase 4)
- ❌ **No subscription quota enforcement**: No usage tracking or credit deduction – backend required (Phase 4)
- ❌ **No database**: No MongoDB connection, Mongoose models, or CRUD endpoints – Phase 1 foundation
- ❌ **No admin CRUD endpoints**: No user/exam/question management APIs – Phase 5
- ❌ **No notification system**: No email/SMS backend – optional integration (Phase 5)

### UI/UX Gaps
- ❌ **No validation**: Forms lack input validation – will add on frontend + backend schema validation
- ❌ **No loading states**: Many interactions have no loading indicators – add spinners/skeletons for API calls
- ❌ **No error handling**: Network errors not handled – add error boundaries and user-friendly messages
- ❌ **Empty states**: Some pages show Empty component with generic message – improve with context-specific messages
- ❌ **Responsive issues**: Some components may not work well on mobile – test and fix grid/layout breakpoints
- ❌ **Accessibility**: Limited ARIA labels beyond core elements – add comprehensive ARIA labels and keyboard navigation

### Backend Integration Requirements
- REST API endpoints for auth, exams, questions, submissions
- MongoDB models for users, exams, answers, evaluations
- Anthropic Claude API integration for written answer grading
- File storage for answer images with private URLs
- Payment gateway integration
- Subscription quota enforcement
- Notification service (email/SMS)

### Known Frontend Issues
1. **Route protection incomplete**: `publicPages` check exists but admin route protection relies on hash and may allow navigation to unknown pages
2. **Exam state persistence**: Exam data (run, pick) lost on route change since stored in memory only
3. **MCQ answer flags**: `flags` array in run state exists but UI for flagging not fully implemented
4. **Written exam photo**: `photo` field in Exam type exists but image capture/upload not integrated
5. **Evaluation screen**: Shows mock exam data but no real AI API call
6. **Admin navigation**: Some admin pages show "এই অ্যাডমিন পৃষ্ঠাটি পাওয়া যায়নি" (page not found) if not in adminNav