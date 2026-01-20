import { notFound } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { getForm } from '@/lib/api-client'
import { PageHeader } from '@/components/layout/page-header'
import { FormBuilder } from '@/components/form-builder/form-builder'

interface EditFormPageProps {
  params: Promise<{ id: string }>
}

export default async function EditFormPage({ params }: EditFormPageProps) {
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
        title="Edit Form"
        description={`Editing: ${form.title}`}
      />
      <FormBuilder mode="edit" form={form} />
    </div>
  )
}
