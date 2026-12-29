import Scene from '../scroll/Scene'
import { figureBox } from '../scroll/geometry'
import { bubbleProps } from '../scroll/layout'
import { Bubble, Crowd, Dashes, Icon, Lines, Manifesto, Person, Pie } from '../scroll/shapes'
import { PORTRAIT, WIDE } from './policiesLayout'
import { CARDS, ELEMENTS, EXPERTS, FIT, LINKS, PARTIES, policiesSteps } from './policiesSteps'

const IDEALS = { myManifesto: ['My ideal', 'Manifesto'], societyManifesto: ["Society's ideal", 'Manifesto'] }

function endOf(layout, id, scale, link) {
  if (id === 'crowd') {
    const [dx, dy] = layout.crowd.people[link.person]
    return { box: [0, 46 * layout.crowd.scale, 0], dx, dy }
  }
  if (id.startsWith('mark')) return { box: [layout.mark / 2 + 4, 4, 4] }
  if (id in EXPERTS) return { box: [62 * scale, 40 * scale, layout.expert.label.y + layout.size] }
  if (id.startsWith('policy')) {
    const { bubbleY, personY, scale: person } = layout.policy
    return { box: [0, (layout.size * 1.25 / 2 + 12 - bubbleY) * scale, (personY + 36 * person) * scale] }
  }
  if (id in CARDS) return { box: [(layout.card.width / 2 + 4) * scale, 0, (layout.card.height / 2 + 4) * scale] }
  if (id in IDEALS) return { box: [layout.ideal.width / 2 + 4, 0, 0] }
  return { box: figureBox({ scale: layout.figure * scale, size: 0 }) }
}

const Card = ({ title, icon, width, height, size }) => (
  <>
    <rect className="shape" x={-width / 2} y={-height / 2} width={width} height={height} rx="6" />
    <Lines x={-width / 2 + 14 + title.length * size * 0.31} y={-height / 2 + size} lines={[title]} size={size} />
    <Dashes width={width - 28} top={-height / 2 + size * 2.2} bottom={height / 2 - 8} />
    <circle className="icon-disc" cx={width / 2 - 26} cy={-height / 2} r="21" />
    <g transform={`translate(${width / 2 - 26} ${-height / 2})`}><Icon name={icon} scale={0.9} /></g>
  </>
)

const Expert = ({ area, layout: { expert: { person, bubble, label }, size } }) => (
  <>
    <g transform={`translate(${person.x} ${person.y})`}><Person scale={person.scale} /></g>
    <g transform={`translate(${bubble.x} ${bubble.y})`}>
      <Bubble width={bubble.width} size={size} lines={['My policy', 'proposal']} tail={12} target={{ x: person.x - bubble.x, y: person.y - bubble.y }} />
    </g>
    <Lines {...label} lines={[`${area} expert`]} size={size} />
  </>
)

const Policy = ({ number, layout: { policy, size } }) => (
  <>
    <g transform={`translate(0 ${policy.bubbleY})`}>
      <Bubble width={policy.width} size={size} lines={[`Policy ${number}`]} tail={8} target={{ x: 0, y: policy.personY - policy.bubbleY }} />
    </g>
    <g transform={`translate(0 ${policy.personY})`}><Person scale={policy.scale} /></g>
  </>
)

function shapeFor(id, layout, stepId) {
  const { size, figure } = layout
  if (id === 'voter') return <Person scale={figure} />
  if (id in PARTIES) return <Manifesto {...layout.manifesto} title={[PARTIES[id]]} party={id} size={size} />
  if (id in FIT) return <Pie agree={FIT[id]} radius={layout.pie} />
  if (id === 'legend') {
    return layout.legend.map(([x, text], i) => (
      <g key={text}>
        <rect className={i ? 'pie-disagree' : 'pie-agree'} x={x - 20} y={-size / 2} width={size} height={size} />
        <Lines x={x + text.length * size * 0.29} lines={[text]} size={size} />
      </g>
    ))
  }
  if (id.startsWith('mark')) return <path className="mark" d={`M${-layout.mark / 2} 0H${layout.mark / 2}`} />
  if (id === 'questions') {
    return layout.questions.map(([x, y, turn]) => (
      <text key={x} className="label" fontSize="32" textAnchor="middle" transform={`translate(${x} ${y}) rotate(${turn})`}>?</text>
    ))
  }
  if (id in EXPERTS) return <Expert area={EXPERTS[id]} layout={layout} />
  if (id === 'crowd') return <Crowd {...layout.crowd} />
  if (id.startsWith('policy')) return <Policy number={id.slice(-1)} layout={layout} />
  if (id in IDEALS) return <Manifesto {...layout.ideal} title={IDEALS[id]} party="ideal" size={size} />
  if (id in CARDS) return <Card {...CARDS[id]} {...layout.card} size={size} />
  return <Bubble {...bubbleProps(layout, stepId, id)} />
}

const definition = {
  id: 'policies',
  label: 'Policies over parties, illustrated',
  steps: policiesSteps,
  elements: ELEMENTS,
  links: LINKS,
  wide: WIDE,
  portrait: PORTRAIT,
  endOf,
  shapeFor,
}

const PoliciesScene = () => <Scene definition={definition} />

export default PoliciesScene
