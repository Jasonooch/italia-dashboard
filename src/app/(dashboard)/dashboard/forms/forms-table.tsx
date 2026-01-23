'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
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
import { MoreVertical, Eye, Edit, Inbox, Trash2, CheckCircle, XCircle } from 'lucide-react'
import { toast } from 'sonner'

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

interface FormsTableProps {
  forms: Form[]
  submissionCounts: Record<number, number>
}

export function FormsTable({ forms, submissionCounts }: FormsTableProps) {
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
      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Number of Submissions</TableHead>
              <TableHead>Date Created</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {forms.map((form) => (
              <TableRow
                key={form.id}
                className="cursor-pointer"
                onClick={() => handleRowClick(form.id)}
              >
                <TableCell className="font-medium">
                  {form.title}
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center justify-center rounded-md bg-muted px-3 py-1 text-sm">
                    {submissionCounts[form.id] || 0}
                  </span>
                </TableCell>
                <TableCell>
                  {new Date(form.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={form.isActive ? 'default' : 'secondary'}
                    className={form.isActive ? 'bg-green-500 hover:bg-green-600' : ''}
                  >
                    {form.isActive ? 'Active' : 'Inactive'}
                  </Badge>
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
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/forms/${form.id}/edit`} className="flex items-center cursor-pointer w-full">
                            <Edit className="h-4 w-4 mr-2" />
                            <span>Edit Form</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/forms/${form.id}/preview`} className="flex items-center cursor-pointer w-full">
                            <Eye className="h-4 w-4 mr-2" />
                            <span>Preview Form</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/forms/${form.id}/submissions`} className="flex items-center cursor-pointer w-full">
                            <Inbox className="h-4 w-4 mr-2" />
                            <span>View Submissions</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="cursor-pointer"
                          onClick={(e) => handleToggleStatus(form.id, form.isActive, e)}
                        >
                          {form.isActive ? (
                            <>
                              <XCircle className="h-4 w-4 mr-2" />
                              <span>Mark as Inactive</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              <span>Mark as Active</span>
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive cursor-pointer"
                          onClick={(e) => openDeleteDialog(form.id, form.title, e)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          <span>Delete Form</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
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
