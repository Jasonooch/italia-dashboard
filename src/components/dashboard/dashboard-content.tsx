'use client'

import Link from 'next/link'
import { FileText, Users, CheckCircle, Clock, Inbox, TrendingUp, Activity } from 'lucide-react'
import { IconWithBackground } from '@/ui/components/IconWithBackground'
import { Badge } from '@/ui/components/Badge'
import { Button } from '@/ui/components/Button'

interface DashboardContentProps {
  stats: {
    formsCount: number
    activeFormsCount: number
    totalSubmissions: number
    pendingSubmissions: number
    totalContacts: number
    playersCount: number
  }
}

export function DashboardContent({ stats }: DashboardContentProps) {
  return (
    <div className="flex w-full flex-col items-start gap-8 px-6 py-8">
      {/* Page Header */}
      <div className="flex w-full flex-col items-start gap-4">
        <div className="flex w-full items-start justify-between">
          <div className="flex flex-col items-start gap-2">
            <span className="text-heading-1 font-heading-1 text-default-font">
              Dashboard
            </span>
            <span className="text-body font-body text-subtext-color">
              Welcome back! Here's an overview of your forms and submissions.
            </span>
          </div>
          <Link href="/dashboard/forms/new">
            <Button>Create New Form</Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Total Forms Card */}
        <Link href="/dashboard/forms" className="group">
          <div className="flex h-full w-full cursor-pointer flex-col items-start gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6 transition-all hover:border-brand-200 hover:shadow-sm">
            <div className="flex w-full items-center justify-between">
              <IconWithBackground size="large" icon={<FileText className="h-5 w-5" />} />
              <TrendingUp className="h-4 w-4 text-success-600" />
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              <span className="text-caption font-caption text-subtext-color">
                Total Forms
              </span>
              <span className="text-heading-1 font-heading-1 text-default-font">
                {stats.formsCount}
              </span>
            </div>
          </div>
        </Link>

        {/* Active Forms Card */}
        <Link href="/dashboard/forms?filter=active" className="group">
          <div className="flex h-full w-full cursor-pointer flex-col items-start gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6 transition-all hover:border-brand-200 hover:shadow-sm">
            <div className="flex w-full items-center justify-between">
              <IconWithBackground variant="success" size="large" icon={<CheckCircle className="h-5 w-5" />} />
              <Badge variant="success">Active</Badge>
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              <span className="text-caption font-caption text-subtext-color">
                Active Forms
              </span>
              <span className="text-heading-1 font-heading-1 text-default-font">
                {stats.activeFormsCount}
              </span>
            </div>
          </div>
        </Link>

        {/* Total Submissions Card */}
        <Link href="/dashboard/forms" className="group">
          <div className="flex h-full w-full cursor-pointer flex-col items-start gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6 transition-all hover:border-brand-200 hover:shadow-sm">
            <div className="flex w-full items-center justify-between">
              <IconWithBackground variant="neutral" size="large" icon={<Inbox className="h-5 w-5" />} />
              <Activity className="h-4 w-4 text-neutral-600" />
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              <span className="text-caption font-caption text-subtext-color">
                Total Submissions
              </span>
              <span className="text-heading-1 font-heading-1 text-default-font">
                {stats.totalSubmissions}
              </span>
            </div>
          </div>
        </Link>

        {/* Pending Review Card */}
        <Link href="/dashboard/forms" className="group">
          <div className="flex h-full w-full cursor-pointer flex-col items-start gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6 transition-all hover:border-brand-200 hover:shadow-sm">
            <div className="flex w-full items-center justify-between">
              <IconWithBackground variant="warning" size="large" icon={<Clock className="h-5 w-5" />} />
              {stats.pendingSubmissions > 0 && (
                <Badge variant="warning">{stats.pendingSubmissions}</Badge>
              )}
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              <span className="text-caption font-caption text-subtext-color">
                Pending Review
              </span>
              <span className="text-heading-1 font-heading-1 text-default-font">
                {stats.pendingSubmissions}
              </span>
            </div>
          </div>
        </Link>

        {/* Total Contacts Card */}
        <Link href="/dashboard/contacts" className="group">
          <div className="flex h-full w-full cursor-pointer flex-col items-start gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6 transition-all hover:border-brand-200 hover:shadow-sm">
            <div className="flex w-full items-center justify-between">
              <IconWithBackground variant="brand" size="large" icon={<Users className="h-5 w-5" />} />
              <TrendingUp className="h-4 w-4 text-success-600" />
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              <span className="text-caption font-caption text-subtext-color">
                Total Contacts
              </span>
              <span className="text-heading-1 font-heading-1 text-default-font">
                {stats.totalContacts}
              </span>
            </div>
          </div>
        </Link>

        {/* Players Card */}
        <Link href="/dashboard/contacts?type=player" className="group">
          <div className="flex h-full w-full cursor-pointer flex-col items-start gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6 transition-all hover:border-brand-200 hover:shadow-sm">
            <div className="flex w-full items-center justify-between">
              <IconWithBackground variant="brand" size="large" icon={<Users className="h-5 w-5" />} />
              <Badge variant="brand">Players</Badge>
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              <span className="text-caption font-caption text-subtext-color">
                Total Players
              </span>
              <span className="text-heading-1 font-heading-1 text-default-font">
                {stats.playersCount}
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* Quick Actions Section */}
      <div className="flex w-full flex-col items-start gap-4">
        <span className="text-heading-2 font-heading-2 text-default-font">
          Quick Actions
        </span>
        <div className="grid w-full gap-4 md:grid-cols-3">
          <Link href="/dashboard/forms/new">
            <div className="flex w-full cursor-pointer items-center gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6 transition-all hover:border-brand-200 hover:shadow-sm">
              <IconWithBackground size="large" icon={<FileText className="h-5 w-5" />} />
              <div className="flex flex-col items-start gap-1">
                <span className="text-body-bold font-body-bold text-default-font">
                  Create New Form
                </span>
                <span className="text-caption font-caption text-subtext-color">
                  Build a registration form
                </span>
              </div>
            </div>
          </Link>
          <Link href="/dashboard/forms">
            <div className="flex w-full cursor-pointer items-center gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6 transition-all hover:border-brand-200 hover:shadow-sm">
              <IconWithBackground variant="neutral" size="large" icon={<Inbox className="h-5 w-5" />} />
              <div className="flex flex-col items-start gap-1">
                <span className="text-body-bold font-body-bold text-default-font">
                  View All Forms
                </span>
                <span className="text-caption font-caption text-subtext-color">
                  Manage your forms
                </span>
              </div>
            </div>
          </Link>
          <Link href="/dashboard/contacts/new">
            <div className="flex w-full cursor-pointer items-center gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6 transition-all hover:border-brand-200 hover:shadow-sm">
              <IconWithBackground variant="brand" size="large" icon={<Users className="h-5 w-5" />} />
              <div className="flex flex-col items-start gap-1">
                <span className="text-body-bold font-body-bold text-default-font">
                  Add New Contact
                </span>
                <span className="text-caption font-caption text-subtext-color">
                  Create a contact record
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
