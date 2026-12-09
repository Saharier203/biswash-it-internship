# SECURITY_GUIDELINES.md - Prostuti Platform

## Authentication Rules

### JWT Token Management
- **Token format**: HS256 signed JWT with payload `{ _id: ObjectId, role, iat, exp }`
- **Token lifetime**: 24 hours maximum; configurable via `JWT_EXPIRES_IN`
- **Refresh mechanism**: Access token renewal without re-login (to be implemented)
- **Token storage**: HttpOnly cookie recommended; if using localStorage, must protect against XSS
- **Session timeout**: User logged out after 24 hours of inactivity
- **Concurrent sessions**: Limit to 3 active sessions per user; oldest auto-logout

### Password Requirements
- Minimum 6 characters
- Stored as bcrypt hash (rounds >= 12)
- No password display in logs or UI
- Password reset flow: email link with single-use token
- Account lockout: After 5 failed login attempts; lock until password reset or 30 minutes

### Role-Based Access Control (RBAC)

| Role | Permissions |
|---|---|
| **student** | - Own profile only<br>- Own exams and answers<br>- Own subscription & payments<br>- Create complaints<br>- View own results |
| **parent** | - Linked children's profiles<br>- Children's exam results<br>- Children's subscription status<br>- Cannot modify anything |
| **admin** | - Full CRUD across all resources<br>- User management (suspend/unsuspend)<br>- Exam management<br>- AI grading review<br>- Complaint resolution<br>- Report generation<br>- System configuration<br>- Cannot access other admin's session without audit |

### Access Enforcement
- **Every endpoint** must verify user role before operation
- **Route protection** on frontend AND backend (never trust frontend-only)
- **Database queries** must filter by userId/studentId where applicable
- **Admin actions** logged in audit collection with before/after state
- **No bypass** of auth checks for development convenience

## Role-Based Access Control Details

### Student Data Ownership
- Each student's data isolated by `userId` field in MongoDB
- Students cannot query other students' data (even by guessing IDs)
- Parent accounts linked to specific student(s) via `parentId` or `childProfiles`
- Parents cannot access other parents' children data
- Admins can query all data but must log action

### File Upload Security (Answer Images)
- **File type**: Only JPEG and PNG allowed
- **File size**: Maximum 10MB per image
- **Virus scanning**: Optional; recommend ClamAV or similar
- **Storage path**: Randomized filename; no original names stored
- **Access control**: Signed URLs with expiry (15-30 minutes); not publicly indexable
- **Metadata stored**: size, mimeType, sha256 hash (for deduplication/compliance)
- **No EXIF data**: Strip GPS/device info before storage (privacy)
- **Upload validation**: Server-side MIME type check; client-side type is NOT trusted

### API Security

