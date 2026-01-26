import { NextRequest, NextResponse } from 'next/server'
import { getToken } from '@/lib/auth'
import type { Contact, PaginatedResponse } from '@/types/contacts'

const API_URL = process.env.NEXT_PUBLIC_PAYLOAD_API_URL || 'https://italia-lacrosse-payload.jasonorlando14.workers.dev'

export async function GET(request: NextRequest) {
  const token = await getToken()

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const contactType = searchParams.get('contactType') || undefined
  const program = searchParams.get('program') || undefined
  const playerStatus = searchParams.get('playerStatus') || undefined

  try {
    let endpoint = `${API_URL}/api/contacts?limit=100&sort=-createdAt`

    if (contactType) {
      endpoint += `&where[contactType][equals]=${contactType}`
    }
    if (program) {
      endpoint += `&where[program][equals]=${program}`
    }
    if (playerStatus) {
      endpoint += `&where[playerStatus][equals]=${playerStatus}`
    }

    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `JWT ${token}`,
      },
      cache: 'no-store',
    })

    if (!response.ok) {
      throw new Error('Failed to fetch contacts')
    }

    const contacts = await response.json() as PaginatedResponse<Contact>

    if (contacts.docs.length === 0) {
      return NextResponse.json({ error: 'No contacts to export' }, { status: 400 })
    }

    // Build headers
    const headers = [
      'ID',
      'First Name',
      'Last Name',
      'Email',
      'Phone',
      'Contact Type',
      'Program',
      'Position',
      'Player Status',
      'Education',
      'Graduation Year',
      'Current Location',
      'Lineage',
      'Street',
      'City',
      'State',
      'Zip',
      'Country',
      'Notes',
      'Internal Notes',
      'Tags',
      'Source',
      'Created At',
      'Updated At',
    ]

    // Build rows
    const rows = contacts.docs.map((contact) => [
      contact.id,
      contact.firstName,
      contact.lastName,
      contact.email,
      contact.phone || '',
      contact.contactType,
      contact.program || '',
      contact.position || '',
      contact.playerStatus || '',
      contact.education || '',
      contact.graduationYear || '',
      contact.currentLocation || '',
      contact.lineage || '',
      contact.address?.street || '',
      contact.address?.city || '',
      contact.address?.state || '',
      contact.address?.zip || '',
      contact.address?.country || '',
      contact.notes || '',
      contact.internalNotes || '',
      contact.tags?.join(', ') || '',
      contact.source,
      new Date(contact.createdAt).toISOString(),
      new Date(contact.updatedAt).toISOString(),
    ])

    // Convert to CSV
    const escapeCell = (cell: unknown) => {
      const str = String(cell)
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`
      }
      return str
    }

    const csv = [
      headers.map(escapeCell).join(','),
      ...rows.map((row) => row.map(escapeCell).join(',')),
    ].join('\n')

    // Generate filename
    const date = new Date().toISOString().split('T')[0]
    const filename = `contacts-${date}.csv`

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    })
  } catch (error) {
    console.error('Error exporting contacts:', error)
    return NextResponse.json(
      { error: 'Failed to export contacts' },
      { status: 500 }
    )
  }
}
