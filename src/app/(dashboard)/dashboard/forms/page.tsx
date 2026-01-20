import { getSession } from '@/lib/auth'
import { getForms, getSubmissions } from '@/lib/api-client'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, FileText, Eye, Edit, Inbox, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { DeleteFormButton } from './delete-form-button'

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
            <FileText className="h-12 w-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No forms yet</h3>
            <p className="text-sm text-gray-500 mb-4">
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
        <div className="grid gap-4">
          {forms.map((form) => (
            <Card key={form.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Link href={`/dashboard/forms/${form.id}/submissions`}>
                        <h3 className="text-lg font-semibold hover:text-[var(--color-azz)] transition-colors">{form.title}</h3>
                      </Link>
                      <Badge variant={form.isActive ? 'default' : 'secondary'}>
                        {form.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                      {form.isPublic && (
                        <Badge variant="outline">Public</Badge>
                      )}
                    </div>
                    {form.description && (
                      <p className="text-sm text-gray-500 mb-2">{form.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>/{form.slug}</span>
                      <span className="flex items-center gap-1">
                        <Inbox className="h-4 w-4" />
                        {submissionCounts[form.id] || 0} submissions
                      </span>
                      <span>
                        Created {new Date(form.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={`/dashboard/forms/${form.id}/preview`}>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Preview
                      </Button>
                    </Link>
                    <Link href={`/dashboard/forms/${form.id}/submissions`}>
                      <Button variant="ghost" size="sm">
                        <Inbox className="h-4 w-4 mr-1" />
                        Submissions
                      </Button>
                    </Link>
                    <Link href={`/dashboard/forms/${form.id}/edit`}>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                    </Link>
                    <DeleteFormButton formId={form.id} formTitle={form.title} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
