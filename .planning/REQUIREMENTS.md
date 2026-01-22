# Requirements: Italia Dashboard UI Refresh

**Defined:** 2026-01-22
**Core Value:** Staff can quickly create professional forms and manage submissions without technical knowledge — the interface should feel polished and intuitive, not like a developer tool.

## v1 Requirements (UI Refresh Milestone)

### Theme Foundation

- [ ] **THEME-01**: Brand colors (navy, azzurro) exposed as Tailwind utilities
- [ ] **THEME-02**: Typography scale established with clear hierarchy
- [ ] **THEME-03**: Consistent spacing using design token scale
- [ ] **THEME-04**: Dark mode works correctly with all theme changes

### Card Styling

- [ ] **CARD-01**: Cards use flexible widths, no fixed pixel values
- [ ] **CARD-02**: Consistent card padding using design scale (p-6 default)
- [ ] **CARD-03**: Subtle hover states (shadow, slight lift)
- [ ] **CARD-04**: Text overflow handled with truncation/line-clamp

### Typography

- [ ] **TYPE-01**: Page titles use consistent h1 styling (text-3xl font-bold)
- [ ] **TYPE-02**: Card titles properly sized (text-lg font-semibold)
- [ ] **TYPE-03**: Secondary text uses muted-foreground consistently
- [ ] **TYPE-04**: No arbitrary font sizes (use scale only)

### Forms List Page

- [ ] **LIST-01**: Form cards display cleanly at all viewport sizes
- [ ] **LIST-02**: Long form titles truncate with tooltip
- [ ] **LIST-03**: Empty state guides user to create first form
- [ ] **LIST-04**: Loading state shows skeleton cards

### Form Builder Page

- [ ] **BUILD-01**: Field cards have consistent styling
- [ ] **BUILD-02**: Drag-and-drop feedback is clear and visible
- [ ] **BUILD-03**: Form preview matches final submission view
- [ ] **BUILD-04**: Save/publish actions have clear visual states

### Submissions Table

- [ ] **TABLE-01**: Table rows have hover states
- [ ] **TABLE-02**: Long content truncates appropriately
- [ ] **TABLE-03**: Status badges use semantic colors
- [ ] **TABLE-04**: Empty state provides guidance

### Sidebar & Header

- [ ] **NAV-01**: Active navigation item clearly indicated
- [ ] **NAV-02**: Sidebar collapse/expand works smoothly
- [ ] **NAV-03**: Header actions properly aligned
- [ ] **NAV-04**: Brand presence in sidebar (colors, optional logo)

### Responsive Design

- [ ] **RESP-01**: Dashboard usable at 320px width (mobile)
- [ ] **RESP-02**: No horizontal scroll at any viewport
- [ ] **RESP-03**: Touch targets minimum 44x44px
- [ ] **RESP-04**: Cards stack properly on mobile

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
| THEME-01 | Phase 1 | Pending |
| THEME-02 | Phase 1 | Pending |
| THEME-03 | Phase 1 | Pending |
| THEME-04 | Phase 1 | Pending |
| TYPE-01 | Phase 1 | Pending |
| TYPE-02 | Phase 1 | Pending |
| TYPE-03 | Phase 1 | Pending |
| TYPE-04 | Phase 1 | Pending |
| CARD-01 | Phase 2 | Pending |
| CARD-02 | Phase 2 | Pending |
| CARD-03 | Phase 2 | Pending |
| CARD-04 | Phase 2 | Pending |
| LIST-01 | Phase 2 | Pending |
| LIST-02 | Phase 2 | Pending |
| LIST-03 | Phase 2 | Pending |
| LIST-04 | Phase 2 | Pending |
| BUILD-01 | Phase 3 | Pending |
| BUILD-02 | Phase 3 | Pending |
| BUILD-03 | Phase 3 | Pending |
| BUILD-04 | Phase 3 | Pending |
| TABLE-01 | Phase 3 | Pending |
| TABLE-02 | Phase 3 | Pending |
| TABLE-03 | Phase 3 | Pending |
| TABLE-04 | Phase 3 | Pending |
| NAV-01 | Phase 4 | Pending |
| NAV-02 | Phase 4 | Pending |
| NAV-03 | Phase 4 | Pending |
| NAV-04 | Phase 4 | Pending |
| RESP-01 | Phase 4 | Pending |
| RESP-02 | Phase 4 | Pending |
| RESP-03 | Phase 4 | Pending |
| RESP-04 | Phase 4 | Pending |

**Coverage:**
- v1 requirements: 32 total
- Mapped to phases: 32
- Unmapped: 0 ✓

---
*Requirements defined: 2026-01-22*
*Last updated: 2026-01-22 after initial definition*
