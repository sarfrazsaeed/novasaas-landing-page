import { useEffect, useState } from 'react'

/**
 * Simulates the delay of fetching section content from a backend that
 * doesn't exist yet. Lets sections render a skeleton first, then their
 * real content, matching the loading UX they'll have once wired to a
 * real API.
 */
export function useMockLoading(delayMs = 500): boolean {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), delayMs)
    return () => clearTimeout(timer)
  }, [delayMs])

  return loading
}
