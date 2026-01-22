import { getSession } from '@/lib/auth'
import { getForms, getSubmissions } from '@/lib/api-client'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Plus, FileText } from 'lucide-react'
import Link from 'next/link'
import { FormsTable } from './forms-table'

export default async function FormsPage() {
  const session = await getSession()

  if (!session) {
    return null
  }

  let forms: Awaited<ReturnType<typeof getForms>>['docs'] = []
  const submissionCounts: Record<number, number> = {}

  try {
    const formsData = await getForms(session.token)
    forms = formsData.docs

    // Get submission counts for each form
    for (const form of forms) {
      try {
        const submissions = await getSubmissions(form.id, session.token)
        submissionCounts[form.id] = submissions.totalDocs
      } catch {
        submissionCounts[form.id] = 0
      }
    }
  } catch (error) {
    console.error('Error fetching forms:', error)
  }

  return (
    <div>
      <PageHeader
        title="Forms"
        description="Create and manage registration forms"
        actions={
          <Link href="/dashboard/forms/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Form
            </Button>
          </Link>
        }
      />

      {forms.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-1">No forms yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get started by creating your first registration form.
            </p>
            <Link href="/dashboard/forms/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Form
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <FormsTable forms={forms} submissionCounts={submissionCounts} />
      )}
    </div>
  )
}
