/**
 * Marks the page in Safari itself. Browsers inside other apps use the same engine but leave
 * "Version/… Safari/…" out of their name, and CSS can't tell them apart (see GradualBlur.css).
 */
export function markSafari() {
  if (/Version\/\S+ .*Safari\//.test(navigator.userAgent)) {
    document.documentElement.dataset.safari = ''
  }
}
