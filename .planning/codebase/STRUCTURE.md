# Codebase Structure

**Analysis Date:** 2026-01-22

## Directory Layout

```
italia-dashboard/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── (auth)/                   # Auth group layout (public routes)
│   │   │   └── login/
│   │   │       └── page.tsx          # Login page
│   │   ├── (dashboard)/              # Dashboard group layout (protected routes)
│   │   │   ├── layout.tsx            # Dashboard shell with auth check
│   │   │   └── dashboard/
│   │   │       ├── page.tsx          # Dashboard home
│   │   │       └── forms/
│   │   │           ├── page.tsx      # Forms list
│   │   │           ├── new/
│   │   │           │   └── page.tsx  # Create new form
│   │   │           └── [id]/
│   │   │               ├── edit/
│   │   │               │   └── page.tsx
│   │   │               ├── preview/
│   │   │               │   └── page.tsx
│   │   │               └── submissions/
│   │   │                   └── page.tsx
│   │   ├── api/                      # API routes (backend endpoints)
│   │   │   ├── auth/
│   │   │   │   ├── login/
│   │   │   │   ├── logout/
│   │   │   │   └── me/
│   │   │   ├── forms/
│   │   │   │   └── [id]/
│   │   │   └── submissions/
│   │   │       └── [id]/
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Home page (redirects to /dashboard)
│   │   ├── proxy.ts                  # Middleware for auth
│   │   └── globals.css               # Global Tailwind styles
│   │
│   ├── components/                   # React UI Components
│   │   ├── ui/                       # Base UI primitives from shadcn/radix
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── form.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── select.tsx
│   │   │   ├── sidebar.tsx
│   │   │   └── ... (more base components)
│   │   │
│   │   ├── layout/                   # Layout components
│   │   │   ├── app-sidebar.tsx       # Main navigation sidebar
│   │   │   ├── header.tsx            # Top header with user menu
│   │   │   ├── page-header.tsx       # Page title/description
│   │   │   └── sidebar.tsx           # Sidebar shell
│   │   │
│   │   ├── form-builder/             # Form creation/editing components
│   │   │   ├── form-builder.tsx      # Main builder component
│   │   │   ├── field-card.tsx        # Individual field display
│   │   │   ├── field-editor-modal.tsx # Edit field properties
│   │   │   └── field-templates.tsx   # Template selection modal
│   │   │
│   │   └── form-renderer/            # Form rendering components
│   │       └── dynamic-form.tsx      # Dynamic form renderer with validation
│   │
│   ├── lib/                          # Utility functions and helpers
│   │   ├── api-client.ts             # Payload CMS API client wrapper
│   │   ├── auth.ts                   # Session/auth utilities
│   │   ├── field-templates.ts        # Form field templates and presets
│   │   └── utils.ts                  # General utilities (cn function)
│   │
│   ├── hooks/                        # Custom React hooks
│   │   └── use-mobile.ts             # Responsive breakpoint hook
│   │
│   └── types/                        # TypeScript type definitions
│       └── forms.ts                  # Form, FormField, User, Submission types
│
├── public/                           # Static assets
├── .planning/
│   └── codebase/                     # GSD codebase analysis documents
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config.js
```

## Directory Purposes

**`src/app/`**
- Purpose: Next.js App Router - defines routes and layouts
- Contains: Page components, layout components, API route handlers
- Key files: `layout.tsx` (root layout), `proxy.ts` (middleware), route handlers

**`src/app/(auth)/`**
- Purpose: Public authentication routes (Route group)
- Contains: Login page only
- Key files: `src/app/(auth)/login/page.tsx`

**`src/app/(dashboard)/`**
- Purpose: Protected dashboard routes (Route group) with auth layout
- Contains: All authenticated routes under `/dashboard`
- Key files: `src/app/(dashboard)/layout.tsx` (enforces session via getSession())

**`src/components/ui/`**
- Purpose: Base UI primitives (buttons, inputs, modals, etc.)
- Contains: Radix UI and Base UI component wrappers with Tailwind styling
- Key files: `button.tsx`, `card.tsx`, `form.tsx`, `dialog.tsx`, `sidebar.tsx`

**`src/components/layout/`**
- Purpose: Application layout shells and navigation
- Contains: Sidebar, header, page header components
- Key files: `app-sidebar.tsx` (main nav), `header.tsx` (user menu)

**`src/components/form-builder/`**
- Purpose: Form creation and editing UI
- Contains: Builder interface, field editor modal, template picker
- Key files: `form-builder.tsx` (main builder), `field-editor-modal.tsx` (edit fields)

**`src/components/form-renderer/`**
- Purpose: Dynamic form rendering with validation
- Contains: Dynamic form component that adapts to any FormField[] array
- Key files: `dynamic-form.tsx` (renders forms with zod validation)

**`src/lib/`**
- Purpose: Shared utilities and business logic
- Contains: API client, auth helpers, type utilities
- Key files: `api-client.ts` (all API calls), `auth.ts` (session management), `field-templates.ts` (field presets)

