# Codebase Concerns

**Analysis Date:** 2026-01-22

## Security Considerations

**JWT Token in HTTP-Only Cookie:**
- Risk: Token exposure on non-HTTPS in development. While `secure` flag is conditionally set based on `NODE_ENV`, development environments may still transmit insecurely.
- Files: `src/app/api/auth/login/route.ts` (lines 23-29)
- Current mitigation: `secure` flag set to `true` in production only
- Recommendations:
  - Document that development requires HTTPS for secure testing
  - Consider CSRF protection on login endpoint
  - Add SameSite=Strict for additional protection if appropriate

**Public Form Submission Without Authentication:**
- Risk: Public forms accept submissions without token validation, but no CSRF protection or rate limiting visible
- Files: `src/app/api/submissions/route.ts` (lines 31-46), `src/lib/api-client.ts` (lines 114-130)
- Current mitigation: None detected for rate limiting, CSRF tokens, or bot prevention
- Recommendations:
  - Implement rate limiting on submission endpoint
  - Add CSRF token validation for public form submissions
  - Consider implementing captcha or bot prevention for public forms
  - Log submission source IP for spam detection

**API Error Messages Expose Implementation Details:**
- Risk: Error messages from API client reveal internal implementation details which could aid attackers
- Files: `src/lib/api-client.ts` (lines 32-34), all API route handlers
- Current mitigation: Generic error messages returned to clients
- Recommendations: Continue filtering error details before returning to clients, avoid exposing stack traces

**Hardcoded External API URL in Environment:**
- Risk: API URL is public but exposes infrastructure details (Cloudflare Workers domain)
- Files: `src/lib/api-client.ts` (line 3), `.env.local` (line 2)
- Current mitigation: URL is in environment variables (not committed to repo)
- Recommendations: Ensure `.env.local` is in `.gitignore` (appears to be correct)

## Tech Debt

**Generic Error Handling Across All API Routes:**
- Issue: All API route handlers catch errors with generic try-catch, returning 500 status for both client and server errors
- Files: `src/app/api/forms/route.ts`, `src/app/api/forms/[id]/route.ts`, `src/app/api/auth/login/route.ts`, `src/app/api/submissions/route.ts`, `src/app/api/submissions/export/route.ts`, `src/app/api/submissions/[id]/route.ts`
- Impact:
  - Cannot distinguish between validation errors (400), not found (404), permission issues (403), and server errors (500)
  - Clients receive identical error response for different problem types
  - Difficult to debug issues in production
- Fix approach:
  - Create standardized error handling middleware or utility
  - Distinguish error types: AuthError, ValidationError, NotFoundError, ServerError
  - Return appropriate HTTP status codes (400/403/404/500)
  - Add structured logging for error classification

**Console.error for Production Logging:**
- Issue: All API errors logged via `console.error()` - unreliable for production monitoring
- Files: 11 occurrences across all API route handlers
- Impact: Errors may not be captured by production monitoring systems; makes debugging difficult in production
- Fix approach:
  - Implement proper logging library (e.g., Pino, Winston, or Next.js logging)
  - Route logs to monitoring service (e.g., Sentry, LogRocket, DataDog)
  - Include request context in logs (user ID, form ID, submission ID)

**Type Safety Issues in Component Callbacks:**
- Issue: Dynamic form renderer uses type assertions and loose typing for form field values
- Files: `src/components/form-renderer/dynamic-form.tsx` (lines 145, 171, 199, 220, 250, 290)
- Impact: Runtime errors possible if field types don't match expected values
- Fix approach: Strengthen type guards for field value coercion, add validation at component boundary

**No Input Validation on API Requests:**
- Issue: No schema validation (e.g., Zod) for incoming JSON payloads in API routes
- Files: `src/app/api/forms/route.ts` (line 32), `src/app/api/forms/[id]/route.ts` (line 40), `src/app/api/submissions/route.ts` (line 36)
- Impact:
  - Invalid data could pass to backend API
  - No guarantee fields exist or are correct types
  - Silent failures or unexpected behavior
