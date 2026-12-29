import { linkPath } from './geometry'

/** Where an element sits at a step: `steps` overrides the home position in `at`. */
export const positionOf = (layout, stepId, id) => layout.steps[stepId]?.[id] ?? layout.at[id]

/** Props for the bubble `id`, with its tail aimed at whoever is speaking. */
export function bubbleProps(layout, stepId, id) {
  const { to, ...bubble } = layout.bubbles[id]
  const at = positionOf(layout, stepId, id)
  const speaker = positionOf(layout, stepId, to)
  const scale = at.s ?? 1
  return { ...bubble, size: layout.size, tail: layout.tail, target: { x: (speaker.x - at.x) / scale, y: (speaker.y - at.y) / scale } }
}

/**
 * Works out every link's path once. Links only show while their ends sit still, so each is drawn for the step it names in `step`.
 * @param {(layout: object, id: string, scale: number, link: object) => {box: [number, number, number], dx?: number, dy?: number}} endOf
 *   the space to stop short of, as [half width, height above, height below], and any offset from the element's centre
 */
export function withPaths(layout, links, endOf) {
  const paths = links.map(link => {
    const end = id => {
      const at = positionOf(layout, link.step, id)
      const { box, dx = 0, dy = 0 } = endOf(layout, id, at.s ?? 1, link)
      return { x: at.x + dx, y: at.y + dy, box }
    }
    const path = linkPath(end(link.from), end(link.to), layout.linkAxes?.[link.id] ?? link.axis ?? layout.linkAxis)
    path.mid.x += layout.labelShift?.[link.id] ?? 0
    return [link.id, path]
  })
  return { ...layout, paths: Object.fromEntries(paths) }
}
