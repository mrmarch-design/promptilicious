import { track } from '../analytics.ts'
import checkIcon from '../assets/icons/check-dark.svg'
import copyIcon from '../assets/icons/copy-dark.svg'
import infoIcon from '../assets/icons/info.svg'
import type { TexturePrompt } from '../data/prompts.ts'
import { copyMessages, useCopy } from '../useCopy.ts'
import { Modal } from './Modal.tsx'
import './Button.css'
import './PromptModal.css'

function CopyPromptButton({ text, onCopied }: { text: string; onCopied: () => void }) {
  const { status, copy } = useCopy(text, onCopied)

  return (
    <>
      <button
        type="button"
        className="button-primary prompt-copy"
        data-status={status}
        onClick={copy}
      >
        {status !== 'failed' && (
          <img src={status === 'copied' ? checkIcon : copyIcon} width={16} height={16} alt="" />
        )}
        {copyMessages[status] || 'Copy prompt'}
      </button>
      <span className="visually-hidden" role="status">
        {copyMessages[status]}
      </span>
    </>
  )
}

interface PromptModalProps {
  texture: TexturePrompt
  open: boolean
  onClose: () => void
}

export function PromptModal({ texture, open, onClose }: PromptModalProps) {
  const { id, number, name, image, prompt } = texture

  return (
    <Modal open={open} onClose={onClose} label={name} showLabel className="prompt-modal">
      {/* The key resets the scroll position and copy state for each texture. */}
      <div key={id} className="prompt-body">
        <div className="prompt-preview">
          <img src={image} width={1024} height={1024} alt={`${name} texture`} />
          <p>{number}</p>
        </div>
        <div className="prompt-text">
          <div className="prompt-scroll" role="region" aria-label="Prompt" tabIndex={0}>
            <p>{prompt}</p>
          </div>
        </div>
        <div className="prompt-actions">
          <p className="prompt-tip">
            <img src={infoIcon} width={16} height={16} alt="" />
            For best results, use Google Nano Banana.
          </p>
          <CopyPromptButton
            text={prompt}
            onCopied={() => track('Copy prompt', { texture: name, from: 'modal' })}
          />
        </div>
      </div>
    </Modal>
  )
}
