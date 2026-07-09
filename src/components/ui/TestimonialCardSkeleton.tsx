import Skeleton from './Skeleton'

/**
 * Placeholder shown in place of a TestimonialCard while testimonials are
 * loading. Mirrors the star row, quote, and avatar layout of the real card.
 */
export default function TestimonialCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-ink-100 shadow-soft h-full flex flex-col">
      <div className="flex items-center gap-1 mb-4">
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="flex-1 mb-6 space-y-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-2/3" />
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    </div>
  )
}
