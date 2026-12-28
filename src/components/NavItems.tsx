import { useEffect, useId, useRef, useState } from 'react'
import { track } from '../analytics.ts'
import chevronDownIcon from '../assets/icons/chevron-down.svg'
import { feedbackLink, socialLinks, type NavItem } from '../data/links.ts'
import './NavItems.css'

interface NavLinksProps {
  items: NavItem[]
  onNavigate?: () => void
}

/** List items for a `nav-list`. */
export function NavLinks({ items, onNavigate }: NavLinksProps) {
  return items.map(({ label, href, newTab }) => (
    <li key={label}>
      <a
        className="nav-item"
        href={href}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noopener' : undefined}
        onClick={() => {
          track('Click link', { link: label })
          onNavigate?.()
        }}
      >
        {label}
        {newTab && <span className="visually-hidden"> (opens in a new tab)</span>}
      </a>
    </li>
  ))
}

/** About, which opens a modal, and Feedback. */
export function MainItems({ onAboutClick }: { onAboutClick: () => void }) {
  return (
    <>
      <li>
        <button type="button" className="nav-item" aria-haspopup="dialog" onClick={onAboutClick}>
          About
        </button>
      </li>
      <NavLinks items={[feedbackLink]} />
    </>
  )
}

export function SocialDropdown() {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLLIElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const submenuId = useId()

  useEffect(() => {
    if (!open) return

    function closeOnOutsidePress(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <li
      ref={containerRef}
      className="nav-dropdown"
      onBlur={(event) => {
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next)) setOpen(false)
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="nav-item"
        aria-expanded={open}
        aria-controls={submenuId}
        onClick={() => setOpen(!open)}
      >
        Social
        <img className="nav-chevron" src={chevronDownIcon} alt="" />
      </button>
      <ul id={submenuId} className="nav-list nav-submenu" hidden={!open}>
        <NavLinks items={socialLinks} onNavigate={() => setOpen(false)} />
      </ul>
    </li>
  )
}
