# Contact Database Schema

**Created:** 2026-01-22
**Purpose:** Define contact data structure for v1.1 Contact Management milestone

## Overview

Contacts will support two data input methods:
1. **Initial CSV import** - Bulk import of existing contacts
2. **Form submissions** - New contacts from Interest Form on Italia Lacrosse website

## Core Contact Type

```typescript
export interface Contact {
  id: number

  // Basic Info (required)
  firstName: string
  lastName: string
  email: string
  phone?: string

  // Contact Classification
  contactType: 'player' | 'donor' | 'coach'
  program?: 'mens' | 'womens' | null  // Only for players

  // Player-Specific Fields
  position?: string  // e.g., "Attack", "Midfield", "Defense", "Goalie"
  playerStatus?: 'candidate' | 'pending' | 'citizen' | null

  // Background Info
  education?: string  // School/University
  graduationYear?: number
  currentLocation?: string  // City, State
  lineage?: string  // Italian heritage details

  // Address (optional, for mailings)
  address?: {
    street?: string
    city?: string
    state?: string
    zip?: string
    country?: string
  }

  // Notes & History
  notes?: string  // Free-form notes
  internalNotes?: string  // Staff-only notes
  tags?: string[]  // For filtering (e.g., "2024-tryout", "donor-prospect")

  // Source Tracking
  source: 'csv-import' | 'interest-form' | 'manual'
  sourceFormSubmission?: number  // Reference to form submission ID if applicable

  // Metadata
  createdAt: string
  updatedAt: string
  createdBy?: {
    id: number
    email: string
  }
  lastContactedAt?: string  // Last time staff reached out
}
```

## Field Definitions

### Required Fields
- `firstName`, `lastName`, `email` - Core identity fields
- `contactType` - Classification (player/donor/coach)
- `source` - Where contact came from

### Player-Specific Fields
Only relevant when `contactType === 'player'`:
- `program` - Men's or Women's
- `position` - Playing position
- `playerStatus` - Recruitment pipeline stage

### Optional Fields
All other fields are optional to support partial data imports.

## Status Progression (Players Only)

```
candidate → pending → citizen
```

- **Candidate**: Initial interest, not yet formally considered
- **Pending**: Actively being recruited, paperwork in progress
- **Citizen**: Confirmed dual citizenship, eligible to play

## CSV Import Mapping

Expected CSV columns (flexible, case-insensitive):

| CSV Column | Maps To | Notes |
|------------|---------|-------|
| First Name / FirstName | `firstName` | Required |
| Last Name / LastName | `lastName` | Required |
| Email | `email` | Required, validated |
| Phone | `phone` | Optional, formatted |
| Type / Contact Type | `contactType` | Default: "player" |
| Program | `program` | "mens" or "womens" |
| Position | `position` | Free text |
| Status / Player Status | `playerStatus` | candidate/pending/citizen |
| School / Education | `education` | Free text |
| Graduation Year | `graduationYear` | Number |
| Location / City | `currentLocation` | Free text |
| Lineage / Heritage | `lineage` | Free text |
| Street Address | `address.street` | Optional |
| City | `address.city` | Optional |
| State | `address.state` | Optional |
| Zip / Postal Code | `address.zip` | Optional |
| Country | `address.country` | Default: "USA" |
| Notes | `notes` | Free text |
| Tags | `tags` | Comma-separated |

Import will:
- Set `source: 'csv-import'`
- Validate required fields
- Skip rows with invalid/missing required data
- Report import success/error counts

## Form Submission Integration

When Interest Form is submitted on website:

1. Form submission creates `FormSubmission` record
2. Backend webhook or frontend flow creates `Contact` record
3. Contact linked to submission via `sourceFormSubmission`

Interest Form fields map to contact:
```
Name → firstName, lastName (split)
Email → email
Phone → phone
Position → position
School → education
Program Interest → program
Heritage Info → lineage
Additional Notes → notes
```

Automatic settings:
- `contactType: 'player'` (default for Interest Form)
- `playerStatus: 'candidate'` (new submissions)
- `source: 'interest-form'`

## Database Implementation (Payload CMS)

### Collection: `contacts`

```typescript
// Payload collection config (for backend reference)
{
  slug: 'contacts',
  admin: {
    useAsTitle: 'lastName',
    defaultColumns: ['firstName', 'lastName', 'email', 'contactType', 'program'],
  },
  access: {
    read: () => true,  // Authenticated users
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  fields: [
    { name: 'firstName', type: 'text', required: true },
    { name: 'lastName', type: 'text', required: true },
    { name: 'email', type: 'email', required: true, unique: true },
    { name: 'phone', type: 'text' },
    {
      name: 'contactType',
      type: 'select',
      required: true,
      options: [
        { label: 'Player', value: 'player' },
        { label: 'Donor', value: 'donor' },
        { label: 'Coach', value: 'coach' },
      ],
      defaultValue: 'player',
    },
    {
      name: 'program',
      type: 'select',
      options: [
        { label: 'Men\'s', value: 'mens' },
        { label: 'Women\'s', value: 'womens' },
      ],
      admin: {
        condition: (data) => data.contactType === 'player',
      },
    },
    { name: 'position', type: 'text' },
    {
      name: 'playerStatus',
      type: 'select',
      options: [
        { label: 'Candidate', value: 'candidate' },
        { label: 'Pending', value: 'pending' },
        { label: 'Citizen', value: 'citizen' },
      ],
      admin: {
        condition: (data) => data.contactType === 'player',
      },
    },
    { name: 'education', type: 'text' },
    { name: 'graduationYear', type: 'number' },
    { name: 'currentLocation', type: 'text' },
    { name: 'lineage', type: 'textarea' },
    {
      name: 'address',
      type: 'group',
      fields: [
        { name: 'street', type: 'text' },
        { name: 'city', type: 'text' },
        { name: 'state', type: 'text' },
        { name: 'zip', type: 'text' },
        { name: 'country', type: 'text', defaultValue: 'USA' },
      ],
    },
    { name: 'notes', type: 'textarea' },
    { name: 'internalNotes', type: 'textarea' },
    { name: 'tags', type: 'array', fields: [{ name: 'tag', type: 'text' }] },
    {
      name: 'source',
      type: 'select',
      required: true,
      options: [
        { label: 'CSV Import', value: 'csv-import' },
        { label: 'Interest Form', value: 'interest-form' },
        { label: 'Manual Entry', value: 'manual' },
      ],
      defaultValue: 'manual',
    },
    {
      name: 'sourceFormSubmission',
      type: 'relationship',
      relationTo: 'form-submissions',
    },
    { name: 'lastContactedAt', type: 'date' },
    // createdAt, updatedAt, createdBy handled by Payload automatically
  ],
  timestamps: true,
}
```

