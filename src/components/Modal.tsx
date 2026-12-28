import { useEffect, useRef, type ReactNode } from 'react'
import closeIcon from '../assets/icons/close.svg'
import './Modal.css'

interface ModalProps {
  open: boolean
  onClose: () => void
  /** Accessible name of the dialog. */
  label: string
  /** Also shows the label as a heading next to the close button. */
  showLabel?: boolean
  className?: string
  children: ReactNode
}

/** Centered dialog, or a sheet from the bottom on mobile. */
export function Modal({
  open,
  onClose,
  label,
  showLabel,
  className = '',
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedBackdrop = useRef(false)

  // showModal() handles focus containment, Escape and focus return.
  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog?.open) dialog?.showModal()
    if (!open) dialog?.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className={`modal ${className}`}
      aria-label={label}
      onClose={onClose}
      // The content fills the dialog, so only the backdrop targets the dialog itself.
      // Checking the press too keeps the modal open when a text selection ends outside it.
      onMouseDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget) onClose()
      }}
    >
      <div className="modal-content">
        <div className="modal-header">
          {showLabel && <h2>{label}</h2>}
          <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
            <img src={closeIcon} width={24} height={24} alt="" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
