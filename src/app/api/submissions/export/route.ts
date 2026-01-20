import { NextRequest, NextResponse } from 'next/server'
import { getToken } from '@/lib/auth'
import { getForm, getSubmissions } from '@/lib/api-client'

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
    const [form, submissions] = await Promise.all([
      getForm(formId, token),
      getSubmissions(formId, token),
    ])

    if (submissions.docs.length === 0) {
      return NextResponse.json({ error: 'No submissions to export' }, { status: 400 })
    }

    // Build headers from form fields
    const headers = [
      'Submission ID',
      'Status',
      'Submitted At',
      ...form.fields.map((f) => f.label),
    ]

    // Build rows
    const rows = submissions.docs.map((submission) => {
      const data = submission.submissionData as Record<string, unknown>
      return [
        submission.id,
        submission.status,
        new Date(submission.submittedAt || submission.createdAt).toISOString(),
        ...form.fields.map((f) => {
          const value = data[f.name]
          if (value === null || value === undefined) return ''
          if (typeof value === 'boolean') return value ? 'Yes' : 'No'
          if (typeof value === 'object') return JSON.stringify(value)
          return String(value)
        }),
      ]
    })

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
    const slug = form.slug || 'form'
    const date = new Date().toISOString().split('T')[0]
    const filename = `${slug}-submissions-${date}.csv`

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    })
  } catch (error) {
    console.error('Error exporting submissions:', error)
    return NextResponse.json(
      { error: 'Failed to export submissions' },
      { status: 500 }
    )
  }
}
