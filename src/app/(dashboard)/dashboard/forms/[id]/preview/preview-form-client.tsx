'use client'

import { FormField } from '@/types/forms'
import { DynamicForm } from '@/components/form-renderer/dynamic-form'
import { toast } from 'sonner'

interface PreviewFormClientProps {
  fields: FormField[]
  formId: number
}

export function PreviewFormClient({ fields, formId }: PreviewFormClientProps) {
  const handleSubmit = async (data: Record<string, unknown>) => {
    // In preview mode, create a test submission
    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form: formId,
          submissionData: data,
          status: 'test',
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit')
      }

      toast.success('Test submission created successfully')
    } catch (error) {
      console.error('Preview submission error:', error)
      toast.error('Failed to create test submission')
    }
  }

  return <DynamicForm fields={fields} onSubmit={handleSubmit} isPreview />
}
