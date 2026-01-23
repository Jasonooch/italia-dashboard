'use client'

import { FormField } from '@/types/forms'
import { getFieldTypeLabel } from '@/lib/field-templates'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { GripVertical, Edit, Trash2, Lock } from 'lucide-react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

interface FieldCardProps {
  field: FormField
  onEdit: () => void
  onRemove: () => void
}

export function FieldCard({
  field,
  onEdit,
  onRemove,
}: FieldCardProps) {
  const isLocked = field.locked

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: field.id,
    disabled: isLocked,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={`transition-all ${
        isDragging
          ? 'opacity-50 shadow-lg z-50'
          : isLocked
          ? 'bg-muted/50 border-border opacity-75'
          : 'hover:shadow-md hover:border-border/80'
      }`}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className={`touch-none ${
              isLocked
                ? 'text-muted-foreground/50 cursor-not-allowed'
                : 'text-muted-foreground cursor-grab active:cursor-grabbing hover:text-foreground'
            }`}
            {...(isLocked ? {} : { ...attributes, ...listeners })}
          >
            <GripVertical className="h-5 w-5" />
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium truncate" title={field.label}>{field.label}</span>
              {isLocked && (
                <Lock className="h-3 w-3 text-muted-foreground shrink-0" />
              )}
              {field.required && (
                <Badge variant="secondary" className="text-xs shrink-0">Required</Badge>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Badge variant="outline" className="text-xs shrink-0">
                {getFieldTypeLabel(field.type)}
              </Badge>
              <span className="text-muted-foreground/70 shrink-0">•</span>
              <span className="font-mono text-xs truncate" title={field.name}>{field.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={onEdit}
              disabled={isLocked}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onRemove}
              disabled={isLocked}
              className={isLocked ? '' : 'text-destructive hover:text-destructive hover:bg-destructive/10'}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
