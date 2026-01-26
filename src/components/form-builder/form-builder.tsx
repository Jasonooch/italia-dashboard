'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Form, FormField as FormFieldType } from '@/types/forms'
import { lockedFields } from '@/lib/field-templates'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { FieldCard } from './field-card'
import { FieldTemplatesModal } from './field-templates'
import { FieldEditorModal } from './field-editor-modal'
import { Plus, Save, Eye, Loader2, Users, ArrowRight } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { toast } from 'sonner'
import Link from 'next/link'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { restrictToVerticalAxis, restrictToParentElement } from '@dnd-kit/modifiers'

interface FormBuilderProps {
  form?: Form
  mode: 'create' | 'edit'
}

export function FormBuilder({ form, mode }: FormBuilderProps) {
  const router = useRouter()
  const [title, setTitle] = useState(form?.title || '')
  const [description, setDescription] = useState(form?.description || '')
  const [isActive, setIsActive] = useState(form?.isActive ?? false)
  const [isPublic, setIsPublic] = useState(form?.isPublic ?? true)
  const [fields, setFields] = useState<FormFieldType[]>(
    form?.fields || [...lockedFields]
  )
  const [isSaving, setIsSaving] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)
  const [editingField, setEditingField] = useState<FormFieldType | null>(null)

  // Contact Integration
  const [createContact, setCreateContact] = useState(form?.createContact ?? false)
  const [contactType, setContactType] = useState<'player' | 'donor' | 'coach'>(
    form?.contactType || 'player'
  )
  const [contactFieldMapping, setContactFieldMapping] = useState<Record<string, string>>(
    form?.contactFieldMapping || {}
  )

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      setFields((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id)
        const newIndex = items.findIndex((item) => item.id === over.id)

        // Don't allow dragging locked fields or dropping onto locked fields
        if (items[oldIndex].locked || items[newIndex].locked) {
          return items
        }

        return arrayMove(items, oldIndex, newIndex)
      })
    }
  }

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

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error('Please enter a form title')
      return
    }

    setIsSaving(true)

    try {
      // Generate slug from title if creating new form
      const slug = mode === 'create'
        ? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
        : undefined

      const data: Record<string, unknown> = {
        title,
        description,
        fields,
        isActive,
        isPublic,
        createContact,
        ...(slug && { slug }),
      }

      // Only include contact integration fields if enabled
      if (createContact) {
        data.contactType = contactType
        data.contactFieldMapping = contactFieldMapping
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
              <div className="text-center py-8 text-muted-foreground">
                No fields added yet. Click "Add Field" to get started.
              </div>
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
                modifiers={[restrictToVerticalAxis, restrictToParentElement]}
              >
                <SortableContext
                  items={fields.map((f) => f.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-3">
                    {fields.map((field) => (
                      <FieldCard
                        key={field.id}
                        field={field}
                        onEdit={() => handleEditField(field)}
                        onRemove={() => handleRemoveField(field.id)}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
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
            <div className="space-y-2">
              <Label htmlFor="isActive">Accept submissions</Label>
              <Select
                value={isActive ? 'active' : 'inactive'}
                onValueChange={(value) => setIsActive(value === 'active')}
              >
                <SelectTrigger id="isActive">
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${isActive ? 'bg-green-500' : 'bg-gray-400'}`} />
                    {isActive ? 'Active' : 'Inactive'}
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      Active
                    </div>
                  </SelectItem>
                  <SelectItem value="inactive">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-gray-400" />
                      Inactive
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="isPublic">Visibility</Label>
              <Select
                value={isPublic ? 'public' : 'private'}
                onValueChange={(value) => setIsPublic(value === 'public')}
              >
                <SelectTrigger id="isPublic">
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${isPublic ? 'bg-blue-500' : 'bg-gray-400'}`} />
                    {isPublic ? 'Public' : 'Private'}
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                      Public
                    </div>
                  </SelectItem>
                  <SelectItem value="private">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-gray-400" />
                      Private
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Contact Integration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="createContact"
                checked={createContact}
                onCheckedChange={(checked) => setCreateContact(checked as boolean)}
              />
              <Label
                htmlFor="createContact"
                className="text-sm font-normal cursor-pointer"
              >
                Auto-create contacts from submissions
              </Label>
            </div>

            {createContact && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="contactType">Default Contact Type</Label>
                  <Select
                    value={contactType}
                    onValueChange={(value: 'player' | 'donor' | 'coach') => setContactType(value)}
                  >
                    <SelectTrigger id="contactType">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="player">Player</SelectItem>
                      <SelectItem value="donor">Donor</SelectItem>
                      <SelectItem value="coach">Coach</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Label className="text-sm font-medium">Field Mapping</Label>
                  <p className="text-xs text-muted-foreground">
                    Map form fields to contact database fields
                  </p>

                  {fields.length > 0 && (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {fields.map((field) => (
                        <div key={field.id} className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground min-w-[100px] truncate">
                            {field.label}
                          </span>
                          <ArrowRight className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                          <Select
                            value={contactFieldMapping[field.name] || ''}
                            onValueChange={(value) => {
                              setContactFieldMapping((prev) => ({
                                ...prev,
                                [field.name]: value || undefined,
                              }))
                            }}
                          >
                            <SelectTrigger className="h-8 text-xs">
                              <SelectValue placeholder="Select field..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="">None</SelectItem>
                              <SelectItem value="firstName">First Name *</SelectItem>
                              <SelectItem value="lastName">Last Name *</SelectItem>
                              <SelectItem value="email">Email *</SelectItem>
                              <SelectItem value="phone">Phone</SelectItem>
                              <SelectItem value="program">Program</SelectItem>
                              <SelectItem value="position">Position</SelectItem>
                              <SelectItem value="playerStatus">Player Status</SelectItem>
                              <SelectItem value="education">Education</SelectItem>
                              <SelectItem value="graduationYear">Graduation Year</SelectItem>
                              <SelectItem value="currentLocation">Current Location</SelectItem>
                              <SelectItem value="lineage">Italian Lineage</SelectItem>
                              <SelectItem value="address.street">Address - Street</SelectItem>
                              <SelectItem value="address.city">Address - City</SelectItem>
                              <SelectItem value="address.state">Address - State</SelectItem>
                              <SelectItem value="address.zip">Address - Zip</SelectItem>
                              <SelectItem value="address.country">Address - Country</SelectItem>
                              <SelectItem value="notes">Notes</SelectItem>
                              <SelectItem value="tags">Tags</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      ))}
                    </div>
                  )}

                  {fields.length === 0 && (
                    <p className="text-xs text-muted-foreground italic">
                      Add form fields first to configure mapping
                    </p>
                  )}
                </div>
              </>
            )}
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
