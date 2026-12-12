/** GA4 events. Never pass names, booking codes, flight numbers, search text or payment ids. */
export function track(name: string, params: Record<string, string | number> = {}) {
  if (typeof window !== "undefined") (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", name, params);
}
