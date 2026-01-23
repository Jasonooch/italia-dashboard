'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FormSubmission, FormField } from '@/types/forms'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { toast } from 'sonner'
import { Eye } from 'lucide-react'

interface SubmissionsTableProps {
  submissions: FormSubmission[]
  formFields: FormField[]
}

const statusOptions: { value: FormSubmission['status']; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'reviewed', label: 'Reviewed' },
  { value: 'processed', label: 'Processed' },
  { value: 'spam', label: 'Spam' },
  { value: 'test', label: 'Test' },
]

const statusColors: Record<FormSubmission['status'], string> = {
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  reviewed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  processed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  spam: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  test: 'bg-muted text-muted-foreground',
}

export function SubmissionsTable({ submissions, formFields }: SubmissionsTableProps) {
  const router = useRouter()
  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmission | null>(null)

  const handleStatusChange = async (submissionId: number, newStatus: FormSubmission['status']) => {
    try {
      const response = await fetch(`/api/submissions/${submissionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (!response.ok) {
        throw new Error('Failed to update status')
      }

      toast.success('Status updated')
      router.refresh()
    } catch (error) {
      console.error('Status update error:', error)
      toast.error('Failed to update status')
    }
  }

  const getFieldLabel = (fieldName: string) => {
    const field = formFields.find(f => f.name === fieldName)
    return field?.label || fieldName
  }

  const formatValue = (value: unknown): string => {
    if (value === null || value === undefined) return '-'
    if (typeof value === 'boolean') return value ? 'Yes' : 'No'
    if (value instanceof Date) return value.toLocaleDateString()
    if (typeof value === 'object') return JSON.stringify(value)
    return String(value)
  }

  // Get the name and email fields for the table columns
  const nameField = formFields.find(f => f.name === 'fullName')
  const emailField = formFields.find(f => f.name === 'email')

  return (
    <>
      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.map((submission) => {
              const data = submission.submissionData as Record<string, unknown>
              return (
                <TableRow key={submission.id}>
                  <TableCell className="font-medium max-w-[200px] truncate" title={formatValue(data.fullName)}>
                    {formatValue(data.fullName)}
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate" title={formatValue(data.email)}>{formatValue(data.email)}</TableCell>
                  <TableCell>
                    <Select
                      value={submission.status}
                      onValueChange={(value) => handleStatusChange(submission.id, value as FormSubmission['status'])}
                    >
                      <SelectTrigger className="w-32">
                        <Badge className={statusColors[submission.status]}>
                          {statusOptions.find(s => s.value === submission.status)?.label}
                        </Badge>
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            <Badge className={statusColors[option.value]}>
                              {option.label}
                            </Badge>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    {new Date(submission.submittedAt || submission.createdAt).toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedSubmission(submission)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      {/* Submission Detail Modal */}
      <Dialog open={!!selectedSubmission} onOpenChange={() => setSelectedSubmission(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Submission Details</DialogTitle>
            <DialogDescription>
              Submitted on {selectedSubmission && new Date(selectedSubmission.submittedAt || selectedSubmission.createdAt).toLocaleString()}
            </DialogDescription>
          </DialogHeader>
          {selectedSubmission && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={statusColors[selectedSubmission.status]}>
                    {statusOptions.find(s => s.value === selectedSubmission.status)?.label}
                  </Badge>
                </div>
                {selectedSubmission.ipAddress && (
                  <div>
                    <p className="text-sm text-muted-foreground">IP Address</p>
                    <p className="font-mono text-sm">{selectedSubmission.ipAddress}</p>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Form Responses</h4>
                {Object.entries(selectedSubmission.submissionData as Record<string, unknown>).map(([key, value]) => (
                  <div key={key} className="border-b pb-3">
                    <p className="text-sm text-muted-foreground">{getFieldLabel(key)}</p>
                    <p className="mt-1">{formatValue(value)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
