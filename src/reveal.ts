const STAGGER_MS = 60
const MAX_STAGGERED = 5

/** Shared by every element, so ones that appear together can follow each other. */
const observer = new IntersectionObserver(
  (entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach(({ target }, index) => {
        const element = target as HTMLElement
        element.style.setProperty(
          '--reveal-delay',
          `${Math.min(index, MAX_STAGGERED) * STAGGER_MS}ms`,
        )
        element.dataset.revealed = ''
        observer.unobserve(element)
      })
  },
  { threshold: 0.1 },
)

/** Ref for an element with the `reveal` class: eases it in the first time it is scrolled to. */
export function revealOnScroll(element: HTMLElement | null) {
  if (!element) return
  observer.observe(element)
  return () => observer.unobserve(element)
}
