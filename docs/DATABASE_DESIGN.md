# DATABASE_DESIGN.md - Prostuti Platform

## Proposed MongoDB Collections

### 1. Users
Ownership: Every document owns their own data. Admins can query all users but cannot modify without audit log.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| name | string | Yes | Full name |
| email | string | Yes | Unique, lowercase |
| passwordHash | string | Yes | Bcrypted password |
| role | enum['student','parent','admin'] | Yes | Default: 'student' |
| classId | ObjectId | Optional | References Classes collection |
| profilePhoto | string | Optional | URL to uploaded photo |
| createdAt | Date | Yes | Account creation timestamp |
| updatedAt | Date | Yes | Last update timestamp |
| lastLoginAt | Date | Optional | Last successful login |
| loginFailedCount | number | Default: 0 | For lockout logic |
| isLockedUntil | Date | Optional | Lockout expiration |
| settings | object | Optional | User preferences |
| tokens | array | Optional | FJWT refresh tokens |

**Indexes**: `email` (unique), `role`, `classId`, `lastLoginAt`

---

### 2. ParentProfiles (optional, linked to Users)
Ownership: Belongs to a User document where role='parent'.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| userId | ObjectId | Yes | References Users |
| childName | string | Yes | Name of the child student |
| childClass | string | Yes | e.g. '৯' |
| childSubjects | [string] | Optional | Selected subjects |
| notificationPreferences | object | Optional | Email/SMS preferences |
| createdAt | Date | Yes | |

**Indexes**: `userId` (unique), `childClass`

**MVP Evaluation**: KEPT as separate collection.

**Reasoning**: 
- Parent profiles are a distinct domain entity with its own lifecycle (parents may manage multiple children across different classes)
- Keeping it separate enforces data isolation – parents should only see their linked children's data, not embed potentially PII (personally identifiable information) directly in the User document
- Future features may need to query "all parents of students in class 9" without joining – a separate collection with `childClass` index makes this efficient
- **Trade-off**: One extra database query on parent login to fetch linked children, but this is negligible compared to the flexibility and data modeling best practices

**Decision**: Retain as separate collection for MVP. If future simplification is needed, can be embedded into Users with an `isParent` flag and `children` array.

---

### 3. Classes
Ownership: Curriculum data, readable by all roles.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| name | string | Yes | e.g. '৯', '১০', '১১' |
| bnName | string | Yes | Bengali medium name e.g. 'নবম' |
| year | number | Yes | Academic year |
| isActive | boolean | Default: true | |

**Indexes**: `name`, `isActive`

---

### 4. CurriculumVersions
Ownership: Versioned curriculum structure.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| classId | ObjectId | Yes | References Classes |
| subject | enum[all subjects] | Yes |
| version | number | Yes | e.g. 1, 2, 3 |
| chapters | [{name: string, topics: [string]}] | Yes |
| isCurrent | boolean | Default: false |
| createdAt | Date | Yes | |

**Indexes**: `classId`, `subject`, `isCurrent`, `classId + subject`

**MVP Evaluation**: KEPT as separate collection.

**Reasoning**:
- The frontend already has hardcoded `classes` and `chapters` arrays in `src/data.ts`. A separate CurriculumVersions collection allows these to be managed dynamically via the admin UI rather than requiring code redeployments for curriculum changes
- Versioning (isCurrent, version field) supports future needs: comparing different curriculum years, tracking which version of the national curriculum is active, and supporting multiple education board syllabi
- **Trade-off**: Added complexity for MVP – the initial implementation could embed chapter data directly in the Exams collection or use a simpler flat structure. However, the curriculum management UI is a planned admin feature, and having a dedicated collection makes that UI cleaner and more maintainable
- The frontend chapter data (8 chapters across 8 subjects) can be seeded into this collection during initial setup

**Decision**: Retain as separate collection for MVP. Supports both the current hardcoded data flow and future dynamic curriculum management via admin UI.

---

### 5. Subjects
Ownership: Fixed list, but versioned per curriculum.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| name | string | Yes | e.g. 'গণিত', 'বাংলা' |
| bnName | string | Yes | Bengali name |
| code | string | Optional | e.g. 'MAT', 'BNG' |
| isActive | boolean | Default: true | |

**Indexes**: `name`, `isActive`

---

### 6. Chapters
Ownership: Belongs to a Subject within a CurriculumVersion.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| curriculumVersionId | ObjectId | Yes | References CurriculumVersions |
| subjectId | ObjectId | Yes | References Subjects |
| name | string | Yes | e.g. 'ভগ্নাংশ', 'বাক্য গঠন' |
| bnName | string | Yes | Bengali name |
| order | number | Yes | Chapter sequence |
| isActive | boolean | Default: true | |

