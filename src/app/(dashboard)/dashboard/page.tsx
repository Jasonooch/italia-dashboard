import { getSession } from '@/lib/auth'
import { getForms, getSubmissions, getContacts } from '@/lib/api-client'
import { DashboardContent } from '@/components/dashboard/dashboard-content'

export default async function DashboardPage() {
  const session = await getSession()

  if (!session) {
    return null
  }

  let formsCount = 0
  let activeFormsCount = 0
  let totalSubmissions = 0
  let pendingSubmissions = 0
  let totalContacts = 0
  let playersCount = 0

  try {
    const formsData = await getForms(session.token)
    formsCount = formsData.totalDocs
    activeFormsCount = formsData.docs.filter(f => f.isActive).length

    // Get submissions for all forms
    for (const form of formsData.docs) {
      const submissions = await getSubmissions(form.id, session.token)
      totalSubmissions += submissions.totalDocs
      pendingSubmissions += submissions.docs.filter(s => s.status === 'pending').length
    }

    // Get contacts data
    const contactsData = await getContacts(session.token)
    totalContacts = contactsData.totalDocs
    playersCount = contactsData.docs.filter(c => c.contactType === 'player').length
  } catch (error) {
    console.error('Error fetching dashboard data:', error)
  }

  const stats = {
    formsCount,
    activeFormsCount,
    totalSubmissions,
    pendingSubmissions,
    totalContacts,
    playersCount,
  }

  return <DashboardContent stats={stats} />
}
