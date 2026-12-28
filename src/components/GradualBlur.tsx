import './GradualBlur.css'

/** Blur in px per layer, from the bottom edge up. They stack, so the top is strongest. */
const layers = [0.5, 1, 2, 4, 8, 16]

/** Decorative blur that builds up towards the top edge of its positioned parent. */
export function GradualBlur() {
  return (
    <div className="gradual-blur" aria-hidden="true">
      {layers.map((radius, index) => {
        const start = (index / layers.length) * 100
        const end = ((index + 1) / layers.length) * 100
        const blur = `blur(${radius}px)`
        const mask = `linear-gradient(to top, transparent ${start}%, #000 ${end}%)`
        return (
          <div
            key={radius}
            style={{
              backdropFilter: blur,
              WebkitBackdropFilter: blur,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        )
      })}
    </div>
  )
}
