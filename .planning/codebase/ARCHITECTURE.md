# Architecture

**Analysis Date:** 2026-01-22

## Pattern Overview

**Overall:** Next.js App Router with Server-Client Hybrid Pattern

**Key Characteristics:**
- Server-side authentication and session management using cookies
- API proxy layer (`src/app/proxy.ts`) for request interception and auth
- Separated client and server components with clear boundaries
- External API integration (Payload CMS backend)
- Form-driven application with dynamic field system
- Role-based access control enforced at layout level

## Layers

**Presentation Layer (Client Components):**
- Purpose: UI rendering and user interactions
- Location: `src/components/`, `src/app/(auth)/`, `src/app/(dashboard)/`
- Contains: React components, forms, modals, layouts marked with `'use client'`
- Depends on: `src/lib/api-client.ts` (fetch utilities), `src/types/forms.ts`
- Used by: Next.js routing system and page components

**Server Layer (Server Components & Page Routes):**
- Purpose: Data fetching, authentication checks, session management
- Location: `src/app/(dashboard)/`, `src/app/(auth)/`, server-rendered page.tsx files
- Contains: Async server components, page layouts with auth guards
- Depends on: `src/lib/auth.ts` (session management), `src/lib/api-client.ts`
- Used by: Next.js framework for server-side rendering

**API Layer (Route Handlers):**
- Purpose: Next.js backend endpoints that proxy to external API
- Location: `src/app/api/auth/`, `src/app/api/forms/`, `src/app/api/submissions/`
- Contains: POST/GET/PATCH/DELETE route handlers
- Depends on: `src/lib/api-client.ts` (API client), `src/lib/auth.ts` (token retrieval)
- Used by: Client-side fetch calls, server components

**Utilities & Support:**
- Purpose: Shared logic, type definitions, configuration
- Location: `src/lib/`, `src/types/`, `src/hooks/`
- Contains: API client wrapper, auth utilities, field templates, TypeScript types, custom hooks
- Depends on: External packages (zod, react-hook-form, date-fns)
- Used by: All other layers

## Data Flow

**Authentication Flow:**

1. User submits email/password on `/login` page (`src/app/(auth)/login/page.tsx`)
2. LoginForm component calls `POST /api/auth/login` (client-side fetch)
3. Route handler `src/app/api/auth/login/route.ts` receives request
4. Handler calls `login()` from `src/lib/api-client.ts` (makes external API call)
5. External API returns `AuthResponse` with `user` and `token`
6. Route handler sets `payload-token` httpOnly cookie on response
7. Client redirects to `/dashboard`, router.refresh() clears cache
8. Dashboard layout calls `getSession()` from `src/lib/auth.ts`
9. `getSession()` reads cookie and validates with `getMe()` API call

**Form Management Flow:**

1. Forms list loaded by server component `src/app/(dashboard)/dashboard/forms/page.tsx`
2. Server calls `getForms(token)` from `src/lib/api-client.ts`
3. Component maps over forms array, renders form cards
4. User clicks "Edit Form" → navigates to `src/app/(dashboard)/dashboard/forms/[id]/edit/page.tsx`
5. Page loads Form data via `getForm(id, token)`
6. Page renders `FormBuilder` client component with form data
7. FormBuilder manages field array state, allows CRUD operations on fields
8. User clicks "Save Form" → FormBuilder calls `PATCH /api/forms/[id]`
9. Route handler `src/app/api/forms/[id]/route.ts` calls `updateForm()` from api-client
10. Success triggers toast notification and redirect to forms list

**Form Submission Flow:**

1. User navigates to public form preview `src/app/(dashboard)/dashboard/forms/[id]/preview/page.tsx`
2. Page fetches form by ID (server-side)
3. DynamicForm client component rendered with form fields
4. User fills fields, submits form
5. DynamicForm calls `POST /api/form-submissions` with submission data
6. Route handler in `src/app/api/submissions/route.ts` receives request
7. Handler calls `createSubmission()` from `src/lib/api-client.ts`
8. Toast shows success/error, form is cleared or redirected

