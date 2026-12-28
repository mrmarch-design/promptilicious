import { wordmarkLetters } from '../data/wordmark.ts'
import { LetterSwap } from './LetterSwap.tsx'

const letters = wordmarkLetters.map(({ x, width, path }) => ({
  width,
  glyph: (
    <svg viewBox={`${x} 0 ${width} 200.916`} fill="currentColor">
      <path d={path} />
    </svg>
  ),
}))

/** The large name at the bottom of the page. Styled in Footer.css. */
export function FooterWordmark() {
  return (
    <div className="footer-wordmark" role="img" aria-label="Promptilicious">
      <LetterSwap letters={letters} swapWidth={148} />
    </div>
  )
}
