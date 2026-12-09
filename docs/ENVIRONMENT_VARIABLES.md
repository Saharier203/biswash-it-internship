# ENVIRONMENT_VARIABLES.md - Prostuti Platform

## Required for Local Development

| Variable | Purpose | Used By | Required |
|---|---|---|---|
| `NODE_ENV` | Application environment | All | Yes |
| `PORT` | Server port | Express | No (default: 8080) |
| `MONGODB_URI` | MongoDB connection string | Database | Yes |
| `JWT_SECRET` | JWT token signing | Auth middleware | Yes |
| `JWT_EXPIRES_IN` | Token expiration | Auth | No (default: '24h') |
| `FIGMA_PUBLIC_URL` | Figma Make public URL | Vite config | No |
| `FIGMA_DEV_SERVER_HOST` | Dev server host | Vite config | No (default: '0.0.0.0') |

---

## Required for Production

| Variable | Purpose | Used By | How to Obtain |
|---|---|---|---|
| `ANTHROPIC_API_KEY` | Claude API access | AI grading service | Anthropic dashboard |
| `ANTHROPIC_MODEL` | Model name (e.g. claude-3-5-sonnet) | AI service | Recommended: claude-3-5-sonnet-20240620 |
| `MONGODB_URI` | Production MongoDB connection | Database | MongoDB Atlas |
| `JWT_SECRET` | Production JWT signing | Auth | Separate from dev secret |
| `JWT_EXPIRES_IN` | Production token expiry | Auth | Usually same as dev |
| `CORS_ORIGIN` | Allowed CORS origins | Express middleware | Frontend deployment URL |
| `NEXT_PUBLIC_BASE_URL` | API base URL for frontend | Frontend fetch calls | Production domain |
| `CLIENT_URL` | Frontend app URL | Redirects, links | React app domain |

---

## Payment Provider Variables

| Variable | Purpose | Used By | Required |
|---|---|---|---|
| `BKASH_APP_KEY` | BKASH partner app key | Payment gateway | BKASH merchant portal |
| `BKASH_APP_SECRET` | BKASH app secret | Payment gateway | BKASH merchant portal |
| `BKASH_BASE_URL` | BKASH API base URL | Payment gateway | Sandbox vs production |
| `NAGAD_MERCHANT_ID` | NAGAD merchant ID | Payment gateway | NAGAD partner dashboard |
| `NAGAD_API_KEY` | NAGAD API key | Payment gateway | NAGAD partner dashboard |
| `NAGAD_BASE_URL` | NAGAD API base URL | Payment gateway | Sandbox vs production |
| `PAYMENT_SUCCESS_URL` | Redirect after success | Payment flow | Frontend route |
| `PAYMENT_FAILURE_URL` | Redirect after failure | Payment flow | Frontend route |
| `PAYMENT_IPN_ENDPOINT` | Instant payment notification | Payment gateway | Public URL for webhook |

---

## Optional / Feature Flags

| Variable | Purpose | Used By | Default |
|---|---|---|---|
| `ENABLE_AI_EVALUATION` | Enable/disable AI grading | App logic | 'true' |
| `ENABLE_PAYMENTS` | Enable/disable payment gateway | App logic | 'false' (dev), 'true' (prod) |
| `ENABLE_ADMIN_API` | Enable admin endpoints | App logic | 'true' |
| `LOG_LEVEL` | Logging verbosity | Logger | 'info' |
| `SENTRY_DSN` | Error tracking (Sentry) | Error monitoring | '' |
| `MAILER_API_KEY` | Email service (SendGrid etc.) | Notifications | '' |
| `SMS_API_KEY` | SMS service (e.g. Clickatell) | Notifications | '' |
| `GOOGLE_ANALYTICS_ID` | GA4 tracking ID | Frontend analytics | From site config |

---

## Which Application Uses Which Variables

