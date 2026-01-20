'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Form, FormField as FormFieldType } from '@/types/forms'
import { lockedFields } from '@/lib/field-templates'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { FieldCard } from './field-card'
import { FieldTemplatesModal } from './field-templates'
import { FieldEditorModal } from './field-editor-modal'
import { Plus, Save, Eye, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'

interface FormBuilderProps {
  form?: Form
  mode: 'create' | 'edit'
}

export function FormBuilder({ form, mode }: FormBuilderProps) {
  const router = useRouter()
  const [title, setTitle] = useState(form?.title || '')
  const [description, setDescription] = useState(form?.description || '')
  const [isActive, setIsActive] = useState(form?.isActive ?? true)
  const [isPublic, setIsPublic] = useState(form?.isPublic ?? true)
  const [fields, setFields] = useState<FormFieldType[]>(
    form?.fields || [...lockedFields]
  )
  const [isSaving, setIsSaving] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)
  const [editingField, setEditingField] = useState<FormFieldType | null>(null)

  const handleAddField = (field: FormFieldType) => {
    setFields((prev) => [...prev, field])
  }

  const handleEditField = (field: FormFieldType) => {
    setEditingField(field)
  }

  const handleSaveField = (updatedField: FormFieldType) => {
    setFields((prev) =>
      prev.map((f) => (f.id === updatedField.id ? updatedField : f))
    )
    setEditingField(null)
  }

  const handleRemoveField = (fieldId: string) => {
    setFields((prev) => prev.filter((f) => f.id !== fieldId))
  }

  const handleMoveField = (index: number, direction: 'up' | 'down') => {
    const newFields = [...fields]
    const targetIndex = direction === 'up' ? index - 1 : index + 1

    if (targetIndex < 0 || targetIndex >= newFields.length) return

    // Don't allow moving past locked fields
    if (newFields[targetIndex].locked) return

    ;[newFields[index], newFields[targetIndex]] = [newFields[targetIndex], newFields[index]]
    setFields(newFields)
  }

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error('Please enter a form title')
      return
    }

    setIsSaving(true)

    try {
      const data = {
        title,
        description,
        fields,
        isActive,
        isPublic,
      }

      const url = mode === 'edit' ? `/api/forms/${form?.id}` : '/api/forms'
      const method = mode === 'edit' ? 'PATCH' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to save form')
      }

      toast.success(mode === 'edit' ? 'Form updated successfully' : 'Form created successfully')
      router.push('/dashboard/forms')
      router.refresh()
    } catch (error) {
      console.error('Save error:', error)
      toast.error('Failed to save form')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Form Builder */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Form Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Form Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., 2026 World Championship Registration"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what this form is for..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Form Fields</CardTitle>
            <Button onClick={() => setShowTemplates(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Field
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {fields.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No fields added yet. Click "Add Field" to get started.
              </div>
            ) : (
              fields.map((field, index) => (
                <FieldCard
                  key={field.id}
                  field={field}
                  index={index}
                  totalFields={fields.length}
                  onEdit={() => handleEditField(field)}
                  onRemove={() => handleRemoveField(field.id)}
                  onMoveUp={() => handleMoveField(index, 'up')}
                  onMoveDown={() => handleMoveField(index, 'down')}
                />
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isActive"
                checked={isActive}
                onCheckedChange={(checked) => setIsActive(!!checked)}
              />
              <Label htmlFor="isActive" className="cursor-pointer">
                Accept submissions
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isPublic"
                checked={isPublic}
                onCheckedChange={(checked) => setIsPublic(!!checked)}
              />
              <Label htmlFor="isPublic" className="cursor-pointer">
                Publicly visible
              </Label>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button onClick={handleSave} className="w-full" disabled={isSaving}>
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Form
                </>
              )}
            </Button>
            {mode === 'edit' && form?.id && (
              <Link href={`/dashboard/forms/${form.id}/preview`} className="block">
                <Button variant="outline" className="w-full">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Form
                </Button>
              </Link>
            )}
            <Separator />
            <Link href="/dashboard/forms" className="block">
              <Button variant="ghost" className="w-full">
                Cancel
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <FieldTemplatesModal
        open={showTemplates}
        onClose={() => setShowTemplates(false)}
        onSelect={handleAddField}
      />

      <FieldEditorModal
        field={editingField}
        open={!!editingField}
        onClose={() => setEditingField(null)}
        onSave={handleSaveField}
      />
    </div>
  )
}
