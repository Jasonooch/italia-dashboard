import { PageHeader } from '@/components/layout/page-header'
import { ContactForm } from '@/components/contacts/contact-form'

export default function NewContactPage() {
  return (
    <div>
      <PageHeader
        title="New Contact"
        description="Add a new contact to your database"
      />
      <ContactForm mode="create" />
    </div>
  )
}
