# Coding Conventions

**Analysis Date:** 2026-01-22

## Naming Patterns

**Files:**
- Component files: kebab-case (e.g., `form-builder.tsx`, `page-header.tsx`)
- API route files: `route.ts` following Next.js file-based routing
- Type definition files: kebab-case with .ts extension (e.g., `forms.ts`)
- Utility/library files: kebab-case (e.g., `api-client.ts`, `field-templates.ts`)

**Functions:**
- camelCase for all functions (e.g., `handleSubmit`, `getSession`, `createForm`)
- Async functions use camelCase (e.g., `apiRequest`, `getForms`)
- React hook names follow React convention: `use` prefix (e.g., `useIsMobile`, `useRouter`)
- Event handlers use `handle` prefix (e.g., `handleSave`, `handleAddField`, `handleEditField`)
- Getter/API functions use `get`/`fetch` prefix (e.g., `getSession`, `getForms`, `getMe`)
- Setter functions follow React convention (e.g., `setFields`, `setTitle`)

**Variables:**
- camelCase for all variables and constants (e.g., `isSaving`, `formsCount`, `TOKEN_COOKIE_NAME`)
- React state variables use descriptive names (e.g., `isLoading`, `isActive`, `showTemplates`)
- Boolean variables prefixed with `is`, `has`, or `should` (e.g., `isActive`, `isPublic`, `isSaving`)
- Constants use UPPER_SNAKE_CASE (e.g., `MOBILE_BREAKPOINT = 768`, `TOKEN_COOKIE_NAME`, `API_URL`)

**Types:**
- Interface names PascalCase without prefix (e.g., `FormField`, `PageHeaderProps`, `RequestOptions`)
- Type aliases PascalCase (e.g., `FieldType`, `AuthResponse`, `PaginatedResponse<T>`)
- Component prop interfaces end with `Props` (e.g., `FormBuilderProps`, `PageHeaderProps`, `AvatarProps`)

**React Components:**
- Component names PascalCase (e.g., `FormBuilder`, `PageHeader`, `LoginForm`)
- Exported components always PascalCase
- Internal/nested components also PascalCase (e.g., `function LoginForm()`)

## Code Style

**Formatting:**
- No explicit prettier config detected; using Next.js defaults
- 2-space indentation (inferred from codebase)
- Single quotes for strings in TypeScript (e.g., `import { useState } from 'react'`)
- Double quotes for JSX attributes (e.g., `<Button className="w-full">`)
- Semicolons used consistently throughout

**Linting:**
- ESLint with Next.js config: `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`
- Config location: `eslint.config.mjs` (flat config format, ESLint 9+)
- Global ignores: `.next/**`, `out/**`, `build/**`, `next-env.d.ts`
- Run lint: `npm run lint` (eslint command only, no formatter specified)

**TypeScript Strictness:**
- `strict: true` enabled in `tsconfig.json`
- `noEmit: true` for type-checking only
- Type imports used where available (e.g., `import type { Metadata }`)

## Import Organization

**Order:**
1. React and Next.js core imports (e.g., `import { useState }`, `import type { Metadata }`)
2. Next.js features (e.g., `import { useRouter }`, `import Link`)
3. Type imports marked with `type` keyword (e.g., `import type { User }`)
4. Third-party library imports (e.g., `import { Button as ButtonPrimitive }`, `import { cva }`)
5. Utility imports (e.g., `import { cn }`)
6. Component imports from project (e.g., `import { Card }`, `import { PageHeader }`)
7. Type/interface imports from project (e.g., `import { Form }`)
8. Icon imports (e.g., `import { Plus, Save, Eye }`)
9. Relative imports (e.g., `import { FormBuilder }`)

**Path Aliases:**
- `@/*` maps to `./src/*` (configured in `tsconfig.json`)
- Consistent use of `@/` prefix for all internal imports
- Examples: `@/lib/auth`, `@/components/ui/button`, `@/types/forms`, `@/hooks/use-mobile`

## Error Handling

**Patterns:**
- Try-catch blocks used in async functions
- Error messages logged with `console.error()` including context (e.g., `console.error('Login error:', error)`)
- Error objects checked with `instanceof Error` before accessing message property
- HTTP errors handled by checking `response.ok` and parsing JSON error responses
- User-facing errors shown via toast notifications using `sonner` library (e.g., `toast.error('Failed to save form')`)
- Validation errors returned as HTTP responses with appropriate status codes (400, 401, 500)

**Example pattern from `src/app/(auth)/login/page.tsx`:**
```typescript
try {
  // API call
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.error || 'Login failed')
  }
  // Success handling
} catch (err) {
  setError(err instanceof Error ? err.message : 'Login failed')
} finally {
  setIsLoading(false)
}
```

**API route pattern from `src/app/api/forms/route.ts`:**
```typescript
try {
  // Process request
  return NextResponse.json(result)
} catch (error) {
  console.error('Error creating form:', error)
  return NextResponse.json(
    { error: 'Failed to create form' },
    { status: 500 }
  )
}
```

## Logging

**Framework:** `console.error()` for error logging; no centralized logging system detected

**Patterns:**
- Error logging always includes context message: `console.error('Context message:', error)`
- Examples:
  - `console.error('Error fetching dashboard data:', error)`
  - `console.error('Login error:', error)`
  - `console.error('Error creating form:', error)`
  - `console.error('Error fetching forms:', error)`
  - `console.error('Save error:', error)`
- No debug logging, info logging, or warning logging detected
- Logs only at error level in production-sensitive areas

## Comments

**When to Comment:**
- Inline comments used sparingly for non-obvious logic
- Field property comments used for complex/locked fields (e.g., `// For Name/Email fields that can't be removed`)
- Section comments in components to delineate major UI sections (e.g., `/* Main Form Builder */`, `/* Sidebar */`, `/* Modals */`)

**JSDoc/TSDoc:**
- Not heavily used in this codebase
- Types and interfaces are self-documenting through TypeScript
- No function-level documentation strings detected

## Function Design

**Size:**
- Functions kept reasonably small and focused
- Event handlers typically 5-20 lines
- Complex business logic extracted to separate functions
- Example: `handleSave` is ~35 lines; contains validation, fetch, error handling, and state updates

**Parameters:**
- Destructured parameters preferred (e.g., `{ form, mode }` in component props)
- Interface-based props for components (e.g., `FormBuilderProps`, `PageHeaderProps`)
- Optional parameters use TypeScript optional syntax (`?`)

**Return Values:**
- React components return JSX.Element or similar
- Async functions return typed Promises (e.g., `Promise<AuthResponse>`)
- Utility functions return primitives or typed objects
- Handlers return void or cleanup functions for effects

**Async/await pattern:**
- Preferred over `.then()` chains
- Used consistently in: API calls, data fetching, form submissions
- Example: `const session = await getSession()` in server components

## Module Design

**Exports:**
- Named exports for utilities and components (e.g., `export { Button, buttonVariants }`)
- Default exports for page components (e.g., `export default function LoginPage()`)
- Type exports use `export type` (e.g., `export type FieldType = '...' | '...'`)
- Interface exports use `export interface` (e.g., `export interface FormField { ... }`)

**Barrel Files:**
- Not extensively used in this codebase
- Components imported directly from their file location
- No `index.ts` files creating re-export barrels detected

**Component Patterns:**
- "use client" directive at top of client components (e.g., `'use client'` in `form-builder.tsx`)
- Async server components without directive (e.g., `src/app/(dashboard)/dashboard/page.tsx`)
- Props passed via destructuring in function signatures
- State lifted to parent when needed across multiple children

---

*Convention analysis: 2026-01-22*
