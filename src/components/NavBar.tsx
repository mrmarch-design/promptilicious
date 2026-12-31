import { useEffect, useId, useRef, useState } from 'react'
import closeIcon from '../assets/icons/close.svg'
import menuIcon from '../assets/icons/menu.svg'
import { socialLinks } from '../data/links.ts'
import { dismiss } from '../dismiss.ts'
import { GradualBlur } from './GradualBlur.tsx'
import { MainItems, NavLinks, SocialDropdown } from './NavItems.tsx'
import { StarBuddy } from './StarBuddy.tsx'
import './NavBar.css'

interface NavBarProps {
  onAboutClick: () => void
}

function Logo() {
  return (
    <a className="nav-logo" href="/">
      <StarBuddy />
      Promptilicious
    </a>
  )
}

function MobileMenu({ onAboutClick }: NavBarProps) {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingId = useId()

  const close = () => void dismiss(dialogRef.current)

  // The sheet only exists on mobile, so close it if the window grows past that.
  useEffect(() => {
    const tabletUp = window.matchMedia('(min-width: 640px)')
    const closeOnTablet = () => {
      if (tabletUp.matches) dialogRef.current?.close()
    }
    tabletUp.addEventListener('change', closeOnTablet)
    return () => tabletUp.removeEventListener('change', closeOnTablet)
  }, [])

  return (
    <>
      <button
        type="button"
        className="nav-menu-button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialogRef.current?.showModal()
          setOpen(true)
        }}
      >
        <img src={menuIcon} alt="" />
      </button>

      {/* showModal() handles focus containment, Escape and focus return. */}
      <dialog
        ref={dialogRef}
        className="nav-sheet"
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
      >
        <div className="nav-bar">
          <Logo />
          <button type="button" className="nav-menu-button" aria-label="Close menu" onClick={close}>
            <img src={closeIcon} alt="" />
          </button>
        </div>
        <nav className="nav-sheet-links" aria-label="Main">
          <ul className="nav-list nav-list-large">
            <MainItems
              onAboutClick={() => {
                // Right away, so focus goes back to the menu button before the modal takes it.
                dialogRef.current?.close()
                onAboutClick()
              }}
            />
          </ul>
          <p id={headingId} className="nav-sheet-heading">
            Social
          </p>
          <ul className="nav-list nav-list-large" aria-labelledby={headingId}>
            <NavLinks items={socialLinks} onNavigate={close} />
          </ul>
        </nav>
      </dialog>
    </>
  )
}

export function NavBar({ onAboutClick }: NavBarProps) {
  return (
    <>
      <GradualBlur />
      <header className="nav-header">
        <div className="nav-bar">
          <Logo />
          <nav className="nav-inline" aria-label="Main">
            <ul className="nav-list">
              <MainItems onAboutClick={onAboutClick} />
              <SocialDropdown />
            </ul>
          </nav>
          <MobileMenu onAboutClick={onAboutClick} />
        </div>
      </header>
    </>
  )
}
