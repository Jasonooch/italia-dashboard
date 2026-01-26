import { getSession } from '@/lib/auth'
import { getForms, getSubmissions } from '@/lib/api-client'
import { FormsPageContent } from './forms-page-content'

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
        submissionCounts[form.id] = submissions.totalDocs || 0
      } catch {
        submissionCounts[form.id] = 0
      }
    }
  } catch (error) {
    console.error('Error fetching forms:', error)
  }

  return <FormsPageContent forms={forms} submissionCounts={submissionCounts} />
}