### Backend (server/)
- `NODE_ENV`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`
- `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL` (if AI enabled)
- `BKASH_APP_KEY`, `BKASH_APP_SECRET`, etc. (if payments enabled)
- `CORS_ORIGIN`, `LOG_LEVEL`, `SENTRY_DSN`

### Frontend (client/)
- `NEXT_PUBLIC_BASE_URL` (or `VITE_API_BASE_URL`)
- `FIGMA_PUBLIC_URL`, `FIGMA_DEV_SERVER_HOST` (dev only)
- `GOOGLE_ANALYTICS_ID` (if analytics enabled)
- `VITE_API_TIMEOUT` (custom, if needed)

### Both
- `NODE_ENV` determines which config set is loaded
- `.env` files never committed to Git (added to .gitignore)

---

## Configuration Loading Strategy

### .env.example (committed to repo)
```
NODE_ENV=development
PORT=8080
MONGODB_URI=mongodb://localhost:27017/prostuti
JWT_SECRET=change-this-in-production
JWT_EXPIRES_IN=24h
CORS_ORIGIN=http://localhost:3000
```

### .env (gitignored, user creates)
```
NODE_ENV=production
PORT=443
MONGODB_URI=mongodb+srv://user:password@cluster0.mongodb.net/prostuti
JWT_SECRET=__PRODUCTION_SECRET_12345__
ANTHROPIC_API_KEY=apk-__ANTHROPIC_KEY__
BKASH_APP_KEY=__BKASH_KEY__
NAGAD_MERCHANT_ID=__MERCHANT_ID__
```

### Config Module (planned)
- `config/default.js` – Default values
- `config/development.js` – Overrides for dev
- `config/production.js` – Overrides for prod
- `config/index.js` – Merge and export

---

## Secrets Never to Be Committed

**Never commit these to Git**:
- `MONGODB_URI` with real credentials
- `JWT_SECRET` (must be random, per-environment)
- `ANTHROPIC_API_KEY`
- `BKASH_APP_SECRET`
- `NAGAD_API_KEY`
- `MAILER_API_KEY`
- `SMS_API_KEY`
- Any password, token, or secret values

**Add to .gitignore** (at project root):
```
.env
.env.local
.env.production
.env.example
*.key
*.pem
*.env.*
```

**.env.example Strategy**:

The `.env.example` file is committed to the repository **with placeholder values only**. It documents the required environment variable names and their expected types/formats, but no real secrets or credentials. This allows new developers to see what variables are needed without ever exposing actual keys.

Example `.env.example` content:
```
NODE_ENV=development
PORT=8080
MONGODB_URI=mongodb://localhost:27017/prostuti
JWT_SECRET=change-this-in-production
JWT_EXPIRES_IN=24h
CORS_ORIGIN=http://localhost:3000
ANTHROPIC_API_KEY=your-anthropic-key-here
BKASH_APP_KEY=your-bkash-key
BKASH_APP_SECRET=your-bkash-secret
NAGAD_MERCHANT_ID=your-merchant-id
NAGAD_API_KEY=your-nagad-key
```

The actual `.env` file is created by the developer/DevOps and is always added to `.gitignore`. The CI/CD pipeline injects real values as secret environment variables rather than reading from `.env`.

---

## .gitignore (Project Root)

```
.env
.env.local
.env.production
.env.example
*.key
*.pem
*.env.*
```

**Rationale**:
- `.env` – Default env file (never commit)
- `.env.local` – Local overrides (never commit, overrides `.env`)
- `.env.production` – Production config (never commit)
- `.env.example` – Documenting required vars with placeholders; kept for team awareness but contains no real secrets
- `*.env.*` – Catch-all for any other env file variants

---

## Where to Obtain Variables

| Variable | Source |
|---|---|
| `MONGODB_URI` | MongoDB Atlas (cluster → Connect → Drivers) |
| `JWT_SECRET` | Generate with: `openssl rand -hex 32` |
| `ANTHROPIC_API_KEY` | Anthropic dashboard → API keys |
| `ANTHROPIC_MODEL` | Anthropic model catalog |
| `BKASH_APP_KEY` + `BKASH_APP_SECRET` | BKASH merchant portal → API settings |
| `NAGAD_MERCHANT_ID` + `NAGAD_API_KEY` | NAGAD partner dashboard |
| `CORS_ORIGIN` | Frontend deployment URL (e.g., https://prostuti.vercel.app) |
| `NEXT_PUBLIC_BASE_URL` | Same as CORS_ORIGIN or API gateway URL |
| `PAYMENT_SUCCESS_URL` + `PAYMENT_FAILURE_URL` | Frontend routes (e.g., /subscription/success) |
| `SENTRY_DSN` | Sentry project → Set up error monitoring |
| `MAILER_API_KEY` | SendGrid / Mailgun dashboard |
| `SMS_API_KEY` | SMS provider account setup |

---

## Current Status (Post-Audit)

- ❌ **No .env file exists** in the project root (frontend-only project)
- ❌ **No backend config** implemented yet
- ❌ **No environment variable validation** code
- ⏳ **Will create .env.example** during backend setup (Phase 1)
- ⏳ **Will create config module** during Phase 1
- ⏳ **User must provide**: MongoDB URI, Anthropic API key, payment provider keys before implementation
```