**Indexes**: `curriculumVersionId`, `subjectId`, `order`, `isActive`

---

### 7. Topics
Ownership: Sub-chapter concepts within a Chapter.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| chapterId | ObjectId | Yes | References Chapters |
| name | string | Yes | Topic name |
| bnName | string | Yes | Bengali name |
| description | string | Optional | Detailed description |
| order | number | Yes | Topic sequence within chapter |
| isActive | boolean | Default: true | |

**Indexes**: `chapterId`, `order`, `isActive`

---

### 8. Questions
Ownership: Question bank items, owned by admin, referenced by exams.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| subjectId | ObjectId | Yes | References Subjects |
| chapterId | ObjectId | Yes | References Chapters |
| topicId | ObjectId | Optional | References Topics |
| kind | enum['MCQ','written'] | Yes |
| questionText | string | Yes | The actual question |
| bnQuestionText | string | Optional | Bengali translation |
| imageUrl | string | Optional | Diagram/image reference |
| difficulty | enum['easy','medium','hard'] | Optional |
| marks | number | Yes | Marks for this question |
| rubric | string | Optional | Marking criteria description |
| createdBy | ObjectId | Yes | References Users (admin) |
| createdAt | Date | Yes | |
| isActive | boolean | Default: true | |

**Indexes**: `subjectId`, `chapterId`, `topicId`, `kind`, `marks`, `isActive`, `compound(subjectId, chapterId, kind)`

---

### 9. QuestionOptions
Ownership: MCQ options, linked to Questions.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| questionId | ObjectId | Yes | References Questions |
| text | string | Yes | Option text |
| isCorrect | boolean | Yes |
| order | number | Yes | Display order |
| createdBy | ObjectId | Yes | References Users |

**Indexes**: `questionId`, `isCorrect`, `questionId + isCorrect`

---

### 10. Exams
Ownership: Exam sessions, linked to a student.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| studentId | ObjectId | Yes | References Users (student) |
| classId | ObjectId | Yes | References Classes |
| subjectId | ObjectId | Yes | References Subjects |
| chapterId | ObjectId | Yes | References Chapters |
| topicId | ObjectId | Optional | References Topics |
| kind | enum['MCQ','written'] | Yes |
| title | string | Yes | Exam title |
| description | string | Optional |
| questions | [ObjectId] | Yes | References Questions |
| totalMarks | number | Yes | Sum of all question marks |
| passingMarks | number | Optional |
| durationMinutes | number | Yes | Exam duration |
| startTime | Date | Yes | |
| endTime | Date | Optional | |
| status | enum['pending','in-progress','completed','expired'] | Default: 'pending' |
| score | number | Optional | Student's score |
| percentage | number | Optional | Calculated score % |
| aiGrading | object | Optional | {model, promptTokens, completionTokens, cost} |
| complaints | [ObjectId] | Optional | References Complaints |
| createdAt | Date | Yes | |
| updatedAt | Date | Yes | |

**Indexes**: `studentId`, `classId`, `subjectId`, `chapterId`, `kind`, `status`, `startTime`, `compound(studentId, status)`

---

### 11. ExamQuestions
Ownership: Junction between Exams and Questions with student answers.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| examId | ObjectId | Yes | References Exams |
| questionId | ObjectId | Yes | References Questions |
| studentAnswer | mixed | Optional | Student's answer (text for written, option index for MCQ) |
| score | number | Optional | Marks awarded (may be null if ungraded) |
| aiScore | number | Optional | AI-assigned score before human review |
| flagged | boolean | Default: false | Student flagged this question |
| answeredAt | Date | Optional | When student submitted |
| reviewedBy | ObjectId | Optional | References Users (admin who reviewed) |
| reviewedAt | Date | Optional | When admin reviewed |
| reviewNotes | string | Optional | Admin notes |

**Indexes**: `examId`, `questionId`, `examId + questionId`, `flagged`, `aiScore`

---

