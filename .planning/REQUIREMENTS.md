# Requirements: Italia Dashboard UI Refresh

**Defined:** 2026-01-22
**Core Value:** Staff can quickly create professional forms and manage submissions without technical knowledge — the interface should feel polished and intuitive, not like a developer tool.

## v1 Requirements (UI Refresh Milestone)

### Theme Foundation

- [x] **THEME-01**: Brand colors (navy, azzurro) exposed as Tailwind utilities
- [x] **THEME-02**: Typography scale established with clear hierarchy
- [x] **THEME-03**: Consistent spacing using design token scale
- [x] **THEME-04**: Dark mode works correctly with all theme changes

### Card Styling

- [x] **CARD-01**: Cards use flexible widths, no fixed pixel values
- [x] **CARD-02**: Consistent card padding using design scale (p-6 default)
- [x] **CARD-03**: Subtle hover states (shadow, slight lift)
- [x] **CARD-04**: Text overflow handled with truncation/line-clamp

### Typography

- [x] **TYPE-01**: Page titles use consistent h1 styling (text-3xl font-bold)
- [x] **TYPE-02**: Card titles properly sized (text-lg font-semibold)
- [x] **TYPE-03**: Secondary text uses muted-foreground consistently
- [x] **TYPE-04**: No arbitrary font sizes (use scale only)

### Forms List Page

- [x] **LIST-01**: Form cards display cleanly at all viewport sizes
- [x] **LIST-02**: Long form titles truncate with tooltip
- [x] **LIST-03**: Empty state guides user to create first form
- [x] **LIST-04**: Loading state shows skeleton cards

### Form Builder Page

- [x] **BUILD-01**: Field cards have consistent styling
- [x] **BUILD-02**: Drag-and-drop feedback is clear and visible
- [x] **BUILD-03**: Form preview matches final submission view
- [x] **BUILD-04**: Save/publish actions have clear visual states

### Submissions Table

- [x] **TABLE-01**: Table rows have hover states
- [x] **TABLE-02**: Long content truncates appropriately
- [x] **TABLE-03**: Status badges use semantic colors
- [x] **TABLE-04**: Empty state provides guidance

### Sidebar & Header

- [x] **NAV-01**: Active navigation item clearly indicated
- [x] **NAV-02**: Sidebar collapse/expand works smoothly
- [x] **NAV-03**: Header actions properly aligned
- [x] **NAV-04**: Brand presence in sidebar (colors, optional logo)

### Responsive Design

- [x] **RESP-01**: Dashboard usable at 320px width (mobile)
- [x] **RESP-02**: No horizontal scroll at any viewport
- [x] **RESP-03**: Touch targets minimum 44x44px
- [x] **RESP-04**: Cards stack properly on mobile

## v2 Requirements (Future)

Deferred to future milestone. Not in current roadmap.

### Advanced Interactions
- **INTERACT-01**: Stagger animations on list items
- **INTERACT-02**: Optimistic updates for status changes
- **INTERACT-03**: Inline form field validation
- **INTERACT-04**: Enhanced micro-interactions throughout

### Extended Theming
- **THEME-05**: Distinctive font family (Plus Jakarta Sans or similar)
- **THEME-06**: Brand gradient accents
- **THEME-07**: Custom focus ring styling

## Out of Scope

Explicitly excluded from UI refresh. Future milestones.

| Feature | Reason |
|---------|--------|
| Contact management | Future milestone per research doc |
| Project management | Future milestone per research doc |
| Conditional form logic | Future milestone |
| Multi-page forms | Future milestone |
| Additional field types | Future milestone |
| Form templates library | Future milestone |
| Real-time collaboration | Future milestone |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| THEME-01 | Phase 1 | Done |
| THEME-02 | Phase 1 | Done |
| THEME-03 | Phase 1 | Done |
| THEME-04 | Phase 1 | Done |
| TYPE-01 | Phase 1 | Done |
| TYPE-02 | Phase 1 | Done |
| TYPE-03 | Phase 1 | Done |
| TYPE-04 | Phase 1 | Done |
| CARD-01 | Phase 2 | Done |
| CARD-02 | Phase 2 | Done |
| CARD-03 | Phase 2 | Done |
| CARD-04 | Phase 2 | Done |
| LIST-01 | Phase 2 | Done |
| LIST-02 | Phase 2 | Done |
| LIST-03 | Phase 2 | Done |
| LIST-04 | Phase 2 | Done |
| BUILD-01 | Phase 3 | Done |
| BUILD-02 | Phase 3 | Done |
| BUILD-03 | Phase 3 | Done |
| BUILD-04 | Phase 3 | Done |
| TABLE-01 | Phase 3 | Done |
| TABLE-02 | Phase 3 | Done |
| TABLE-03 | Phase 3 | Done |
| TABLE-04 | Phase 3 | Done |
| NAV-01 | Phase 4 | Done |
| NAV-02 | Phase 4 | Done |
| NAV-03 | Phase 4 | Done |
| NAV-04 | Phase 4 | Done |
| RESP-01 | Phase 4 | Done |
| RESP-02 | Phase 4 | Done |
| RESP-03 | Phase 4 | Done |
| RESP-04 | Phase 4 | Done |

**Coverage:**
- v1 requirements: 32 total
- Mapped to phases: 32
- Unmapped: 0 ✓

---
*Requirements defined: 2026-01-22*
*Last updated: 2026-01-22 after initial definition*
