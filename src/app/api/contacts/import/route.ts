import { NextRequest, NextResponse } from 'next/server'
import { getToken } from '@/lib/auth'
import { createContact } from '@/lib/api-client'
import type { Contact, ContactImportRow, ContactImportResult } from '@/types/contacts'

function normalizeContactData(row: ContactImportRow): Partial<Contact> {
  const contact: Partial<Contact> = {
    firstName: row.firstName,
    lastName: row.lastName,
    email: row.email,
    phone: row.phone,
    contactType: row.contactType || 'player',
    source: 'csv-import',
  }

  // Player fields
  if (row.program) contact.program = row.program
  if (row.position) contact.position = row.position
  if (row.playerStatus) contact.playerStatus = row.playerStatus

  // Education
  if (row.education) contact.education = row.education
  if (row.graduationYear) {
    const year = typeof row.graduationYear === 'string'
      ? parseInt(row.graduationYear, 10)
      : row.graduationYear
    if (!isNaN(year)) contact.graduationYear = year
  }

  // Location
  if (row.currentLocation) contact.currentLocation = row.currentLocation
  if (row.lineage) contact.lineage = row.lineage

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
      if (!row.firstName || !row.lastName || !row.email) {
        result.failed++
        result.errors.push({
          row: i + 1,
          error: 'Missing required fields (firstName, lastName, email)',
          data: row,
        })
        continue
      }

      try {
        const contactData = normalizeContactData(row)
        await createContact(contactData, token)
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
