'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Contact, Position, PlayerStatus, Program, Lineage } from '@/types/contacts'
import { Avatar } from '@/ui/components/Avatar'
import { Button } from '@/ui/components/Button'
import { IconButton } from '@/ui/components/IconButton'
import { TextField } from '@/ui/components/TextField'
import { Select } from '@/ui/components/Select'
import { TextArea } from '@/ui/components/TextArea'
import {
  FeatherArrowLeft,
  FeatherCheck,
  FeatherCopy,
  FeatherEdit2,
  FeatherX,
} from '@subframe/core'
import { toast } from 'sonner'
import Link from 'next/link'

interface ContactDetailContentProps {
  contact: Contact
}

const positionOptions: { value: Position; label: string }[] = [
  { value: 'attack', label: 'Attack' },
  { value: 'midfield', label: 'Midfield' },
  { value: 'lsm', label: 'LSM' },
  { value: 'defense', label: 'Defense' },
  { value: 'goalie', label: 'Goalie' },
  { value: 'faceoff', label: 'Face-Off' },
]

const statusOptions: { value: PlayerStatus; label: string; color: string }[] = [
  { value: 'citizen', label: 'Citizen', color: 'bg-success-100 text-success-800' },
  { value: 'pending', label: 'Pending', color: 'bg-warning-100 text-warning-800' },
  { value: 'candidate', label: 'Candidate', color: 'bg-neutral-100 text-neutral-800' },
]

const programOptions: { value: Program; label: string }[] = [
  { value: 'mens', label: "Men's Player Pool" },
  { value: 'womens', label: "Women's Player Pool" },
  { value: 'boys-youth', label: 'Boys Youth' },
  { value: 'girls-youth', label: 'Girls Youth' },
  { value: 'coaching', label: 'Coaching' },
]

const lineageOptions: { value: Lineage; label: string }[] = [
  { value: 'italian-citizen', label: 'Italian Citizen' },
  { value: 'parent', label: 'Parent' },
  { value: 'grandfather', label: 'Grandfather' },
  { value: 'grandmother', label: 'Grandmother' },
  { value: 'great-grandfather', label: 'Great-Grandfather' },
  { value: 'great-grandmother', label: 'Great-Grandmother' },
  { value: 'not-sure', label: 'Not Sure' },
]

