import { useEffect, useRef } from 'react'
import './StarBuddy.css'

/** Where the eyes look: -1 to 1 on both axes, from left to right and top to bottom. */
interface Gaze {
  x: number
  y: number
}

/** The pose in the Figma logo. Used until the mouse moves, and on touch screens. */
const REST: Gaze = { x: -0.923, y: -0.72 }

const STAR =
  'M-1.45 -10.88A2.05 2.05 0 0 1 1.45 -10.88L3.01 -9.32A2.05 2.05 0 0 0 4.46 -8.72L6.67 -8.72A2.05 2.05 0 0 1 8.72 -6.67L8.72 -4.46A2.05 2.05 0 0 0 9.32 -3.01L10.88 -1.45A2.05 2.05 0 0 1 10.88 1.45L9.32 3.01A2.05 2.05 0 0 0 8.72 4.46L8.72 6.67A2.05 2.05 0 0 1 6.67 8.72L4.46 8.72A2.05 2.05 0 0 0 3.01 9.32L1.45 10.88A2.05 2.05 0 0 1 -1.45 10.88L-3.01 9.32A2.05 2.05 0 0 0 -4.46 8.72L-6.67 8.72A2.05 2.05 0 0 1 -8.72 6.67L-8.72 4.46A2.05 2.05 0 0 0 -9.32 3.01L-10.88 1.45A2.05 2.05 0 0 1 -10.88 -1.45L-9.32 -3.01A2.05 2.05 0 0 0 -8.72 -4.46L-8.72 -6.67A2.05 2.05 0 0 1 -6.67 -8.72L-4.46 -8.72A2.05 2.05 0 0 0 -3.01 -9.32Z'

// The face is a ball, so the eyes get narrower and closer together as they turn away.
const BALL_RADIUS = 10
const EYE_ANGLE = 15.6 // from the middle of the face to each eye
// These keep the eyes at least 2px from the edge of the star.
const MAX_TURN = 26
const MAX_NOD = 20
const MAX_TILT = 13

/** How far away the mouse is, in pixels, when the eyes are most of the way to their limit. */
const REACH = 48
/** Lower is snappier. */
const FOLLOW_MS = 90

const radians = (degrees: number) => (degrees * Math.PI) / 180

/** SVG transform that puts one eye on the ball. `side` is -1 for left and 1 for right. */
function placeEye(side: -1 | 1, { x, y }: Gaze) {
  const turn = radians(x * MAX_TURN)
  const nod = radians(y * MAX_NOD)
  const eyeTurn = turn + side * radians(EYE_ANGLE)
  const flatRadius = BALL_RADIUS * Math.cos(nod)

  const faceX = flatRadius * Math.sin(turn)
  const faceY = BALL_RADIUS * Math.sin(nod)
  const offset = flatRadius * Math.sin(eyeTurn) - faceX

  return [
    `translate(${faceX.toFixed(3)} ${faceY.toFixed(3)})`,
    `rotate(${(x * y * MAX_TILT).toFixed(2)})`,
    `translate(${offset.toFixed(3)} 0)`,
    `scale(${Math.cos(eyeTurn).toFixed(3)} ${Math.cos(nod).toFixed(3)})`,
  ].join(' ')
}

/** The star in the logo. It blinks, and its eyes follow the mouse. Decorative. */
export function StarBuddy() {
  const starRef = useRef<SVGSVGElement>(null)
  const leftRef = useRef<SVGGElement>(null)
  const rightRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const root = document.documentElement
    const gaze = { ...REST }
    let target = REST
    let frame = 0
    let lastTime = 0

    // Only runs while the eyes are moving.
    const step = (time: number) => {
      const elapsed = Math.min(Math.max(time - lastTime, 0), 64)
      lastTime = time
      const amount = 1 - Math.exp(-elapsed / FOLLOW_MS)
      gaze.x += (target.x - gaze.x) * amount
      gaze.y += (target.y - gaze.y) * amount
      leftRef.current?.setAttribute('transform', placeEye(-1, gaze))
      rightRef.current?.setAttribute('transform', placeEye(1, gaze))

      const settled = Math.hypot(target.x - gaze.x, target.y - gaze.y) < 0.002
      frame = settled ? 0 : requestAnimationFrame(step)
    }

    const lookAt = (next: Gaze) => {
      target = next
      if (frame) return
      lastTime = performance.now()
      frame = requestAnimationFrame(step)
    }

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return
      const box = starRef.current?.getBoundingClientRect()
      if (!box?.width) return // inside the closed mobile menu
      const x = event.clientX - (box.left + box.width / 2)
      const y = event.clientY - (box.top + box.height / 2)
      const distance = Math.hypot(x, y, REACH)
      lookAt({ x: x / distance, y: y / distance })
    }
    const rest = () => lookAt(REST)

    document.addEventListener('pointermove', follow, true)
    root.addEventListener('mouseleave', rest)
    return () => {
      document.removeEventListener('pointermove', follow, true)
      root.removeEventListener('mouseleave', rest)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <svg ref={starRef} className="star-buddy" viewBox="-12 -12 24 24" aria-hidden="true">
      <path className="star-buddy-body" d={STAR} />
      <g ref={leftRef} transform={placeEye(-1, REST)}>
        <rect className="star-buddy-eye" x="-1.05" y="-2.4" width="2.1" height="4.8" rx="1.05" />
      </g>
      <g ref={rightRef} transform={placeEye(1, REST)}>
        <rect className="star-buddy-eye" x="-1.05" y="-2.4" width="2.1" height="4.8" rx="1.05" />
      </g>
    </svg>
  )
}
