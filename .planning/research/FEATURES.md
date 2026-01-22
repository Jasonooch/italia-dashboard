# Features Research: Dashboard UI Patterns

**Project:** Italia Dashboard
**Researched:** 2026-01-22
**Confidence:** HIGH

## Executive Summary

30 UI patterns identified across 8 categories to address the "sleek, modern, and intentional" dashboard goal.

## Pattern Categories

### 1. Card Design (4 patterns)

**Problem:** Cards feel "blocky" — need softer styling and better proportions.

| Pattern | Implementation |
|---------|---------------|
| Layered elevation | `shadow-sm hover:shadow-md transition-shadow` |
| Asymmetric padding | `px-6 pt-4 pb-6` — more bottom for visual weight |
| Contextual borders | `border-l-4 border-primary` for status indication |
| Gradient accents | `bg-gradient-to-br from-card to-muted/30` |

**Card hover pattern:**
```tsx
<Card className={cn(
  "transition-all duration-200 ease-out",
  "hover:shadow-md hover:-translate-y-0.5",
  "active:translate-y-0 active:shadow-sm"
)}>
```

### 2. Tables (4 patterns)

| Pattern | Implementation |
|---------|---------------|
| Zebra striping | `even:bg-muted/50` on TableRow |
| Compact density | `h-10` rows vs `h-12` default |
| Progressive disclosure | Show actions on hover only |
| Smart column widths | `min-w-[120px]` + `flex-1` for text columns |

**Table row hover:**
```tsx
<TableRow className={cn(
  "transition-colors",
  "hover:bg-muted/50",
  "group"  // For nested hover states
)}>
```

### 3. Navigation (4 patterns)

| Pattern | Implementation |
|---------|---------------|
| Icon/label transitions | Labels fade when sidebar collapsed |
| Active state indicators | `border-l-2 border-primary bg-sidebar-accent` |
| Section grouping | `SidebarGroupLabel` with subtle dividers |
| Persistent trigger | Always-visible toggle with state indicator |

### 4. Forms (4 patterns)

| Pattern | Implementation |
|---------|---------------|
| Floating labels | `peer-placeholder-shown:top-3 peer-focus:top-1.5` |
| Inline validation | Icon + color + message trio |
| Field indicators | Required asterisk, character count |
| Drag-drop feedback | `border-dashed border-primary/50 bg-primary/5` |

### 5. States (4 patterns)

| Pattern | Implementation |
|---------|---------------|
| Skeleton loading | Match actual content shapes |
| Empty states | Icon + header + description + CTA |
| Error recovery | Explain what happened + how to fix |
| Progress indicators | Step-by-step with checkmarks |

**Empty state pattern:**
```tsx
<div className="flex flex-col items-center justify-center py-16">
  <div className="bg-primary/5 p-4 rounded-full mb-4">
    <FileText className="h-12 w-12 text-primary" />
  </div>
  <h3 className="text-lg font-semibold mb-2">No forms yet</h3>
  <p className="text-sm text-muted-foreground text-center max-w-md mb-6">
    Get started by creating your first registration form.
  </p>
  <Button size="lg" className="gap-2">
    <Plus className="h-4 w-4" />
    Create Your First Form
  </Button>
</div>
```

### 6. Micro-interactions (6 patterns)

| Pattern | Implementation |
|---------|---------------|
| Hover states | `hover:scale-105 active:scale-95` on buttons |
| Success confirmations | Toast + button state change |
| Stagger animations | `animationDelay: ${i * 50}ms` |
| Badge transitions | `transition-colors duration-300` |
| Focus rings | `focus-visible:ring-2 focus-visible:ring-primary/20` |
| Optimistic updates | Update UI immediately, rollback on error |

### 7. Accessibility (2 patterns)

| Pattern | Implementation |
|---------|---------------|
| Keyboard navigation | `tabIndex={0}` + `onKeyDown` for Enter/Space |
| Screen reader announcements | `aria-live="polite"` live regions |

### 8. Design System (2 patterns)

**Semantic colors:**
```tsx
const statusColors = {
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  reviewed: 'bg-blue-50 text-blue-700 border-blue-200',
  processed: 'bg-green-50 text-green-700 border-green-200',
  spam: 'bg-red-50 text-red-700 border-red-200',
}
```

**Typography hierarchy:**
```tsx
// Page level
h1: "text-3xl font-bold"        // 30px
h2: "text-2xl font-semibold"    // 24px
// Card level
h3: "text-lg font-semibold"     // 18px
h4: "text-base font-medium"     // 16px
// Content level
body: "text-base"               // 16px
small: "text-sm"                // 14px
caption: "text-xs"              // 12px
```

## Implementation Phases

### Phase 1: Polish Foundations (High impact, low effort)
1. Card elevation system with hover states
2. Table hover states
3. Skeleton loading components
4. Toast notifications for actions
5. Focus rings on all inputs

### Phase 2: Visual Refinement (Medium impact, medium effort)
6. Asymmetric card padding
7. Contextual borders for status
8. Badge color transitions
9. Enhanced empty states
10. Typography hierarchy consistency

### Phase 3: Advanced Interactions (High impact, high effort)
11. Stagger animations for lists
12. Optimistic updates for status changes
13. Inline form validation
14. Progressive disclosure in tables
15. Floating labels in form builder

### Phase 4: Refinement & Polish (Low impact, high delight)
16. Gradient accents on cards
17. Micro-interaction polish
18. Enhanced drag-drop feedback
19. Full keyboard navigation
20. Screen reader announcements

## Text Overflow Solutions

**Critical for known issue:**

```tsx
// Single line truncation
<CardTitle className="truncate" title={user.email}>
  {user.email}
</CardTitle>

// Multi-line with clamp
<CardDescription className="line-clamp-2">
  {longDescription}
</CardDescription>

// Flex container with truncation
<div className="flex items-center gap-2">
  <span className="truncate flex-1 min-w-0">{veryLongLabel}</span>
  <Badge className="shrink-0">New</Badge>
</div>
```

## Sources

- Established design system patterns (shadcn/ui, Radix UI, Base UI)
- Industry dashboard patterns (Linear, Vercel, Retool)
- WCAG 2.1 accessibility guidelines
- Tailwind CSS 4 documentation
