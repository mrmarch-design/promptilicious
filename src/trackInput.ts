/**
 * Marks the page while it is used by touch or mouse, which hides focus rings (see tokens.css).
 * iOS Safari otherwise shows one on the first button of every modal opened with a tap.
 */
export function trackInput() {
  const { dataset } = document.documentElement
  document.addEventListener('pointerdown', () => (dataset.pointer = ''), true)
  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Tab') delete dataset.pointer
    },
    true,
  )
}
