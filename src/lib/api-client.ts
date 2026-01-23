import type { Form, FormSubmission, PaginatedResponse, AuthResponse, User } from '@/types/forms'
import type { Contact } from '@/types/contacts'

const API_URL = process.env.NEXT_PUBLIC_PAYLOAD_API_URL || 'https://italia-lacrosse-payload.jasonorlando14.workers.dev'

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  body?: unknown
  token?: string
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', body, token } = options

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  }

  if (token) {
    headers['Authorization'] = `JWT ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }))
    throw new Error(error.message || `API error: ${response.status}`)
  }

  return response.json()
}

// Auth
export async function login(email: string, password: string): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/api/users/login', {
    method: 'POST',
    body: { email, password },
  })
}

export async function getMe(token: string): Promise<{ user: User | null }> {
  return apiRequest<{ user: User | null }>('/api/users/me', { token })
}

// Forms
export async function getForms(token: string): Promise<PaginatedResponse<Form>> {
  return apiRequest<PaginatedResponse<Form>>('/api/forms?limit=100&sort=-createdAt', { token })
}

export async function getForm(id: number | string, token: string): Promise<Form> {
  return apiRequest<Form>(`/api/forms/${id}`, { token })
}

export async function getFormBySlug(slug: string, token?: string): Promise<PaginatedResponse<Form>> {
  const endpoint = `/api/forms?where[slug][equals]=${slug}&limit=1`
  return apiRequest<PaginatedResponse<Form>>(endpoint, { token })
}

export async function createForm(
  data: Partial<Form>,
  token: string
): Promise<{ doc: Form }> {
  return apiRequest<{ doc: Form }>('/api/forms', {
    method: 'POST',
    body: data,
    token,
  })
}

export async function updateForm(
  id: number | string,
  data: Partial<Form>,
  token: string
): Promise<{ doc: Form }> {
  return apiRequest<{ doc: Form }>(`/api/forms/${id}`, {
    method: 'PATCH',
    body: data,
    token,
  })
}

export async function deleteForm(id: number | string, token: string): Promise<void> {
  await apiRequest(`/api/forms/${id}`, {
    method: 'DELETE',
    token,
  })
}

// Submissions
export async function getSubmissions(
  formId: number | string,
  token: string
): Promise<PaginatedResponse<FormSubmission>> {
  return apiRequest<PaginatedResponse<FormSubmission>>(
    `/api/form-submissions?where[form][equals]=${formId}&limit=100&sort=-submittedAt`,
    { token }
  )
}

export async function getSubmission(
  id: number | string,
  token: string
): Promise<FormSubmission> {
  return apiRequest<FormSubmission>(`/api/form-submissions/${id}`, { token })
}

export async function createSubmission(
  data: {
    form: number
    submissionData: Record<string, unknown>
  },
  token?: string
): Promise<{ doc: FormSubmission }> {
  return apiRequest<{ doc: FormSubmission }>('/api/form-submissions', {
    method: 'POST',
    body: {
      ...data,
      status: 'pending',
      submittedAt: new Date().toISOString(),
    },
    token,
  })
}

export async function updateSubmissionStatus(
  id: number | string,
  status: FormSubmission['status'],
  token: string
): Promise<{ doc: FormSubmission }> {
  return apiRequest<{ doc: FormSubmission }>(`/api/form-submissions/${id}`, {
    method: 'PATCH',
    body: { status },
    token,
  })
}

export async function deleteSubmission(
  id: number | string,
  token: string
): Promise<void> {
  await apiRequest(`/api/form-submissions/${id}`, {
    method: 'DELETE',
    token,
  })
}

// Contacts
export async function getContacts(
  token: string,
  filters?: {
    contactType?: string
    program?: string
    playerStatus?: string
  }
): Promise<PaginatedResponse<Contact>> {
  let endpoint = '/api/contacts?limit=100&sort=-createdAt'

  if (filters?.contactType) {
    endpoint += `&where[contactType][equals]=${filters.contactType}`
  }
  if (filters?.program) {
    endpoint += `&where[program][equals]=${filters.program}`
  }
  if (filters?.playerStatus) {
    endpoint += `&where[playerStatus][equals]=${filters.playerStatus}`
  }

  return apiRequest<PaginatedResponse<Contact>>(endpoint, { token })
}

export async function getContact(id: number | string, token: string): Promise<Contact> {
  return apiRequest<Contact>(`/api/contacts/${id}`, { token })
}

export async function createContact(
  data: Partial<Contact>,
  token: string
): Promise<{ doc: Contact }> {
  return apiRequest<{ doc: Contact }>('/api/contacts', {
    method: 'POST',
    body: data,
    token,
  })
}

export async function updateContact(
  id: number | string,
  data: Partial<Contact>,
  token: string
): Promise<{ doc: Contact }> {
  return apiRequest<{ doc: Contact }>(`/api/contacts/${id}`, {
    method: 'PATCH',
    body: data,
    token,
  })
}

export async function deleteContact(id: number | string, token: string): Promise<void> {
  await apiRequest(`/api/contacts/${id}`, {
    method: 'DELETE',
    token,
  })
}
