import { NextRequest, NextResponse } from 'next/server'
import { getToken } from '@/lib/auth'
import { getSubmissions, createSubmission } from '@/lib/api-client'

export async function GET(request: NextRequest) {
  const token = await getToken()

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const formId = searchParams.get('formId')

  if (!formId) {
    return NextResponse.json({ error: 'formId is required' }, { status: 400 })
  }

  try {
    const submissions = await getSubmissions(formId, token)
    return NextResponse.json(submissions)
  } catch (error) {
    console.error('Error fetching submissions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch submissions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const token = await getToken()

  // Allow unauthenticated submissions for public forms
  try {
    const data = await request.json()
    const result = await createSubmission(data, token || undefined)
    return NextResponse.json(result)
  } catch (error) {
    console.error('Error creating submission:', error)
    return NextResponse.json(
      { error: 'Failed to create submission' },
      { status: 500 }
    )
  }
}
