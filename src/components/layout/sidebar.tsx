'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  FileText,
  Users,
  FolderKanban,
  Settings,
  LogOut,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, enabled: true },
  { name: 'Forms', href: '/dashboard/forms', icon: FileText, enabled: true },
  { name: 'Contacts', href: '/dashboard/contacts', icon: Users, enabled: false },
  { name: 'Projects', href: '/dashboard/projects', icon: FolderKanban, enabled: false },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <div className="flex h-full flex-col bg-[var(--color-azz)] text-white w-64">
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b border-white/10">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="text-xl font-bold">Italia Lacrosse</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navigation.map((item) => {
            const isActive = item.href === '/dashboard'
              ? pathname === '/dashboard'
              : pathname.startsWith(item.href)

            return (
              <li key={item.name}>
                {item.enabled ? (
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </Link>
                ) : (
                  <span
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white/40 cursor-not-allowed"
                    title="Coming soon"
                  >
                    <item.icon className="h-5 w-5" />
                    {item.name}
                    <span className="ml-auto text-xs bg-white/10 px-2 py-0.5 rounded">Soon</span>
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="px-3 pb-4">
        <Separator className="mb-4 bg-white/10" />
        <ul className="space-y-1">
          <li>
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            >
              <Settings className="h-5 w-5" />
              Settings
            </Link>
          </li>
          <li>
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="w-full justify-start gap-3 px-3 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </Button>
          </li>
        </ul>
      </div>
    </div>
  )
}
