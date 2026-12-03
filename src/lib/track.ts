// Send a custom event to Google Analytics, if it's turned on. Safe to call anywhere in the browser.
// Event names and what they mean are listed in brain/analytics.md.
export function track(name: string, params: Record<string, string | number | boolean> = {}) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  try {
    w.gtag?.('event', name, params);
  } catch {
    /* analytics should never break the page */
  }
}
