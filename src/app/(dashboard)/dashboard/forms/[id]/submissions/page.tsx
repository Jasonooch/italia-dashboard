import { notFound } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { getForm, getSubmissions } from '@/lib/api-client'
import { SubmissionsPageContent } from './submissions-page-content'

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
    <SubmissionsPageContent
      formTitle={form.title}
      formId={id}
      submissions={submissions.docs}
      formFields={form.fields}
    />
  )
}
