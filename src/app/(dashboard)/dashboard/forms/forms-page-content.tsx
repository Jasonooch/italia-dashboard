'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { MoreVertical, Edit, Eye, Inbox, Trash2, CheckCircle, XCircle, Plus } from 'lucide-react'
import { Table } from '@/ui/components/Table'
import { Button } from '@/ui/components/Button'
import { Badge } from '@/ui/components/Badge'
import { DropdownMenu } from '@/ui/components/DropdownMenu'
import { IconButton } from '@/ui/components/IconButton'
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

interface Form {
  id: number
  title: string
  slug: string
  description: string | null
  isActive: boolean
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

interface FormsPageContentProps {
  forms: Form[]
  submissionCounts: Record<number, number>
}

export function FormsPageContent({ forms, submissionCounts }: FormsPageContentProps) {
  const router = useRouter()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [formToDelete, setFormToDelete] = useState<{ id: number; title: string } | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleRowClick = (formId: number) => {
    router.push(`/dashboard/forms/${formId}/submissions`)
  }

  const handleToggleStatus = async (formId: number, currentStatus: boolean, e: React.MouseEvent) => {
    e.stopPropagation()

    try {
      const response = await fetch(`/api/forms/${formId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentStatus }),
      })

      if (!response.ok) {
        throw new Error('Failed to update status')
      }

      toast.success(`Form ${!currentStatus ? 'activated' : 'deactivated'}`)
      router.refresh()
    } catch (error) {
      console.error('Status update error:', error)
      toast.error('Failed to update status')
    }
  }

  const openDeleteDialog = (formId: number, formTitle: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setFormToDelete({ id: formId, title: formTitle })
    setDeleteDialogOpen(true)
  }

  const handleDelete = async () => {
    if (!formToDelete) return

    setIsDeleting(true)

    try {
      const response = await fetch(`/api/forms/${formToDelete.id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete form')
      }

      toast.success('Form and all submissions deleted successfully')
      setDeleteDialogOpen(false)
      setFormToDelete(null)
      router.refresh()
    } catch (error) {
      console.error('Delete error:', error)
      toast.error('Failed to delete form')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <>
      <div className="flex w-full flex-col items-start gap-6 px-6 py-8">
        {/* Page Header */}
        <div className="flex w-full items-start justify-between">
          <div className="flex flex-col items-start gap-2">
            <span className="text-heading-1 font-heading-1 text-default-font">
              Forms
            </span>
            <span className="text-body font-body text-subtext-color">
              Create and manage registration forms
            </span>
          </div>
          <Link href="/dashboard/forms/new">
            <Button icon={<Plus />}>New Form</Button>
          </Link>
        </div>

        {/* Table */}
        <div className="flex w-full flex-col items-start rounded-lg border border-solid border-neutral-border bg-default-background overflow-hidden">
          <Table
            header={
              <Table.HeaderRow>
                <Table.HeaderCell>Name</Table.HeaderCell>
                <Table.HeaderCell>Number of Submissions</Table.HeaderCell>
                <Table.HeaderCell>Date Created</Table.HeaderCell>
                <Table.HeaderCell>Status</Table.HeaderCell>
                <Table.HeaderCell>Actions</Table.HeaderCell>
              </Table.HeaderRow>
            }
          >
            {forms.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <div className="flex w-full items-center justify-center py-12">
                    <span className="text-body font-body text-subtext-color">
                      No forms created yet
                    </span>
                  </div>
                </td>
              </tr>
            ) : (
              forms.map((form) => (
                <Table.Row
                  key={form.id}
                  clickable={true}
                  onClick={() => handleRowClick(form.id)}
                  className="cursor-pointer"
                >
                  <Table.Cell>
                    <span className="text-body-bold font-body-bold text-default-font">
                      {form.title}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge variant="neutral">
                      {submissionCounts[form.id] || 0}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="text-body font-body text-default-font">
                      {new Date(form.createdAt).toLocaleDateString()}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge variant={form.isActive ? 'success' : 'neutral'}>
                      {form.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell>
                    <div onClick={(e) => e.stopPropagation()}>
                      <SubframeCore.DropdownMenu.Root>
                        <SubframeCore.DropdownMenu.Trigger asChild={true}>
                          <IconButton
                            size="small"
                            icon={<MoreVertical />}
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
                                icon={<Edit />}
                                onSelect={() => router.push(`/dashboard/forms/${form.id}/edit`)}
                              >
                                Edit Form
                              </DropdownMenu.DropdownItem>
                              <DropdownMenu.DropdownItem
                                icon={<Eye />}
                                onSelect={() => router.push(`/dashboard/forms/${form.id}/preview`)}
                              >
                                Preview Form
                              </DropdownMenu.DropdownItem>
                              <DropdownMenu.DropdownItem
                                icon={<Inbox />}
                                onSelect={() => router.push(`/dashboard/forms/${form.id}/submissions`)}
                              >
                                View Submissions
                              </DropdownMenu.DropdownItem>
                              <DropdownMenu.DropdownItem
                                icon={form.isActive ? <XCircle /> : <CheckCircle />}
                                onSelect={(e) => {
                                  handleToggleStatus(form.id, form.isActive, e as any)
                                }}
                              >
                                {form.isActive ? 'Mark as Inactive' : 'Mark as Active'}
                              </DropdownMenu.DropdownItem>
                              <DropdownMenu.DropdownItem
                                icon={<Trash2 />}
                                onSelect={(e) => {
                                  openDeleteDialog(form.id, form.title, e as any)
                                }}
                              >
                                Delete Form
                              </DropdownMenu.DropdownItem>
                            </DropdownMenu>
                          </SubframeCore.DropdownMenu.Content>
                        </SubframeCore.DropdownMenu.Portal>
                      </SubframeCore.DropdownMenu.Root>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))
            )}
          </Table>
        </div>
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Form</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{formToDelete?.title}&quot;? This will permanently delete the form and all {submissionCounts[formToDelete?.id || 0] || 0} submission(s). This action cannot be undone.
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
