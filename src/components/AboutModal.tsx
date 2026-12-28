import { track } from '../analytics.ts'
import { contactHref } from '../data/links.ts'
import { Modal } from './Modal.tsx'
import './AboutModal.css'
import './Button.css'

interface AboutModalProps {
  open: boolean
  onClose: () => void
}

export function AboutModal({ open, onClose }: AboutModalProps) {
  return (
    <Modal open={open} onClose={onClose} label="About Promptilicious" className="about-modal">
      <p className="about-story">
        Hi there! Promptilicious started as a little experiment to learn Figma Weave. I made one
        texture, then another, and somehow ended up making over fifty.
      </p>
      <p className="about-note">
        I decided to put them all in one place and share them with you. Hopefully, they’ll spark an
        idea or two and make your creative process a little more fun. If you’d like to exchange
        ideas, talk design or just have a chat, I’d love to hear from you. Say hello anytime!
      </p>
      <a
        className="button-primary"
        href={contactHref}
        onClick={() => track('Click link', { link: 'Contact me' })}
      >
        Contact me
      </a>
    </Modal>
  )
}
