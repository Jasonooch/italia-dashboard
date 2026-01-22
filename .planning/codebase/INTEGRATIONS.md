# External Integrations

**Analysis Date:** 2026-01-22

## APIs & External Services

**Payload CMS:**
- Service: Payload CMS (headless CMS backend)
- What it's used for: Manages forms, form submissions, and user authentication
- SDK/Client: Native REST API via fetch
- Base URL: `https://italia-lacrosse-payload.jasonorlando14.workers.dev`
- Environment variable: `NEXT_PUBLIC_PAYLOAD_API_URL`
- Auth: JWT Bearer token in Authorization header (format: `JWT {token}`)

**Authentication Flow:**
- API endpoint: `/api/users/login` (POST)
- Credentials: email + password
- Response: User object + JWT token + expiration timestamp
- Token storage: HttpOnly cookie named `payload-token`
- Token lifetime: 7 days (configurable via cookie maxAge)

## Data Storage

**Backend Database:**
- Managed by: Payload CMS (external service)
- Location: `italia-lacrosse-payload.jasonorlando14.workers.dev`
- Client: Next.js API routes proxy to remote Payload API
- Connection: HTTP REST with JWT authentication

**Data Models Exposed:**
- Forms: `/api/forms` (supports filtering, sorting, pagination)
- Form Submissions: `/api/form-submissions` (supports filtering by form ID)
- Users: `/api/users` (login, current user endpoint)

**File Storage:**
- Not detected - All data operations against remote Payload API

**Caching:**
- Cache policy: `no-store` on all API calls in `src/lib/api-client.ts`
- No client-side caching library detected

## Authentication & Identity

**Auth Provider:**
- Payload CMS (remote)
- Implementation: JWT token-based authentication
- Cookie name: `payload-token`
- Cookie flags: HttpOnly, Secure (in production), SameSite=Lax

**Session Management:**
- Token persisted in HttpOnly cookies
- Cookie automatically included in requests via Next.js middleware
- Middleware file: `src/app/proxy.ts`
- Public paths: `/login`, `/api/auth/login`
- Protected paths: Redirect to login if token missing

**Token Endpoints:**
- POST `/api/auth/login` (route: `src/app/api/auth/login/route.ts`) - Login via Payload CMS
- POST `/api/auth/logout` (route: `src/app/api/auth/logout/route.ts`) - Clear cookie
- GET `/api/auth/me` (route: `src/app/api/auth/me/route.ts`) - Get current user

## Monitoring & Observability

**Error Tracking:**
- Not detected

**Logs:**
- Console-based logging only
- Errors logged via `console.error()` in API routes
- No centralized logging service detected

**Performance Monitoring:**
- Not detected

## CI/CD & Deployment

**Hosting:**
- Not explicitly configured - Next.js supports Vercel, Docker, self-hosted

**CI Pipeline:**
- Not detected

**Environment Configuration:**
- Development: `next dev` (with hot reload)
- Production: `next build` → `next start`
- NODE_ENV used to set cookie secure flag (production only)

## Environment Configuration

**Required Environment Variables:**

| Variable | Type | Default | Purpose |
|----------|------|---------|---------|
| `NEXT_PUBLIC_PAYLOAD_API_URL` | Public | `https://italia-lacrosse-payload.jasonorlando14.workers.dev` | Remote Payload CMS API endpoint |
| `NODE_ENV` | Internal | `development` | Used to set secure cookie flag |

**Configuration Files:**
- `.env.local` - Local development environment
- `.env.local.example` - Template for required variables
- `tsconfig.json` - TypeScript compilation
- `next.config.ts` - Next.js configuration (currently empty)
- `eslint.config.mjs` - Linting rules
- `postcss.config.mjs` - CSS processing

**Secrets Location:**
- `.env.local` (local only, not committed)
- HttpOnly cookies via HTTP Set-Cookie headers

## Data Flow

**Login Flow:**
1. Frontend form submission to `POST /api/auth/login`
2. Route handler forwards to Payload CMS: `POST {API_URL}/api/users/login`
3. Payload returns: `{ user: User, token: JWT, exp: timestamp }`
4. Token set as HttpOnly cookie: `payload-token`
5. Redirect to dashboard

**Authenticated Requests:**
1. Middleware (`src/app/proxy.ts`) validates `payload-token` cookie exists
2. API route retrieves token via `getToken()` from `src/lib/auth.ts`
3. Token included in Payload CMS requests via Authorization header
4. All requests use `cache: 'no-store'` to prevent Next.js caching

**Forms Management:**
- GET `/api/forms` - Fetch all forms from Payload
- GET `/api/forms/{id}` - Fetch single form
- POST `/api/forms` - Create form in Payload
- PATCH `/api/forms/{id}` - Update form in Payload
- DELETE `/api/forms/{id}` - Delete form from Payload

**Form Submissions:**
- GET `/api/form-submissions?where[form][equals]={formId}` - Fetch submissions for form
- GET `/api/form-submissions/{id}` - Fetch single submission
- POST `/api/form-submissions` - Create submission in Payload
- PATCH `/api/form-submissions/{id}` - Update submission status

## Webhooks & Callbacks

**Incoming:**
- None detected

**Outgoing:**
- None detected

## API Client Implementation

**Location:** `src/lib/api-client.ts`

**Core Function:**
```typescript
async function apiRequest<T>(
  endpoint: string,
  options: { method?: 'GET' | 'POST' | 'PATCH' | 'DELETE', body?: unknown, token?: string }
): Promise<T>
```

**Features:**
- Generic type support for responses
- Automatic JSON serialization/deserialization
- JWT token injection in headers
- Error handling with fallback messages
- Cache disabled for all requests

**Exported Functions:**
- `login(email, password)` - Authenticate user
- `getMe(token)` - Get current user
- `getForms(token)` - List forms
- `getForm(id, token)` - Get single form
- `getFormBySlug(slug, token?)` - Get form by slug
- `createForm(data, token)` - Create form
- `updateForm(id, data, token)` - Update form
- `deleteForm(id, token)` - Delete form
- `getSubmissions(formId, token)` - List submissions
- `getSubmission(id, token)` - Get single submission
- `createSubmission(data, token?)` - Create submission
- `updateSubmissionStatus(id, status, token)` - Update submission status

---

*Integration audit: 2026-01-22*
