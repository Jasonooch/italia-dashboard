'use client'

import { useState, useEffect } from 'react'
import { FormField, FieldOption } from '@/types/forms'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { Plus, X } from 'lucide-react'

interface FieldEditorModalProps {
  field: FormField | null
  open: boolean
  onClose: () => void
  onSave: (field: FormField) => void
}

export function FieldEditorModal({
  field,
  open,
  onClose,
  onSave,
}: FieldEditorModalProps) {
  const [editedField, setEditedField] = useState<FormField | null>(null)

  useEffect(() => {
    if (field) {
      setEditedField({ ...field })
    }
  }, [field])

  if (!editedField) return null

  const handleSave = () => {
    onSave(editedField)
    onClose()
  }

  const updateField = (updates: Partial<FormField>) => {
    setEditedField((prev) => prev ? { ...prev, ...updates } : null)
  }

  const addOption = () => {
    const currentOptions = editedField.options || []
    const newOption: FieldOption = {
      label: `Option ${currentOptions.length + 1}`,
      value: `option-${currentOptions.length + 1}`,
    }
    updateField({ options: [...currentOptions, newOption] })
  }

  const updateOption = (index: number, updates: Partial<FieldOption>) => {
    const newOptions = [...(editedField.options || [])]
    newOptions[index] = { ...newOptions[index], ...updates }
    updateField({ options: newOptions })
  }

  const removeOption = (index: number) => {
    const newOptions = [...(editedField.options || [])]
    newOptions.splice(index, 1)
    updateField({ options: newOptions })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Field</DialogTitle>
          <DialogDescription>
            Configure the field properties
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="label">Label</Label>
            <Input
              id="label"
              value={editedField.label}
              onChange={(e) => updateField({ label: e.target.value })}
              placeholder="Field label"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Field Name (ID)</Label>
            <Input
              id="name"
              value={editedField.name}
              onChange={(e) => updateField({ name: e.target.value.replace(/\s/g, '') })}
              placeholder="fieldName"
              className="font-mono"
            />
            <p className="text-xs text-muted-foreground">
              Used internally to identify the field. No spaces allowed.
            </p>
          </div>

          {(editedField.type === 'text' || editedField.type === 'textarea' || editedField.type === 'email' || editedField.type === 'phone' || editedField.type === 'number') && (
            <div className="space-y-2">
              <Label htmlFor="placeholder">Placeholder</Label>
              <Input
                id="placeholder"
                value={editedField.placeholder || ''}
                onChange={(e) => updateField({ placeholder: e.target.value })}
                placeholder="Placeholder text..."
              />
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Checkbox
              id="required"
              checked={editedField.required}
              onCheckedChange={(checked) => updateField({ required: !!checked })}
            />
            <Label htmlFor="required" className="cursor-pointer">
              Required field
            </Label>
          </div>

          {editedField.type === 'select' && (
            <>
              <Separator />
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Options</Label>
                  <Button type="button" variant="outline" size="sm" onClick={addOption}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add Option
                  </Button>
                </div>
                <div className="space-y-2">
                  {editedField.options?.map((option, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input
                        value={option.label}
                        onChange={(e) => updateOption(index, {
                          label: e.target.value,
                          value: e.target.value.toLowerCase().replace(/\s+/g, '-'),
                        })}
                        placeholder="Option label"
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeOption(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {editedField.type === 'number' && (
            <>
              <Separator />
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="min">Minimum</Label>
                  <Input
                    id="min"
                    type="number"
                    value={editedField.validation?.min ?? ''}
                    onChange={(e) => updateField({
                      validation: {
                        ...editedField.validation,
                        min: e.target.value ? Number(e.target.value) : undefined,
                      },
                    })}
                    placeholder="No minimum"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="max">Maximum</Label>
                  <Input
                    id="max"
                    type="number"
                    value={editedField.validation?.max ?? ''}
                    onChange={(e) => updateField({
                      validation: {
                        ...editedField.validation,
                        max: e.target.value ? Number(e.target.value) : undefined,
                      },
                    })}
                    placeholder="No maximum"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
