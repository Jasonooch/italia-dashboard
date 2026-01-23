import { getSession } from '@/lib/auth'
import { getContact } from '@/lib/api-client'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Edit } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContactType, PlayerStatus } from '@/types/contacts'

const contactTypeBadgeColors: Record<ContactType, string> = {
  player: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  donor: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  coach: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
}

const statusBadgeColors: Record<PlayerStatus, string> = {
  candidate: 'bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-400',
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  citizen: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
}

export default async function ContactDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await getSession()

  if (!session) {
    return null
  }

  const { id } = await params

  let contact
  try {
    contact = await getContact(id, session.token)
  } catch (error) {
    console.error('Error fetching contact:', error)
    notFound()
  }

  const location = contact.address?.city && contact.address?.state
    ? `${contact.address.city}, ${contact.address.state}`
    : contact.currentLocation

  return (
    <div>
      <PageHeader
        title={`${contact.firstName} ${contact.lastName}`}
        description={contact.email}
        actions={
          <div className="flex items-center gap-2">
            <Link href="/dashboard/contacts">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
            <Link href={`/dashboard/contacts/${contact.id}/edit`}>
              <Button>
                <Edit className="mr-2 h-4 w-4" />
                Edit Contact
              </Button>
            </Link>
          </div>
        }
      />

      <div className="grid gap-6 md:grid-cols-2">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Contact Type</p>
              <Badge className={contactTypeBadgeColors[contact.contactType]}>
                {contact.contactType}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{contact.email}</p>
            </div>
            {contact.phone && (
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{contact.phone}</p>
              </div>
            )}
            {location && (
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">{location}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Player Information */}
        {contact.contactType === 'player' && (contact.program || contact.playerStatus || contact.position) && (
          <Card>
            <CardHeader>
              <CardTitle>Player Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {contact.program && (
                <div>
                  <p className="text-sm text-muted-foreground">Program</p>
                  <p className="font-medium capitalize">{contact.program}&apos;s</p>
                </div>
              )}
              {contact.playerStatus && (
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={statusBadgeColors[contact.playerStatus]}>
                    {contact.playerStatus}
                  </Badge>
                </div>
              )}
              {contact.position && (
                <div>
                  <p className="text-sm text-muted-foreground">Position</p>
                  <p className="font-medium">{contact.position}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Education */}
        {(contact.education || contact.graduationYear) && (
          <Card>
            <CardHeader>
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {contact.education && (
                <div>
                  <p className="text-sm text-muted-foreground">School/University</p>
                  <p className="font-medium">{contact.education}</p>
                </div>
              )}
              {contact.graduationYear && (
                <div>
                  <p className="text-sm text-muted-foreground">Graduation Year</p>
                  <p className="font-medium">{contact.graduationYear}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Address */}
        {contact.address && (contact.address.street || contact.address.city || contact.address.state || contact.address.zip || contact.address.country) && (
          <Card>
            <CardHeader>
              <CardTitle>Address</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {contact.address.street && <p>{contact.address.street}</p>}
              <p>
                {[
                  contact.address.city,
                  contact.address.state,
                  contact.address.zip,
                ]
                  .filter(Boolean)
                  .join(', ')}
              </p>
              {contact.address.country && <p>{contact.address.country}</p>}
            </CardContent>
          </Card>
        )}

        {/* Lineage */}
        {contact.lineage && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Heritage/Lineage</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{contact.lineage}</p>
            </CardContent>
          </Card>
        )}

        {/* Notes */}
        {contact.notes && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{contact.notes}</p>
            </CardContent>
          </Card>
        )}

        {/* Internal Notes */}
        {contact.internalNotes && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Internal Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{contact.internalNotes}</p>
            </CardContent>
          </Card>
        )}

        {/* Tags */}
        {contact.tags && contact.tags.length > 0 && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {contact.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Metadata */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Metadata</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-sm text-muted-foreground">Source</p>
              <p className="font-medium capitalize">{contact.source.replace('-', ' ')}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Created</p>
              <p className="font-medium">
                {new Date(contact.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Last Updated</p>
              <p className="font-medium">
                {new Date(contact.updatedAt).toLocaleDateString()}
              </p>
            </div>
            {contact.lastContactedAt && (
              <div>
                <p className="text-sm text-muted-foreground">Last Contacted</p>
                <p className="font-medium">
                  {new Date(contact.lastContactedAt).toLocaleDateString()}
                </p>
              </div>
            )}
            {contact.createdBy && (
              <div>
                <p className="text-sm text-muted-foreground">Created By</p>
                <p className="font-medium">{contact.createdBy.email}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
