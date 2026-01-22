# Stack Research: Fonts, Design Tokens & Theming

**Project:** Italia Dashboard
**Researched:** 2026-01-22
**Confidence:** HIGH

## Executive Summary

The Italia Dashboard uses Next.js 16 with Tailwind CSS 4's modern theming system. Key findings for UI refresh: OKLCH color space, CSS variables for tokens, next/font for optimized loading.

## Typography

### Current Setup

```tsx
// src/app/layout.tsx
import { Geist, Geist_Mono } from "next/font/google"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})
```

### Font Considerations

**Current (Geist):**
- Modern, clean sans-serif
- Similar to Inter but more geometric
- Good for dashboards

**Anthropic Design Skill Guidance:**
- Avoid Inter, Roboto, Arial for distinctiveness
- Consider: Geist is acceptable but not distinctive
- Options for more personality:
  - **JetBrains Mono** (monospace with character)
  - **Plus Jakarta Sans** (modern, slightly warmer)
  - **Satoshi** (geometric, distinctive)

**Recommendation:** Keep Geist for now. It's clean and functional for dashboard context. If wanting more distinctiveness in Phase 2, consider Plus Jakarta Sans.

### Font Implementation Pattern

```tsx
// For distinctive fonts via next/font/google
import { Plus_Jakarta_Sans } from "next/font/google"

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})
```

## Design Tokens

### Color Tokens (OKLCH)

Current `globals.css` uses OKLCH color space for perceptual uniformity:

```css
:root {
  --background: oklch(1 0 0);           /* Pure white */
  --foreground: oklch(0.145 0 0);       /* Near black */
  --primary: oklch(0.31 0.11 250);      /* Italia Navy */
  --muted: oklch(0.97 0 0);             /* Light gray */
  --destructive: oklch(0.577 0.245 27.325);
}
```

### Brand Color Tokens

**Italia Navy (#08305e):**
- Already set as `--primary`
- OKLCH: `oklch(0.31 0.11 250)`
- Contrast ratio: 11.18:1 on white ✅

**Italia Azzurro (#0057b8):**
- Set as `--sidebar`
- Used for sidebar accent
- Contrast ratio: 5.07:1 on white ✅

### Exposing Brand Utilities

Add to `@theme inline` in globals.css:

```css
@theme inline {
  /* Existing mappings... */

  /* Brand color utilities */
  --color-navy: #08305e;
  --color-azz: #0057b8;
  --color-brand: var(--primary);
}
```

Now usable as: `bg-navy`, `text-azz`, `border-brand`

### Spacing Tokens

Tailwind default scale (4px base):

| Token | Value | Usage |
|-------|-------|-------|
| `p-1` | 4px | Tight padding |
| `p-2` | 8px | Icon padding |
| `p-4` | 16px | Component internal |
| `p-6` | 24px | Card padding |
| `p-8` | 32px | Section spacing |

**Current card padding:** `px-6 py-6` (24px) — good default.

### Radius Tokens

From globals.css:

```css
:root {
  --radius: 0.625rem;  /* 10px base */
}
```

Derived scale:
- `--radius-sm`: 6px
- `--radius-md`: 8px
- `--radius-lg`: 10px
- `--radius-xl`: 14px
- `--radius-2xl`: 18px

**Card uses:** `rounded-xl` (14px) — slightly softer than default.

## Tailwind CSS 4 Configuration

### Key Differences from v3

| v3 Pattern | v4 Pattern |
|------------|------------|
| `tailwind.config.js` | `@theme` in CSS |
| `theme.extend.colors` | CSS variables + `@theme inline` |
| `require('plugin')` | `@plugin` directive |

### Adding Custom Utilities

```css
/* globals.css */
@theme inline {
  /* Custom colors */
  --color-navy: #08305e;
  --color-azz: #0057b8;

  /* Custom spacing */
  --spacing-18: 4.5rem;  /* 72px */

  /* Custom animations */
  --animate-fade-in: fade-in 0.3s ease-out;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

## shadcn/ui Integration

### Base UI Style (base-vega)

From `components.json`:
```json
{
  "style": "base-vega",
  "tailwind": { "baseColor": "zinc" }
}
```

This uses:
- `@base-ui/react` for accessible primitives
- `class-variance-authority` for variants
- Tailwind CSS 4 compatibility

### Component Customization

Components are ejected (not npm package). Modify directly:

```
src/components/ui/
├── button.tsx       # Modify CVA variants here
├── card.tsx         # Modify styling here
├── badge.tsx        # Add brand variants
└── ...
```

## Theme Implementation Plan

### Phase 1: Token Foundation
1. Add brand color utilities to `@theme inline`
2. Verify dark mode variants
3. Test utility classes work

### Phase 2: Component Styling
1. Update Card padding/radius
2. Add brand Button variants
3. Refine Badge colors

### Phase 3: Typography Polish
1. Establish scale consistency
2. Optional: Swap to distinctive font
3. Document usage patterns

## Recommendations

1. **Keep Geist font** — functional for dashboard, revisit if wanting distinctiveness
2. **Expose brand colors** — Add `--color-navy` and `--color-azz` to `@theme inline`
3. **Use OKLCH for new colors** — Maintains perceptual consistency
4. **Document token usage** — Create design tokens reference for team

## Sources

- Tailwind CSS 4 documentation
- Next.js Font Optimization docs
- shadcn/ui theming documentation
- OKLCH color space specification
- Anthropic Frontend Design Skill guidelines
