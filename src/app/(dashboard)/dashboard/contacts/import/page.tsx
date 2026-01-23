import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { CSVImporter } from '@/components/contacts/csv-importer'

export default function ImportContactsPage() {
  return (
    <div>
      <PageHeader
        title="Import Contacts"
        description="Bulk import contacts from CSV file"
        actions={
          <Link href="/dashboard/contacts">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Contacts
            </Button>
          </Link>
        }
      />
      <CSVImporter />
    </div>
  )
}
