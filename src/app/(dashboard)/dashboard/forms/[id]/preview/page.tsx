import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getSession } from '@/lib/auth'
import { getForm } from '@/lib/api-client'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Edit, ArrowLeft } from 'lucide-react'
import { PreviewFormClient } from './preview-form-client'

interface PreviewFormPageProps {
  params: Promise<{ id: string }>
}

export default async function PreviewFormPage({ params }: PreviewFormPageProps) {
  const session = await getSession()
  const { id } = await params

  if (!session) {
    return null
  }

  let form

  try {
    form = await getForm(id, session.token)
  } catch {
    notFound()
  }

  return (
    <div>
      <PageHeader
        title="Form Preview"
        description="Preview how your form will look to users"
        actions={
          <div className="flex items-center gap-2">
            <Link href="/dashboard/forms">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Forms
              </Button>
            </Link>
            <Link href={`/dashboard/forms/${form.id}/edit`}>
              <Button>
                <Edit className="h-4 w-4 mr-2" />
                Edit Form
              </Button>
            </Link>
          </div>
        }
      />

      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline">Preview Mode</Badge>
              {form.isActive ? (
                <Badge>Active</Badge>
              ) : (
                <Badge variant="secondary">Inactive</Badge>
              )}
            </div>
            <CardTitle className="text-2xl">{form.title}</CardTitle>
            {form.description && (
              <CardDescription>{form.description}</CardDescription>
            )}
          </CardHeader>
          <CardContent>
            <PreviewFormClient fields={form.fields} formId={form.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