#### Rate Limiting
- **Global limit**: 100 requests/minute per IP
- **Per-user limit**: 1000 requests/day per authenticated user
- **Endpoint-specific**: Stricter limits on auth, payment endpoints
- **Headers included**: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`
- **Ban trigger**: 1000+ failures in 1 minute → 24-hour IP ban

#### Input Validation
- **All request bodies** validated against JSON schemas before processing
- **ObjectId parameters** validated as valid 24-char hex strings
- **Enum values** validated against allowed list; unknown values rejected
- **SQL/NoSQL injection**: Mongoose parameterization; no string concatenation in queries
- **XSS prevention**: HTML escape all user-rendered content; DOMPurify if needed
- **File upload validation**: MIME type, size, virus scan; no path traversal

#### Error Handling
- **No stack traces** returned to client in production
- **Error codes** (not messages) leaked: `VALIDATION`, `AUTH`, `NOT_FOUND`, `RATE_LIMIT`, `SERVER`
- **Request ID** included in every response for tracing
- **Error details** only visible to admins via debug mode
- **Logging**: All errors logged with request ID, user ID, endpoint, timestamp
- **Sensitive data**: Never log passwords, tokens, PII in plain text

### Secret Management

#### Never Commit to Git
- `JWT_SECRET` – generate with `openssl rand -hex 32`
- `MONGODB_URI` – full connection string with credentials
- `ANTHROPIC_API_KEY` – from Anthropic dashboard
- `BKASH_APP_SECRET` – from BKASH merchant portal
- `NAGAD_API_KEY` – from NAGAD partner dashboard
- `MAILER_API_KEY` – from email service provider
- `SMS_API_KEY` – from SMS provider

#### Environment Files
- `.env` files added to `.gitignore`
- `.env.example` committed WITHOUT secret values
- Different `.env` files per environment (development, staging, production)
- CI/CD pipelines inject secrets as environment variables, not in code

### Payment Verification

#### BKASH/NAGAD Callback Security
- **Secret webhook verification**: HMAC signature from payment provider
- **Idempotency**: Same callback not processed twice; check `merchantTxnId` already in DB
- **Status validation**: Only process `succeeded` or `failed`; ignore other statuses
- **Replay attack protection**: Timestamp validation on callback; reject if >5 minutes old
- **Response**: Always return `200 OK` to provider; never return error during callback processing
- **Double-charge prevention**: Check `amount` matches subscription price before activating

#### Payment State Machine
```
pending → succeeded (activate subscription) | failed (show error, offer retry)
succeeded → active | cancelled (user action)
active → expired (end date reached) | cancelled (admin)
expired → reactivated (new payment) | permanently cancelled
```

### AI Grading Validation

#### Anthropic Claude Output Parsing
- **Expected format**: JSON with `score`, `feedback`, `confidence` fields
- **Score range**: 0-100 (or 0-maxMarks per exam configuration)
- **Confidence**: 0.0 to 1.0; low confidence triggers human review auto-magistral
- **Input validation**: Parse JSON; if malformed → mark as `evaluation_failed` → human review
- **Bounds checking**: Clamp score to valid range; reject absurd values
- **Feedback sanitization**: Remove any HTML/JS from AI feedback before display
- **Cost tracking**: Log every API call with tokens, cost in USD; monthly quota enforceable

#### AI Grading Workflow
1. Student submits written answer image
2. Backend calls Anthropic Claude with prompt + image (base64)
3. AI returns score + feedback in structured format
4. Result stored in `AI Gradings` collection with full audit trail
5. Student sees result; option to "Request re-evaluation"
6. Complaint filed → assigned to admin → human review
7. If human score differs significantly, final score = human (with AI as reference)
8. All versions kept for audit; never overwrite original AI result

### Data Retention and Privacy

#### Student Data Retention
- Exam answers kept for **2 years** after last access
- AI grading logs kept for **3 years** (regulatory compliance)
- Complaint records kept for **5 years** or until resolution + 1 year
- Subscription history kept for **life of account** + 1 year after cancellation
- User profiles: retain while account active; anonymize after 2 years of inactivity

#### Privacy by Default
- Student names and images not publicly exposed without consent
- Answer images stored privately; not indexed by search engines
- IP addresses logged minimally (for security, not profiling)
- Analytics data: aggregated and anonymized; no IP + user ID combined retained >30 days
- Parent-child links: parent must verify email relationship; opt-out available

#### Right to be Forgotten
- User can request account deletion via support
- On deletion: anonymize personal identifiers; keep exam records without names
- AI training data: never use student answers to train AI models without explicit consent
- Data export: users can request their data export (GDPR-style) in JSON format

## Security Checklist for Every Chunk

### Phase 1 (Foundation)
- [ ] JWT secret is random, not default
- [ ] Passwords bcrypt'd with rounds >= 12
- [ ] Rate limiting middleware configured
- [ ] CORS restricted to known origins
- [ ] No secrets in .env or code

### Phase 2 (Exam Infrastructure)
- [ ] Upload MIME type validated server-side
- [ ] File size limited to 10MB
- [ ] No SQL/NoSQL injection vectors
- [ ] ObjectId parameters validated
- [ ] Error messages don't leak DB details

### Phase 3 (AI Integration)
- [ ] AI response validated against schema before storage
- [ ] Confidence score used to trigger review when low
- [ ] No PII in AI prompt prompts
- [ ] Cost logged per grading call
- [ ] Fallback to "human review" when AI fails

### Phase 4 (Payments)
- [ ] Webhook signature verified (HMAC)
- [ ] Idempotency checked (merchantTxnId unique)
- [ ] Amount validation before subscription activation
- [ ] Success/failure URLs redirect correctly
- [ ] No payment details logged

### Phase 5 (Admin & Reports)
- [ ] Admin actions logged with before/after
- [ ] No admin bypass of user data isolation
- [ ] Report data anonymized where possible
- [ ] Audit trail non-modifiable
- [ ] Notification system cannot spam

### Phase 6 (Production Polish)
- [ ] Penetration testing basic checks
- [ ] Dependency vulnerability scan (npm audit)
- [ ] HTTPS everywhere (production)
- [ ] Security headers (Helmet.js)
- [ ] Content Security Policy (CSP) configured
- [ ] Regular security updates schedule