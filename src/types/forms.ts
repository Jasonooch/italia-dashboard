// Form field types
export type FieldType =
  | 'text'
  | 'email'
  | 'phone'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'number'
  | 'date'

export interface FieldOption {
  label: string
  value: string
}

export interface FormField {
  id: string
  type: FieldType
  name: string
  label: string
  placeholder?: string
  required: boolean
  locked?: boolean // For Name/Email fields that can't be removed
  options?: FieldOption[] // For select fields
  validation?: {
    min?: number
    max?: number
    pattern?: string
    message?: string
  }
}

export interface Form {
  id: number
  title: string
  slug: string
  description?: string
  fields: FormField[]
  isActive: boolean
  isPublic: boolean
  createContact?: boolean
  contactType?: 'player' | 'donor' | 'coach'
  contactFieldMapping?: Record<string, string>
  createdBy?: {
    id: number
    email: string
  }
  createdAt: string
  updatedAt: string
}

export interface FormSubmission {
  id: number
  form: Form | number
  submissionData: Record<string, unknown>
  status: 'pending' | 'reviewed' | 'processed' | 'spam' | 'test'
  submittedAt: string
  ipAddress?: string
  createdAt: string
  updatedAt: string
}

export interface User {
  id: number
  email: string
  name?: string
  role?: string
}

export interface AuthResponse {
  user: User
  token: string
  exp: number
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