---

## Backup and Recovery

### Git-Based Preservation

- **Every documentation file created during the audit is tracked by Git**
- **`git status`** shows changed/untracked docs; **`git diff`** reveals what was modified
- **`git log --oneline -5`** shows the last 5 commits with their messages
- **`git restore <file>`** recovers a document if accidentally deleted or modified
- **`git checkout <commit> -- <file>`** recovers a document from a previous commit

### Recommended Practices

1. **Commit documentation after each implementation chunk**
   - Update `IMPLEMENTATION_ROADMAP.md`
   - Update `SESSION_HANDOFF.md`
   - Commit all doc changes in a single Git commit
   - Commit message format: `docs: add X documentation + update Y after chunk N`

2. **Push to remote frequently**
   - Recommended: GitHub, GitLab, or Bitbucket
   - Protect `main`/`master` branch from direct pushes
   - Use pull/merge requests for documentation changes

3. **Local backup**
   - Keep a zipped copy of the `/docs/` directory and `AGENTS.md`
   - Store in cloud storage (Google Drive, Dropbox) or external drive
   - Update backup after each significant documentation session

4. **Recovery from accidental changes**
   - **Scenario**: Documentation file accidentally deleted or corrupted
   - **Recovery**: `git restore docs/PROJECT_OVERVIEW.md`
   - **If committed but wrong content**: `git reset --soft HEAD~1` to undo, then re-edit
   - **If not committed**: Check `git reflog` to find the last good state, then `git checkout <ref> -- docs/...`

5. **External backup still recommended**
   - Git provides version history, but not off-site protection
   - Cloud storage (GitHub, GitLab, etc.) protects against local hardware failure
   - Consider enabling GitHub Pages or GitLab Pages for docs hosting with full version history
   - Off-site backup ensures survival even if the Git repository is compromised

### Documentation File Integrity

- **Checksums**: Consider computing SHA256 hashes of each documentation file and storing them alongside the repo
- **CI/CD validation**: Add a CI step that checks all `.md` files are well-formed (can be parsed as Markdown)
- **Link checking**: Periodically run a script to verify all internal links (`[text](./file.md)`) resolve correctly

### Disaster Recovery Checklist

- [ ] Git repository exists and is accessible
- [ ] All 13 documentation files are committed and pushed to remote
- [ ] Remote repository has enabled backup/retention policies
- [ ] Local copy of `/docs/` and `AGENTS.md` exists outside the repo folder
- [ ] Team members know `git restore <file>` for recovery
- [ ] Test: accidentally delete a doc file, then recover with `git restore`