**`src/hooks/`**
- Purpose: Custom React hooks
- Contains: Responsive, state management, and other reusable hook logic
- Key files: `use-mobile.ts` (breakpoint detection)

**`src/types/`**
- Purpose: Centralized TypeScript type definitions
- Contains: Domain models (Form, FormField, User, FormSubmission)
- Key files: `forms.ts` (all core types)

## Key File Locations

**Entry Points:**
- `src/app/layout.tsx`: Root layout, loads fonts and global styles
- `src/app/page.tsx`: Home page redirects to /dashboard
- `src/app/(dashboard)/layout.tsx`: Dashboard shell, enforces authentication
- `src/app/(auth)/login/page.tsx`: Public login entry point

**Configuration:**
- `tsconfig.json`: TypeScript compiler options, path aliases (`@/*` → `./src/*`)
- `next.config.ts`: Next.js configuration
- `src/app/proxy.ts`: Middleware for authentication (exported as middleware)

**Core Logic:**
- `src/lib/api-client.ts`: All API communication with Payload CMS backend
- `src/lib/auth.ts`: Session management, cookie reading, auth checks
- `src/lib/field-templates.ts`: Form field presets and locked fields
- `src/components/form-builder/form-builder.tsx`: Form creation/editing logic
- `src/components/form-renderer/dynamic-form.tsx`: Form submission and validation

**Testing:**
- No test files present in codebase

## Naming Conventions

**Files:**
- React components: PascalCase (e.g., `FormBuilder.tsx`, `DynamicForm.tsx`)
- Utilities/helpers: camelCase (e.g., `api-client.ts`, `auth.ts`)
- Pages: `page.tsx` (Next.js convention)
- Route handlers: `route.ts` (Next.js convention)
- Types: PascalCase in `types/` directory (e.g., `forms.ts`)

**Directories:**
- Feature-based components: kebab-case (e.g., `form-builder/`, `form-renderer/`)
- Utility directories: lowercase (e.g., `lib/`, `hooks/`, `types/`)
- Route groups: parentheses (e.g., `(auth)/`, `(dashboard)/`)
- Dynamic routes: brackets (e.g., `[id]/`)

**Components:**
- Client components: Suffix with no special naming, marked with `'use client'`
- Server components: No special naming, async allowed by default
- Page components: Always named `page.tsx` per Next.js

**API Routes:**
- POST handlers: `POST(request)` function
- GET handlers: `GET()` function
- PATCH handlers: `PATCH(request)` function
- DELETE handlers: `DELETE(request)` function

## Where to Add New Code

**New Feature:**
- Primary code: `src/app/(dashboard)/dashboard/{feature}/page.tsx`
- Components: `src/components/{feature}/` (create new directory)
- Tests: `src/components/{feature}/__tests__/` (currently not used)

**New Component/Module:**
- Implementation: `src/components/{category}/{component-name}.tsx`
- Example structure for forms: `src/components/form-builder/` contains FormBuilder.tsx, field-card.tsx, field-editor-modal.tsx, field-templates.tsx
- Export from component file directly

**Utilities:**
- Shared helpers: `src/lib/utils.ts` for general utilities like `cn()`
- Domain-specific: Create file in `src/lib/` with focused name (e.g., `field-templates.ts`, `auth.ts`, `api-client.ts`)

**Types:**
- Add to `src/types/forms.ts` (single types file for all domain types)
- Follow existing pattern: Interface names in PascalCase, union discriminators for field types

**Hooks:**
- Add to `src/hooks/` with filename `use-{hook-name}.ts`
- Follow React hook naming convention

**API Endpoints:**
- Create new route: `src/app/api/{resource}/route.ts`
- For parameterized routes: `src/app/api/{resource}/[id]/route.ts`
- Pattern: Extract token from cookies, call `src/lib/api-client.ts`, handle errors

**Styles:**
- Global: `src/app/globals.css`
- Component-scoped: Use Tailwind className directly in JSX (no separate CSS files)
- Utility: Use `cn()` from `src/lib/utils.ts` for conditional classnames

## Special Directories

**`.planning/codebase/`**
- Purpose: GSD (Get Shit Done) codebase analysis documents
- Generated: Yes (by GSD agent)
- Committed: Yes (tracked in git)
- Contains: ARCHITECTURE.md, STRUCTURE.md, CONVENTIONS.md, TESTING.md, CONCERNS.md

**`.claude/`**
- Purpose: Claude agent configuration and workflows
- Generated: Yes (by Claude Code)
- Committed: Partially (tracked but not part of core codebase)

**`public/`**
- Purpose: Static assets served at root URL
- Generated: No
- Committed: Yes
- Contains: Images, icons, static files

**`node_modules/`**
- Purpose: npm package dependencies
- Generated: Yes (from package.json)
- Committed: No (ignored by .gitignore)

**`.next/`**
- Purpose: Next.js build output and cache
- Generated: Yes (during `npm run build` or `npm run dev`)
- Committed: No (ignored by .gitignore)

---

*Structure analysis: 2026-01-22*
