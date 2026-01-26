'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Contact, ContactType, PlayerStatus, Position, Program } from '@/types/contacts'
import { Badge } from '@/ui/components/Badge'
import { Button } from '@/ui/components/Button'
import { DropdownMenu } from '@/ui/components/DropdownMenu'
import { IconButton } from '@/ui/components/IconButton'
import { TextField } from '@/ui/components/TextField'
import {
  FeatherArrowUpDown,
  FeatherChevronFirst,
  FeatherChevronLast,
  FeatherChevronLeft,
  FeatherChevronRight,
  FeatherDownload,
  FeatherEdit2,
  FeatherEye,
  FeatherListFilter,
  FeatherMoreHorizontal,
  FeatherSearch,
  FeatherTrash,
  FeatherUpload,
  FeatherUserPlus,
} from '@subframe/core'
import * as SubframeCore from '@subframe/core'
import { toast } from 'sonner'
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

interface ContactsPageContentProps {
  contacts: Contact[]
}

type SortField = 'lastName' | 'firstName' | 'email' | 'createdAt'
type SortDirection = 'asc' | 'desc'

const ITEMS_PER_PAGE = 10

const contactTypeOptions = [
  { value: 'all', label: 'All Types' },
  { value: 'player', label: 'Player' },
  { value: 'donor', label: 'Donor' },
  { value: 'coach', label: 'Coach' },
]

const programOptions = [
  { value: 'all', label: 'All Programs' },
  { value: 'mens', label: "Men's" },
  { value: 'womens', label: "Women's" },
]

const statusOptions = [
  { value: 'all', label: 'All Statuses' },
  { value: 'candidate', label: 'Candidate' },
  { value: 'pending', label: 'Pending' },
  { value: 'citizen', label: 'Citizen' },
]

const sortOptions = [
  { value: 'lastName', label: 'Last Name' },
  { value: 'firstName', label: 'First Name' },
  { value: 'email', label: 'Email' },
  { value: 'createdAt', label: 'Date Added' },
]

