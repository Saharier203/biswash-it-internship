# API_CONTRACTS.md - Prostuti Platform

## Base Configuration

- **Base URL**: `https://api.prostuti.edu.bd/v1` (production)
- **Base URL**: `http://localhost:8080/v1` (development)
- **Timeout**: 30 seconds default
- **Content-Type**: `application/json`
- **Authentication**: Bearer token (JWT) in `Authorization` header
- **Response Format**: `{ success: boolean, data: T, error: { code: string, message: string, details?: any } }`

## Authentication Endpoints

### POST /auth/register
Register a new student account.

| Field | Type | Required | Description |
|---|---|---|---|
| name | string | Yes | Full name |
| email | string | Yes | Unique, lowercase |
| password | string | Yes | Minimum 6 characters |
| classId | ObjectId | Yes | References Classes |
| parentEmail | string | Optional | Parent's email for notifications |

**Success Response**:
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "ObjectId",
      "name": "string",
      "email": "string",
      "role": "student",
      "classId": "ObjectId"
    },
    "token": "JWT string"
  }
}
```

**Error Response**:
```json
{
  "success": false,
  "error": {
    "code": "EMAIL_EXISTS" | "VALIDATION" | "SERVER",
    "message": "string",
    "details": {}
  }
}
```

---

### POST /auth/login
Student login.

| Field | Type | Required | Description |
|---|---|---|---|
| email | string | Yes | |
| password | string | Yes | |

**Success Response**: Same as register success.

**Error Response**: Same as register error.

---

### POST /auth/logout
Invalidate current JWT token.

**Success Response**:
```json
{ "success": true, "data": null }
```

---

### POST /auth/forgot-password
Trigger password reset email.

| Field | Type | Required | Description |
|---|---|---|---|
| email | string | Yes | |

**Success Response**:
```json
{ "success": true, "data": { "message": "Password reset instructions sent to email" } }
```

---

### POST /auth/reset-password
Reset password with token.

| Field | Type | Required | Description |
|---|---|---|---|
| token | string | Yes | Reset token from forgot email |
| newPassword | string | Yes | New password (min 6 chars) |

**Success Response**: `{ success: true }`

---

### GET /auth/me
Get current user profile (requires auth).

**Success Response**:
```json
{
  "success": true,
  "data": { user: { _id, name, email, role, classId, ... } }
}
```

---

## Exam Endpoints

### GET /exams
List exams for authenticated user.

| Query Param | Type | Required | Description |
|---|---|---|---|
| page | number | Optional | Page number (default: 1) |
| limit | number | Optional | Items per page (default: 20) |
| status | enum | Optional | Filter by status |
| kind | enum | Optional | Filter by MCQ/written |
| subjectId | ObjectId | Optional | Filter by subject |

**Success Response**:
```json
{
  "success": true,
  "data": {
    "exams": [ExamSummary],
    "total": number,
    "page": number,
    "totalPages": number
  }
}
```

**ExamSummary**:
```json
{
  "_id": "ObjectId",
  "title": "string",
  "kind": "MCQ|written",
  "subject": "string",
  "className": "string",
  "status": "pending|in-progress|completed|expired",
  "score": "number|null",
  "percentage": "number|null",
  "startTime": "ISO date",
  "durationMinutes": number
}
```

---

### POST /exams
Create a new exam.

**Requires**: Authentication, role: student or admin

| Field | Type | Required | Description |
|---|---|---|---|
| classId | ObjectId | Yes | |
| subjectId | ObjectId | Yes | |
| chapterId | ObjectId | Yes | |
| topicId | ObjectId | Optional | |
| kind | enum['MCQ','written'] | Yes |
| title | string | Yes | Exam title |
| questions | [ObjectId] | Yes | References Question IDs |
| durationMinutes | number | Yes | |
| totalMarks | number | Yes | |

**Success Response**: Created exam object.

---

### GET /exams/:examId
Get exam details with questions and student progress.

**Success Response**: Full exam object with ExamQuestions.

---

### PUT /exams/:examId
Update exam status (in-progress → completed, etc.).

| Field | Type | Required | Description |
|---|---|---|---|
| status | enum | Yes | New status |

---

### GET /exams/:examId/attempts
Get exam attempt history for a student.

---

## MCQ Exam Endpoints

### POST /exams/:examId/mcq/start
Start an MCQ exam session.

**Success Response**:
```json
{
  "success": true,
  "data": {
    "examId": "ObjectId",
    "questions": [QWithOptions], // Shuffled/ordered questions
    "timer": number, // minutes remaining
    "examStartTime": "ISO date"
  }
}
```

**QWithOptions**:
```json
{
  "_id": "ObjectId",
  "questionText": "string",
  "options": [{ text: string, isCorrect: boolean }],
  "marks": number
}
```

---

### PUT /exams/:examId/mcq/submit
Submit MCQ answers.

| Field | Type | Required | Description |
|---|---|---|---|
| answers | { [questionId: string]: number } | Yes | Maps questionId → selected option index |
| flags | [string] | Optional | Question IDs flagged for review |

**Success Response**:
```json
{
  "success": true,
  "data": {
    "score": number, // marks obtained
    "percentage": number, // (score/totalMarks)*100
    "correctCount": number,
    "wrongCount": number,
    "unansweredCount": number,
    "detailedResults": [
      {
        "questionId": "ObjectId",
        "selectedOption": number,
        "isCorrect": boolean,
        "marksAwarded": number
      }
    ],
    "feedback": "string"
  }
}
```

---

## Written Exam Endpoints

### POST /exams/:examId/written/submit
Submit written exam answer image.

| Field | Type | Required | Description |
|---|---|---|---|
| imageUrl | string | Yes | Base64 or URL to uploaded image |
| imagePath | string | Yes | Storage path reference |
| answersText | string | Optional | Typed text version |

**Success Response**:
```json
{
  "success": true,
  "data": {
    "answerId": "ObjectId",
    "status": "pending_evaluation",
    "aiEvaluationId": "ObjectId" (pending)
  }
}
```

---

### GET /exams/:examId/written/result
Get written exam result (AI evaluation + human review if any).

**Success Response**:
```json
{
  "success": true,
  "data": {
    "exam": { ExamSummary },
    "answers": [AnswerDetails],
    "aiGrading": {
      "score": number,
      "feedback": "string",
      "confidence": number
    },
    "humanReview": {
      "score": number|null,
      "feedback": "string|null",
      "reviewedBy": "string|null",
      "reviewedAt": "ISO date|null"
    },
    "complaintStatus": "open|resolved|rejected|null"
  }
}
```

---

### POST /exams/:examId/written/complaint
Submit a complaint about written exam grading.

| Field | Type | Required | Description |
|---|---|---|---|
| kind | enum['score','feedback','access'] | Yes |
| title | string | Yes |
| text | string | Yes | Detailed complaint |

**Success Response**:
```json
{
  "success": true,
  "data": { complaintId: "ObjectId" }
}
```

---

## Question Bank Endpoints

### GET /questions
List questions with filtering.

| Query Param | Type | Required | Description |
|---|---|---|---|
| subjectId | ObjectId | Optional | |
| chapterId | ObjectId | Optional | |
| kind | enum | Optional | MCQ|written |
| difficulty | enum | Optional | easy|medium|hard |
| page | number | Optional |
| limit | number | Optional |

**Success Response**: Paginated list of questions with options (for MCQ).

---

### POST /questions
Create a new question (admin only).

| Field | Type | Required | Description |
|---|---|---|---|
| subjectId | ObjectId | Yes | |
| chapterId | ObjectId | Yes | |
| kind | enum['MCQ','written'] | Yes |
| questionText | string | Yes | |
| bnQuestionText | string | Optional | |
| options | [{ text: string, isCorrect: boolean }] | Required for MCQ |
| marks | number | Yes |
| rubric | string | Optional | For written |
| topicId | ObjectId | Optional |

---

### PUT /questions/:questionId
Update a question (admin only).

---

### DELETE /questions/:questionId
Soft delete: set isActive = false.

---

## Subscription & Payment Endpoints

### GET /subscription
Get current student subscription.

**Success Response**:
```json
{
  "success": true,
  "data": {
    "plan": "free|basic|premium",
    "status": "active|expired|cancelled",
    "creditsRemaining": number,
    "monthlyMCQLimit": number,
    "writtenEvaluationsThisMonth": number,
    "startDate": "ISO date",
    "endDate": "ISO date"
  }
}
```

---

### POST /subscription/upgrade
Upgrade/downgrade subscription plan.

| Field | Type | Required | Description |
|---|---|---|---|
| plan | enum['free','basic','premium'] | Yes |

**Success Response**: Updated subscription object.

---

### POST /payments/initialize
Initialize a payment transaction.

| Field | Type | Required | Description |
|---|---|---|---|
| planId | ObjectId | Yes | References Plan |
| paymentMethod | enum['bkash','nagad','card'] | Yes |

**Success Response**:
```json
{
  "success": true,
  "data": {
    "paymentId": "ObjectId",
    "transactionId": "string",
    "amount": number,
    "bkashUrl": "string|url", // BKASH payment link
    "nagadUrl": "string|url",
    "status": "pending"
  }
}
```

---

### POST /payments/callback
Webhook handler from payment gateway.

| Field | Type | Required | Description |
|---|---|---|---|
| merchantTxnId | string | Yes | Gateway transaction ID |
| status | enum['succeeded','failed'] | Yes |
| paymentMethod | enum | Yes |

**Success Response**: `{ success: true }`

---

### GET /payments/history
Payment history for authenticated user.

---

## Notification Endpoints

### GET /notifications
List user's notifications.

---

### PUT /notifications/:notificationId/read
Mark notification as read.

---

### POST /notifications/broadcast
Admin: send notification to all users or role-specific.

| Field | Type | Required | Description |
|---|---|---|---|
| type | enum | Yes |
| title | string | Yes |
| message | string | Yes |
| targetRole | enum['all','student','admin'] | Optional | Default: 'student' |

---

## Error Response Format (all endpoints)

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION|AUTH|NOT_FOUND|RATE_LIMIT|SERVER",
    "message": "Human-readable error message",
    "details": { /* field-specific errors */ },
    "requestId": "unique-id-for-tracing"
  }
}
```

