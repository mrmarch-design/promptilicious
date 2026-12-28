import checkIcon from '../assets/icons/check.svg'
import closeIcon from '../assets/icons/close.svg'
import copyIcon from '../assets/icons/copy.svg'
import { copyMessages, useCopy, type CopyStatus } from '../useCopy.ts'
import './CopyButton.css'

const icons: Record<CopyStatus, string> = { idle: copyIcon, copied: checkIcon, failed: closeIcon }

interface CopyButtonProps {
  text: string
  /** Accessible name, e.g. "Copy Recycled plastic prompt". */
  label: string
}

export function CopyButton({ text, label }: CopyButtonProps) {
  const { status, copy } = useCopy(text)

  return (
    <>
      <button
        type="button"
        className="copy-button"
        data-status={status}
        aria-label={label}
        onClick={copy}
      >
        <img src={icons[status]} width={16} height={16} alt="" />
      </button>
      <span className="visually-hidden" role="status">
        {copyMessages[status]}
      </span>
    </>
  )
}
