import { getSession } from '@/lib/auth'
import { getContacts } from '@/lib/api-client'
import { ContactsPageContent } from './contacts-page-content'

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

  return <ContactsPageContent contacts={contacts} />
}
