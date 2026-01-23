import { getSession } from '@/lib/auth'
import { getForms, getSubmissions, getContacts } from '@/lib/api-client'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Inbox, CheckCircle, Clock, Users } from 'lucide-react'
import Link from 'next/link'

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

  const stats = [
    {
      name: 'Total Forms',
      value: formsCount,
      icon: FileText,
      href: '/dashboard/forms',
    },
    {
      name: 'Active Forms',
      value: activeFormsCount,
      icon: CheckCircle,
      href: '/dashboard/forms?filter=active',
    },
    {
      name: 'Total Submissions',
      value: totalSubmissions,
      icon: Inbox,
      href: '/dashboard/forms',
    },
    {
      name: 'Pending Review',
      value: pendingSubmissions,
      icon: Clock,
      href: '/dashboard/forms',
    },
    {
      name: 'Total Contacts',
      value: totalContacts,
      icon: Users,
      href: '/dashboard/contacts',
    },
    {
      name: 'Players',
      value: playersCount,
      icon: Users,
      href: '/dashboard/contacts?type=player',
    },
  ]

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's an overview of your forms and submissions."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Link key={stat.name} href={stat.href}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.name}
                </CardTitle>
                <stat.icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/dashboard/forms/new">
            <Card className="cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy/10">
                  <FileText className="h-6 w-6 text-navy" />
                </div>
                <div>
                  <p className="font-medium">Create New Form</p>
                  <p className="text-sm text-muted-foreground">Build a registration form</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/forms">
            <Card className="cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-azz/10">
                  <Inbox className="h-6 w-6 text-azz" />
                </div>
                <div>
                  <p className="font-medium">View All Forms</p>
                  <p className="text-sm text-muted-foreground">Manage your forms</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/contacts/new">
            <Card className="cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Add New Contact</p>
                  <p className="text-sm text-muted-foreground">Create a contact record</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
