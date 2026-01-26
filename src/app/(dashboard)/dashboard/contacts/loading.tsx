import { Skeleton } from '@/components/ui/skeleton'

export default function ContactsLoading() {
  return (
    <div className="flex w-full flex-col items-start gap-6 px-6 py-8">
      {/* Page Header */}
      <div className="flex w-full items-start justify-between">
        <div className="flex flex-col items-start gap-2">
          <Skeleton className="h-9 w-32" />
          <Skeleton className="h-5 w-64" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>

      {/* Filters */}
      <div className="flex w-full flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px]">
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="w-[160px]">
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="w-[160px]">
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="w-[160px]">
          <Skeleton className="h-10 w-full" />
        </div>
        <Skeleton className="h-10 w-24" />
      </div>

      {/* Table */}
      <div className="flex w-full flex-col items-start rounded-lg border border-solid border-neutral-border bg-default-background overflow-hidden">
        <div className="w-full">
          {/* Table Header */}
          <div className="flex items-center gap-4 border-b border-neutral-border bg-neutral-50 px-6 py-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-20" />
          </div>
          {/* Table Rows */}
          <div className="divide-y divide-neutral-border">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-4">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-8 w-8" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
