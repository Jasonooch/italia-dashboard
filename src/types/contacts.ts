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
  tags?: string // Comma-separated in CSV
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
