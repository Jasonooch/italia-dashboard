# Research Summary: Italia Dashboard UI Refresh

**Synthesized:** 2026-01-22
**Confidence:** HIGH across all dimensions

## Overview

Research completed across 4 dimensions for UI refresh milestone:
- **STACK.md** — Fonts, design tokens, Tailwind CSS 4 theming
- **FEATURES.md** — 30 UI patterns for dashboard polish
- **ARCHITECTURE.md** — shadcn/ui component extension strategies
- **PITFALLS.md** — 13 common mistakes with prevention strategies

## Key Findings

### 1. Theme System Ready for Customization

**Current setup supports brand theming:**
- Tailwind CSS 4 `@theme` directive for custom utilities
- OKLCH color space for perceptual consistency
- CSS variables already define Italia Navy and Azzurro
- CVA pattern allows safe variant addition

**Action needed:**
- Expose brand colors as Tailwind utilities (`bg-navy`, `text-azz`)
- Add brand-specific CVA variants to Button, Card, Badge

### 2. Text Overflow Is Primary UX Issue

**Known problem confirmed.** Research provides complete solution:

```tsx
// Single line: truncate + title tooltip
<CardTitle className="truncate" title={content}>{content}</CardTitle>

// Multi-line: line-clamp
<CardDescription className="line-clamp-2">{content}</CardDescription>

// Flex containers: min-w-0 + shrink-0
<div className="flex items-center gap-2">
  <span className="truncate flex-1 min-w-0">{label}</span>
  <Badge className="shrink-0">New</Badge>
</div>
```

### 3. "Blocky Cards" Likely From Fixed Widths

**Pattern identified:** Cards using `w-[Npx]` instead of flexible widths.

**Solution:**
- Replace fixed widths with `max-w-*` utilities
- Use consistent padding from design scale (`p-6` default)
- Add subtle hover states: `hover:shadow-md hover:-translate-y-0.5`

### 4. Component Extension Is Safe

**Three strategies validated:**
1. **Add CVA variants** (safest) — New `brand` variant for buttons/badges
2. **Wrapper components** (very safe) — `<BrandCard>` wrapping `<Card>`
3. **Modify base classes** (use sparingly) — Only for global changes

**Do NOT modify:**
- `src/lib/utils.ts` (cn utility)
- Base UI primitive behavior
- Existing variant definitions (add, don't change)

### 5. Typography Needs Consistent Hierarchy

**Current:** CardTitle uses `text-base` (16px) — may need to be larger.

**Recommended scale:**
| Level | Class | Size |
|-------|-------|------|
| Page title | `text-3xl font-bold` | 30px |
| Section | `text-2xl font-semibold` | 24px |
| Card title | `text-lg font-semibold` | 18px |
| Body | `text-base` | 16px |
| Secondary | `text-sm text-muted-foreground` | 14px |

### 6. Brand Colors Pass WCAG

**Verified contrast ratios:**
- Italia Navy (#08305e): 11.18:1 ✅ (exceeds AAA)
- Italia Azzurro (#0057b8): 5.07:1 ✅ (passes AA)

**Risk areas to monitor:**
- Custom badge colors on light backgrounds
- Muted text variants
- Status indicator colors

## Implementation Roadmap Implications

### Phase 1: Foundation (Theme + Typography)
- Expose brand colors to Tailwind
- Establish typography scale
- Fix text overflow across all components
- **Est. complexity:** Low

### Phase 2: Cards & Layout
- Update card padding/shadows
- Remove fixed widths
- Add hover states
- Polish sidebar styling
- **Est. complexity:** Medium

### Phase 3: Components
- Add brand variants to Button, Badge, Card
- Implement semantic status colors
- Polish form builder inputs
- **Est. complexity:** Medium

### Phase 4: Polish & States
- Skeleton loading components
- Empty state enhancements
- Error state refinements
- Micro-interactions
- **Est. complexity:** Low-Medium

## Critical Success Factors

1. **Test at 320px width** — Mobile breakage is easy to miss
2. **Keyboard test everything** — Radix UI accessibility can break
3. **Check both light/dark modes** — Theme changes must work in both
4. **Verify contrast** — Use WebAIM checker for all new colors
5. **Avoid arbitrary values** — Stick to design token scale

## Anti-Patterns to Avoid

| Don't | Do Instead |
|-------|------------|
| `w-[400px]` | `w-full max-w-md` |
| `bg-[#0057b8]` | `bg-azz` (after exposing) |
| `text-gray-400` | `text-muted-foreground` |
| `p-[13px]` | `p-4` (stick to scale) |
| Modify cn() utility | Add classes in components |
| Remove existing variants | Add new variants |

## Research Confidence

| Dimension | Confidence | Reason |
|-----------|------------|--------|
| Stack/Theming | HIGH | Direct codebase analysis |
| UI Patterns | HIGH | Established design systems |
| Architecture | HIGH | shadcn/CVA documentation |
| Pitfalls | HIGH | WCAG standards, best practices |

## Files Reference

- `.planning/research/STACK.md` — Font choices, design tokens, Tailwind CSS 4
- `.planning/research/FEATURES.md` — 30 UI patterns with code examples
- `.planning/research/ARCHITECTURE.md` — Component extension strategies
- `.planning/research/PITFALLS.md` — Common mistakes and prevention

## Ready for Requirements

Research provides clear guidance for:
1. What to build (30 patterns prioritized)
2. How to build it (extension strategies)
3. What to avoid (13 pitfalls documented)
4. How to verify (testing protocols)

Proceed to requirements definition with high confidence.
