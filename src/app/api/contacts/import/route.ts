import { NextRequest, NextResponse } from 'next/server'
import { getToken } from '@/lib/auth'
import type { Contact, ContactImportRow, ContactImportResult } from '@/types/contacts'

const API_URL = process.env.NEXT_PUBLIC_PAYLOAD_API_URL || 'https://italia-lacrosse-payload.jasonorlando14.workers.dev'

function normalizeProgram(value: string): string | undefined {
  const normalized = value.toLowerCase().trim()
  const mapping: Record<string, string> = {
    'men\'s': 'mens',
    'mens': 'mens',
    'men': 'mens',
    'women\'s': 'womens',
    'womens': 'womens',
    'women': 'womens',
    'boys youth': 'boys-youth',
    'boys-youth': 'boys-youth',
    'girls youth': 'girls-youth',
    'girls-youth': 'girls-youth',
    'fundraising': 'fundraising',
    'donor': 'donor',
    'coaching': 'coaching',
    'coach': 'coaching',
  }
  return mapping[normalized]
}

function normalizePosition(value: string): string | undefined {
  const normalized = value.toLowerCase().trim()
  const mapping: Record<string, string> = {
    'attack': 'attack',
    'midfield': 'midfield',
    'midfielder': 'midfield',
    'lsm': 'lsm',
    'defense': 'defense',
    'goalie': 'goalie',
    'goalkeeper': 'goalie',
    'faceoff': 'faceoff',
    'face off': 'faceoff',
    'face-off': 'faceoff',
    'fogo': 'faceoff',
  }
  return mapping[normalized]
}

function normalizeLineage(value: string): string | undefined {
  const normalized = value.toLowerCase().trim()
  const mapping: Record<string, string> = {
    'i am an italian citizen': 'italian-citizen',
    'italian citizen': 'italian-citizen',
    'citizen': 'italian-citizen',
    'parent': 'parent',
    'grandfather': 'grandfather',
    'grandmother': 'grandmother',
    'great-grandfather': 'great-grandfather',
    'great grandfather': 'great-grandfather',
    'great-grandmother': 'great-grandmother',
    'great grandmother': 'great-grandmother',
    'i\'m not sure': 'not-sure',
    'not sure': 'not-sure',
    'unknown': 'not-sure',
  }
  return mapping[normalized]
}

function normalizeContactData(row: ContactImportRow): Partial<Contact> {
  const contact: Partial<Contact> = {
    firstName: row.firstName,
    lastName: row.lastName,
    email: row.email,
    phone: row.phone,
    contactType: row.contactType || 'player',
    source: 'csv-import',
  }

  // Player fields with value normalization
  if (row.program) {
    const normalized = normalizeProgram(String(row.program))
    if (normalized) contact.program = normalized as any
  }

  if (row.position) {
    const normalized = normalizePosition(String(row.position))
    if (normalized) contact.position = normalized as any
  }

  if (row.playerStatus) contact.playerStatus = row.playerStatus

  if (row.lineage) {
    const normalized = normalizeLineage(String(row.lineage))
    if (normalized) contact.lineage = normalized as any
  }

  // New fields
  if (row.dateOfBirth) contact.dateOfBirth = String(row.dateOfBirth)
  if (row.highSchool) contact.highSchool = String(row.highSchool)
  if (row.professionalExperience) contact.professionalExperience = String(row.professionalExperience)
  if (row.highlightTape) contact.highlightTape = String(row.highlightTape)

  // College (stored as education in Payload)
  if (row.education) contact.education = String(row.education)
  if (row.graduationYear) {
    const year = typeof row.graduationYear === 'string'
      ? parseInt(row.graduationYear, 10)
      : row.graduationYear
    if (!isNaN(year)) contact.graduationYear = year
  }

  // Location
  if (row.currentLocation) contact.currentLocation = row.currentLocation

  // Address
  if (row.street || row.city || row.state || row.zip || row.country) {
    contact.address = {
      street: row.street,
      city: row.city,
      state: row.state,
      zip: row.zip,
      country: row.country || 'USA',
    }
  }

  // Notes and tags
  if (row.notes) contact.notes = row.notes
  if (row.tags) {
    contact.tags = row.tags.split(',').map(t => t.trim()).filter(Boolean)
  }

  return contact
}

export async function POST(request: NextRequest) {
  const token = await getToken()

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { contacts } = await request.json() as { contacts: ContactImportRow[] }

    const result: ContactImportResult = {
      success: 0,
      failed: 0,
      errors: [],
    }

    for (let i = 0; i < contacts.length; i++) {
      const row = contacts[i]

      // Validate required fields
      const missingFields = []
      if (!row.firstName || row.firstName === '') missingFields.push('firstName')
      if (!row.lastName || row.lastName === '') missingFields.push('lastName')
      if (!row.email || row.email === '') missingFields.push('email')

      if (missingFields.length > 0) {
        result.failed++
        result.errors.push({
          row: i + 1,
          error: `Missing required fields: ${missingFields.join(', ')}`,
          data: row,
        })
        continue
      }

      try {
        const contactData = normalizeContactData(row)

        const response = await fetch(`${API_URL}/api/contacts`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `JWT ${token}`,
          },
          body: JSON.stringify(contactData),
        })

        if (!response.ok) {
          const error = await response.json().catch(() => ({ message: 'Failed to create contact' }))
          throw new Error(error.message || 'Failed to create contact')
        }

        result.success++
      } catch (error) {
        result.failed++
        result.errors.push({
          row: i + 1,
          error: error instanceof Error ? error.message : 'Unknown error',
          data: row,
        })
      }
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error importing contacts:', error)
    return NextResponse.json(
      { error: 'Failed to import contacts' },
      { status: 500 }
    )
  }
}
