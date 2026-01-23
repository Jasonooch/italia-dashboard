# Italia Dashboard

## What This Is

A form builder and contact management dashboard for Italia Lacrosse that enables creating custom forms, managing submissions, and tracking player recruitment pipelines. Connected to a Payload CMS backend for data persistence and user authentication.

## Core Value

Staff can quickly create professional forms and manage submissions without technical knowledge — the interface should feel polished and intuitive, not like a developer tool.

## Requirements

### Validated

<!-- Shipped and confirmed working. -->

- ✓ User authentication with JWT tokens — v1.0
- ✓ Create, edit, and delete forms — v1.0
- ✓ Form builder with drag-and-drop field reordering — v1.0
- ✓ 8 field types (text, email, phone, textarea, select, checkbox, number, date) — v1.0
- ✓ Locked Name/Email fields on forms — v1.0
- ✓ Form preview mode — v1.0
- ✓ View and manage form submissions — v1.0
- ✓ Export submissions to CSV — v1.0
- ✓ Dashboard with collapsible sidebar navigation — v1.0
- ✓ Consistent shadcn/ui components across entire dashboard — v1.0 UI Refresh
- ✓ Custom theme with Italia Lacrosse brand colors — v1.0 UI Refresh
- ✓ Proper typography scale and hierarchy — v1.0 UI Refresh
- ✓ Responsive design (320px to desktop) — v1.0 UI Refresh

## Current Milestone: v1.1 Contact Management

**Goal:** Build CRM for player recruitment pipeline with status tracking and program organization.

**Target features:**
- Contact database with CSV import
- Contact types: Player, Donor, Coach
- Men's and Women's program views
- Players Pool with status progression (Candidate → Pending → Citizen)
- Heritage Team tracking
- Contact detail sheets with notes and edit capabilities
- Filterable and sortable contact tables

### Active

<!-- Current scope: Contact management milestone -->

- [ ] Contact database with comprehensive fields (name, email, phone, position, education, lineage, address, notes)
- [ ] CSV import for bulk contact creation
- [ ] Main contacts list with filtering and sorting
- [ ] Contact detail sheet with inline editing
- [ ] Notes/history tracking on contacts
- [ ] Contact type assignment (Player, Donor, Coach)
- [ ] Men's Program section with Players Pool and Heritage Team
- [ ] Women's Program section with Players Pool and Heritage Team
- [ ] Donors section
- [ ] Coaches section
- [ ] Status progression tracking (Candidate → Pending → Citizen)
- [ ] Heritage Team assignment

### Out of Scope

<!-- Future milestones — not this contact management release -->

- API integration for Interest Form on website — deferred until website is built
- Advanced contact search/filtering (saved filters, complex queries) — v1.2+
- Email integration (send emails from dashboard) — future milestone
- Document/file attachments to contacts — future milestone
- Project management / task tracking — future milestone
- Conditional logic in forms (show/hide fields) — future milestone
- Multi-page forms — future milestone
- Additional field types beyond current 8 — future milestone
- Form templates library — future milestone
- Save & resume for form submissions — future milestone
- Real-time collaboration features — future milestone
- Comments and @mentions — future milestone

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
*Last updated: 2026-01-22 after v1.1 Contact Management milestone start*
