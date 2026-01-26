'use client'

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
} from 'lucide-react'

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Contacts', href: '/dashboard/contacts', icon: Users },
  { name: 'Forms', href: '/dashboard/forms', icon: FileText },
]

const mensSection = [
  { name: 'Senior Player Pool', href: '/dashboard/contacts?pool=mens-senior', icon: Users },
  { name: 'U20 Player Pool', href: '/dashboard/contacts?pool=mens-u20', icon: User },
  { name: 'All Contacts', href: '/dashboard/contacts?team=mens', icon: Users },
]

const womensSection = [
  { name: 'Senior Player Pool', href: '/dashboard/contacts?pool=womens-senior', icon: Users },
  { name: 'U20 Player Pool', href: '/dashboard/contacts?pool=womens-u20', icon: User },
  { name: 'All Contacts', href: '/dashboard/contacts?team=womens', icon: Users },
]

interface AppSidebarProps {
  user?: {
    email: string
  }
}

export function AppSidebar({ user }: AppSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { state } = useSidebar()
  const isCollapsed = state === 'collapsed'

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  const initials = user?.email
    .split('@')[0]
    .slice(0, 2)
    .toUpperCase() || 'IL'

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                  <Avatar className="h-6 w-6 flex-none">
                    <AvatarFallback className="bg-azz text-white text-xs">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start text-left">
                    <span className="text-sm font-semibold truncate">
                      {user?.email.split('@')[0] || 'User'}
                    </span>
                    <span className="text-xs text-muted-foreground truncate">
                      {user?.email || ''}
                    </span>
                  </div>
                  <ChevronDown className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="bottom" align="start" className="w-56">
                <DropdownMenuLabel>{user?.email || 'Account'}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push('/dashboard/settings')}>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="gap-6 px-2 py-4">
        {/* Main Navigation */}
        <div className="flex flex-col gap-1">
          <SidebarMenu>
            {navigation.map((item) => {
              const isActive = item.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href)

              return (
                <SidebarMenuItem key={item.name}>
                  <Link href={item.href} className="w-full">
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.name}
                      className="px-3 py-2"
                    >
                      <item.icon className="size-4" />
                      <span>{item.name}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </div>

        {/* Men's Section */}
        <Collapsible defaultOpen className="group/collapsible">
          <CollapsibleTrigger asChild>
            <SidebarMenuButton className="px-3 py-2 w-full justify-between hover:bg-sidebar-accent">
              <span className="text-xs font-semibold uppercase text-muted-foreground">
                Men's
              </span>
              <ChevronDown className="size-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenu className="mt-1">
              {mensSection.map((item) => {
                const isActive = pathname.includes(item.href)
                return (
                  <SidebarMenuItem key={item.name}>
                    <Link href={item.href} className="w-full">
                      <SidebarMenuButton
                        isActive={isActive}
                        tooltip={item.name}
                        className="px-3 py-2"
                      >
                        <item.icon className="size-4" />
                        <span>{item.name}</span>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </CollapsibleContent>
        </Collapsible>

        {/* Women's Section */}
        <Collapsible defaultOpen className="group/collapsible">
          <CollapsibleTrigger asChild>
            <SidebarMenuButton className="px-3 py-2 w-full justify-between hover:bg-sidebar-accent">
              <span className="text-xs font-semibold uppercase text-muted-foreground">
                Women's
              </span>
              <ChevronDown className="size-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenu className="mt-1">
              {womensSection.map((item) => {
                const isActive = pathname.includes(item.href)
                return (
                  <SidebarMenuItem key={item.name}>
                    <Link href={item.href} className="w-full">
                      <SidebarMenuButton
                        isActive={isActive}
                        tooltip={item.name}
                        className="px-3 py-2"
                      >
                        <item.icon className="size-4" />
                        <span>{item.name}</span>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </CollapsibleContent>
        </Collapsible>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  )
}
