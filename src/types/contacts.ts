export type ContactType = 'player' | 'donor' | 'coach'
export type Program = 'mens' | 'womens' | 'boys-youth' | 'girls-youth' | 'fundraising' | 'donor' | 'coaching'
export type PlayerStatus = 'candidate' | 'pending' | 'citizen'
export type ContactSource = 'csv-import' | 'interest-form' | 'manual'
export type Lineage = 'italian-citizen' | 'parent' | 'grandfather' | 'grandmother' | 'great-grandfather' | 'great-grandmother' | 'not-sure'
export type Position = 'attack' | 'midfield' | 'lsm' | 'defense' | 'goalie' | 'faceoff'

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
  position?: Position | null
  playerStatus?: PlayerStatus | null
  dateOfBirth?: string
  highSchool?: string
  professionalExperience?: string
  education?: string // Displayed as "College" in UI
  graduationYear?: number
  currentLocation?: string
  lineage?: Lineage | null
  highlightTape?: string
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
  program?: Program | string
  position?: Position | string
  playerStatus?: PlayerStatus
  dateOfBirth?: string
  highSchool?: string
  professionalExperience?: string
  education?: string // Maps to "College" column in CSV
  graduationYear?: string | number
  currentLocation?: string
  lineage?: Lineage | string
  highlightTape?: string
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

export interface PaginatedResponse<T> {
  docs: T[]
  totalDocs: number
  limit: number
  totalPages: number
  page: number
  pagingCounter: number
  hasPrevPage: boolean
  hasNextPage: boolean
  prevPage: number | null
  nextPage: number | null
}
