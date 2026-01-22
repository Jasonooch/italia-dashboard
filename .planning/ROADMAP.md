# Roadmap: Italia Dashboard UI Refresh

**Created:** 2026-01-22
**Milestone:** UI Refresh v1
**Goal:** Transform dashboard from generic to polished, intentional design

## Overview

4 phases to complete UI refresh milestone. Each phase is independently valuable and can be shipped.

```
Phase 1: Theme Foundation     → Establish design system
Phase 2: Cards & Lists        → Fix "blocky" feel, overflow
Phase 3: Builder & Tables     → Polish form building experience
Phase 4: Navigation & Polish  → Complete the refresh
```

---

## Phase 1: Theme Foundation

**Goal:** Establish consistent design tokens and typography system

**Requirements covered:** THEME-01, THEME-02, THEME-03, THEME-04, TYPE-01, TYPE-02, TYPE-03, TYPE-04

### Tasks

1. **Expose brand colors to Tailwind**
   - Add `--color-navy` and `--color-azz` to `@theme inline` in globals.css
   - Test utilities work: `bg-navy`, `text-azz`, `border-navy`

2. **Establish typography scale**
   - Update CardTitle to `text-lg font-semibold`
   - Verify page headers use `text-3xl font-bold`
   - Audit for arbitrary font sizes, replace with scale

3. **Audit spacing consistency**
   - Search for arbitrary spacing values
   - Replace with design token scale
   - Document standard patterns

4. **Verify dark mode**
   - Test all theme changes in dark mode
   - Ensure brand colors work in both modes

### Success Criteria
- [ ] Can use `className="bg-navy text-azz"` anywhere
- [ ] Typography hierarchy visually clear
- [ ] No arbitrary spacing values
- [ ] Dark mode fully functional

### Research Reference
- `.planning/research/STACK.md` — Token implementation
- `.planning/research/ARCHITECTURE.md` — @theme directive usage

---

## Phase 2: Cards & Lists

**Goal:** Fix "blocky" cards and text overflow, polish forms list page

**Requirements covered:** CARD-01, CARD-02, CARD-03, CARD-04, LIST-01, LIST-02, LIST-03, LIST-04

### Tasks

1. **Audit card widths**
   - Find all fixed-width cards (`w-[Npx]`)
   - Replace with flexible widths (`w-full max-w-md`)

2. **Standardize card styling**
   - Consistent padding (p-6 default)
   - Add subtle hover: `hover:shadow-md hover:-translate-y-0.5`
   - Update Card component or usage sites

3. **Fix text overflow everywhere**
   - Add `truncate` to card titles with `title` attribute
   - Use `line-clamp-2` for descriptions
   - Handle flex layouts with `min-w-0`

4. **Polish forms list page**
   - Loading state with skeleton cards
   - Empty state with CTA
   - Responsive card grid

### Success Criteria
- [ ] No fixed-width cards
- [ ] Cards feel less "blocky" with hover states
- [ ] No text overflow issues visible
- [ ] Forms list works at 320px width

### Research Reference
- `.planning/research/FEATURES.md` — Card patterns
- `.planning/research/PITFALLS.md` — Overflow solutions

---

## Phase 3: Builder & Tables

**Goal:** Polish form builder and submissions table experience

**Requirements covered:** BUILD-01, BUILD-02, BUILD-03, BUILD-04, TABLE-01, TABLE-02, TABLE-03, TABLE-04

### Tasks

1. **Form builder field cards**
   - Consistent styling with main card patterns
   - Clear drag-and-drop affordances
   - Proper spacing between fields

2. **Drag-and-drop feedback**
   - Clear drop zone styling
   - Visual feedback on drag start
   - Smooth animations

3. **Submissions table polish**
   - Add hover states to rows
   - Truncate long content in cells
   - Implement semantic status badge colors

4. **Empty/loading states**
   - Table skeleton while loading
   - Empty state with guidance
   - Error states if API fails

### Success Criteria
- [ ] Field cards match design system
- [ ] Drag-and-drop feels responsive
- [ ] Table is scannable with clear hierarchy
- [ ] Status badges use consistent colors

### Research Reference
- `.planning/research/FEATURES.md` — Table and form patterns
- `.planning/research/PITFALLS.md` — Accessibility preservation

---

## Phase 4: Navigation & Final Polish

**Goal:** Complete the refresh with navigation polish and responsive verification

**Requirements covered:** NAV-01, NAV-02, NAV-03, NAV-04, RESP-01, RESP-02, RESP-03, RESP-04

### Tasks

1. **Sidebar styling**
   - Verify active state indication
   - Smooth collapse/expand transitions
   - Brand color presence

2. **Header refinements**
   - Action alignment
   - User menu styling
   - Mobile header behavior

3. **Responsive audit**
   - Test all pages at 320px, 375px, 768px, 1024px
   - Fix any horizontal scroll
   - Verify touch targets

4. **Final polish pass**
   - Focus states visible and styled
   - Loading states everywhere needed
   - Consistent micro-interactions

### Success Criteria
- [ ] Navigation clearly shows current location
- [ ] Sidebar works well collapsed and expanded
- [ ] Dashboard fully usable on mobile
- [ ] No horizontal scroll at any size

### Research Reference
- `.planning/research/FEATURES.md` — Navigation patterns
- `.planning/research/PITFALLS.md` — Responsive testing protocol

---

## Milestone Completion Criteria

**UI Refresh is complete when:**

1. **Visual consistency** — All pages feel cohesive
2. **No overflow** — Text handled everywhere
3. **Responsive** — Works 320px to 1920px
4. **Accessible** — Keyboard navigation, contrast pass
5. **Dark mode** — Fully functional

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Breaking existing functionality | Test each feature after changes |
| Accessibility regression | Keyboard test after each phase |
| Dark mode breaks | Verify both modes in each phase |
| Responsive breaks | Test at 320px throughout |

## Dependencies

- Phase 1 must complete before Phase 2 (theme foundation needed)
- Phases 2, 3, 4 can overlap with care
- No external dependencies

---

## Post-Milestone

After UI refresh, proceed to next milestone:
- `/gsd:new-milestone` to plan contact management or project management features
- Refer to research doc for long-term vision

---
*Roadmap created: 2026-01-22*
*Last updated: 2026-01-22 after initial planning*
