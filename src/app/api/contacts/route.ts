import { NextRequest, NextResponse } from 'next/server'
import { getToken } from '@/lib/auth'
import { getContacts, createContact } from '@/lib/api-client'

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
    const contacts = await getContacts(token, {
      contactType,
      program,
      playerStatus,
    })
    return NextResponse.json(contacts)
  } catch (error) {
    console.error('Error fetching contacts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch contacts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const token = await getToken()

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const data = await request.json()
    const result = await createContact(data, token)
    return NextResponse.json(result)
  } catch (error) {
    console.error('Error creating contact:', error)
    return NextResponse.json(
      { error: 'Failed to create contact' },
      { status: 500 }
    )
  }
}
