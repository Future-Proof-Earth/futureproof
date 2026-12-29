import ScrollScene from '../scroll/ScrollScene'
import { linkPath } from '../scroll/geometry'
import { Bubble, Crowd, DataPoint, Group, Item, Lines, Link, Person, Television } from '../scroll/shapes'
import { useCompact } from '../scroll/useCompact'
import { PORTRAIT, WIDE } from './dataDrivenLayout'
import { ELEMENTS, LINKS, dataDrivenSteps, stateOf } from './dataDrivenSteps'

const PEOPLE = { voter: null, politician: 'Politician', politicianB: 'Politician', leader: 'Leader', journalist: 'Journalist' }
const GROUPS = { research: 'Research group', business: 'Business', charity: 'Charity' }

const positionOf = (layout, stepId, id) => layout.steps[stepId]?.[id] ?? layout.at[id]

/** The space a link must stop short of, as [half width, height above, height below]. */
function boxOf(layout, id, scale = 1) {
  const label = id === 'voter' ? 0 : layout.size * 1.5
  const f = layout.figure * scale
  if (id.startsWith('data')) return [40 * scale, 22 * scale, 22 * scale]
  if (id === 'tv') return [38 * f, 30 * f, 30 * f]
  if (id in GROUPS) return [54 * f, 48 * f, 34 * f + label]
  return [27 * f, 48 * f, 34 * f + label]
}

// Links are only visible while their ends sit still, so each is drawn for the step it belongs to.
function pathFor(layout, link) {
  const end = id => {
    const at = positionOf(layout, link.direct ? 'direct' : 'network', id)
    return { ...at, box: boxOf(layout, id, at.s) }
  }
  const path = linkPath(end(link.from), end(link.to), link.direct ? 'y' : layout.linkAxes[link.id] ?? layout.linkAxis)
  path.mid.x += layout.labelShift?.[link.id] ?? 0
  return path
}

const withPaths = layout => ({ ...layout, paths: Object.fromEntries(LINKS.map(link => [link.id, pathFor(layout, link)])) })
const LAYOUTS = { wide: withPaths(WIDE), portrait: withPaths(PORTRAIT) }

// Labels stack one word per line, except where the layout only has room for a single row.
function labelFor(layout, link, step) {
  if (!link.label || step.hideLinkLabels || stateOf(step, link.id) !== 'normal') return undefined
  const lines = layout.singleLine?.includes(link.id) ? [link.label] : link.label.split(' ')
  return { lines, width: Math.max(...lines.map(line => line.length)) * layout.size * 0.6 + 10 }
}

function PolicyLoop({ loop, size }) {
  const [w, h] = loop.box
  return (
    <>
      {loop.arrows.map(d => <path key={d} className="arrow" d={d} markerEnd="url(#arrow)" />)}
      {loop.plain.map(d => <path key={d} className="arrow" d={d} />)}
      {Object.entries(loop.nodes).map(([id, { x, y, lines, decision }]) => (
        <g key={id} transform={`translate(${x} ${y})`}>
          {decision
            ? <path className="shape" d={`M0 ${-h * 0.72}L${w / 2} 0L0 ${h * 0.72}L${-w / 2} 0Z`} />
            : <rect className="shape" x={-w / 2} y={-h / 2} width={w} height={h} rx="6" />}
          <Lines lines={lines} size={size} />
        </g>
      ))}
      {loop.data.map(({ x, y }) => (
        <g key={x} transform={`translate(${x} ${y})`} data-state="gold"><DataPoint size={size} /></g>
      ))}
      {loop.notes.map(([note, x, y]) => <Lines key={`${note}${x}`} x={x} y={y} lines={[note]} size={size} />)}
    </>
  )
}

function shapeFor(id, layout, stepId) {
  const { size, figure } = layout
  if (id in PEOPLE) return <Person label={PEOPLE[id]} scale={figure} size={size} />
  if (id in GROUPS) return <Group label={GROUPS[id]} scale={figure} size={size} />
  if (id.startsWith('data')) return <DataPoint size={size} />
  if (id === 'tv' || id === 'tvB') return <Television scale={figure} />
  if (id === 'crowd') return <Crowd {...layout.crowd} />
  if (id === 'loop') return <PolicyLoop loop={layout.loop} size={size} />

  const { to, ...bubble } = layout.bubbles[id]
  const at = positionOf(layout, stepId, id)
  const speaker = positionOf(layout, stepId, to)
  const scale = at.s ?? 1
  return <Bubble {...bubble} size={size} tail={layout.tail} target={{ x: (speaker.x - at.x) / scale, y: (speaker.y - at.y) / scale }} />
}

function Drawing({ step, layout }) {
  const { frame, size, view } = layout
  return (
    <svg viewBox={`0 0 ${view.join(' ')}`} aria-hidden="true">
      <defs>
        <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path className="arrow-head" d="M0 0L8 4L0 8Z" />
        </marker>
      </defs>
      <g className="item" data-element="frame" data-state={stateOf(step, 'frame')}>
        <rect className="frame" x={frame.x} y={frame.y} width={frame.width} height={frame.height} rx="12" />
        <Lines {...frame.label} lines={["What you don't see"]} size={size} />
      </g>
      {LINKS.map(link => (
        <Link key={link.id} id={link.id} state={stateOf(step, link.id)} path={layout.paths[link.id]} label={labelFor(layout, link, step)} size={size} />
      ))}
      {ELEMENTS.filter(id => id in layout.at).map(id => (
        <Item key={id} id={id} state={stateOf(step, id)} at={positionOf(layout, step.id, id)}>
          {shapeFor(id, layout, step.id)}
        </Item>
      ))}
    </svg>
  )
}

function DataDrivenScene() {
  const layout = useCompact() ? LAYOUTS.portrait : LAYOUTS.wide
  return (
    <ScrollScene id="data-driven" label="Data-driven decisions, illustrated" steps={dataDrivenSteps}>
      {index => <Drawing step={dataDrivenSteps[index]} layout={layout} />}
    </ScrollScene>
  )
}

export default DataDrivenScene
