import Scene from '../scroll/Scene'
import { Group, Icon, Lines, Person } from '../scroll/shapes'
import { PORTRAIT, WIDE } from './continuousLayout'
import { ELEMENTS, EVENTS, GOALS, LINKS, TERMS, continuousSteps } from './continuousSteps'

const goalOf = id => GOALS.find(goal => goal.id === id)

const endOf = layout => ({ box: [layout.node.width / 2 + 2, layout.node.height / 2, layout.node.height / 2] })

const Event = ({ label, icon, drop, layout: { size, icon: scale } }) => (
  <>
    <path className="link-line" d={`M0 ${size * 0.9}V${drop}`} />
    <g transform={`translate(0 ${-size * 0.8 - 16 * scale})`}><Icon name={icon} scale={scale} /></g>
    <Lines lines={[label]} size={size} />
  </>
)

const Vote = ({ rise, layout: { size, figure } }) => (
  <>
    <path className="arrow" d={`M0 ${-46 * figure}V${rise}`} />
    <Person label="Vote" scale={figure} size={size} />
  </>
)

const Goal = ({ goal, width, height, size }) => {
  const [, name, change] = goal.id.match(/^goal(\d)(.*)$/)
  return (
    <g className={`goal ${goal.party ? `party-${goal.party}` : 'is-cancelled'}`}>
      <rect className="shape grows" width={width} height={height} y={-height / 2} rx="5" />
      <Lines x={width / 2} lines={[change ? change.toLowerCase() : `Goal ${name}`]} size={size} className="on-shape" />
    </g>
  )
}

function Ticks({ length, ticks }) {
  const d = Array.from({ length: ticks }, (_, i) => `M${((i + 0.5) / ticks) * (length - 14)} ${i % 2 ? -7 : 7}V${i % 2 ? -18 : 18}`).join('')
  return <path className="ticks" d={d} />
}

function shapeFor(id, layout) {
  const { size, figure } = layout
  const drop = layout.dropTo - layout.at[id].y
  if (id === 'voter') return <Person scale={figure} />
  if (id === 'timeline') {
    const { length } = layout.timeline
    return <path className="timeline" d={`M0-5H${length - 22}V-13L${length} 0L${length - 22} 13V5H0Z`} />
  }
  if (id === 'ticks') return <Ticks {...layout.timeline} />
  if (id in EVENTS) return <Event {...EVENTS[id]} drop={drop} layout={layout} />
  if (id.startsWith('vote')) return <Vote rise={layout.voteTop - layout.at[id].y} layout={layout} />
  if (id === 'axis') return <path className="arrow" d={`M0 0H${layout.axis}`} markerEnd="url(#arrow)" />
  if (id in TERMS) return <Group label={TERMS[id].label} scale={figure * 0.8} size={size} />
  if (id.startsWith('node')) {
    const { width, height } = layout.node
    return (
      <>
        <rect className="shape" x={-width / 2} y={-height / 2} width={width} height={height} rx="6" />
        <Lines lines={['Policy']} size={size} className="on-shape" />
      </>
    )
  }
  return <Goal goal={goalOf(id)} {...layout.bars[id]} size={size} />
}

const definition = {
  id: 'continuous',
  label: 'Continuous integration, illustrated',
  steps: continuousSteps,
  elements: ELEMENTS,
  links: LINKS,
  wide: WIDE,
  portrait: PORTRAIT,
  endOf,
  shapeFor,
}

const ContinuousScene = () => <Scene definition={definition} />

export default ContinuousScene
