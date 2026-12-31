import './GradualBlur.css'

/** Blur in px per layer, from the bottom edge up. They stack, so the top is strongest. */
const layers = [0.5, 1, 2, 4, 8, 16]
const LAYER_STEP = 96 / layers.length

/** Decorative blur that builds up towards the top of the screen, behind the nav. */
export function GradualBlur() {
  return (
    <div className="gradual-blur" aria-hidden="true">
      <div className="gradual-blur-layers">
        {layers.map((radius, index) => {
          const start = index * LAYER_STEP
          const blur = `blur(${radius}px)`
          const mask = `linear-gradient(to top, transparent ${start}px, #000 ${start + LAYER_STEP}px)`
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
    </div>
  )
}