export function ContactDetailContent({ contact }: ContactDetailContentProps) {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [hoveredField, setHoveredField] = useState<string | null>(null)

  // Form state
  const [firstName, setFirstName] = useState(contact.firstName)
  const [lastName, setLastName] = useState(contact.lastName)
  const [email, setEmail] = useState(contact.email)
  const [phone, setPhone] = useState(contact.phone || '')
  const [position, setPosition] = useState<Position | ''>(contact.position || '')
  const [college, setCollege] = useState(contact.education || '')
  const [highSchool, setHighSchool] = useState(contact.highSchool || '')
  const [playerStatus, setPlayerStatus] = useState<PlayerStatus | ''>(contact.playerStatus || '')
  const [program, setProgram] = useState<Program | ''>(contact.program || '')
  const [lineage, setLineage] = useState<Lineage | ''>(contact.lineage || '')
  const [street, setStreet] = useState(contact.address?.street || '')
  const [city, setCity] = useState(contact.address?.city || '')
  const [state, setState] = useState(contact.address?.state || '')
  const [zip, setZip] = useState(contact.address?.zip || '')
  const [country, setCountry] = useState(contact.address?.country || '')
  const [notes, setNotes] = useState(contact.notes || '')

  const getInitials = () => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }

  const copyToClipboard = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success(`${fieldName} copied to clipboard`)
    } catch {
      toast.error('Failed to copy')
    }
  }

  const handleCancel = () => {
    // Reset form to original values
    setFirstName(contact.firstName)
    setLastName(contact.lastName)
    setEmail(contact.email)
    setPhone(contact.phone || '')
    setPosition(contact.position || '')
    setCollege(contact.education || '')
    setHighSchool(contact.highSchool || '')
    setPlayerStatus(contact.playerStatus || '')
    setProgram(contact.program || '')
    setLineage(contact.lineage || '')
    setStreet(contact.address?.street || '')
    setCity(contact.address?.city || '')
    setState(contact.address?.state || '')
    setZip(contact.address?.zip || '')
    setCountry(contact.address?.country || '')
    setNotes(contact.notes || '')
    setIsEditing(false)
  }

  const handleSave = async () => {
    setIsSaving(true)

    try {
      const response = await fetch(`/api/contacts/${contact.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone: phone || undefined,
          position: position || undefined,
          education: college || undefined,
          highSchool: highSchool || undefined,
          playerStatus: playerStatus || undefined,
          program: program || undefined,
          lineage: lineage || undefined,
          address: {
            street: street || undefined,
            city: city || undefined,
            state: state || undefined,
            zip: zip || undefined,
            country: country || undefined,
          },
          notes: notes || undefined,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to update contact')
      }

      toast.success('Contact updated successfully')
      setIsEditing(false)
      router.refresh()
    } catch (error) {
      console.error('Save error:', error)
      toast.error('Failed to update contact')
    } finally {
      setIsSaving(false)
    }
  }

  const formatPosition = (pos: Position | ''): string => {
    if (!pos) return '-'
    const option = positionOptions.find((o) => o.value === pos)
    return option?.label || pos
  }

  const formatProgram = (prog: Program | ''): string => {
    if (!prog) return '-'
    const option = programOptions.find((o) => o.value === prog)
    return option?.label || prog
  }

  const formatLineage = (lin: Lineage | ''): string => {
    if (!lin) return '-'
    const option = lineageOptions.find((o) => o.value === lin)
    return option?.label || lin
  }

  const getStatusBadgeClass = (status: PlayerStatus | ''): string => {
    const option = statusOptions.find((o) => o.value === status)
    return option?.color || 'bg-neutral-100 text-neutral-800'
  }

  const CopyableField = ({
    label,
    value,
    fieldId,
    required,
  }: {
    label: string
    value: string
    fieldId: string
    required?: boolean
  }) => (
    <div
      className="flex w-full flex-col items-start gap-2"
      onMouseEnter={() => setHoveredField(fieldId)}
      onMouseLeave={() => setHoveredField(null)}
    >
      <div className="flex items-center gap-1">
        <span className="text-caption-bold font-caption-bold text-neutral-700">{label}</span>
        {required && <span className="text-caption font-caption text-error-500">*</span>}
      </div>
      <div className="flex w-full items-center gap-2">
        <span className="text-body font-body text-default-font">{value || '-'}</span>
        {value && hoveredField === fieldId && (
          <IconButton
            variant="neutral-tertiary"
            size="small"
            icon={<FeatherCopy />}
            onClick={() => copyToClipboard(value, label)}
          />
        )}
      </div>
    </div>
  )

  return (
    <div className="flex h-full w-full flex-col items-start bg-neutral-50">
      {/* Header */}
      <div className="flex w-full items-center justify-between border-b border-solid border-neutral-border bg-default-background px-8 py-5">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/contacts">
            <IconButton variant="neutral-tertiary" icon={<FeatherArrowLeft />} />
          </Link>
          <span className="text-heading-2 font-heading-2 text-default-font">Contact Details</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-12 bg-default-background px-12 py-12 overflow-y-auto">
        {/* Profile Header */}
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar size="x-large">{getInitials()}</Avatar>
            <div className="flex flex-col items-start gap-2">
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <TextField className="w-40">
                    <TextField.Input
                      placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </TextField>
                  <TextField className="w-40">
                    <TextField.Input
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </TextField>
                </div>
              ) : (
                <span className="text-heading-2 font-heading-2 text-default-font">
                  {firstName} {lastName}
                </span>
              )}
              {isEditing ? (
                <TextField className="w-64">
                  <TextField.Input
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </TextField>
              ) : (
                <span className="text-body font-body text-subtext-color">{email}</span>
              )}
              {isEditing ? (
                <TextField className="w-48">
                  <TextField.Input
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </TextField>
              ) : (
                phone && <span className="text-body font-body text-subtext-color">{phone}</span>
              )}
            </div>
          </div>
          {isEditing ? (
            <div className="flex items-center gap-2">
              <Button
                variant="neutral-secondary"
                icon={<FeatherX />}
                onClick={handleCancel}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button
                variant="brand-primary"
                size="large"
                icon={<FeatherCheck />}
                onClick={handleSave}
                loading={isSaving}
              >
                Save Changes
              </Button>
            </div>
          ) : (
            <Button
              variant="brand-primary"
              size="large"
              icon={<FeatherEdit2 />}
              onClick={() => setIsEditing(true)}
            >
              Edit Contact
            </Button>
          )}
        </div>

        {/* Form Sections */}
        <div className="flex w-full flex-col items-start gap-8">
          {/* Basic Information */}
          <div className="flex w-full flex-col items-start gap-6">
            <span className="text-heading-3 font-heading-3 text-default-font">
              Basic Information
            </span>
            <div className="flex w-full flex-col items-start gap-6">
              <div className="flex w-full items-start gap-4">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <span className="text-caption-bold font-caption-bold text-neutral-700">
                    Position
                  </span>
                  {isEditing ? (
                    <Select
                      placeholder="Select position"
                      value={position}
                      onValueChange={(value) => setPosition(value as Position)}
                    >
                      {positionOptions.map((opt) => (
                        <Select.Item key={opt.value} value={opt.value}>
                          {opt.label}
                        </Select.Item>
                      ))}
                    </Select>
                  ) : (
                    <span className="text-body font-body text-default-font">
                      {formatPosition(position)}
                    </span>
                  )}
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <span className="text-caption-bold font-caption-bold text-neutral-700">
                    College
                  </span>
                  {isEditing ? (
                    <TextField className="w-full">
                      <TextField.Input
                        placeholder="College"
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                      />
                    </TextField>
                  ) : (
                    <span className="text-body font-body text-default-font">
                      {college || '-'}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex w-full items-start gap-4">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <span className="text-caption-bold font-caption-bold text-neutral-700">
                    Citizenship Status
                  </span>
                  {isEditing ? (
                    <Select
                      placeholder="Select status"
                      value={playerStatus}
                      onValueChange={(value) => setPlayerStatus(value as PlayerStatus)}
                    >
                      {statusOptions.map((opt) => (
                        <Select.Item key={opt.value} value={opt.value}>
                          {opt.label}
                        </Select.Item>
                      ))}
                    </Select>
                  ) : (
                    <span
                      className={`text-body font-body px-3 py-1 rounded-full ${getStatusBadgeClass(playerStatus)}`}
                    >
                      {playerStatus
                        ? statusOptions.find((o) => o.value === playerStatus)?.label || playerStatus
                        : '-'}
                    </span>
                  )}
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <span className="text-caption-bold font-caption-bold text-neutral-700">Team</span>
                  {isEditing ? (
                    <Select
                      placeholder="Select team"
                      value={program}
                      onValueChange={(value) => setProgram(value as Program)}
                    >
                      {programOptions.map((opt) => (
                        <Select.Item key={opt.value} value={opt.value}>
                          {opt.label}
                        </Select.Item>
                      ))}
                    </Select>
                  ) : (
                    <span className="text-body font-body text-default-font">
                      {formatProgram(program)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex w-full flex-col items-start gap-2">
                <div className="flex items-center gap-1">
                  <span className="text-caption-bold font-caption-bold text-neutral-700">
                    Lineage
                  </span>
                  <span className="text-caption font-caption text-error-500">*</span>
                </div>
                {isEditing ? (
                  <Select
                    placeholder="Select lineage"
                    value={lineage}
                    onValueChange={(value) => setLineage(value as Lineage)}
                  >
                    {lineageOptions.map((opt) => (
                      <Select.Item key={opt.value} value={opt.value}>
                        {opt.label}
                      </Select.Item>
                    ))}
                  </Select>
                ) : (
                  <span className="text-body font-body text-default-font">
                    {formatLineage(lineage)}
                  </span>
                )}
              </div>

              <div className="flex w-full items-start gap-4">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <span className="text-caption-bold font-caption-bold text-neutral-700">
                    High School
                  </span>
                  {isEditing ? (
                    <TextField className="w-full">
                      <TextField.Input
                        placeholder="High School"
                        value={highSchool}
                        onChange={(e) => setHighSchool(e.target.value)}
                      />
                    </TextField>
                  ) : (
                    <span className="text-body font-body text-default-font">
                      {highSchool || '-'}
                    </span>
                  )}
                </div>
                <div className="flex grow shrink-0 basis-0" />
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="flex w-full flex-col items-start gap-6">
            <span className="text-heading-3 font-heading-3 text-default-font">
              Address Information
            </span>
            <div className="flex w-full flex-col items-start gap-6">
              <div className="flex w-full flex-col items-start gap-2">
                <span className="text-caption-bold font-caption-bold text-neutral-700">
                  Street Address
                </span>
                {isEditing ? (
                  <TextField className="w-full">
                    <TextField.Input
                      placeholder="Street Address"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                    />
                  </TextField>
                ) : (
                  <CopyableField label="" value={street} fieldId="street" />
                )}
              </div>

              <div className="flex w-full items-start gap-4">
                {isEditing ? (
                  <>
                    <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                      <span className="text-caption-bold font-caption-bold text-neutral-700">
                        City
                      </span>
                      <TextField className="w-full">
                        <TextField.Input
                          placeholder="City"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                        />
                      </TextField>
                    </div>
                    <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                      <span className="text-caption-bold font-caption-bold text-neutral-700">
                        State
                      </span>
                      <TextField className="w-full">
                        <TextField.Input
                          placeholder="State"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                        />
                      </TextField>
                    </div>
                  </>
                ) : (
                  <>
                    <CopyableField label="City" value={city} fieldId="city" />
                    <CopyableField label="State" value={state} fieldId="state" />
                  </>
                )}
              </div>

              <div className="flex w-full items-start gap-4">
                {isEditing ? (
                  <>
                    <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                      <span className="text-caption-bold font-caption-bold text-neutral-700">
                        ZIP Code
                      </span>
                      <TextField className="w-full">
                        <TextField.Input
                          placeholder="ZIP"
                          value={zip}
                          onChange={(e) => setZip(e.target.value)}
                        />
                      </TextField>
                    </div>
                    <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                      <span className="text-caption-bold font-caption-bold text-neutral-700">
                        Country
                      </span>
                      <TextField className="w-full">
                        <TextField.Input
                          placeholder="Country"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                        />
                      </TextField>
                    </div>
                  </>
                ) : (
                  <>
                    <CopyableField label="ZIP" value={zip} fieldId="zip" />
                    <CopyableField label="Country" value={country} fieldId="country" />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="flex w-full flex-col items-start gap-6">
            <span className="text-heading-3 font-heading-3 text-default-font">Notes</span>
            {isEditing ? (
              <TextArea
                className="w-full"
                helpText=""
              >
                <TextArea.Input
                  placeholder="Add notes about this contact..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </TextArea>
            ) : (
              <span className="text-body font-body text-default-font whitespace-pre-wrap">
                {notes || 'No notes'}
              </span>
            )}
          </div>

          {/* Metadata */}
          <div className="flex w-full flex-col items-start gap-6">
            <span className="text-heading-3 font-heading-3 text-default-font">Metadata</span>
            <div className="flex w-full flex-wrap items-start gap-8">
              <div className="flex flex-col items-start gap-2">
                <span className="text-caption-bold font-caption-bold text-neutral-700">
                  Contact Type
                </span>
                <span className="text-body font-body text-default-font capitalize">
                  {contact.contactType}
                </span>
              </div>
              <div className="flex flex-col items-start gap-2">
                <span className="text-caption-bold font-caption-bold text-neutral-700">Source</span>
                <span className="text-body font-body text-default-font capitalize">
                  {contact.source.replace('-', ' ')}
                </span>
              </div>
              <div className="flex flex-col items-start gap-2">
                <span className="text-caption-bold font-caption-bold text-neutral-700">
                  Created
                </span>
                <span className="text-body font-body text-default-font">
                  {new Date(contact.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex flex-col items-start gap-2">
                <span className="text-caption-bold font-caption-bold text-neutral-700">
                  Last Updated
                </span>
                <span className="text-body font-body text-default-font">
                  {new Date(contact.updatedAt).toLocaleDateString()}
                </span>
              </div>
              {contact.createdBy && (
                <div className="flex flex-col items-start gap-2">
                  <span className="text-caption-bold font-caption-bold text-neutral-700">
                    Created By
                  </span>
                  <span className="text-body font-body text-default-font">
                    {contact.createdBy.email}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
