import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { DashboardLayoutWrapper } from '@/components/layout/dashboard-layout-wrapper'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  if (!session) {
    redirect('/login')
  }

  return <DashboardLayoutWrapper user={session.user}>{children}</DashboardLayoutWrapper>
}
