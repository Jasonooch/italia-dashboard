'use client'

import { fieldTemplates, FieldTemplate } from '@/lib/field-templates'
import { FormField } from '@/types/forms'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

interface FieldTemplatesModalProps {
  open: boolean
  onClose: () => void
  onSelect: (field: FormField) => void
}

export function FieldTemplatesModal({
  open,
  onClose,
  onSelect,
}: FieldTemplatesModalProps) {
  const commonTemplates = fieldTemplates.filter(t => t.category === 'common')
  const customTemplates = fieldTemplates.filter(t => t.category === 'custom')

  const handleSelect = (template: FieldTemplate) => {
    const field = template.create()
    onSelect(field)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Field</DialogTitle>
          <DialogDescription>
            Choose a field template to add to your form
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div>
            <h3 className="font-medium mb-3 flex items-center gap-2">
              Common Fields
              <Badge variant="secondary">Lacrosse</Badge>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {commonTemplates.map((template) => (
                <Button
                  key={template.name}
                  variant="outline"
                  className="h-auto py-3 px-4 justify-start text-left overflow-hidden"
                  onClick={() => handleSelect(template)}
                >
                  <div className="min-w-0">
                    <div className="font-medium truncate">{template.label}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1">{template.description}</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-medium mb-3">Custom Fields</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {customTemplates.map((template) => (
                <Button
                  key={template.name}
                  variant="outline"
                  className="h-auto py-3 px-4 justify-start text-left overflow-hidden"
                  onClick={() => handleSelect(template)}
                >
                  <div className="min-w-0">
                    <div className="font-medium truncate">{template.label}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1">{template.description}</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
