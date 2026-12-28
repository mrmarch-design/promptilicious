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
        Hi, I’m Konrad. Promptilicious started as an experiment to learn Figma Weave. I made one
        texture. Then another. Then about fifty more.
      </p>
      <p className="about-note">
        Somewhere along the way it became a library I actually use, so I figured it might help you
        too. Always happy to chat about design, so feel free to say hi.
      </p>
      <a className="button-primary" href={contactHref}>
        Contact me
      </a>
    </Modal>
  )
}
