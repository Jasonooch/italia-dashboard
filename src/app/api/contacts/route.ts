import { NextRequest, NextResponse } from 'next/server'
import { getToken } from '@/lib/auth'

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
      throw new Error('Failed to fetch contacts from Payload')
    }

    const data = await response.json()
    return NextResponse.json(data)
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
    console.error('No auth token found')
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  console.log('Auth token present:', token.substring(0, 20) + '...')

  try {
    const data = await request.json()
    console.log('Creating contact with data:', JSON.stringify(data, null, 2))

    const response = await fetch(`${API_URL}/api/contacts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `JWT ${token}`,
      },
      body: JSON.stringify(data),
    })

    const responseText = await response.text()
    console.log('Payload API response status:', response.status)
    console.log('Payload API response:', responseText)

    if (!response.ok) {
      let errorMessage = 'Failed to create contact'
      try {
        const error = JSON.parse(responseText)
        errorMessage = error.message || error.error || JSON.stringify(error)
      } catch (e) {
        errorMessage = responseText || errorMessage
      }
      console.error('Payload API error:', errorMessage)
      return NextResponse.json({ error: errorMessage }, { status: response.status })
    }

    const result = JSON.parse(responseText)
    console.log('Successfully created contact:', result)
    return NextResponse.json(result)
  } catch (error) {
    console.error('Error creating contact:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create contact' },
      { status: 500 }
    )
  }
}
