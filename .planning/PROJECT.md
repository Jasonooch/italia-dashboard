# Italia Dashboard

## What This Is

A form builder dashboard for Italia Lacrosse that enables creating, managing, and collecting submissions from custom forms. Connected to a Payload CMS backend for data persistence and user authentication. Currently undergoing a UI refresh to modernize the interface and improve the form building experience.

## Core Value

Staff can quickly create professional forms and manage submissions without technical knowledge — the interface should feel polished and intuitive, not like a developer tool.

## Requirements

### Validated

<!-- Shipped and confirmed working. -->

- ✓ User authentication with JWT tokens — existing
- ✓ Create, edit, and delete forms — existing
- ✓ Form builder with drag-and-drop field reordering — existing
- ✓ 8 field types (text, email, phone, textarea, select, checkbox, number, date) — existing
- ✓ Locked Name/Email fields on forms — existing
- ✓ Form preview mode — existing
- ✓ View and manage form submissions — existing
- ✓ Export submissions to CSV — existing
- ✓ Dashboard with collapsible sidebar navigation — existing

### Active

<!-- Current scope: UI refresh milestone -->

- [ ] Consistent shadcn/ui components across entire dashboard
- [ ] Custom theme with distinctive fonts (not Inter/Roboto/Arial)
- [ ] Committed color palette that feels intentional
- [ ] Fix text overflow issues throughout
- [ ] Refine card styling (less blocky, better spacing)
- [ ] Polish forms list page
- [ ] Polish form builder page
- [ ] Polish submissions table
- [ ] Polish sidebar and header
- [ ] Proper typography scale and hierarchy
- [ ] Consistent spacing using 8px grid system
- [ ] Responsive design refinements

### Out of Scope

<!-- Future milestones — not this refresh -->

- Contact management system — future milestone per research doc
- Project management / task tracking — future milestone per research doc
- Conditional logic in forms (show/hide fields) — future milestone
- Multi-page forms — future milestone
- Additional field types beyond current 8 — future milestone
- Form templates library — future milestone
- Save & resume for form submissions — future milestone
- Real-time collaboration features — future milestone
- Comments and @mentions — future milestone
- Multiple project views (Kanban, Gantt, Calendar) — future milestone
- Workflow automation — future milestone

## Context

**Existing codebase:** Next.js 16 + React 19 + TypeScript + Tailwind CSS 4. Already has shadcn/ui components installed in `src/components/ui/` but usage is inconsistent and styling needs refinement.

**Backend:** Remote Payload CMS at `italia-lacrosse-payload.jasonorlando14.workers.dev`. Authentication via JWT in HttpOnly cookies.

**Current issues identified:**
- Cards feel "blocky" — need softer styling, better proportions
- Text overflow in various places
- Inconsistent component usage
- Generic aesthetic (Inter font, default shadcn theme)

**Design direction:** Following Anthropic's frontend design skill principles — distinctive typography, committed color palette, intentional spatial composition. But adapted for dashboard context: functional and usable, not experimental. shadcn components provide the foundation, custom theme provides the personality.

**Long-term vision:** This dashboard will evolve into a Monday/ClickUp/Notion-style workspace with contact management, project management, and collaboration features. The UI refresh establishes the visual foundation for that future work.

## Constraints

- **Tech stack**: Must use existing Next.js + shadcn/ui + Tailwind setup — no framework changes
- **Backend**: Cannot modify Payload CMS backend — frontend-only changes
- **Functionality**: All existing features must continue working — this is a visual refresh, not a rewrite
- **Accessibility**: Maintain or improve accessibility — shadcn components help here

## Key Decisions

<!-- Decisions that constrain future work. Add throughout project lifecycle. -->

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| shadcn/ui + custom theme | Balance consistency (shadcn patterns) with distinctiveness (custom fonts/colors) | — Pending |
| Dashboard-appropriate design | Follow Anthropic design principles but adapted for tool UI, not marketing site | — Pending |

---
*Last updated: 2026-01-22 after initialization*
