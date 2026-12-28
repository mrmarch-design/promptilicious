import { wordmarkLetters } from '../data/wordmark.ts'
import { LetterSwap } from './LetterSwap.tsx'
import './Hero.css'

const letters = wordmarkLetters.map(({ char, em }) => ({ glyph: char, width: em }))

export function Hero() {
  return (
    <section className="hero">
      <h1 aria-label="Promptilicious">
        <LetterSwap letters={letters} />
      </h1>
      <p>
        A library of 50+ texture prompts to save you writing them from scratch. Free, no sign-up
        required. Just copy, paste and create.
      </p>
    </section>
  )
}
