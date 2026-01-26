'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  FileText,
  Users,
  User,
  LogOut,
  ChevronDown,
  PanelLeftClose,
  PanelLeft,
} from 'lucide-react'
import { FeatherContact, FeatherFormInput, FeatherLayoutDashboard, FeatherUser, FeatherUsers } from '@subframe/core'
import { SidebarWithCollapsibleSections } from '@/ui/components/SidebarWithCollapsibleSections'
import { DropdownMenu } from '@/ui/components/DropdownMenu'
import * as SubframeCore from '@subframe/core'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

interface DashboardLayoutWrapperProps {
  children: React.ReactNode
  user: {
    email: string
    name?: string
  }
}

export function DashboardLayoutWrapper({ children, user }: DashboardLayoutWrapperProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(false)

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: FeatherLayoutDashboard },
    { name: 'Contacts', href: '/dashboard/contacts', icon: FeatherContact },
    { name: 'Forms', href: '/dashboard/forms', icon: FeatherFormInput },
  ]

  const mensSection = [
    { name: 'Senior Player Pool', href: '/dashboard/contacts?pool=mens-senior', icon: FeatherUsers },
    { name: 'U20 Player Pool', href: '/dashboard/contacts?pool=mens-u20', icon: FeatherUser },
    { name: 'All Contacts', href: '/dashboard/contacts?team=mens', icon: FeatherContact },
  ]

  const womensSection = [
    { name: 'Senior Player Pool', href: '/dashboard/contacts?pool=womens-senior', icon: FeatherUsers },
    { name: 'U20 Player Pool', href: '/dashboard/contacts?pool=womens-u20', icon: FeatherUser },
    { name: 'All Contacts', href: '/dashboard/contacts?team=womens', icon: FeatherContact },
  ]

  const displayName = user.name || user.email.split('@')[0]

  return (
    <div className="relative flex h-screen w-full items-start">
      {/* Sidebar */}
      <div className={`relative transition-all duration-200 ${isSidebarCollapsed ? 'w-16' : 'w-60'}`}>
        <SidebarWithCollapsibleSections
          className={`h-screen ${isSidebarCollapsed ? 'w-16' : 'w-60'} transition-all duration-200`}
          header={
            isSidebarCollapsed ? (
              <div className="flex w-full items-center justify-center px-2">
                <Image
                  src="/logo-dark.png"
                  alt="Logo"
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain transition-all duration-200"
                />
              </div>
            ) : (
              <SubframeCore.DropdownMenu.Root>
                <SubframeCore.DropdownMenu.Trigger asChild={true}>
                  <div className="flex w-full cursor-pointer items-center gap-4 px-3">
                    <Image
                      src="/logo-dark.png"
                      alt="Logo"
                      width={24}
                      height={24}
                      className="h-6 w-6 flex-none object-contain transition-all duration-200"
                    />
                    <div className="flex grow shrink-0 basis-0 flex-col items-start">
                      <span className="w-full truncate text-body-bold font-body-bold text-default-font">
                        {displayName}
                      </span>
                      <span className="w-full truncate text-caption font-caption text-subtext-color">
                        {user.email}
                      </span>
                    </div>
                  </div>
                </SubframeCore.DropdownMenu.Trigger>
                <SubframeCore.DropdownMenu.Portal>
                  <SubframeCore.DropdownMenu.Content
                    side="bottom"
                    align="start"
                    sideOffset={4}
                    asChild={true}
                  >
                    <DropdownMenu>
                      <div className="flex w-full items-center gap-4 px-3 pt-2 pb-3">
                        <Image
                          src="/logo-dark.png"
                          alt="Logo"
                          width={24}
                          height={24}
                          className="h-6 w-6 flex-none object-contain"
                        />
                        <div className="flex grow shrink-0 basis-0 flex-col items-start">
                          <span className="line-clamp-1 w-full text-body-bold font-body-bold text-default-font">
                            {displayName}
                          </span>
                          <span className="line-clamp-1 w-full text-caption font-caption text-subtext-color">
                            {user.email}
                          </span>
                        </div>
                      </div>
                      <DropdownMenu.DropdownItem icon={null} onClick={() => router.push('/dashboard/settings')}>
                        Settings
                      </DropdownMenu.DropdownItem>
                      <DropdownMenu.DropdownItem icon={null} onClick={handleLogout}>
                        Sign out
                      </DropdownMenu.DropdownItem>
                    </DropdownMenu>
                  </SubframeCore.DropdownMenu.Content>
                </SubframeCore.DropdownMenu.Portal>
              </SubframeCore.DropdownMenu.Root>
            )
          }
        >
          {!isSidebarCollapsed && (
            <>
              {/* Main Navigation */}
              <div className="flex w-full flex-col items-start">
                {navigation.map((item) => {
                  const isActive = item.href === '/dashboard'
                    ? pathname === '/dashboard'
                    : pathname.startsWith(item.href)

                  return (
                    <Link key={item.name} href={item.href} className="w-full">
                      <SidebarWithCollapsibleSections.NavItem
                        selected={isActive}
                        icon={<item.icon />}
                      >
                        {item.name}
                      </SidebarWithCollapsibleSections.NavItem>
                    </Link>
                  )
                })}
              </div>

              {/* Men's Section */}
              <SidebarWithCollapsibleSections.NavSection label="Men's">
                {mensSection.map((item) => {
                  const isActive = pathname.includes(item.href)
                  return (
                    <Link key={item.name} href={item.href} className="w-full">
                      <SidebarWithCollapsibleSections.NavItem
                        selected={isActive}
                        icon={<item.icon />}
                      >
                        {item.name}
                      </SidebarWithCollapsibleSections.NavItem>
                    </Link>
                  )
                })}
              </SidebarWithCollapsibleSections.NavSection>

              {/* Women's Section */}
              <SidebarWithCollapsibleSections.NavSection label="Women's">
                {womensSection.map((item) => {
                  const isActive = pathname.includes(item.href)
                  return (
                    <Link key={item.name} href={item.href} className="w-full">
                      <SidebarWithCollapsibleSections.NavItem
                        selected={isActive}
                        icon={<item.icon />}
                      >
                        {item.name}
                      </SidebarWithCollapsibleSections.NavItem>
                    </Link>
                  )
                })}
              </SidebarWithCollapsibleSections.NavSection>
            </>
          )}

          {isSidebarCollapsed && (
            <div className="flex w-full flex-col items-center gap-2 px-2">
              {navigation.map((item) => {
                const isActive = item.href === '/dashboard'
                  ? pathname === '/dashboard'
                  : pathname.startsWith(item.href)

                return (
                  <Link key={item.name} href={item.href}>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-md ${
                        isActive ? 'bg-neutral-100' : 'hover:bg-neutral-50'
                      }`}
                      title={item.name}
                    >
                      <item.icon className={isActive ? 'text-default-font' : 'text-subtext-color'} />
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </SidebarWithCollapsibleSections>

        {/* Toggle Button - Absolutely positioned */}
        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="absolute -right-3 top-6 z-50 flex h-6 w-6 items-center justify-center rounded-full border border-solid border-neutral-border bg-default-background shadow-sm hover:bg-neutral-50 transition-colors"
          aria-label="Toggle sidebar"
        >
          {isSidebarCollapsed ? (
            <PanelLeft className="h-3 w-3 text-subtext-color" />
          ) : (
            <PanelLeftClose className="h-3 w-3 text-subtext-color" />
          )}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex grow shrink-0 basis-0 flex-col items-center self-stretch overflow-hidden">
        <div className="flex w-full grow shrink-0 basis-0 flex-col items-start overflow-y-auto bg-default-background">
          {children}
        </div>
      </div>
    </div>
  )
}
