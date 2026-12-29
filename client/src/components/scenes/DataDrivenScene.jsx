import Scene from '../scroll/Scene'
import { figureBox } from '../scroll/geometry'
import { bubbleProps } from '../scroll/layout'
import { Bubble, Crowd, DataPoint, Frame, Group, Lines, Person, Television } from '../scroll/shapes'
import { PORTRAIT, WIDE } from './dataDrivenLayout'
import { ELEMENTS, LINKS, dataDrivenSteps } from './dataDrivenSteps'

const PEOPLE = { voter: null, politician: 'Politician', politicianB: 'Politician', leader: 'Leader', journalist: 'Journalist' }
const GROUPS = { research: 'Research group', business: 'Business', charity: 'Charity' }

function endOf(layout, id, scale) {
  const f = layout.figure * scale
  if (id.startsWith('data')) return { box: [40 * scale, 22 * scale, 22 * scale] }
  if (id === 'tv') return { box: [38 * f, 30 * f, 30 * f] }
  return { box: figureBox({ scale: f, size: id === 'voter' ? 0 : layout.size, group: id in GROUPS }) }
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
  if (id === 'frame') return <Frame {...layout.frame} size={size} />
  if (id === 'loop') return <PolicyLoop loop={layout.loop} size={size} />
  return <Bubble {...bubbleProps(layout, stepId, id)} />
}

const definition = {
  id: 'data-driven',
  label: 'Data-driven decisions, illustrated',
  steps: dataDrivenSteps,
  elements: ELEMENTS,
  links: LINKS,
  wide: WIDE,
  portrait: PORTRAIT,
  endOf,
  shapeFor,
}

const DataDrivenScene = () => <Scene definition={definition} />

export default DataDrivenScene
