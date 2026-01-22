# Testing Patterns

**Analysis Date:** 2026-01-22

## Test Framework

**Status:** Not currently implemented

No test framework is currently configured or in use in this codebase. No test files (`.test.ts`, `.test.tsx`, `.spec.ts`, `.spec.tsx`) exist in the `src/` directory.

**Recommended Setup:**
- For Next.js projects with React components: Jest + React Testing Library
- For validation/API testing: Vitest (faster, Vite-native)
- Alternative: Playwright for E2E testing

## Why Testing is Missing

**Indicators that testing should be added:**
1. No test dependencies in `package.json` (no jest, vitest, @testing-library packages)
2. No test configuration files (jest.config.js, vitest.config.ts)
3. Component-heavy codebase without coverage: `form-builder.tsx` (255 lines), `dynamic-form.tsx` (335 lines), `sidebar.tsx` (723 lines)
4. Complex business logic in client components (state management, form handling, data manipulation)
5. API routes without integration tests: `src/app/api/` endpoints
6. User interaction flows (login, form creation, submission) without E2E tests

## Current Code Structure Supporting Future Testing

### Components and Units to Test

**Client Components (High Priority):**
- `src/components/form-builder/form-builder.tsx` - Complex state management (fields, title, description, validation)
- `src/components/form-renderer/dynamic-form.tsx` - Form rendering and submission logic
- `src/components/layout/app-sidebar.tsx` - Navigation and sidebar state
- `src/app/(auth)/login/page.tsx` - Authentication flow, form validation, error handling

**Server Components:**
- `src/app/(dashboard)/dashboard/page.tsx` - Data fetching, layout composition
- Other layout components: `src/app/layout.tsx`, `src/app/(dashboard)/layout.tsx`

**Utility Functions:**
- `src/lib/utils.ts` - `cn()` function (className utility)
- `src/lib/auth.ts` - Session and token management
- `src/lib/api-client.ts` - API request wrapper, authentication methods

**API Routes:**
- `src/app/api/auth/login/route.ts` - Authentication endpoint
- `src/app/api/forms/route.ts` - Form CRUD operations
- `src/app/api/submissions/route.ts` - Submission handling

### Testable Patterns Already in Code

**Unit Testing Candidates:**
```typescript
// From src/lib/utils.ts - Pure function, easily testable
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// From src/lib/auth.ts - Async utility function
export async function getSession(): Promise<{ user: User; token: string } | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_COOKIE_NAME)?.value
  if (!token) {
    return null
  }
  try {
    const { user } = await getMe(token)
    if (!user) {
      return null
    }
    return { user, token }
  } catch {
    return null
  }
}
```

**Component Testing Candidates (with mock data):**
```typescript
// From src/components/form-builder/form-builder.tsx
interface FormBuilderProps {
  form?: Form
  mode: 'create' | 'edit'
}

// Could be tested with:
// - Various form states (empty, populated)
// - Field addition/removal/reordering
// - Save/cancel actions
// - Validation feedback
```

**Integration Test Candidates:**
```typescript
// From src/app/(auth)/login/page.tsx
// Could test:
// - Form submission flow
// - Error handling for invalid credentials
// - Navigation after successful login
// - Loading states during submission
```

**API Route Testing Candidates:**
```typescript
// From src/app/api/auth/login/route.ts
// POST /api/auth/login
// Test cases:
// - Valid credentials → token set, user returned
// - Missing email/password → 400 error
// - Invalid credentials → 401 error
// - Malformed JSON → error handling
```

## Recommended Testing Strategy

### Phase 1: Unit Tests (Foundation)
**Start with pure functions and utilities:**
- `src/lib/utils.ts` - `cn()` function
- `src/lib/field-templates.ts` - Template data and validation
- Simple helper functions

**Tools:** Jest (fast, built-in mocking)

```bash
npm install --save-dev jest @types/jest ts-jest jest-environment-jsdom
```

### Phase 2: Component Tests (Logic Verification)
**Test components in isolation with mocks:**
- `FormBuilder` - State management, field operations
- `DynamicForm` - Field rendering, form submission
- `PageHeader` - Prop rendering
- `Button`, `Input`, other UI components - Accessibility and rendering

