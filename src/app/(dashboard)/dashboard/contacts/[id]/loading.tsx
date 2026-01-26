import { SkeletonText } from '@/ui/components/SkeletonText'
import { SkeletonCircle } from '@/ui/components/SkeletonCircle'

export default function ContactDetailLoading() {
  return (
    <div className="flex h-full w-full flex-col items-start bg-neutral-50">
      {/* Header */}
      <div className="flex w-full items-center justify-between border-b border-solid border-neutral-border bg-default-background px-8 py-5">
        <div className="flex items-center gap-4">
          <SkeletonCircle size="small" />
          <SkeletonText size="subheader" className="w-40" />
        </div>
      </div>

      {/* Content */}
      <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-12 bg-default-background px-12 py-12 overflow-y-auto">
        {/* Profile Header */}
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-neutral-200 animate-pulse" />
            <div className="flex flex-col items-start gap-2">
              <SkeletonText size="section-header" className="w-48" />
              <SkeletonText className="w-56" />
              <SkeletonText className="w-32" />
            </div>
          </div>
          <SkeletonText className="w-36 h-10" />
        </div>

        {/* Form Sections */}
        <div className="flex w-full flex-col items-start gap-8">
          {/* Basic Information */}
          <div className="flex w-full flex-col items-start gap-6">
            <SkeletonText size="subheader" className="w-40" />
            <div className="flex w-full flex-col items-start gap-6">
              <div className="flex w-full items-start gap-4">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <SkeletonText size="label" className="w-20" />
                  <SkeletonText className="w-32" />
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <SkeletonText size="label" className="w-16" />
                  <SkeletonText className="w-28" />
                </div>
              </div>
              <div className="flex w-full items-start gap-4">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <SkeletonText size="label" className="w-32" />
                  <SkeletonText className="w-24" />
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <SkeletonText size="label" className="w-12" />
                  <SkeletonText className="w-36" />
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-2">
                <SkeletonText size="label" className="w-16" />
                <SkeletonText className="w-24" />
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="flex w-full flex-col items-start gap-6">
            <SkeletonText size="subheader" className="w-44" />
            <div className="flex w-full flex-col items-start gap-6">
              <div className="flex w-full flex-col items-start gap-2">
                <SkeletonText size="label" className="w-28" />
                <SkeletonText className="w-48" />
              </div>
              <div className="flex w-full items-start gap-4">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <SkeletonText size="label" className="w-10" />
                  <SkeletonText className="w-24" />
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <SkeletonText size="label" className="w-12" />
                  <SkeletonText className="w-20" />
                </div>
              </div>
              <div className="flex w-full items-start gap-4">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <SkeletonText size="label" className="w-8" />
                  <SkeletonText className="w-16" />
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
                  <SkeletonText size="label" className="w-16" />
                  <SkeletonText className="w-24" />
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="flex w-full flex-col items-start gap-6">
            <SkeletonText size="subheader" className="w-16" />
            <SkeletonText className="w-full h-20" />
          </div>

          {/* Metadata */}
          <div className="flex w-full flex-col items-start gap-6">
            <SkeletonText size="subheader" className="w-24" />
            <div className="flex w-full flex-wrap items-start gap-8">
              <div className="flex flex-col items-start gap-2">
                <SkeletonText size="label" className="w-24" />
                <SkeletonText className="w-16" />
              </div>
              <div className="flex flex-col items-start gap-2">
                <SkeletonText size="label" className="w-16" />
                <SkeletonText className="w-20" />
              </div>
              <div className="flex flex-col items-start gap-2">
                <SkeletonText size="label" className="w-16" />
                <SkeletonText className="w-24" />
              </div>
              <div className="flex flex-col items-start gap-2">
                <SkeletonText size="label" className="w-24" />
                <SkeletonText className="w-24" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
