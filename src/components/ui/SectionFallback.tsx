import { Loader2 } from 'lucide-react'

/**
 * Suspense fallback for lazy-loaded below-the-fold sections. Reuses
 * `section-padding` so the page doesn't jump once the real section swaps in.
 */
export default function SectionFallback() {
  return (
    <div role="status" aria-label="Loading section" className="section-padding flex items-center justify-center">
      <Loader2 className="w-6 h-6 text-brand-400 animate-spin" aria-hidden="true" />
    </div>
  )
}
