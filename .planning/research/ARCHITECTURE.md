# Architecture Research: shadcn/ui Dashboard Theming

**Project:** Italia Dashboard
**Researched:** 2026-01-22
**Confidence:** HIGH

## Executive Summary

The Italia Dashboard uses shadcn/ui with Tailwind CSS 4's `@theme` directive for theme management. All theme configuration lives in `globals.css` using CSS custom properties.

## Current Architecture

### Theme Layer Structure

```
globals.css
├── @theme inline { }           # Maps CSS vars to Tailwind utilities
├── :root { }                   # Light mode CSS variables
├── .dark { }                   # Dark mode CSS variables
└── @layer base { }             # Base HTML element styles
```

### Color System

```css
:root {
  /* Brand colors */
  --primary: oklch(0.31 0.11 250);      /* Italia Navy */
  --sidebar: #0057b8;                   /* Italia Azzurro */

  /* Semantic colors */
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --muted: oklch(0.97 0 0);
  --destructive: oklch(0.577 0.245 27.325);
}

@theme inline {
  --color-primary: var(--primary);
  --color-sidebar: var(--sidebar);
  /* Maps CSS vars to Tailwind utilities */
}
```

### Component Variant Architecture (CVA)

All shadcn components use Class Variance Authority:

```typescript
const buttonVariants = cva(
  "base-classes-here",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline: "border-border bg-background hover:bg-muted",
        destructive: "bg-destructive/10 hover:bg-destructive/20",
      },
      size: {
        default: "h-9 px-2.5",
        sm: "h-8 px-2.5",
        lg: "h-10 px-2.5",
      },
    },
  }
)
```

## Component Extension Strategies

### Strategy 1: Add CVA Variants (Safest)
```typescript
const buttonVariants = cva(baseClasses, {
  variants: {
    variant: {
      default: "...",
      brand: "bg-navy text-white hover:bg-azz",  // NEW
    }
  }
})
```

### Strategy 2: Wrap with Custom Component (Very safe)
```typescript
function BrandButton({ children, ...props }) {
  return (
    <Button variant="outline" className="border-navy text-navy" {...props}>
      {children}
    </Button>
  )
}
```

### Strategy 3: Modify Base Classes (Use sparingly)
Only when changing ALL instances of a component.

## File Structure

```
src/
├── app/
│   ├── globals.css              # THEME LAYER: All theme config
│   └── layout.tsx               # Font variables
├── components/
│   ├── ui/                      # COMPONENT LAYER: shadcn components
│   └── layout/                  # COMPOSITION LAYER: App components
└── lib/
    └── utils.ts                 # cn() utility - DO NOT MODIFY
```

## Implementation Build Order

### Phase 1: CSS Variable Layer
1. Define brand color variables in `:root` and `.dark`
2. Map to Tailwind in `@theme inline` block
3. Test color utilities work

```css
@theme inline {
  --color-navy: #08305e;
  --color-azz: #0057b8;
}
```

### Phase 2: Component Variants
1. Add brand variants to Button, Card, Badge
2. Use CVA pattern

```typescript
variant: {
  brand: "bg-navy text-white hover:bg-azz",
  "brand-outline": "border-navy text-navy hover:bg-navy/10",
}
```

### Phase 3: Brand Components
1. Create `src/components/brand/` directory
2. Build wrapper components for common patterns

### Phase 4: Global Styles
1. Add brand animations in `@layer base`
2. Brand focus styles

## Anti-Patterns to Avoid

| Anti-Pattern | Why Bad | Instead |
|--------------|---------|---------|
| Inline styles with CSS vars | No dark mode, no hover | Use Tailwind classes |
| Creating tailwind.config.ts | Tailwind CSS 4 doesn't use it | Use @theme directive |
| Modifying cn() utility | Affects all components | Add classes in components |
| Hardcoded hex values | No dark mode, hard to maintain | Use CSS variables |
| Breaking component contracts | Breaks all existing usage | Add variants instead |

## Dark Mode Architecture

Class-based dark mode via next-themes:

```css
:root {
  --primary: oklch(0.31 0.11 250);  /* Dark navy */
}
.dark {
  --primary: oklch(0.922 0 0);      /* Light gray */
}
```

Components automatically adapt:
```tsx
<Button className="bg-primary">
{/* Light mode: navy, Dark mode: light gray */}
```

## Key Files

| File | Purpose | Safe to Modify |
|------|---------|----------------|
| `src/app/globals.css` | Theme config | ✅ Add variables |
| `src/components/ui/*.tsx` | shadcn components | ✅ Add variants |
| `src/lib/utils.ts` | cn() utility | ❌ Do not modify |
| `components.json` | shadcn CLI config | ✅ Configuration only |

## Sources

- Direct codebase analysis of globals.css and components
- Tailwind CSS 4 documentation
- shadcn/ui patterns
- CVA documentation
