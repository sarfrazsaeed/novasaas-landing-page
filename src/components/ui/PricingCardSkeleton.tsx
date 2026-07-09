import Skeleton from './Skeleton'

/**
 * Placeholder shown in place of a PricingCard while plans are loading.
 * Mirrors the title, price, feature list, and CTA layout of the real card.
 */
export default function PricingCardSkeleton() {
  return (
    <div className="rounded-2xl p-8 flex flex-col h-full bg-white border border-ink-100 shadow-soft">
      <Skeleton className="h-5 w-24 mb-3" />
      <Skeleton className="h-3.5 w-full mb-1.5" />
      <Skeleton className="h-3.5 w-4/5 mb-6" />
      <Skeleton className="h-9 w-28 mb-6" />
      <div className="space-y-3 mb-8 flex-1">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-3.5 w-full" />
        ))}
      </div>
      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  )
}
