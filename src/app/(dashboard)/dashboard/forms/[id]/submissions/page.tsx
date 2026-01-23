import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getSession } from '@/lib/auth'
import { getForm, getSubmissions } from '@/lib/api-client'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Download, Inbox } from 'lucide-react'
import { SubmissionsTable } from './submissions-table'

interface SubmissionsPageProps {
  params: Promise<{ id: string }>
}

export default async function SubmissionsPage({ params }: SubmissionsPageProps) {
  const session = await getSession()
  const { id } = await params

  if (!session) {
    return null
  }

  let form
  let submissions

  try {
    form = await getForm(id, session.token)
    submissions = await getSubmissions(id, session.token)
  } catch {
    notFound()
  }

  return (
    <div>
      <PageHeader
        title={`Submissions: ${form.title}`}
        description={`${submissions.totalDocs} submission${submissions.totalDocs !== 1 ? 's' : ''}`}
        actions={
          <div className="flex items-center gap-2">
            <Link href="/dashboard/forms">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Forms
              </Button>
            </Link>
            {submissions.totalDocs > 0 && (
              <Link href={`/api/submissions/export?formId=${form.id}`}>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
              </Link>
            )}
          </div>
        }
      />

      {submissions.docs.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Inbox className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-1">No submissions yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Submissions will appear here once people fill out this form.
            </p>
            <Link href={`/dashboard/forms/${form.id}/preview`}>
              <Button variant="outline">Preview Form</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <SubmissionsTable submissions={submissions.docs} formFields={form.fields} />
      )}
    </div>
  )
}
