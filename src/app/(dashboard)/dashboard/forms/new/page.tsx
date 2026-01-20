import { PageHeader } from '@/components/layout/page-header'
import { FormBuilder } from '@/components/form-builder/form-builder'

export default function NewFormPage() {
  return (
    <div>
      <PageHeader
        title="Create New Form"
        description="Build a new registration form"
      />
      <FormBuilder mode="create" />
    </div>
  )
}