export function ContactsPageContent({ contacts }: ContactsPageContentProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [contactTypeFilter, setContactTypeFilter] = useState<string>('all')
  const [programFilter, setProgramFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [sortField, setSortField] = useState<SortField>('lastName')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [currentPage, setCurrentPage] = useState(1)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [contactToDelete, setContactToDelete] = useState<{ id: number; name: string } | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const filteredAndSortedContacts = useMemo(() => {
    let result = contacts.filter((contact) => {
      const searchLower = searchQuery.toLowerCase()
      const matchesSearch =
        !searchQuery ||
        contact.firstName.toLowerCase().includes(searchLower) ||
        contact.lastName.toLowerCase().includes(searchLower) ||
        contact.email.toLowerCase().includes(searchLower)

      const matchesType = contactTypeFilter === 'all' || contact.contactType === contactTypeFilter
      const matchesProgram = programFilter === 'all' || contact.program === programFilter
      const matchesStatus = statusFilter === 'all' || contact.playerStatus === statusFilter

      return matchesSearch && matchesType && matchesProgram && matchesStatus
    })

    // Sort
    result.sort((a, b) => {
      let aValue: string | number = ''
      let bValue: string | number = ''

      switch (sortField) {
        case 'lastName':
          aValue = a.lastName.toLowerCase()
          bValue = b.lastName.toLowerCase()
          break
        case 'firstName':
          aValue = a.firstName.toLowerCase()
          bValue = b.firstName.toLowerCase()
          break
        case 'email':
          aValue = a.email.toLowerCase()
          bValue = b.email.toLowerCase()
          break
        case 'createdAt':
          aValue = new Date(a.createdAt).getTime()
          bValue = new Date(b.createdAt).getTime()
          break
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1
      return 0
    })

    return result
  }, [contacts, searchQuery, contactTypeFilter, programFilter, statusFilter, sortField, sortDirection])

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedContacts.length / ITEMS_PER_PAGE)
  const paginatedContacts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredAndSortedContacts.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredAndSortedContacts, currentPage])

  // Reset to page 1 when filters change
  const handleFilterChange = (setter: (value: string) => void, value: string) => {
    setter(value)
    setCurrentPage(1)
  }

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

  const getPositionBadgeVariant = (position: Position | null | undefined): 'brand' | 'success' | 'warning' | 'neutral' => {
    switch (position) {
      case 'attack':
        return 'brand'
      case 'midfield':
        return 'warning'
      case 'defense':
      case 'lsm':
        return 'success'
      case 'goalie':
      case 'faceoff':
        return 'neutral'
      default:
        return 'neutral'
    }
  }

  const getContactTypeBadgeVariant = (type: ContactType): 'brand' | 'success' | 'neutral' => {
    switch (type) {
      case 'player':
        return 'brand'
      case 'donor':
        return 'success'
      case 'coach':
        return 'neutral'
      default:
        return 'neutral'
    }
  }

  const formatPosition = (position: Position | null | undefined): string => {
    if (!position) return '-'
    const positionLabels: Record<Position, string> = {
      attack: 'Attack',
      midfield: 'Midfield',
      lsm: 'LSM',
      defense: 'Defense',
      goalie: 'Goalie',
      faceoff: 'Faceoff',
    }
    return positionLabels[position] || position
  }

  const formatProgram = (program: Program | null | undefined): string => {
    if (!program) return '-'
    const programLabels: Record<string, string> = {
      mens: "Men's",
      womens: "Women's",
      'boys-youth': 'Boys Youth',
      'girls-youth': 'Girls Youth',
      fundraising: 'Fundraising',
      donor: 'Donor',
      coaching: 'Coaching',
    }
    return programLabels[program] || program
  }

  const getSortLabel = () => {
    const option = sortOptions.find((o) => o.value === sortField)
    return option?.label || 'Last Name'
  }

  const getTypeFilterLabel = () => {
    const option = contactTypeOptions.find((o) => o.value === contactTypeFilter)
    return option?.label || 'All Types'
  }

  const getProgramFilterLabel = () => {
    const option = programOptions.find((o) => o.value === programFilter)
    return option?.label || 'All Programs'
  }

  const getStatusFilterLabel = () => {
    const option = statusOptions.find((o) => o.value === statusFilter)
    return option?.label || 'All Statuses'
  }

  const getPageNumbers = () => {
    const pages: number[] = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      let start = Math.max(1, currentPage - 2)
      let end = Math.min(totalPages, start + maxVisible - 1)

      if (end - start < maxVisible - 1) {
        start = Math.max(1, end - maxVisible + 1)
      }

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
    }

    return pages
  }

  return (
    <>
      <div className="flex h-full w-full flex-col items-start gap-8 bg-default-background px-6 py-8 mobile:px-4 mobile:py-6">
        {/* Header */}
        <div className="flex w-full items-center justify-between mobile:flex-col mobile:flex-nowrap mobile:items-start mobile:justify-start mobile:gap-4">
          <div className="flex flex-col items-start gap-1">
            <span className="text-heading-1 font-heading-1 text-default-font">
              Contacts
            </span>
            <span className="text-body font-body text-subtext-color">
              Manage your team contacts and member information
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/dashboard/contacts/import">
              <Button variant="neutral-secondary" icon={<FeatherUpload />}>
                Import CSV
              </Button>
            </Link>
            <Link href="/dashboard/contacts/new">
              <Button icon={<FeatherUserPlus />}>
                Add New Contact
              </Button>
            </Link>
          </div>
        </div>

        {/* Card Container */}
        <div className="flex w-full flex-col items-start gap-4 rounded-md border border-solid border-neutral-border bg-default-background px-6 py-6 shadow-sm">
          {/* Search Bar */}
          <div className="flex w-full items-center gap-2 border-b border-solid border-neutral-border pb-4">
            <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-default-font">
              {filteredAndSortedContacts.length} contact{filteredAndSortedContacts.length !== 1 ? 's' : ''}
            </span>
            <TextField
              className="h-auto w-64 flex-none"
              variant="filled"
              icon={<FeatherSearch />}
            >
              <TextField.Input
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
              />
            </TextField>
          </div>

          {/* Filters */}
          <div className="flex w-full flex-wrap items-start gap-2 px-4 py-4">
            <div className="flex flex-wrap items-start gap-2">
              {/* Sort Dropdown */}
              <SubframeCore.DropdownMenu.Root>
                <SubframeCore.DropdownMenu.Trigger asChild={true}>
                  <Button
                    variant="neutral-tertiary"
                    icon={<FeatherArrowUpDown />}
                  >
                    {getSortLabel()}
                  </Button>
                </SubframeCore.DropdownMenu.Trigger>
                <SubframeCore.DropdownMenu.Portal>
                  <SubframeCore.DropdownMenu.Content
                    side="bottom"
                    align="start"
                    sideOffset={4}
                    asChild={true}
                  >
                    <DropdownMenu>
                      {sortOptions.map((option) => (
                        <DropdownMenu.DropdownItem
                          key={option.value}
                          onSelect={() => {
                            if (sortField === option.value) {
                              setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
                            } else {
                              setSortField(option.value as SortField)
                              setSortDirection('asc')
                            }
                          }}
                        >
                          {option.label} {sortField === option.value && (sortDirection === 'asc' ? '↑' : '↓')}
                        </DropdownMenu.DropdownItem>
                      ))}
                    </DropdownMenu>
                  </SubframeCore.DropdownMenu.Content>
                </SubframeCore.DropdownMenu.Portal>
              </SubframeCore.DropdownMenu.Root>

              {/* Type Filter */}
              <SubframeCore.DropdownMenu.Root>
                <SubframeCore.DropdownMenu.Trigger asChild={true}>
                  <Button
                    variant="neutral-tertiary"
                    icon={<FeatherListFilter />}
                  >
                    {getTypeFilterLabel()}
                  </Button>
                </SubframeCore.DropdownMenu.Trigger>
                <SubframeCore.DropdownMenu.Portal>
                  <SubframeCore.DropdownMenu.Content
                    side="bottom"
                    align="start"
                    sideOffset={4}
                    asChild={true}
                  >
                    <DropdownMenu>
                      {contactTypeOptions.map((option) => (
                        <DropdownMenu.DropdownItem
                          key={option.value}
                          onSelect={() => handleFilterChange(setContactTypeFilter, option.value)}
                        >
                          {option.label}
                        </DropdownMenu.DropdownItem>
                      ))}
                    </DropdownMenu>
                  </SubframeCore.DropdownMenu.Content>
                </SubframeCore.DropdownMenu.Portal>
              </SubframeCore.DropdownMenu.Root>

              {/* Program Filter */}
              <SubframeCore.DropdownMenu.Root>
                <SubframeCore.DropdownMenu.Trigger asChild={true}>
                  <Button
                    variant="neutral-tertiary"
                    icon={<FeatherListFilter />}
                  >
                    {getProgramFilterLabel()}
                  </Button>
                </SubframeCore.DropdownMenu.Trigger>
                <SubframeCore.DropdownMenu.Portal>
                  <SubframeCore.DropdownMenu.Content
                    side="bottom"
                    align="start"
                    sideOffset={4}
                    asChild={true}
                  >
                    <DropdownMenu>
                      {programOptions.map((option) => (
                        <DropdownMenu.DropdownItem
                          key={option.value}
                          onSelect={() => handleFilterChange(setProgramFilter, option.value)}
                        >
                          {option.label}
                        </DropdownMenu.DropdownItem>
                      ))}
                    </DropdownMenu>
                  </SubframeCore.DropdownMenu.Content>
                </SubframeCore.DropdownMenu.Portal>
              </SubframeCore.DropdownMenu.Root>

              {/* Status Filter */}
              <SubframeCore.DropdownMenu.Root>
                <SubframeCore.DropdownMenu.Trigger asChild={true}>
                  <Button
                    variant="neutral-tertiary"
                    icon={<FeatherListFilter />}
                  >
                    {getStatusFilterLabel()}
                  </Button>
                </SubframeCore.DropdownMenu.Trigger>
                <SubframeCore.DropdownMenu.Portal>
                  <SubframeCore.DropdownMenu.Content
                    side="bottom"
                    align="start"
                    sideOffset={4}
                    asChild={true}
                  >
                    <DropdownMenu>
                      {statusOptions.map((option) => (
                        <DropdownMenu.DropdownItem
                          key={option.value}
                          onSelect={() => handleFilterChange(setStatusFilter, option.value)}
                        >
                          {option.label}
                        </DropdownMenu.DropdownItem>
                      ))}
                    </DropdownMenu>
                  </SubframeCore.DropdownMenu.Content>
                </SubframeCore.DropdownMenu.Portal>
              </SubframeCore.DropdownMenu.Root>

              {/* Export Button */}
              <Button
                variant="neutral-tertiary"
                icon={<FeatherDownload />}
                onClick={handleExport}
              >
                Export
              </Button>
            </div>
          </div>

          {/* Table */}
          <div className="flex w-full flex-col items-start">
            {/* Header Row */}
            <div className="flex w-full items-center gap-4 border-b border-solid border-neutral-border bg-neutral-50 px-4 py-3">
              <span className="w-48 flex-none text-caption-bold font-caption-bold text-subtext-color">
                NAME
              </span>
              <span className="w-64 flex-none text-caption-bold font-caption-bold text-subtext-color">
                EMAIL
              </span>
              <span className="w-24 flex-none text-caption-bold font-caption-bold text-subtext-color">
                TYPE
              </span>
              <span className="w-28 flex-none text-caption-bold font-caption-bold text-subtext-color">
                POSITION
              </span>
              <span className="w-24 flex-none text-caption-bold font-caption-bold text-subtext-color">
                PROGRAM
              </span>
              <span className="grow shrink-0 basis-0 text-caption-bold font-caption-bold text-subtext-color">
                {' '}
              </span>
            </div>

            {/* Data Rows */}
            {paginatedContacts.length === 0 ? (
              <div className="flex w-full items-center justify-center py-12">
                <span className="text-body font-body text-subtext-color">
                  {contacts.length === 0 ? 'No contacts created yet' : 'No contacts found'}
                </span>
              </div>
            ) : (
              paginatedContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex w-full items-center gap-4 border-b border-solid border-neutral-border px-4 py-4 hover:bg-neutral-50 cursor-pointer transition-colors"
                  onClick={() => handleRowClick(contact.id)}
                >
                  <div className="flex w-48 flex-none items-center gap-3">
                    <div className="flex flex-col items-start">
                      <span className="text-body-bold font-body-bold text-default-font">
                        {contact.firstName} {contact.lastName}
                      </span>
                    </div>
                  </div>
                  <span className="w-64 flex-none text-body font-body text-default-font truncate">
                    {contact.email}
                  </span>
                  <div className="flex w-24 flex-none items-center">
                    <Badge variant={getContactTypeBadgeVariant(contact.contactType)}>
                      {contact.contactType}
                    </Badge>
                  </div>
                  <div className="flex w-28 flex-none items-center">
                    {contact.position ? (
                      <Badge variant={getPositionBadgeVariant(contact.position)}>
                        {formatPosition(contact.position)}
                      </Badge>
                    ) : (
                      <span className="text-body font-body text-subtext-color">-</span>
                    )}
                  </div>
                  <span className="w-24 flex-none text-body font-body text-default-font">
                    {formatProgram(contact.program)}
                  </span>
                  <div className="flex grow shrink-0 basis-0 items-center justify-end gap-2">
                    <IconButton
                      variant="neutral-tertiary"
                      icon={<FeatherEdit2 />}
                      onClick={(e) => {
                        e.stopPropagation()
                        router.push(`/dashboard/contacts/${contact.id}/edit`)
                      }}
                    />
                    <SubframeCore.DropdownMenu.Root>
                      <SubframeCore.DropdownMenu.Trigger asChild={true}>
                        <IconButton
                          variant="neutral-tertiary"
                          icon={<FeatherMoreHorizontal />}
                          onClick={(e) => e.stopPropagation()}
                        />
                      </SubframeCore.DropdownMenu.Trigger>
                      <SubframeCore.DropdownMenu.Portal>
                        <SubframeCore.DropdownMenu.Content
                          side="bottom"
                          align="end"
                          sideOffset={4}
                          asChild={true}
                        >
                          <DropdownMenu>
                            <DropdownMenu.DropdownItem
                              icon={<FeatherEye />}
                              onSelect={() => router.push(`/dashboard/contacts/${contact.id}`)}
                            >
                              View Details
                            </DropdownMenu.DropdownItem>
                            <DropdownMenu.DropdownItem
                              icon={<FeatherEdit2 />}
                              onSelect={() => router.push(`/dashboard/contacts/${contact.id}/edit`)}
                            >
                              Edit Contact
                            </DropdownMenu.DropdownItem>
                            <DropdownMenu.DropdownItem
                              icon={<FeatherTrash />}
                              onSelect={(e) => {
                                openDeleteDialog(contact.id, contact.firstName, contact.lastName, e as unknown as React.MouseEvent)
                              }}
                            >
                              Delete Contact
                            </DropdownMenu.DropdownItem>
                          </DropdownMenu>
                        </SubframeCore.DropdownMenu.Content>
                      </SubframeCore.DropdownMenu.Portal>
                    </SubframeCore.DropdownMenu.Root>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex w-full items-center justify-center gap-1 pt-4">
              <div className="flex items-center justify-center gap-1">
                <IconButton
                  icon={<FeatherChevronFirst />}
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                />
                <IconButton
                  icon={<FeatherChevronLeft />}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                />
              </div>
              <div className="flex items-center justify-center gap-1">
                {getPageNumbers().map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? 'brand-secondary' : 'neutral-tertiary'}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <div className="flex items-center justify-center gap-1">
                <IconButton
                  icon={<FeatherChevronRight />}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                />
                <IconButton
                  icon={<FeatherChevronLast />}
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                />
              </div>
            </div>
          )}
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
