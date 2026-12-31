import './cursor.css'

const CLICKABLE = 'a, button, .texture-card'

/**
 * Replaces the mouse cursor with a white dot that inverts what is under it on clickable things.
 * Touch and pen are left alone, and so are high contrast mode and browsers without popovers.
 */
export function trackCursor() {
  if (!('showPopover' in HTMLElement.prototype)) return
  if (window.matchMedia('(forced-colors: active)').matches) return

  const root = document.documentElement
  const dot = document.createElement('div')
  dot.className = 'cursor'
  dot.ariaHidden = 'true'
  // Only a popover can be shown above an open modal.
  dot.popover = 'manual'
  document.body.append(dot)

  const isShown = () => dot.matches(':popover-open')
  const show = () => {
    if (!isShown()) dot.showPopover()
    root.dataset.cursor = ''
  }
  const hide = () => {
    if (isShown()) dot.hidePopover()
    delete root.dataset.cursor
  }

  const follow = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return hide()
    dot.style.translate = `${event.clientX}px ${event.clientY}px`
    show()
  }
  document.addEventListener('pointermove', follow, true)
  document.addEventListener('pointerdown', follow, true)
  document.addEventListener(
    'pointerover',
    ({ target }) => {
      dot.toggleAttribute('data-active', target instanceof Element && !!target.closest(CLICKABLE))
    },
    true,
  )
  root.addEventListener('mouseleave', hide)

  // The last one opened is on top, so reopen the dot whenever a modal opens.
  new MutationObserver(() => {
    if (!isShown()) return
    dot.hidePopover()
    dot.showPopover()
  }).observe(document.body, { subtree: true, attributeFilter: ['open'] })
}