## Validation Rules (common)

| Rule | Description |
|---|---|
| JWT required | All protected endpoints require `Authorization: Bearer <token>` |
| Rate limiting | 100 requests/minute per IP, 1000 per day per user |
| Email format | Must be valid email address |
| Password minimum | 6 characters |
| ObjectId validation | MongoDB IDs must be valid 24-char hex strings |
| Enum values | Must be one of the listed enum values |
| Unique fields | email (Users), merchantTxnId (Payments) |

## Success Response Format

All successful responses follow: `{ success: true, data: T }`

Where `T` varies by endpoint. Empty results return `data: null` or `data: []`.

## Authentication Requirements

- **JWT Bearer token** in `Authorization` header for all endpoints except:
  - POST /auth/register
  - POST /auth/login
  - POST /auth/forgot-password
  - POST /auth/reset-password
  - GET /auth/me (requires valid token)

- **Token format**: JWT signed with HS256 using `process.env.JWT_SECRET`
- **Token payload**: `{ _id: userId, role, iat, exp }`
- **Session timeout**: 24 hours, refreshable via POST /auth/refresh (to be implemented)

## Authorization Requirements

- **Students**: Own data only. Can CRUD own exams, answers, subscriptions, payments.
- **Parents**: Linked children's data only. Can view but not modify.
- **Admins**: Full CRUD across all resources. All actions logged.
- **Cross-role boundaries**:
  - Student cannot access admin endpoints
  - Parent cannot access other parents' children data
  - Admin cannot modify another admin's actions without audit

## Request Validation

- All request bodies validated against JSON schemas
- Query parameters validated for type and range
- ObjectId parameters validated as valid MongoDB IDs
- Enum values validated against allowed list
- File uploads: size limit (10MB per image), type (image/jpeg, image/png)
- Rate limiting headers included in all responses: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

## Response Headers

- `X-Request-Id`: Unique ID for tracing
- `X-RateLimit-Limit`: Rate limit per window
- `X-RateLimit-Remaining`: Remaining requests
- `X-RateLimit-Reset`: Timestamp when limit resets
- `Cors-Headers`: As configured per environment