- Fix approach:
  - Add Zod schema validation for each API endpoint
  - Create request validator middleware
  - Return 400 with specific field errors on validation failure

**Middleware Proxy Implementation is Basic:**
- Issue: Authentication middleware in `src/app/proxy.ts` uses simple path matching and cookie checking
- Files: `src/app/proxy.ts` (lines 1-33)
- Impact:
  - No refresh token mechanism visible
  - No token validation/expiration check before redirecting
  - Could allow access with expired/invalid tokens
- Fix approach:
  - Add token expiration validation
  - Implement refresh token rotation
  - Add middleware tests for edge cases

## Performance Bottlenecks

**Large UI Components Without Code Splitting:**
- Issue: Large sidebar component (723 lines) loads all UI at once
- Files: `src/components/ui/sidebar.tsx` (723 lines)
- Impact: Potential larger initial JS bundle and slower component hydration
- Improvement path:
  - Consider dynamic imports for less frequently used sections
  - Profile bundle size with `next/bundle-analyzer`
  - Lazy-load sidebar content on demand

**No Pagination UI for Submissions List:**
- Issue: API fetches up to 100 submissions at once, but UI doesn't handle pagination
- Files: `src/lib/api-client.ts` (line 102), `src/app/(dashboard)/dashboard/forms/[id]/submissions/submissions-table.tsx`
- Impact: Page could load with 100+ rows in memory, causing slowdown for large forms
- Improvement path:
  - Implement pagination controls in submissions table
  - Fetch submissions in smaller batches (e.g., 25 per page)
  - Add sorting and filtering server-side

**No Caching of Form Metadata:**
- Issue: Form fields and metadata fetched on every page load without caching
- Files: `src/lib/api-client.ts` (lines 52-58), multiple page components
- Impact: Unnecessary API calls for frequently accessed forms
- Improvement path:
  - Implement client-side caching with React Query or SWR
  - Cache form metadata for N seconds before invalidation
  - Provide manual refresh option

**CSV Export Processes All Submissions in Memory:**
- Issue: All submissions loaded into memory before CSV generation
- Files: `src/app/api/submissions/export/route.ts` (lines 20-66)
- Impact: Large export requests could cause memory exhaustion or timeouts
- Improvement path:
  - Stream CSV data instead of building in memory
  - Implement pagination for exports over N submissions
  - Consider background job for very large exports

## Fragile Areas

**Form Schema Generation from Field Array:**
- Files: `src/components/form-renderer/dynamic-form.tsx` (lines 46-97)
- Why fragile:
  - Complex switch statement with multiple type coercions and assertions
  - Requires manual field type handling in multiple places
  - Easy to miss new field types or validation requirements
  - Type casting (lines 59, 65, 83, 87) assumes types without validation
- Safe modification:
  - Add type guards before casting
  - Extract schema generation to separate module with tests
  - Document required field properties for each type
- Test coverage gaps: No tests found for schema generation edge cases

**Field Editor Modal Option Handling:**
- Files: `src/components/form-builder/field-editor-modal.tsx` (lines 52-71)
- Why fragile:
  - Options array modified directly with splice/push without immutability checks
  - No validation that option values are unique
  - Automatic value generation from label (line 149) may create duplicates
- Safe modification:
  - Use immutable array operations (map, filter, concat)
  - Add uniqueness validation for option values
  - Add tests for option management
- Test coverage gaps: No option management tests visible

**Dynamic Form Submission Without Duplicate Checking:**
- Files: `src/components/form-renderer/dynamic-form.tsx` (lines 115-122)
- Why fragile:
  - No debouncing on submit button - multiple rapid clicks submit multiple times
  - No verification form data is valid before submission attempt
  - Success handling relies on external refresh/redirect
- Safe modification:
  - Add button disable state during submission
  - Implement submission debounce
  - Add success/error feedback before navigation
