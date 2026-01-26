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
  const [dateOfBirth, setDateOfBirth] = useState(contact?.dateOfBirth || '')
  const [highSchool, setHighSchool] = useState(contact?.highSchool || '')
  const [professionalExperience, setProfessionalExperience] = useState(contact?.professionalExperience || '')
  const [highlightTape, setHighlightTape] = useState(contact?.highlightTape || '')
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
        position: (position as any) || null,
        education: education || undefined,
        graduationYear: graduationYear ? parseInt(graduationYear, 10) : undefined,
        currentLocation: currentLocation || undefined,
        lineage: (lineage as any) || null,
        dateOfBirth: dateOfBirth || undefined,
        highSchool: highSchool || undefined,
        professionalExperience: professionalExperience || undefined,
        highlightTape: highlightTape || undefined,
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

      console.log('Submitting contact data:', JSON.stringify(contactData, null, 2))

      // Start with absolute minimum required fields
      const payloadData: any = {
        firstName,
        lastName,
        email,
      }

      // Add fields one by one only if they have values
      if (contactType) payloadData.contactType = contactType
      if (phone) payloadData.phone = phone

      // Only add source if editing existing contact
      if (mode === 'edit' && contact?.source) {
        payloadData.source = contact.source
      } else if (mode === 'create') {
        // Try adding source for new contacts
        payloadData.source = 'manual'
      }

      // Add player-specific fields only if they're set
      if (program && program !== '') payloadData.program = program
      if (playerStatus && playerStatus !== '') payloadData.playerStatus = playerStatus
      if (notes && notes !== '') payloadData.notes = notes
      if (internalNotes && internalNotes !== '') payloadData.internalNotes = internalNotes

      // Add tags array only if not empty
      const tagArray = tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : []
      if (tagArray.length > 0) payloadData.tags = tagArray

      console.log('Sending to Payload (minimal fields):', JSON.stringify(payloadData, null, 2))

      const endpoint = mode === 'create'
        ? '/api/contacts'
        : `/api/contacts/${contact!.id}`

      const response = await fetch(endpoint, {
        method: mode === 'create' ? 'POST' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payloadData),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error('API Error:', errorData)
        throw new Error(errorData.error || `Failed to ${mode} contact`)
      }

      const result = await response.json()
      console.log('API Response:', result)

      const contactId = result.doc?.id || result.id
      if (!contactId) {
        console.error('No ID in response:', result)
        throw new Error('Invalid response from server')
      }

      toast.success(`Contact ${mode === 'create' ? 'created' : 'updated'} successfully`)
      router.push(`/dashboard/contacts/${contactId}`)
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
                    <SelectItem value="boys-youth">Boys Youth</SelectItem>
                    <SelectItem value="girls-youth">Girls Youth</SelectItem>
                    <SelectItem value="fundraising">Fundraising</SelectItem>
                    <SelectItem value="donor">Donor</SelectItem>
                    <SelectItem value="coaching">Coaching</SelectItem>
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

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Select value={position} onValueChange={setPosition}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select position" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">None</SelectItem>
                    <SelectItem value="attack">Attack</SelectItem>
                    <SelectItem value="midfield">Midfield</SelectItem>
                    <SelectItem value="lsm">LSM</SelectItem>
                    <SelectItem value="defense">Defense</SelectItem>
                    <SelectItem value="goalie">Goalie</SelectItem>
                    <SelectItem value="faceoff">Face Off</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="highSchool">High School</Label>
                <Input
                  id="highSchool"
                  value={highSchool}
                  onChange={(e) => setHighSchool(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="college">College</Label>
                <Input
                  id="college"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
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

            <div className="space-y-2">
              <Label htmlFor="professionalExperience">Professional Experience</Label>
              <Textarea
                id="professionalExperience"
                value={professionalExperience}
                onChange={(e) => setProfessionalExperience(e.target.value)}
                placeholder="Describe professional lacrosse experience..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="highlightTape">Highlight Tape Link</Label>
              <Input
                id="highlightTape"
                type="url"
                value={highlightTape}
                onChange={(e) => setHighlightTape(e.target.value)}
                placeholder="https://youtube.com/..."
              />
            </div>
          </CardContent>
        </Card>
      )}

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
            <Label htmlFor="lineage">Closest Italian Relative</Label>
            <Select value={lineage} onValueChange={setLineage}>
              <SelectTrigger>
                <SelectValue placeholder="Select lineage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">None</SelectItem>
                <SelectItem value="italian-citizen">I am an Italian citizen</SelectItem>
                <SelectItem value="parent">Parent</SelectItem>
                <SelectItem value="grandfather">Grandfather</SelectItem>
                <SelectItem value="grandmother">Grandmother</SelectItem>
                <SelectItem value="great-grandfather">Great-Grandfather</SelectItem>
                <SelectItem value="great-grandmother">Great-Grandmother</SelectItem>
                <SelectItem value="not-sure">I&apos;m not sure</SelectItem>
              </SelectContent>
            </Select>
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
