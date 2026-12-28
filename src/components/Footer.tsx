import { track } from '../analytics.ts'
import { backToTopLink, socialLinks } from '../data/links.ts'
import { revealOnScroll } from '../reveal.ts'
import { FooterWordmark } from './FooterWordmark.tsx'
import { MainItems, NavLinks, SocialDropdown } from './NavItems.tsx'
import './Footer.css'

export function Footer({ onAboutClick }: { onAboutClick: () => void }) {
  return (
    <footer className="footer">
      <div ref={revealOnScroll} className="footer-top reveal">
        <p className="footer-tagline">50+ ready-to-use texture prompts. Free, no sign-up.</p>

        {/* Only one of these is shown: mobile lists every link instead of using a dropdown. */}
        <nav className="footer-links-mobile" aria-label="Footer">
          <ul className="nav-list nav-list-large">
            <MainItems onAboutClick={onAboutClick} />
            <NavLinks items={[backToTopLink]} />
          </ul>
          <ul className="nav-list nav-list-large" aria-label="Social">
            <NavLinks items={socialLinks} />
          </ul>
        </nav>
        <nav className="footer-links-inline" aria-label="Footer">
          <ul className="nav-list">
            <MainItems onAboutClick={onAboutClick} />
            <SocialDropdown />
            <NavLinks items={[backToTopLink]} />
          </ul>
        </nav>
      </div>

      <div ref={revealOnScroll} className="footer-bottom reveal">
        <FooterWordmark />
        <div className="footer-legal">
          <p>© 2026 Promptilicious. All rights reserved.</p>
          <p>
            Made with care by{' '}
            <a
              href="http://mr-march.com"
              target="_blank"
              rel="noopener"
              onClick={() => track('Click link', { link: 'Konrad Marzec' })}
            >
              Konrad Marzec
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