**State Management:**
- Session state: Server-side via cookies (`payload-token`)
- Form state (builder): Local React state in `FormBuilder` component
- Form data (submission): Local React state in `DynamicForm` component
- Submission states: Tracked in database via external API (pending/reviewed/processed/spam/test)

## Key Abstractions

**FormField Type System:**
- Purpose: Represents a single form input field with configuration
- Examples: `src/types/forms.ts` (FormField interface), `src/lib/field-templates.ts` (preset templates)
- Pattern: Union type discriminator pattern (type: 'text' | 'email' | 'select' etc.)

**Form Template System:**
- Purpose: Pre-built field templates (Team Selection, Jersey Size, etc.)
- Examples: `src/lib/field-templates.ts` contains `fieldTemplates` array and `lockedFields`
- Pattern: Factory pattern - templates have `create()` function that returns FormField instances

**API Client Wrapper:**
- Purpose: Centralized API request handling with auth token injection
- Examples: `src/lib/api-client.ts` exports named functions (login, getForms, createSubmission, etc.)
- Pattern: Functional wrapper over native fetch() with automatic JWT Authorization header

**Dynamic Form Renderer:**
- Purpose: Renders form fields based on FormField[] array with react-hook-form + zod
- Examples: `src/components/form-renderer/dynamic-form.tsx` uses `generateZodSchema()` to build validation
- Pattern: Schema generation pattern - creates Zod schema dynamically from field definitions

## Entry Points

**Root Layout:**
- Location: `src/app/layout.tsx`
- Triggers: Application startup, renders on every page
- Responsibilities: Sets metadata, wraps with Toaster component, loads fonts

**Authentication Middleware:**
- Location: `src/app/proxy.ts` (configured as middleware via Next.js config)
- Triggers: Every request matching pattern
- Responsibilities: Checks for `payload-token` cookie, redirects unauthenticated requests to /login

**Dashboard Layout:**
- Location: `src/app/(dashboard)/layout.tsx`
- Triggers: Any route under `/dashboard`
- Responsibilities: Verifies session via `getSession()`, renders SidebarProvider with AppSidebar and Header

**Login Page:**
- Location: `src/app/(auth)/login/page.tsx`
- Triggers: Unauthenticated user navigation or redirect from /login
- Responsibilities: Renders login form, handles credentials submission to `/api/auth/login`

**Forms Management Pages:**
- Location: `src/app/(dashboard)/dashboard/forms/page.tsx` (list), `[id]/edit/page.tsx` (edit), `[id]/preview/page.tsx` (preview)
- Triggers: User navigation within dashboard
- Responsibilities: Fetch/display forms, render FormBuilder or DynamicForm components

## Error Handling

**Strategy:** Try-catch blocks with user-facing toast notifications

**Patterns:**
- Client-side errors: Caught in event handlers, displayed via `toast.error()` from `sonner`
- Server-side errors: Caught in route handlers, returned as JSON error responses with HTTP status codes
- API errors: Caught in `apiRequest()` wrapper, re-thrown with message extracted from response
- Failed auth: Unauthenticated requests redirect to `/login` via middleware
- Failed session: `getSession()` returns null on error, dashboard layout detects and redirects to login

## Cross-Cutting Concerns

**Logging:** Console.error() calls in catch blocks for server-side debugging

**Validation:**
- Client-side: Zod schema validation in `DynamicForm` component via react-hook-form
- Server-side: Route handlers validate required fields (email, password on login)
- API-side: External Payload CMS backend validates data

**Authentication:**
- Session-based via httpOnly `payload-token` cookie
- Token read server-side in `src/lib/auth.ts` via `cookies()`
- Token injected into API requests via JWT Authorization header in `src/lib/api-client.ts`
- Protected routes enforced in `src/app/(dashboard)/layout.tsx` redirect if no session

**Authorization:**
- Role checking not yet implemented (User type has optional role field)
- Currently only binary: authenticated vs unauthenticated

---

*Architecture analysis: 2026-01-22*
