import { redirect } from 'next/navigation'

export default async function EditContactPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  // Redirect to the detail page - editing is now inline
  redirect(`/dashboard/contacts/${id}`)
}
