declare global {
  interface Window {
    /** Added by the Umami script in index.html. Missing if it is blocked or still loading. */
    umami?: { track: (event: string, data?: Record<string, string>) => void }
  }
}

/** Records an anonymous click in Umami. Page views are recorded by the script itself. */
export function track(event: string, data?: Record<string, string>) {
  window.umami?.track(event, data)
}
