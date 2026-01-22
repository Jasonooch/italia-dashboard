# Pitfalls Research: Dashboard UI Refresh

**Project:** Italia Dashboard
**Researched:** 2026-01-22
**Confidence:** HIGH

## Executive Summary

13 pitfalls identified across Critical, Moderate, and Minor categories. Addresses known issues (text overflow, blocky cards) and prevents common mistakes.

## Critical Pitfalls

### 1. WCAG Contrast Violations

**Risk:** Legal liability, accessibility failure.

**Your colors pass:**
- Italia Navy (#08305e): 11.18:1 ✅
- Italia Azzurro (#0057b8): 5.07:1 ✅

**High risk areas:**
- Badge colors on light backgrounds
- Status indicators
- Muted text on muted backgrounds

**Prevention:**
```tsx
// BAD: Low contrast
<Badge className="bg-yellow-300 text-yellow-600">

// GOOD: WCAG compliant
<Badge className="bg-yellow-100 text-yellow-800">
```

**Test:** WebAIM Contrast Checker for all color combinations.

---

### 2. Text Overflow Without Strategy

**Your known issue.** Long content breaks layout.

**Common scenarios:**
- Emails: `verylongemailaddress@extremelylongdomainname.com`
- Names: `Jean-Baptiste de La Salle Fitzgerald-Montgomery III`
- URLs, IDs

**Prevention:**
```tsx
// Single line
<CardTitle className="truncate" title={user.email}>
  {user.email}
</CardTitle>

// Multi-line
<CardDescription className="line-clamp-2">
  {longDescription}
</CardDescription>

// Flex with truncation
<div className="flex items-center gap-2">
  <span className="truncate flex-1 min-w-0">{label}</span>
  <Badge className="shrink-0">New</Badge>
</div>
```

---

### 3. Radix UI Accessibility Breakage

**Risk:** Breaking keyboard navigation when customizing.

**Prevention:**
```tsx
// BAD: Breaking ref forwarding
function CustomButton({ children }) {
  return <button>{children}</button>  // Lost accessibility
}

// GOOD: Preserve forwardRef
const CustomButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, ...props }, ref) => (
    <button ref={ref} {...props}>{children}</button>
  )
)
```

**Test:** Tab through entire UI with keyboard only.

---

### 4. Fixed Widths Breaking Responsive

**May cause "blocky cards" issue.**

**Prevention:**
```tsx
// BAD
<Card className="w-[400px]">

// GOOD
<Card className="w-full max-w-md">
```

**Test:** Chrome DevTools at 320px, 375px, 768px, 1024px, 1920px.

---

### 5. Inconsistent Spacing

**Your project spacing scale:**
- Card padding: `px-6 py-6` (24px)
- Card padding small: `px-4 py-4` (16px)
- Gap: `gap-6` (24px) default

**Prevention:**
```tsx
// BAD: Arbitrary values
<Card className="p-[13px] mb-[22px]">

// GOOD: Design system scale
<Card className="p-4 mb-6">
```

**Test:** `grep -r "p-\[" "m-\[" "gap-\[" src/` for arbitrary values.

---

## Moderate Pitfalls

### 6. Typography Without Hierarchy

**Recommended scale:**
```tsx
h1: "text-3xl font-bold"        // 30px
h2: "text-2xl font-semibold"    // 24px
h3: "text-lg font-semibold"     // 18px
body: "text-base"               // 16px
small: "text-sm"                // 14px
caption: "text-xs"              // 12px
```

---

### 7. Color Without Semantic Meaning

**Prevention:**
```tsx
// BAD: Arbitrary colors
<Badge className="bg-blue-500">Active</Badge>
<Badge className="bg-blue-400">Pending</Badge>

// GOOD: Semantic system
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
```

---

### 8. Inconsistent Component Variants

**Prevention:**
```tsx
// BAD: One-off customizations
<Button className="bg-red-500">Delete</Button>
<Button className="bg-red-600">Remove</Button>

// GOOD: Defined variant
<Button variant="destructive">Delete</Button>
```

---

### 9. Animation Performance

**Only animate:**
- ✅ transform (translate, scale, rotate)
- ✅ opacity
- ❌ width, height (causes layout thrashing)
- ❌ top, left (use transform instead)

**Prevention:**
```tsx
// BAD
<div className="transition-all hover:w-64">

// GOOD
<div className="transition-transform hover:scale-105">
```

---

### 10. Multiple Custom Fonts

**Your setup is good:** Geist Sans + Geist Mono with Next.js optimization.

**Verify:** Are both fonts actually used? Consider removing Geist Mono if not needed.

---

## Minor Pitfalls

### 11. Not Using Tailwind Merge

Your project has `cn()` utility set up. Ensure consistent usage.

### 12. Hardcoded Border Radius

Use `rounded-xl` instead of `rounded-[14px]`.

### 13. Ignoring Dark Mode

Test every color change in both modes.

---

## Testing Protocol

### Accessibility
- [ ] Run axe DevTools on every page
- [ ] Tab through entire dashboard
- [ ] Test with screen reader
- [ ] Check all color contrasts

### Responsive
- [ ] Test at 320px, 375px, 768px, 1024px, 1920px
- [ ] No horizontal scroll
- [ ] Touch targets minimum 44x44px

### Typography
- [ ] Clear hierarchy
- [ ] Test with long content everywhere

### Performance
- [ ] Record Performance profile
- [ ] Check CLS < 0.1
- [ ] Animations at 60fps

---

## Quick Fixes

### Text Overflow
```tsx
<CardTitle className="truncate" title={user.name}>
```

### Blocky Cards
```tsx
<Card className="w-full sm:max-w-md">  // Not w-[400px]
```

### Contrast Issues
```tsx
<span className="text-muted-foreground">  // Not text-gray-400
```

---

## Phase-Specific Warnings

| Area | Likely Pitfall | Mitigation |
|------|----------------|------------|
| Cards | Fixed widths | Use `max-w-*` |
| Typography | Breaking hierarchy | Define scale first |
| Colors | WCAG failure | Test every combo |
| Spacing | Arbitrary values | Only use scale |
| Components | Breaking accessibility | Test keyboard |

## Sources

- WCAG 2.2 Guidelines
- Radix UI Accessibility Documentation
- Web Vitals
- Tailwind CSS 4 Documentation
