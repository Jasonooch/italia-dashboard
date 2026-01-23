import { getSession } from '@/lib/auth'
import { getContacts } from '@/lib/api-client'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Plus, Upload, Users } from 'lucide-react'
import Link from 'next/link'
import { ContactsTable } from './contacts-table'

export default async function ContactsPage() {
  const session = await getSession()

  if (!session) {
    return null
  }

  let contacts: Awaited<ReturnType<typeof getContacts>>['docs'] = []

  try {
    const contactsData = await getContacts(session.token)
    contacts = contactsData.docs
  } catch (error) {
    console.error('Error fetching contacts:', error)
  }

  return (
    <div>
      <PageHeader
        title="Contacts"
        description="Manage players, donors, and coaches"
        actions={
          <div className="flex items-center gap-2">
            <Link href="/dashboard/contacts/import">
              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Import CSV
              </Button>
            </Link>
            <Link href="/dashboard/contacts/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Contact
              </Button>
            </Link>
          </div>
        }
      />

      {contacts.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-1">No contacts yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get started by importing contacts or creating your first contact manually.
            </p>
            <div className="flex items-center gap-2">
              <Link href="/dashboard/contacts/import">
                <Button variant="outline">
                  <Upload className="mr-2 h-4 w-4" />
                  Import CSV
                </Button>
              </Link>
              <Link href="/dashboard/contacts/new">
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  New Contact
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <ContactsTable contacts={contacts} />
      )}
    </div>
  )
}
