interface SkeletonProps {
  className?: string
}

/**
 * Pulsing placeholder block. Compose several of these to build a loading
 * state that mirrors the shape of the content it stands in for.
 */
export default function Skeleton({ className = '' }: SkeletonProps) {
  return <div className={`animate-pulse rounded-lg bg-ink-100 ${className}`} aria-hidden="true" />
}
