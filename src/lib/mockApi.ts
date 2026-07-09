/**
 * Stands in for a real waitlist signup endpoint. There is no backend yet,
 * so this simulates network latency without making any request.
 */
export function mockJoinWaitlist(email: string): Promise<void> {
  void email
  return new Promise((resolve) => {
    setTimeout(resolve, 1200)
  })
}