**Tools:** Jest + React Testing Library

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom
```

### Phase 3: Integration Tests (Workflows)
**Test component interactions and data flow:**
- Login workflow: form submission → API call → state update → navigation
- Form creation: builder state → API save → validation feedback
- Form submission: renderer → data collection → API submission → confirmation

**Tools:** Vitest or Jest with enhanced mocking

### Phase 4: E2E Tests (User Scenarios)
**Full browser automation:**
- Complete user journeys (login → create form → preview → submit)
- Cross-browser compatibility
- Form validation and error flows

**Tools:** Playwright or Cypress

## Current Error Handling (Testing Implications)

**What's being tested implicitly:**
- API error responses caught and displayed via toast
- Try-catch blocks handling unexpected errors
- State management preventing invalid states

**Example test cases from existing code:**
```typescript
// From src/app/(auth)/login/page.tsx error handling
try {
  const response = await fetch('/api/auth/login', { ... })
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.error || 'Login failed')
  }
  // Should test:
  // - Non-ok response codes trigger error state
  // - Error message displayed to user
  // - isLoading state reset on error
} catch (err) {
  setError(err instanceof Error ? err.message : 'Login failed')
  // Should test:
  // - Network errors handled gracefully
  // - Fallback error message on unknown errors
}
```

## Data and Mocking Patterns to Use

**Mock data from types (src/types/forms.ts):**
```typescript
// User mock
const mockUser: User = {
  id: 1,
  email: 'test@example.com',
  role: 'admin',
}

// Form mock
const mockForm: Form = {
  id: 1,
  title: 'Test Form',
  slug: 'test-form',
  description: 'A test form',
  fields: [
    {
      id: '1',
      type: 'text',
      name: 'firstName',
      label: 'First Name',
      required: true,
      locked: true,
    },
  ],
  isActive: true,
  isPublic: true,
  createdAt: '2026-01-22T00:00:00Z',
  updatedAt: '2026-01-22T00:00:00Z',
}

// FormSubmission mock
const mockSubmission: FormSubmission = {
  id: 1,
  form: 1,
  submissionData: { firstName: 'John', email: 'john@example.com' },
  status: 'pending',
  submittedAt: '2026-01-22T00:00:00Z',
  createdAt: '2026-01-22T00:00:00Z',
  updatedAt: '2026-01-22T00:00:00Z',
}

// Paginated response mock
const mockPaginatedForms: PaginatedResponse<Form> = {
  docs: [mockForm],
  totalDocs: 1,
  limit: 10,
  totalPages: 1,
  page: 1,
  pagingCounter: 1,
  hasPrevPage: false,
  hasNextPage: false,
  prevPage: null,
  nextPage: null,
}
```

**Fetch mocking pattern:**
```typescript
// For testing components/pages that call APIs
global.fetch = jest.fn()

// Successful response
;(global.fetch as jest.Mock).mockResolvedValueOnce({
  ok: true,
  json: async () => mockData,
})

// Error response
;(global.fetch as jest.Mock).mockResolvedValueOnce({
  ok: false,
  status: 401,
  json: async () => ({ error: 'Unauthorized' }),
})
```

## Areas Without Obvious Testing Infrastructure

1. **No test database** - API routes test against production Payload CMS instance (not isolated)
2. **No fixtures/factories** - Would need to create for consistent test data
3. **No test utilities** - No setup files, helpers, or custom renders
4. **No CI/CD integration** - No test running in GitHub Actions or similar

## Test File Organization (Recommended)

**Location Strategy:** Co-located with source
```
src/
├── components/
│   ├── form-builder/
│   │   ├── form-builder.tsx
│   │   ├── form-builder.test.tsx          # Component test
│   │   ├── field-card.tsx
│   │   └── field-card.test.tsx
│   └── ui/
│       ├── button.tsx
│       └── button.test.tsx
├── lib/
│   ├── utils.ts
│   ├── utils.test.ts                      # Utility test
│   ├── auth.ts
│   └── auth.test.ts
├── app/
│   └── api/
│       ├── auth/
│       │   ├── login/
│       │   │   ├── route.ts
│       │   │   └── route.test.ts          # API route test
│       └── forms/
│           ├── route.ts
│           └── route.test.ts
```

## Coverage Targets (When Tests Implemented)

**Critical paths that should have 80%+ coverage:**
- `src/lib/auth.ts` - Token/session management
- `src/lib/api-client.ts` - All API call wrappers
- `src/components/form-builder/` - State management
- `src/components/form-renderer/` - Form rendering logic
- `src/app/api/` - All API routes

**Optional (lower priority):**
- UI component rendering (className, props)
- Layout components
- Page structure

---

*Testing analysis: 2026-01-22*
