'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Contact, ContactType, Program, PlayerStatus } from '@/types/contacts'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'

interface ContactFormProps {
  contact?: Contact
  mode: 'create' | 'edit'
}

export function ContactForm({ contact, mode }: ContactFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  // Form state
  const [firstName, setFirstName] = useState(contact?.firstName || '')
  const [lastName, setLastName] = useState(contact?.lastName || '')
  const [email, setEmail] = useState(contact?.email || '')
  const [phone, setPhone] = useState(contact?.phone || '')
  const [contactType, setContactType] = useState<ContactType>(contact?.contactType || 'player')
  const [program, setProgram] = useState<Program | ''>((contact?.program as Program) || '')
  const [playerStatus, setPlayerStatus] = useState<PlayerStatus | ''>((contact?.playerStatus as PlayerStatus) || '')
  const [position, setPosition] = useState(contact?.position || '')
  const [education, setEducation] = useState(contact?.education || '')
  const [graduationYear, setGraduationYear] = useState(contact?.graduationYear?.toString() || '')
  const [currentLocation, setCurrentLocation] = useState(contact?.currentLocation || '')
  const [street, setStreet] = useState(contact?.address?.street || '')
  const [city, setCity] = useState(contact?.address?.city || '')
  const [state, setState] = useState(contact?.address?.state || '')
  const [zip, setZip] = useState(contact?.address?.zip || '')
  const [country, setCountry] = useState(contact?.address?.country || 'USA')
  const [lineage, setLineage] = useState(contact?.lineage || '')
  const [notes, setNotes] = useState(contact?.notes || '')
  const [internalNotes, setInternalNotes] = useState(contact?.internalNotes || '')
  const [tags, setTags] = useState(contact?.tags?.join(', ') || '')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // Validation
    if (!firstName || !lastName || !email) {
      toast.error('Please fill in all required fields')
      return
    }

    setIsLoading(true)

    try {
      const contactData: Partial<Contact> = {
        firstName,
        lastName,
        email,
        phone: phone || undefined,
        contactType,
        program: program || null,
        playerStatus: playerStatus || null,
        position: position || undefined,
        education: education || undefined,
        graduationYear: graduationYear ? parseInt(graduationYear, 10) : undefined,
        currentLocation: currentLocation || undefined,
        lineage: lineage || undefined,
        notes: notes || undefined,
        internalNotes: internalNotes || undefined,
        tags: tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : undefined,
        source: mode === 'create' ? 'manual' : contact?.source,
      }

      // Address
      if (street || city || state || zip || country) {
        contactData.address = {
          street: street || undefined,
          city: city || undefined,
          state: state || undefined,
          zip: zip || undefined,
          country: country || undefined,
        }
      }

      const endpoint = mode === 'create'
        ? '/api/contacts'
        : `/api/contacts/${contact!.id}`

      const response = await fetch(endpoint, {
        method: mode === 'create' ? 'POST' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactData),
      })

      if (!response.ok) {
        throw new Error(`Failed to ${mode} contact`)
      }

      const result = await response.json()
      toast.success(`Contact ${mode === 'create' ? 'created' : 'updated'} successfully`)
      router.push(`/dashboard/contacts/${result.doc.id}`)
      router.refresh()
    } catch (error) {
      console.error('Form submission error:', error)
      toast.error(`Failed to ${mode} contact`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">
                First Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">
                Last Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactType">
              Contact Type <span className="text-destructive">*</span>
            </Label>
            <Select value={contactType} onValueChange={(value) => setContactType(value as ContactType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="player">Player</SelectItem>
                <SelectItem value="donor">Donor</SelectItem>
                <SelectItem value="coach">Coach</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Player Information */}
      {contactType === 'player' && (
        <Card>
          <CardHeader>
            <CardTitle>Player Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="program">Program</Label>
                <Select value={program} onValueChange={(value) => setProgram(value as Program | '')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select program" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">None</SelectItem>
                    <SelectItem value="mens">Men&apos;s</SelectItem>
                    <SelectItem value="womens">Women&apos;s</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="playerStatus">Player Status</Label>
                <Select value={playerStatus} onValueChange={(value) => setPlayerStatus(value as PlayerStatus | '')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">None</SelectItem>
                    <SelectItem value="candidate">Candidate</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="citizen">Citizen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="position">Position</Label>
              <Input
                id="position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="e.g., Attack, Midfield, Defense, Goalie"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Education */}
      <Card>
        <CardHeader>
          <CardTitle>Education</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="education">School/University</Label>
              <Input
                id="education"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="graduationYear">Graduation Year</Label>
              <Input
                id="graduationYear"
                type="number"
                value={graduationYear}
                onChange={(e) => setGraduationYear(e.target.value)}
                placeholder="e.g., 2025"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location & Address */}
      <Card>
        <CardHeader>
          <CardTitle>Location & Address</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentLocation">Current Location</Label>
            <Input
              id="currentLocation"
              value={currentLocation}
              onChange={(e) => setCurrentLocation(e.target.value)}
              placeholder="e.g., Los Angeles, CA"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="street">Street Address</Label>
            <Input
              id="street"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                value={state}
                onChange={(e) => setState(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="zip">Zip Code</Label>
              <Input
                id="zip"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="lineage">Italian Heritage/Lineage</Label>
            <Textarea
              id="lineage"
              value={lineage}
              onChange={(e) => setLineage(e.target.value)}
              placeholder="Describe Italian heritage and family lineage..."
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="General notes about this contact..."
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="internalNotes">Internal Notes</Label>
            <Textarea
              id="internalNotes"
              value={internalNotes}
              onChange={(e) => setInternalNotes(e.target.value)}
              placeholder="Staff-only internal notes..."
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">Tags</Label>
            <Input
              id="tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Comma-separated tags (e.g., 2024-tryout, donor-prospect)"
            />
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4">
        <Button type="button" variant="outline" onClick={handleCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : mode === 'create' ? 'Create Contact' : 'Save Changes'}
        </Button>
      </div>
    </form>
  )
}
