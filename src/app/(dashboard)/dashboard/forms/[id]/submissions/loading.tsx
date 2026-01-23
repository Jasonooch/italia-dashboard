import { PageHeader } from '@/components/layout/page-header'
import { Skeleton } from '@/components/ui/skeleton'

export default function SubmissionsLoading() {
  return (
    <div>
      <PageHeader
        title="Submissions"
        description="Loading..."
      />

      <div className="rounded-md border bg-card">
        <div className="p-4 border-b">
          <div className="flex items-center gap-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-16 ml-auto" />
          </div>
        </div>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="p-4 border-b last:border-b-0">
            <div className="flex items-center gap-4">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-8 w-16 ml-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
