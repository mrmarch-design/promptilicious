import type { PointerEvent } from 'react'
import { track } from '../analytics.ts'
import type { TexturePrompt } from '../data/prompts.ts'
import { revealOnScroll } from '../reveal.ts'
import { CopyButton } from './CopyButton.tsx'
import './TextureCard.css'

const MAX_TILT_DEG = 8

/** Tilts the card towards the pointer. Touch is ignored, since it has no hover. */
function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === 'touch') return
  const card = event.currentTarget
  const { left, top, width, height } = card.getBoundingClientRect()
  const x = (event.clientX - left) / width - 0.5
  const y = (event.clientY - top) / height - 0.5
  card.style.setProperty('--tilt-x', `${(-y * 2 * MAX_TILT_DEG).toFixed(2)}deg`)
  card.style.setProperty('--tilt-y', `${(x * 2 * MAX_TILT_DEG).toFixed(2)}deg`)
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--tilt-x')
  event.currentTarget.style.removeProperty('--tilt-y')
}

interface TextureCardProps {
  texture: TexturePrompt
  onOpen: (texture: TexturePrompt) => void
}

export function TextureCard({ texture, onOpen }: TextureCardProps) {
  const { number, name, image, prompt } = texture

  return (
    <article
      ref={revealOnScroll}
      className="texture-card reveal"
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <div className="texture-card-surface">
        <div className="texture-card-image">
          <img src={image} width={1024} height={1024} alt={`${name} texture`} loading="lazy" />
        </div>
        <p className="texture-card-number">{number}</p>
        <div className="texture-card-footer">
          <h2>
            {/* Its click area covers the whole card, below the copy button. */}
            <button
              type="button"
              className="texture-card-open"
              aria-haspopup="dialog"
              onClick={() => onOpen(texture)}
            >
              {name}
            </button>
          </h2>
          <CopyButton
            text={prompt}
            label={`Copy ${name} prompt`}
            onCopied={() => track('Copy prompt', { texture: name, from: 'card' })}
          />
        </div>
      </div>
    </article>
  )
}
