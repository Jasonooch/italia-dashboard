'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { FormSubmission, FormField } from '@/types/forms'
import { Badge } from '@/ui/components/Badge'
import { Button } from '@/ui/components/Button'
import { IconButton } from '@/ui/components/IconButton'
import { TextField } from '@/ui/components/TextField'
import {
  FeatherChevronFirst,
  FeatherChevronLast,
  FeatherChevronLeft,
  FeatherChevronRight,
  FeatherDownload,
  FeatherFilter,
  FeatherSearch,
} from '@subframe/core'
import * as SubframeCore from '@subframe/core'
import { DropdownMenu } from '@/ui/components/DropdownMenu'

interface SubmissionsPageContentProps {
  formTitle: string
  formId: string
  submissions: FormSubmission[]
  formFields: FormField[]
}

const ITEMS_PER_PAGE = 10

export function SubmissionsPageContent({
  formTitle,
  formId,
  submissions,
  formFields,
}: SubmissionsPageContentProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [filterField, setFilterField] = useState<string | null>(null)
  const [filterValue, setFilterValue] = useState<string | null>(null)

  // Get unique values for filterable fields
  const getFilterOptions = (fieldName: string) => {
    const values = new Set<string>()
    submissions.forEach((submission) => {
      const data = submission.submissionData as Record<string, unknown>
      const value = data[fieldName]
      if (value !== null && value !== undefined) {
        values.add(String(value))
      }
    })
    return Array.from(values)
  }

  // Filter and search submissions
  const filteredSubmissions = useMemo(() => {
    let filtered = submissions

    // Apply filter
    if (filterField && filterValue) {
      filtered = filtered.filter((submission) => {
        const data = submission.submissionData as Record<string, unknown>
        return String(data[filterField]) === filterValue
      })
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter((submission) => {
        const data = submission.submissionData as Record<string, unknown>
        return Object.values(data).some((value) =>
          String(value).toLowerCase().includes(searchQuery.toLowerCase())
        )
      })
    }

    return filtered
  }, [submissions, searchQuery, filterField, filterValue])

  // Pagination
  const totalPages = Math.ceil(filteredSubmissions.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedSubmissions = filteredSubmissions.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  )

  const handleExport = () => {
    window.location.href = `/api/submissions/export?formId=${formId}`
  }

  const formatValue = (value: unknown): string => {
    if (value === null || value === undefined) return '-'
    if (typeof value === 'boolean') return value ? 'Yes' : 'No'
    if (value instanceof Date) return value.toLocaleDateString()
    if (typeof value === 'object') return JSON.stringify(value)
    return String(value)
  }

  // Get first 4 fields to display as columns (excluding common fields we don't want to show)
  const displayFields = formFields
    .filter(
      (field) =>
        !['createdAt', 'updatedAt', 'id'].includes(field.name) &&
        field.type !== 'hidden'
    )
    .slice(0, 4)

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: number[] = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= maxVisible; i++) {
          pages.push(i)
        }
      } else if (currentPage >= totalPages - 2) {
        for (let i = totalPages - maxVisible + 1; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
          pages.push(i)
        }
      }
    }

    return pages
  }

  return (
    <div className="container max-w-none flex h-full w-full flex-col items-start gap-8 bg-default-background py-8 mobile:px-4 mobile:py-6">
      <div className="flex w-full items-center justify-between mobile:flex-col mobile:flex-nowrap mobile:items-start mobile:justify-start mobile:gap-4">
        <span className="text-heading-1 font-heading-1 text-default-font">
          {formTitle}
        </span>
        <Button icon={<FeatherDownload />} onClick={handleExport}>
          Export Data
        </Button>
      </div>

      <div className="flex w-full flex-col items-start gap-4 rounded-md border border-solid border-neutral-border bg-default-background px-6 py-6 shadow-sm">
        <div className="flex w-full items-center gap-2 border-b border-solid border-neutral-border pb-4">
          <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-default-font">
            {filteredSubmissions.length} submission
            {filteredSubmissions.length !== 1 ? 's' : ''}
          </span>
          {displayFields.length > 0 && (
            <SubframeCore.DropdownMenu.Root>
              <SubframeCore.DropdownMenu.Trigger asChild={true}>
                <Button variant="neutral-tertiary" icon={<FeatherFilter />}>
                  {filterField
                    ? formFields.find((f) => f.name === filterField)?.label ||
                      'Filter'
                    : 'Filter'}
                </Button>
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
                      icon={null}
                      onSelect={() => {
                        setFilterField(null)
                        setFilterValue(null)
                      }}
                    >
                      All Submissions
                    </DropdownMenu.DropdownItem>
                    <DropdownMenu.DropdownDivider />
                    {displayFields.map((field) => {
                      const options = getFilterOptions(field.name)
                      if (options.length === 0) return null
                      return (
                        <SubframeCore.DropdownMenu.Sub key={field.name}>
                          <SubframeCore.DropdownMenu.SubTrigger asChild={true}>
                            <DropdownMenu.DropdownItem icon={null}>
                              {field.label}
                            </DropdownMenu.DropdownItem>
                          </SubframeCore.DropdownMenu.SubTrigger>
                          <SubframeCore.DropdownMenu.Portal>
                            <SubframeCore.DropdownMenu.SubContent asChild={true}>
                              <DropdownMenu>
                                {options.map((option) => (
                                  <DropdownMenu.DropdownItem
                                    key={option}
                                    icon={null}
                                    onSelect={() => {
                                      setFilterField(field.name)
                                      setFilterValue(option)
                                      setCurrentPage(1)
                                    }}
                                  >
                                    {option}
                                  </DropdownMenu.DropdownItem>
                                ))}
                              </DropdownMenu>
                            </SubframeCore.DropdownMenu.SubContent>
                          </SubframeCore.DropdownMenu.Portal>
                        </SubframeCore.DropdownMenu.Sub>
                      )
                    })}
                  </DropdownMenu>
                </SubframeCore.DropdownMenu.Content>
              </SubframeCore.DropdownMenu.Portal>
            </SubframeCore.DropdownMenu.Root>
          )}
          <TextField
            className="h-auto w-64 flex-none"
            variant="filled"
            label=""
            helpText=""
            icon={<FeatherSearch />}
          >
            <TextField.Input
              placeholder="Search submissions..."
              value={searchQuery}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                setSearchQuery(event.target.value)
              }
            />
          </TextField>
        </div>

        {paginatedSubmissions.length === 0 ? (
          <div className="flex w-full items-center justify-center py-12">
            <span className="text-body font-body text-subtext-color">
              No submissions found
            </span>
          </div>
        ) : (
          <>
            <div className="flex w-full flex-col items-start">
              {/* Header */}
              <div className="flex w-full items-center gap-4 border-b border-solid border-neutral-border bg-neutral-50 px-4 py-3">
                {displayFields.map((field) => (
                  <span
                    key={field.name}
                    className="w-48 flex-none text-caption-bold font-caption-bold text-subtext-color uppercase"
                  >
                    {field.label}
                  </span>
                ))}
                <span className="w-40 flex-none text-caption-bold font-caption-bold text-subtext-color uppercase">
                  SUBMITTED
                </span>
              </div>

              {/* Rows */}
              {paginatedSubmissions.map((submission) => {
                const data = submission.submissionData as Record<string, unknown>
                return (
                  <div
                    key={submission.id}
                    className="flex w-full items-center gap-4 border-b border-solid border-neutral-border px-4 py-4 hover:bg-neutral-50 cursor-pointer transition-colors"
                    onClick={() =>
                      router.push(
                        `/dashboard/forms/${formId}/submissions/${submission.id}`
                      )
                    }
                  >
                    {displayFields.map((field) => {
                      const value = data[field.name]
                      return (
                        <div
                          key={field.name}
                          className="w-48 flex-none flex items-center"
                        >
                          {field.type === 'select' ||
                          field.type === 'radio' ? (
                            <Badge variant="brand">{formatValue(value)}</Badge>
                          ) : (
                            <span className="text-body font-body text-default-font truncate">
                              {formatValue(value)}
                            </span>
                          )}
                        </div>
                      )
                    })}
                    <span className="w-40 flex-none text-body font-body text-default-font">
                      {new Date(
                        submission.submittedAt || submission.createdAt
                      ).toLocaleDateString()}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex w-full items-center justify-center gap-1">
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
                      variant={
                        currentPage === page
                          ? 'brand-secondary'
                          : 'neutral-tertiary'
                      }
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-1">
                  <IconButton
                    icon={<FeatherChevronRight />}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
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
          </>
        )}
      </div>
    </div>
  )
}
