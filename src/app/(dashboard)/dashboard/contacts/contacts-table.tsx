'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Contact, ContactType, Program, PlayerStatus } from '@/types/contacts'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { MoreVertical, Eye, Edit, Trash2, Download, Search } from 'lucide-react'
import { toast } from 'sonner'

interface ContactsTableProps {
  contacts: Contact[]
}

const contactTypeBadgeColors: Record<ContactType, string> = {
  player: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  donor: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  coach: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
}

const statusBadgeColors: Record<PlayerStatus, string> = {
  candidate: 'bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-400',
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  citizen: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
}

export function ContactsTable({ contacts }: ContactsTableProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [contactTypeFilter, setContactTypeFilter] = useState<string>('all')
  const [programFilter, setProgramFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [contactToDelete, setContactToDelete] = useState<{ id: number; name: string } | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      // Search filter
      const searchLower = searchQuery.toLowerCase()
      const matchesSearch =
        !searchQuery ||
        contact.firstName.toLowerCase().includes(searchLower) ||
        contact.lastName.toLowerCase().includes(searchLower) ||
        contact.email.toLowerCase().includes(searchLower)

      // Type filter
      const matchesType = contactTypeFilter === 'all' || contact.contactType === contactTypeFilter

      // Program filter
      const matchesProgram =
        programFilter === 'all' || contact.program === programFilter

      // Status filter
      const matchesStatus =
        statusFilter === 'all' || contact.playerStatus === statusFilter

      return matchesSearch && matchesType && matchesProgram && matchesStatus
    })
  }, [contacts, searchQuery, contactTypeFilter, programFilter, statusFilter])

  const handleRowClick = (contactId: number) => {
    router.push(`/dashboard/contacts/${contactId}`)
  }

  const openDeleteDialog = (contactId: number, firstName: string, lastName: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setContactToDelete({ id: contactId, name: `${firstName} ${lastName}` })
    setDeleteDialogOpen(true)
  }

  const handleDelete = async () => {
    if (!contactToDelete) return

    setIsDeleting(true)

    try {
      const response = await fetch(`/api/contacts/${contactToDelete.id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete contact')
      }

      toast.success('Contact deleted successfully')
      setDeleteDialogOpen(false)
      setContactToDelete(null)
      router.refresh()
    } catch (error) {
      console.error('Delete error:', error)
      toast.error('Failed to delete contact')
    } finally {
      setIsDeleting(false)
    }
  }

  const handleExport = async () => {
    try {
      const params = new URLSearchParams()
      if (contactTypeFilter !== 'all') params.set('contactType', contactTypeFilter)
      if (programFilter !== 'all') params.set('program', programFilter)
      if (statusFilter !== 'all') params.set('playerStatus', statusFilter)

      const response = await fetch(`/api/contacts/export?${params.toString()}`)

      if (!response.ok) {
        throw new Error('Failed to export contacts')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `contacts-${new Date().toISOString().split('T')[0]}.csv`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)

      toast.success('Contacts exported successfully')
    } catch (error) {
      console.error('Export error:', error)
      toast.error('Failed to export contacts')
    }
  }

  return (
    <>
      <div className="space-y-4">
        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select value={contactTypeFilter} onValueChange={setContactTypeFilter}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="player">Player</SelectItem>
              <SelectItem value="donor">Donor</SelectItem>
              <SelectItem value="coach">Coach</SelectItem>
            </SelectContent>
          </Select>

          <Select value={programFilter} onValueChange={setProgramFilter}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue placeholder="All Programs" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Programs</SelectItem>
              <SelectItem value="mens">Men&apos;s</SelectItem>
              <SelectItem value="womens">Women&apos;s</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="candidate">Candidate</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="citizen">Citizen</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>

        {/* Table */}
        <div className="rounded-md border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Program</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredContacts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground">
                    No contacts found
                  </TableCell>
                </TableRow>
              ) : (
                filteredContacts.map((contact) => {
                  const location = contact.address?.city && contact.address?.state
                    ? `${contact.address.city}, ${contact.address.state}`
                    : contact.currentLocation || '-'

                  return (
                    <TableRow
                      key={contact.id}
                      className="cursor-pointer"
                      onClick={() => handleRowClick(contact.id)}
                    >
                      <TableCell className="font-medium">
                        {contact.firstName} {contact.lastName}
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate" title={contact.email}>
                        {contact.email}
                      </TableCell>
                      <TableCell>
                        <Badge className={contactTypeBadgeColors[contact.contactType]}>
                          {contact.contactType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {contact.program ? (
                          <span className="capitalize">{contact.program}&apos;s</span>
                        ) : (
                          '-'
                        )}
                      </TableCell>
                      <TableCell>
                        {contact.playerStatus ? (
                          <Badge className={statusBadgeColors[contact.playerStatus]}>
                            {contact.playerStatus}
                          </Badge>
                        ) : (
                          '-'
                        )}
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate" title={location}>
                        {location}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end" onClick={(e) => e.stopPropagation()}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56">
                              <DropdownMenuItem
                                onClick={() => router.push(`/dashboard/contacts/${contact.id}`)}
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                <span>View Details</span>
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => router.push(`/dashboard/contacts/${contact.id}/edit`)}
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                <span>Edit Contact</span>
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive cursor-pointer"
                                onClick={(e) => openDeleteDialog(contact.id, contact.firstName, contact.lastName, e)}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                <span>Delete Contact</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Contact</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{contactToDelete?.name}&quot;? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