### 12. Answers
Ownership: Written answer images and metadata.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| examId | ObjectId | Yes | References Exams |
| studentId | ObjectId | Yes | References Users |
| questionId | ObjectId | Yes | References Questions |
| imageUrl | string | Yes | URL to stored answer image |
| imagePath | string | Yes | Local/storage path |
| thumbnailUrl | string | Optional | Generated thumbnail |
| status | enum['pending','evaluated','reviewed','complained'] | Default: 'pending' |
| aiScore | number | Optional | AI-assigned score |
| aiFeedback | string | Optional | AI-generated feedback |
| humanScore | number | Optional | Admin-assigned score (if reviewed) |
| humanFeedback | string | Optional | Admin feedback |
| reviewedBy | ObjectId | Optional | References Users (admin) |
| reviewedAt | Date | Optional | When reviewed |
| complaintId | ObjectId | Optional | References Complaints |
| createdAt | Date | Yes | |
| updatedAt | Date | Yes | |

**Indexes**: `examId`, `studentId`, `questionId`, `status`, `createdAt`

---

### 13. AI Gradings
Ownership: Audit trail of AI evaluation results.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| answerId | ObjectId | Yes | References Answers |
| model | string | Yes | e.g. 'claude-3-5-sonnet-20240620' |
| prompt | string | Yes | The prompt sent to AI |
| response | string | Yes | AI's raw response |
| parsedScore | number | Yes | Extracted score from AI response |
| parsedFeedback | string | Yes | Extracted feedback from AI response |
| confidence | number | Optional | 0-1 confidence score |
| tokenUsage | {prompt: number, completion: number} | Yes |
| costUSD | number | Yes | Cost in USD |
| reviewedBy | ObjectId | Optional | References Users (admin) |
| reviewedAt | Date | Optional | When human reviewed |
| reviewNotes | string | Optional | Admin notes |
| createdAt | Date | Yes | |

**Indexes**: `answerId`, `model`, `createdAt`

---

### 14. Complaints
Ownership: Student or admin complaints about grading.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| examId | ObjectId | Yes | References Exams |
| studentId | ObjectId | Yes | References Users |
| answerId | ObjectId | Optional | References Answers |
| kind | enum['score','feedback','access'] | Yes | Type of complaint |
| title | string | Yes | Short title |
| text | string | Yes | Detailed description |
| status | enum['open','under-review','resolved','rejected'] | Default: 'open' |
| assignedTo | ObjectId | Optional | References Users (admin handling) |
| resolvedAt | Date | Optional | When resolved |
| resolutionNotes | string | Optional | Resolution description |
| createdAt | Date | Yes | |
| updatedAt | Date | Yes | |

**Indexes**: `examId`, `studentId`, `status`, `kind`, `createdAt`

---

### 15. Subscriptions
Ownership: Student subscription plans.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| userId | ObjectId | Yes | References Users (student) |
| plan | enum['free','basic','premium'] | Yes |
| startDate | Date | Yes |
| endDate | Date | Yes | |
| status | enum['active','expired','cancelled'] | Default: 'active' |
| paymentId | ObjectId | Optional | References Payments |
| autoRenew | boolean | Default: false |
| creditsRemaining | number | Yes | MCQ/written usage credits |
| monthlyMCQLimit | number | Yes | e.g. -1 for unlimited, 30 for premium |
| writtenEvaluationsThisMonth | number | Default: 0 |
| createdAt | Date | Yes | |
| updatedAt | Date | Yes | |

**Indexes**: `userId`, `plan`, `status`, `expiredAt` (calculated: endDate < now), `compound(userId, plan)`

---

### 16. Plans
Ownership: Plan configuration (can be seeded from admin UI data).

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| name | string | Yes | e.g. 'বিনামূল্যে', 'বেসিক', 'প্রিমিয়াম' |
| bnName | string | Yes | Bengali name |
| price | number | Yes | In local currency |
| limit | string | Yes | Human-readable limit description |
| credits | number | Yes | Monthly credits allocation |
| more | [string] | Optional | Additional benefits |
| cta | string | Yes | Call-to-action text |
| isActive | boolean | Default: true | |
| createdAt | Date | Yes | |

**Indexes**: `name`, `isActive`

---

### 17. Payments
Ownership: Payment transaction records.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| userId | ObjectId | Yes | References Users (payer) |
| subscriptionId | ObjectId | Optional | References Subscriptions |
| amount | number | Yes | Paid amount |
| merchantTxnId | string | Yes | Payment gateway transaction ID |
| method | enum['bkash','nagad','card','bank'] | Yes |
| status | enum['pending','succeeded','failed','refunded'] | Default: 'pending' |
| currency | string | Default: 'BDT' |
| failureReason | string | Optional |
| receiptUrl | string | Optional |
| failureCount | number | Default: 0 |
| createdAt | Date | Yes | |
| updatedAt | Date | Yes | |

**Indexes**: `userId`, `merchantTxnId` (unique), `status`, `createdAt`

---