- Test coverage gaps: No submission flow tests visible

**Locked Fields Assumption in Field Movement:**
- Files: `src/components/form-builder/form-builder.tsx` (lines 64-65)
- Why fragile:
  - Assumes first N fields are locked without explicit validation
  - Movement logic checks `newFields[targetIndex].locked` but locked fields could be anywhere
  - Could allow locked fields to be reordered if not at expected positions
- Safe modification:
  - Filter out locked fields from moveable fields explicitly
  - Add assertion that locked fields are in expected positions
  - Add tests for field movement with various locked positions
- Test coverage gaps: No field reordering tests visible

## Scaling Limits

**Fixed API Limit on Form/Submission Fetching:**
- Current capacity: Hard-coded limit of 100 forms and 100 submissions per fetch
- Limit: Dashboard crashes or slow loading with >100 forms or >100 submissions
- Files: `src/lib/api-client.ts` (lines 54, 102)
- Scaling path:
  - Implement pagination UI controls
  - Fetch initial batch (25-50), load more on scroll or paginate
  - Add search/filter to reduce initial load

**No Indexed Queries on Backend API:**
- Risk: Dashboard likely makes N+1 queries (form list, then each form details)
- Files: All form/submission list pages depend on multiple API calls
- Scaling path:
  - Batch API endpoints to reduce round trips
  - Optimize backend query indexes
  - Implement field selection (sparse fieldsets) to reduce response size

**Session Storage Only in Cookies:**
- Risk: Session token must fit in cookie size limits (~4KB)
- Current implementation appears to work but offers no room for larger tokens
- Scaling path: Consider JWT claims vs session storage strategy

## Dependencies at Risk

**No Explicit Dependency Vulnerabilities Detected:**
- All major dependencies appear current as of package.json snapshot
- However:
  - `@base-ui/react` is relatively new component library with limited ecosystem
  - Multiple `@radix-ui/react-*` dependencies increase bundle size
  - No lockfile analysis performed for known CVEs

**Next.js 16 is Cutting-Edge:**
- Risk: Very recent version, fewer production deployments, potential edge cases
- Benefit: Latest features and performance improvements
- Mitigation: Monitor Next.js issues closely, maintain up-to-date

## Test Coverage Gaps

**No Test Files Detected:**
- What's not tested: All UI components, form rendering, form builder, API routes, authentication flow, error handling
- Files: No `*.test.*` or `*.spec.*` files found in codebase
- Risk: Changes to critical paths (form submission, authentication) could break undetected
- Priority: HIGH - Form rendering and API routes are high-value test targets

**No E2E Tests:**
- Missing: End-to-end workflow tests for form creation → submission → review
- Impact: Integration bugs between frontend and backend won't be caught

**No API Route Tests:**
- Missing: Unit tests for authorization, error handling, data transformation in API routes
- Impact: Difficult to catch regressions in authentication or error scenarios

## Missing Critical Features

**No Audit Logging:**
- Problem: No tracking of who created/modified forms or what changes were made
- Blocks: Cannot answer "who deleted this form?" or "what was changed?"
- Impact: Compliance/security issue for regulated workflows

**No Form Versioning:**
- Problem: Previous form versions cannot be recovered if overwritten
- Impact: Data loss if form schema is modified incorrectly

**No Submission Filtering/Search:**
- Problem: Dashboard shows all submissions but no way to search by name/email
- Blocks: Finding specific submissions in large datasets

**No Batch Operations:**
- Problem: Can only update submission status one at a time
- Blocks: Cannot mark multiple submissions as spam or bulk process

**No Export Formats Besides CSV:**
- Problem: Only CSV export supported, no JSON/Excel alternatives

**No Form Analytics:**
- Problem: No tracking of submission metrics, conversion rates, or popular fields
- Impact: Cannot optimize forms based on user behavior

---

*Concerns audit: 2026-01-22*
