'use client'

import { FormField } from '@/types/forms'
import { getFieldTypeLabel } from '@/lib/field-templates'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { GripVertical, Edit, Trash2, ChevronUp, ChevronDown, Lock } from 'lucide-react'

interface FieldCardProps {
  field: FormField
  index: number
  totalFields: number
  onEdit: () => void
  onRemove: () => void
  onMoveUp: () => void
  onMoveDown: () => void
}

export function FieldCard({
  field,
  index,
  totalFields,
  onEdit,
  onRemove,
  onMoveUp,
  onMoveDown,
}: FieldCardProps) {
  const isLocked = field.locked

  return (
    <Card className={`${isLocked ? 'bg-gray-50 border-gray-200' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-0.5">
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              onClick={onMoveUp}
              disabled={index === 0 || isLocked}
            >
              <ChevronUp className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              onClick={onMoveDown}
              disabled={index === totalFields - 1 || isLocked}
            >
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>

          <GripVertical className="h-5 w-5 text-gray-400" />

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium">{field.label}</span>
              {isLocked && (
                <Lock className="h-3 w-3 text-gray-400" />
              )}
              {field.required && (
                <Badge variant="secondary" className="text-xs">Required</Badge>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Badge variant="outline" className="text-xs">
                {getFieldTypeLabel(field.type)}
              </Badge>
              <span className="text-gray-400">•</span>
              <span className="font-mono text-xs">{field.name}</span>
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
              className={isLocked ? '' : 'text-red-600 hover:text-red-700 hover:bg-red-50'}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
