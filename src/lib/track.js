/** Pushes a funnel event to Google Tag Manager's dataLayer (set up in index.html). A no-op if GTM is blocked. */
export function track(event) {
  try {
    window.dataLayer?.push({ event })
  } catch {
    // tracking is optional
  }
}
