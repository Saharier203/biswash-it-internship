# PROJECT_OVERVIEW.md - Prostuti Platform

## What is Prostuti?
Prostuti is an AI-powered examination and learning platform for Bangladeshi students in Classes 6–12. It enables students to take MCQ and written examinations, receive AI-powered evaluation of handwritten answers, track their performance, and subscribe to premium plans for enhanced features.

## Target Users
- **Students** (Classes 6–12): Take MCQ and written exams, view results and analytics, access AI feedback
- **Parents**: Monitor student progress (planned)
- **Admins/Teachers**: Manage questions, chapters, subjects, users, exams, review AI gradings, view reports

## Main Features
- **MCQ Exams**: Chapter-based multiple-choice questions with instant results
- **Written Exams**: Essay-type answers photographed and uploaded for AI evaluation
- **AI Evaluation**: Anthropic Claude API evaluates answers and assigns marks based on rubrics
- **Performance Analytics**: Subject/chapter-wise progress tracking with charts
- **Subscription Plans**: Free and paid tiers with usage limits
- **Question Bank**: Curated by subject and chapter with options and correct answers
- **Exam History**: Past exams with scores and feedback
- **Support & Complaints**: Students can raise queries about grading

## Business Model
- Free tier: Limited daily MCQ exams (3/day) and monthly written evaluations (2/month)
- Basic tier (৳149): Unlimited MCQ, detailed results, performance reports
- Premium tier (৳299): Unlimited MCQ, detailed AI feedback, advanced performance reports
- Pay-per-use or subscription-based billing

## Technology Stack (Current)
- **Frontend**: React 19, React DOM 19, Vite 8, TypeScript 5.7, Tailwind CSS 4
- **Build/Dev**: @vitejs/plugin-react, oxfmt
- **State Management**: React useState/useEffect (no external state manager)
- **Routing**: Hash-based routing (`location.hash`)
- **UI Component Library**: Custom components in src/ui.tsx
- **Icons**: SVG path definitions in ui.tsx

## Technology Stack (Planned Backend)
- **Runtime**: Node.js with Express
- **Database**: MongoDB with Mongoose ODM
- **AI Provider**: Anthropic Claude API
- **File Storage**: Private object storage for handwritten answer images
- **Authentication**: Secure server-side authentication (to be implemented)
- **Payments**: Payment gateway integration (to be determined)

## Current Development Status
- **Frontend**: Generated via Figma Make, fully functional with mock data
- **Backend**: Not yet implemented
- **Database**: Not yet set up
- **AI Integration**: Mock evaluation only (no real API connection)
- **Authentication**: Sample/demo data only, no real auth system
- **Payment**: Mock payment data only

## MVP Scope
- Student registration and login
- Class and subject selection
- MCQ exams with instant results
- Written exam image upload (mock, no AI evaluation)
- Basic performance dashboard
- Subscription management (mock)
- Admin overview with mock data

## Later-Phase Features
- Real AI evaluation via Anthropic Claude
- Parent profiles and monitoring
- Advanced analytics and reporting
- Payment integration
- Role-based access control (full RBAC)
- Notification system (email/SMS)
- Complaint/review system for grading reviews
- Question bank management interface
- Curriculum management (classes, subjects, chapters, topics)