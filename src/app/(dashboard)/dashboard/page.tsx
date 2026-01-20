import { getSession } from '@/lib/auth'
import { getForms, getSubmissions } from '@/lib/api-client'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Inbox, CheckCircle, Clock } from 'lucide-react'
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
  ]

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's an overview of your forms and submissions."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.name} href={stat.href}>
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                  {stat.name}
                </CardTitle>
                <stat.icon className="h-5 w-5 text-gray-400" />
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
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy/10">
                  <FileText className="h-6 w-6 text-navy" />
                </div>
                <div>
                  <p className="font-medium">Create New Form</p>
                  <p className="text-sm text-gray-500">Build a registration form</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/forms">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-azzurri/10">
                  <Inbox className="h-6 w-6 text-azzurri" />
                </div>
                <div>
                  <p className="font-medium">View All Forms</p>
                  <p className="text-sm text-gray-500">Manage your forms</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
