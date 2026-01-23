import { getSession } from '@/lib/auth'
import { getContact } from '@/lib/api-client'
import { PageHeader } from '@/components/layout/page-header'
import { ContactForm } from '@/components/contacts/contact-form'
import { notFound } from 'next/navigation'

export default async function EditContactPage({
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

  return (
    <div>
      <PageHeader
        title="Edit Contact"
        description={`Update information for ${contact.firstName} ${contact.lastName}`}
      />
      <ContactForm contact={contact} mode="edit" />
    </div>
  )
}
