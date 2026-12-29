import { useEffect, useRef, useState } from 'react'
import { useCompact } from './useCompact'
import '../../styles/scenes.css'

// How far down the viewport a caption's block must reach to become the active step.
// On phones the captions pin below the drawing, so the next one takes over as it enters at the footer.
const LINE = { wide: 0.5, compact: 0.9 }

/**
 * Pins a drawing while captions scroll past, and tells the drawing which caption is active.
 *
 * @typedef {Object} SceneStep
 * @property {string} id
 * @property {string} caption
 * @property {string} [aside] Read out by screen readers in place of the drawing.
 *
 * @param {{ id: string, label: string, steps: SceneStep[], children: (stepIndex: number) => React.ReactNode }} props
 */
function ScrollScene({ id, label, steps, children }) {
  const [active, setActive] = useState(0)
  const blocks = useRef([])
  const compact = useCompact()

  useEffect(() => {
    const line = compact ? LINE.compact : LINE.wide
    const update = () => {
      const reached = blocks.current.filter(block => block.getBoundingClientRect().top <= window.innerHeight * line)
      setActive(Math.max(0, reached.length - 1))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [compact])

  return (
    <section className="scene" aria-label={label} data-scene={id} data-step={steps[active].id}>
      <div className="scene-stage">{children(active)}</div>
      <div className="scene-steps">
        {steps.map((step, index) => (
          <div
            key={step.id}
            ref={node => { blocks.current[index] = node }}
            className={`scene-step ${index === active ? 'is-active' : ''}`}
            data-caption={step.id}
          >
            <div className="scene-caption">
              <p>{step.caption}</p>
              {step.aside && <p className="visually-hidden">{step.aside}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ScrollScene
