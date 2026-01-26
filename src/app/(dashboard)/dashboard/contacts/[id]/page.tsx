import { getSession } from '@/lib/auth'
import { getContact } from '@/lib/api-client'
import { notFound } from 'next/navigation'
import { ContactDetailContent } from './contact-detail-content'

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

  return <ContactDetailContent contact={contact} />
}