## API Endpoints (Expected)

Following Payload conventions and existing API patterns:

```typescript
// Get all contacts (with filtering)
GET /api/contacts?limit=100&sort=-createdAt
GET /api/contacts?where[contactType][equals]=player
GET /api/contacts?where[program][equals]=mens
GET /api/contacts?where[playerStatus][equals]=candidate

// Get single contact
GET /api/contacts/{id}

// Create contact (manual or from form)
POST /api/contacts
Body: Contact (partial)

// Update contact
PATCH /api/contacts/{id}
Body: Contact (partial)

// Delete contact
DELETE /api/contacts/{id}

// Bulk import (custom endpoint)
POST /api/contacts/import
Body: { contacts: Contact[] }
Response: { success: number, failed: number, errors: string[] }
```

## Frontend Type Definition

Add to `src/types/forms.ts` (or new `src/types/contacts.ts`):

```typescript
export type ContactType = 'player' | 'donor' | 'coach'
export type Program = 'mens' | 'womens'
export type PlayerStatus = 'candidate' | 'pending' | 'citizen'
export type ContactSource = 'csv-import' | 'interest-form' | 'manual'

export interface ContactAddress {
  street?: string
  city?: string
  state?: string
  zip?: string
  country?: string
}

export interface Contact {
  id: number
  firstName: string
  lastName: string
  email: string
  phone?: string
  contactType: ContactType
  program?: Program | null
  position?: string
  playerStatus?: PlayerStatus | null
  education?: string
  graduationYear?: number
  currentLocation?: string
  lineage?: string
  address?: ContactAddress
  notes?: string
  internalNotes?: string
  tags?: string[]
  source: ContactSource
  sourceFormSubmission?: number
  createdAt: string
  updatedAt: string
  createdBy?: {
    id: number
    email: string
  }
  lastContactedAt?: string
}

// For CSV import
export interface ContactImportRow {
  firstName: string
  lastName: string
  email: string
  phone?: string
  contactType?: ContactType
  program?: Program
  position?: string
  playerStatus?: PlayerStatus
  education?: string
  graduationYear?: string | number
  currentLocation?: string
  lineage?: string
  street?: string
  city?: string
  state?: string
  zip?: string
  country?: string
  notes?: string
  tags?: string  // Comma-separated in CSV
}

export interface ContactImportResult {
  success: number
  failed: number
  errors: Array<{
    row: number
    error: string
    data: Partial<ContactImportRow>
  }>
}
```

## Validation Rules

### Email
- Valid email format
- Unique across all contacts
- Case-insensitive comparison

### Phone
- Optional
- No strict format (international flexibility)
- Display with formatting in UI

### Required Fields
- firstName, lastName, email, contactType, source

### Conditional Requirements
- If `contactType === 'player'`, recommend (but don't require) `program`
- If `playerStatus` is set, require `contactType === 'player'`

### Status Transitions
- Can only move forward in status progression (candidate → pending → citizen)
- Can move backward only with staff permission (not automatic)

## Display Formatting

### Full Name
```typescript
const fullName = `${contact.firstName} ${contact.lastName}`
```

### Display Location
```typescript
// Prefer address.city/state if available, else currentLocation
const location = contact.address?.city && contact.address?.state
  ? `${contact.address.city}, ${contact.address.state}`
  : contact.currentLocation || 'Unknown'
```

### Status Badge
```typescript
const statusColors = {
  candidate: 'bg-slate-100 text-slate-700',
  pending: 'bg-blue-100 text-blue-700',
  citizen: 'bg-green-100 text-green-700',
}
```

## Migration Notes

### Initial CSV Import
1. User uploads CSV via dashboard
2. Frontend parses CSV, maps columns
3. Shows preview with validation errors
4. User confirms import
5. API creates contacts in batch
6. Shows success/failure summary

### Form Integration (Future)
When Interest Form is added to website:
1. Form submits to Payload API (creates FormSubmission)
2. Backend hook creates Contact record automatically
3. Dashboard shows new contact in "Candidates" list
4. Staff can review and update status

## Related Documents

- `PROJECT.md` - Contact management requirements
- `src/types/forms.ts` - Existing type patterns
- `src/lib/api-client.ts` - API integration patterns

---
*Schema defined: 2026-01-22*
*Ready for implementation in v1.1 Contact Management milestone*
