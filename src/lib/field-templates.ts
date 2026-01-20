import { v4 as uuidv4 } from 'uuid'
import type { FormField, FieldType } from '@/types/forms'

export interface FieldTemplate {
  name: string
  label: string
  description: string
  category: 'locked' | 'common' | 'custom'
  create: () => FormField
}

// Locked fields - always included, cannot be removed
export const lockedFields: FormField[] = [
  {
    id: 'field-name',
    type: 'text',
    name: 'fullName',
    label: 'Full Name',
    placeholder: 'Enter your full name',
    required: true,
    locked: true,
  },
  {
    id: 'field-email',
    type: 'email',
    name: 'email',
    label: 'Email',
    placeholder: 'Enter your email address',
    required: true,
    locked: true,
  },
]

export const fieldTemplates: FieldTemplate[] = [
  // Common fields
  {
    name: 'team-selection',
    label: 'Team Selection',
    description: 'Dropdown for selecting a team',
    category: 'common',
    create: () => ({
      id: uuidv4(),
      type: 'select',
      name: 'team',
      label: 'Team',
      required: true,
      options: [
        { label: "Men's Senior", value: 'mens-senior' },
        { label: "Women's Senior", value: 'womens-senior' },
        { label: "Men's U20", value: 'mens-u20' },
        { label: "Women's U20", value: 'womens-u20' },
        { label: "Men's Sixes", value: 'mens-sixes' },
        { label: "Women's Sixes", value: 'womens-sixes' },
      ],
    }),
  },
  {
    name: 'jersey-size',
    label: 'Jersey Size',
    description: 'Dropdown for selecting jersey size',
    category: 'common',
    create: () => ({
      id: uuidv4(),
      type: 'select',
      name: 'jerseySize',
      label: 'Jersey Size',
      required: true,
      options: [
        { label: 'XS', value: 'xs' },
        { label: 'S', value: 's' },
        { label: 'M', value: 'm' },
        { label: 'L', value: 'l' },
        { label: 'XL', value: 'xl' },
        { label: '2XL', value: '2xl' },
        { label: '3XL', value: '3xl' },
      ],
    }),
  },
  {
    name: 'position',
    label: 'Position',
    description: 'Lacrosse position selection',
    category: 'common',
    create: () => ({
      id: uuidv4(),
      type: 'select',
      name: 'position',
      label: 'Position',
      required: true,
      options: [
        { label: 'Attack', value: 'attack' },
        { label: 'Midfield', value: 'midfield' },
        { label: 'Defense', value: 'defense' },
        { label: 'Goalie', value: 'goalie' },
        { label: 'FOGO', value: 'fogo' },
        { label: 'LSM', value: 'lsm' },
      ],
    }),
  },
  {
    name: 'phone',
    label: 'Phone Number',
    description: 'Phone number input',
    category: 'common',
    create: () => ({
      id: uuidv4(),
      type: 'phone',
      name: 'phone',
      label: 'Phone Number',
      placeholder: '+39 xxx xxx xxxx',
      required: false,
    }),
  },
  // Custom fields
  {
    name: 'short-answer',
    label: 'Short Answer',
    description: 'Single line text input',
    category: 'custom',
    create: () => ({
      id: uuidv4(),
      type: 'text',
      name: `customText_${Date.now()}`,
      label: 'Short Answer',
      placeholder: 'Enter your answer...',
      required: false,
    }),
  },
  {
    name: 'long-answer',
    label: 'Long Answer',
    description: 'Multi-line text input',
    category: 'custom',
    create: () => ({
      id: uuidv4(),
      type: 'textarea',
      name: `customTextarea_${Date.now()}`,
      label: 'Long Answer',
      placeholder: 'Enter your detailed response...',
      required: false,
    }),
  },
  {
    name: 'multiple-choice',
    label: 'Multiple Choice',
    description: 'Dropdown with custom options',
    category: 'custom',
    create: () => ({
      id: uuidv4(),
      type: 'select',
      name: `customSelect_${Date.now()}`,
      label: 'Multiple Choice',
      required: false,
      options: [
        { label: 'Option 1', value: 'option-1' },
        { label: 'Option 2', value: 'option-2' },
        { label: 'Option 3', value: 'option-3' },
      ],
    }),
  },
  {
    name: 'number',
    label: 'Number',
    description: 'Numeric input field',
    category: 'custom',
    create: () => ({
      id: uuidv4(),
      type: 'number',
      name: `customNumber_${Date.now()}`,
      label: 'Number',
      placeholder: 'Enter a number...',
      required: false,
    }),
  },
  {
    name: 'date',
    label: 'Date',
    description: 'Date picker field',
    category: 'custom',
    create: () => ({
      id: uuidv4(),
      type: 'date',
      name: `customDate_${Date.now()}`,
      label: 'Date',
      required: false,
    }),
  },
]

export function getFieldTypeLabel(type: FieldType): string {
  const labels: Record<FieldType, string> = {
    text: 'Short Text',
    email: 'Email',
    phone: 'Phone',
    textarea: 'Long Text',
    select: 'Dropdown',
    checkbox: 'Checkbox',
    number: 'Number',
    date: 'Date',
  }
  return labels[type] || type
}
