import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import './LetterSwap.css'

/** How long a texture stays after the pointer has left its letter. */
const HOLD_MS = 550

/** Small crops of the texture images. File names match the texture id. */
const images = Object.values(
  import.meta.glob<string>('../assets/letter-swap/*.webp', { eager: true, import: 'default' }),
)

// Shared by every word, so a letter shows a different texture each time.
let nextImage = 0

interface Letter {
  glyph: ReactNode
  /** Multiplied by the `--letter-unit` set in CSS. */
  width: number
}

interface Swap {
  /** Changes with each new texture, which restarts its entrance. */
  id: number
  image: string
  on: boolean
  style: CSSProperties
}

const between = (min: number, max: number) => min + Math.random() * (max - min)

function createSwap(): Swap {
  const id = nextImage++
  return {
    id,
    image: images[id % images.length],
    on: true,
    style: {
      '--turn': `${between(-8, 8)}deg`,
      '--turn-from': `${between(-40, 40)}deg`,
      '--tip-from': `${between(40, 75)}deg`,
    } as CSSProperties,
  }
}

interface LetterSwapProps {
  letters: Letter[]
  /** Width of a texture in letter units. Only needed to use `--swap-extra`. */
  swapWidth?: number
}

/**
 * A word whose letters turn into textures under the pointer. Decorative: the parent
 * needs an accessible name. Sizes come from the parent's CSS, see LetterSwap.css.
 */
export function LetterSwap({ letters, swapWidth = 0 }: LetterSwapProps) {
  const [swaps, setSwaps] = useState<Record<number, Swap>>({})
  const timers = useRef<Record<number, number>>({})

  useEffect(() => {
    // Load the textures early, so the first one doesn't appear late.
    for (const src of images) new Image().src = src

    const pending = timers.current
    return () => Object.values(pending).forEach(clearTimeout)
  }, [])

  function show(index: number) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    clearTimeout(timers.current[index])
    if (swaps[index]?.on) return
    const swap = createSwap()
    setSwaps((current) => ({ ...current, [index]: swap }))
  }

  function hideSoon(index: number) {
    clearTimeout(timers.current[index])
    timers.current[index] = setTimeout(() => {
      setSwaps((current) => {
        const swap = current[index]
        return swap ? { ...current, [index]: { ...swap, on: false } } : current
      })
    }, HOLD_MS)
  }

  const extra = letters.reduce(
    (sum, { width }, index) => sum + (swaps[index]?.on ? Math.max(0, swapWidth - width) : 0),
    0,
  )

  return (
    <span className="letter-swap" aria-hidden="true" style={{ '--swap-extra': extra } as CSSProperties}>
      {letters.map(({ glyph, width }, index) => {
        const swap = swaps[index]
        return (
          <span
            key={index}
            className="letter"
            data-swapped={swap?.on || undefined}
            style={{ '--letter-width': width } as CSSProperties}
            onPointerEnter={() => show(index)}
            onPointerLeave={() => hideSoon(index)}
          >
            <span className="letter-glyph">{glyph}</span>
            {swap && (
              <img key={swap.id} className="letter-texture" src={swap.image} alt="" style={swap.style} />
            )}
          </span>
        )
      })}
    </span>
  )
}
