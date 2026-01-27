import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getSession } from '@/lib/auth'
import { getForm } from '@/lib/api-client'
import { Button } from '@/ui/components/Button'
import { Badge } from '@/ui/components/Badge'
import { FeatherArrowLeft } from '@subframe/core'
import { FormSubmission } from '@/types/forms'

interface SubmissionDetailPageProps {
  params: Promise<{ id: string; submissionId: string }>
}

export default async function SubmissionDetailPage({
  params,
}: SubmissionDetailPageProps) {
  const session = await getSession()
  const { id, submissionId } = await params

  if (!session) {
    return null
  }

  let form
  let submission: FormSubmission | null = null

  try {
    form = await getForm(id, session.token)

    // Fetch the specific submission
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
    const response = await fetch(
      `${baseUrl}/api/forms/${id}/submissions/${submissionId}`,
      {
        headers: {
          Cookie: `session=${session.token}`,
        },
        cache: 'no-store',
      }
    )

    if (response.ok) {
      submission = await response.json()
    }
  } catch {
    notFound()
  }

  if (!submission) {
    notFound()
  }

  const formatValue = (value: unknown): string => {
    if (value === null || value === undefined) return '-'
    if (typeof value === 'boolean') return value ? 'Yes' : 'No'
    if (value instanceof Date) return value.toLocaleDateString()
    if (typeof value === 'object') return JSON.stringify(value, null, 2)
    return String(value)
  }

  const getFieldLabel = (fieldName: string) => {
    const field = form.fields.find((f) => f.name === fieldName)
    return field?.label || fieldName
  }

  const submissionData = submission.submissionData as Record<string, unknown>

  return (
    <div className="container max-w-none flex h-full w-full flex-col items-start gap-8 bg-default-background py-8 mobile:px-4 mobile:py-6">
      <div className="flex w-full items-center justify-between">
        <div className="flex flex-col items-start gap-2">
          <Link href={`/dashboard/forms/${id}/submissions`}>
            <Button variant="neutral-tertiary" icon={<FeatherArrowLeft />}>
              Back to Submissions
            </Button>
          </Link>
          <span className="text-heading-1 font-heading-1 text-default-font">
            Submission Details
          </span>
          <span className="text-body font-body text-subtext-color">
            Submitted on{' '}
            {new Date(
              submission.submittedAt || submission.createdAt
            ).toLocaleString()}
          </span>
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-6 rounded-md border border-solid border-neutral-border bg-default-background px-6 py-6 shadow-sm">
        {/* Status and Metadata */}
        <div className="flex w-full items-start gap-4 pb-4 border-b border-solid border-neutral-border">
          <div className="flex flex-col items-start gap-1">
            <span className="text-caption font-caption text-subtext-color">
              Status
            </span>
            <Badge variant="brand">{submission.status}</Badge>
          </div>
          {submission.ipAddress && (
            <div className="flex flex-col items-start gap-1">
              <span className="text-caption font-caption text-subtext-color">
                IP Address
              </span>
              <span className="text-body font-body text-default-font font-mono">
                {submission.ipAddress}
              </span>
            </div>
          )}
        </div>

        {/* Form Responses */}
        <div className="flex w-full flex-col items-start gap-4">
          <span className="text-heading-3 font-heading-3 text-default-font">
            Form Responses
          </span>
          <div className="flex w-full flex-col items-start gap-3">
            {Object.entries(submissionData).map(([key, value]) => (
              <div
                key={key}
                className="flex w-full flex-col items-start gap-1 pb-3 border-b border-solid border-neutral-border last:border-b-0"
              >
                <span className="text-caption font-caption text-subtext-color">
                  {getFieldLabel(key)}
                </span>
                <span className="text-body font-body text-default-font whitespace-pre-wrap">
                  {formatValue(value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