### 18. Notifications
Ownership: System notifications for students.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| userId | ObjectId | Yes | References Users |
| type | enum['exam-result','ai-evaluation','subscription','complaint','system'] | Yes |
| title | string | Yes |
| message | string | Yes |
| data | object | Optional | Related exam ID, subscription ID, etc. |
| read | boolean | Default: false |
| actionUrl | string | Optional | Link to related resource |
| createdAt | Date | Yes | |

**Indexes**: `userId`, `read`, `createdAt`

---

### 19. Reports
Ownership: Generated performance reports.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| userId | ObjectId | Yes | References Users |
| type | enum['subject','chapter','exam','yearly'] | Yes |
| title | string | Yes |
| generatedAt | Date | Yes |
| data | object | Yes | Report data (scores, progress, etc.) |
| format | enum['pdf','html'] | Default: 'html' |
| downloadCount | number | Default: 0 |
| sharedWith | [ObjectId] | Optional | Other users granted access |
| createdBy | ObjectId | Yes | References Users (admin who generated) |

**Indexes**: `userId`, `type`, `generatedAt`

---

### 20. AI Usage
Ownership: Track AI API usage per user/organization.

| Field | Type | Required | Description |
|---|---|---|---|
| _id | ObjectId | Yes | Primary key |
| userId | ObjectId | Optional | References Users |
| organizationId | ObjectId | Optional | References Organizations (if multi-tenant) |
| model | string | Yes | e.g. 'claude-3-5-sonnet-20240620' |
| inputTokens | number | Yes |
| outputTokens | number | Yes |
| totalTokens | number | Yes |
| costUSD | number | Yes |
| requestType | enum['mcq-generation','written-grading','analysis'] | Yes |
| endpoint | string | Yes | API endpoint used |
| success | boolean | Default: true |
| errorMessage | string | Optional |
| createdAt | Date | Yes | |

**Indexes**: `userId`, `model`, `createdAt`, `compound(userId, model, createdAt)`

---

## Ownership and Access Rules

### Role-Based Access Control (RBAC) - Proposed

| Resource | Student | Parent | Admin |
|---|---|---|---|
| Users: own profile | Read/write own | Read own children | Read all, write own |
| Users: other profiles | Read-only (limited) | N/A | Read/write all |
| Exams | Create/view own | View own children | CRUD |
| Answers (written) | Create own | View own children | CRUD |
| AI Gradings | View own | View own children | CRUD |
| Complaints | Create own | View own children | CRUD, resolve |
| Subscriptions | View own | View own children | CRUD |
| Payments | View own receipts | View own children | CRUD |
| Notifications | Receive own | Receive own children | Broadcast |
| Reports | View own | View own children | CRUD, generate all |
| AI Usage | View own quota | View own org quota | View all |
| Chapters/Subjects/Classes | Read all | Read all | CRUD |
| Questions/QuestionOptions | Read all | N/A | CRUD |

### Data Isolation Rules
- Students can only see their own exams, answers, subscriptions
- Parents can see their children's data (linked via userId)
- Admins have full CRUD across all resources (with audit logging)
- All queries must filter by userId or studentId where applicable
- Admin actions must be logged in audit logs

## Schema Decisions

1. **Hash-based routing mirrored in URLs**: Exam routes will map to MongoDB queries by exam ID
2. **Question bank as embedded or referenced**: Initially referenced (separate collection) for flexibility
3. **AI grading as separate audit trail**: Never overwrite human scores; always keep AI result alongside
4. **Subscriptions track credits usage**: Monthly reset, but mid-cycle top-ups possible
5. **Written answers stored as private URLs**: Access controlled by examId + studentId
6. **Complaints have workflow**: open → under-review → resolved/rejected with timestamps
7. **All collections have createdAt/updatedAt**: For audit and sorting
8. **Soft deletes via isActive flag**: No hard deletes on exam data

## Unresolved Database Questions

1. **Question bank source**: Will questions be imported from national curriculum PDFs, or created manually in admin UI?
2. **Topic hierarchy**: How deep should topic nesting go? Currently planned as 1 level deep under chapters.
3. **Answer image storage**: GridFS vs. object storage (S3/AWS) vs. local path references?
4. **Subscription billing cycle**: Calendar month vs. 30-day from enrollment?
5. **AI cost allocation**: Per-exam cost vs. per-token cost charged to subscriber?
6. **Exam retry/attempts**: Unlimited retakes or limited attempts per subscription?
7. **Grade appeal timeline**: How long after result can complaints be filed?
8. **Data retention policy**: How long keep answered exams and AI gradings after subscription ends?