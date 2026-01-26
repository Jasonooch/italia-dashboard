import { Skeleton } from '@/components/ui/skeleton'

export default function DashboardLoading() {
  return (
    <div className="flex w-full flex-col items-start gap-8 px-6 py-8">
      {/* Page Header */}
      <div className="flex w-full flex-col items-start gap-4">
        <div className="flex w-full items-start justify-between">
          <div className="flex flex-col items-start gap-2">
            <Skeleton className="h-9 w-48" />
            <Skeleton className="h-5 w-96" />
          </div>
          <Skeleton className="h-10 w-40" />
        </div>
      </div>

      {/* Stats Grid - 6 cards */}
      <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="flex h-full w-full flex-col items-start gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6"
          >
            <div className="flex w-full items-center justify-between">
              <Skeleton className="h-12 w-12 rounded-lg" />
              <Skeleton className="h-5 w-16" />
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-9 w-16" />
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions Section */}
      <div className="flex w-full flex-col items-start gap-4">
        <Skeleton className="h-8 w-32" />
        <div className="grid w-full gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex w-full items-center gap-4 rounded-lg border border-solid border-neutral-border bg-default-background p-6"
            >
              <Skeleton className="h-12 w-12 rounded-lg" />
              <div className="flex flex-col items-start gap-1">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-40" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
