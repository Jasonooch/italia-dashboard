# Technology Stack

**Analysis Date:** 2026-01-22

## Languages

**Primary:**
- TypeScript 5 - All source code (frontend and API routes)
- JSX/TSX - React components with TypeScript

**Secondary:**
- JavaScript (ES2017+) - Build configuration files

## Runtime

**Environment:**
- Node.js v22.16.0 (verified in environment)

**Package Manager:**
- npm 11.7.0
- Lockfile: `package-lock.json` (present)

## Frameworks

**Core:**
- Next.js 16.1.4 - Full-stack React framework
- React 19.2.3 - UI library
- React DOM 19.2.3 - DOM rendering

**UI Components:**
- Base UI 1.1.0 - Unstyled components
- Radix UI (multiple packages) - Accessible component primitives
  - `@radix-ui/react-avatar` 1.1.11
  - `@radix-ui/react-checkbox` 1.3.3
  - `@radix-ui/react-dialog` 1.1.15
  - `@radix-ui/react-dropdown-menu` 2.1.16
  - `@radix-ui/react-label` 2.1.8
  - `@radix-ui/react-popover` 1.1.15
  - `@radix-ui/react-select` 2.2.6
  - `@radix-ui/react-separator` 1.1.8
  - `@radix-ui/react-slot` 1.2.4
  - `@radix-ui/react-tooltip` 1.2.8

**Styling & Theming:**
- Tailwind CSS 4 - Utility-first CSS framework
- @tailwindcss/postcss 4 - PostCSS plugin for Tailwind v4
- tailwind-merge 3.4.0 - Merge Tailwind class strings
- class-variance-authority 0.7.1 - CSS-in-JS variant management

**Forms:**
- React Hook Form 7.71.1 - Form state management
- @hookform/resolvers 5.2.2 - Validation resolvers for hook-form
- Zod 4.3.5 - TypeScript-first schema validation

**Utilities:**
- clsx 2.1.1 - Conditional class name utility
- lucide-react 0.562.0 - Icon library
- date-fns 4.1.0 - Date manipulation and formatting
- react-day-picker 9.13.0 - Date picker component
- sonner 2.0.7 - Toast notification library
- uuid 13.0.0 - UUID generation
- next-themes 0.4.6 - Theme switching (light/dark mode)

## Build & Dev Tools

**Build:**
- Next.js built-in build system (via `next build`)

**Development:**
- Linting: ESLint 9
  - Config: `eslint-config-next` 16.1.4
  - Base configs: core-web-vitals and typescript
- TypeScript Compiler: typescript 5

**PostCSS:**
- PostCSS config: `postcss.config.mjs`
- Plugin: @tailwindcss/postcss 4

**Bundled Tools:**
- tw-animate-css 1.4.0 - CSS animations utility

## Configuration

**Environment:**
- Environment variables managed via `.env.local`
- Public variables prefixed with `NEXT_PUBLIC_`
- Required: `NEXT_PUBLIC_PAYLOAD_API_URL`
  - Default: `https://italia-lacrosse-payload.jasonorlando14.workers.dev`
  - Used to connect to remote Payload CMS API

**Build:**
- TypeScript Config: `tsconfig.json`
  - Target: ES2017
  - Module: ESNext
  - Strict mode enabled
  - Path aliases: `@/*` → `./src/*`
- Next.js Config: `next.config.ts`
- ESLint Config: `eslint.config.mjs`
- PostCSS Config: `postcss.config.mjs`

## Development Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm start         # Start production server
npm run lint      # Run ESLint
```

## Platform Requirements

**Development:**
- Node.js 22+ (verified compatible)
- npm 11+ (verified installed)

**Production:**
- Node.js runtime environment
- Deployment target: Vercel (Next.js optimized) or any Node.js host

## Type Safety

- Full TypeScript with strict mode
- Type definitions included for all dependencies
- Path aliases configured for cleaner imports
- JSX handling configured for React 19

---

*Stack analysis: 2026-01-22*
