import { useMemo } from 'react'
import ScrollScene from './ScrollScene'
import { positionOf, withPaths } from './layout'
import { Item, Link } from './shapes'
import { stateOf } from './steps'
import { useCompact } from './useCompact'

// Labels stack one word per line, except where the layout only has room for a single row.
function labelFor(layout, link, step) {
  if (!link.label || step.hideLinkLabels || stateOf(step, link.id) !== 'normal') return undefined
  const lines = layout.singleLine?.includes(link.id) ? [link.label] : link.label.split(' ')
  return { lines, width: Math.max(...lines.map(line => line.length)) * layout.size * 0.6 + 10 }
}

/**
 * A scroll scene: steps say what is shown, layouts say where, and `shapeFor` says how it is drawn.
 *
 * @param {{ definition: {
 *   id: string, label: string, steps: object[], elements: string[], links: object[],
 *   wide: object, portrait: object, endOf: Function,
 *   shapeFor: (id: string, layout: object, stepId: string) => React.ReactNode,
 * } }} props
 */
function Scene({ definition }) {
  const { id, label, steps, elements, links, wide, portrait, endOf, shapeFor } = definition
  const home = useCompact() ? portrait : wide
  const layout = useMemo(() => withPaths(home, links, endOf), [home, links, endOf])

  return (
    <ScrollScene id={id} label={label} steps={steps}>
      {index => {
        const step = steps[index]
        return (
          <svg viewBox={`0 0 ${layout.view.join(' ')}`} aria-hidden="true">
            <defs>
              <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                <path className="arrow-head" d="M0 0L8 4L0 8Z" />
              </marker>
            </defs>
            {links.map(link => (
              <Link key={link.id} id={link.id} state={stateOf(step, link.id)} path={layout.paths[link.id]} label={labelFor(layout, link, step)} size={layout.size} />
            ))}
            {elements.filter(element => element in layout.at).map(element => (
              <Item key={element} id={element} state={stateOf(step, element)} at={positionOf(layout, step.id, element)}>
                {shapeFor(element, layout, step.id)}
              </Item>
            ))}
          </svg>
        )
      }}
    </ScrollScene>
  )
}

export default Scene
