import { layoutTree } from '../utils/questionTree'
import { useCompact } from './scroll/useCompact'

function QuestionMap({ tree, opened }) {
  const [width, height, largest] = useCompact() ? [340, 480, 3] : [1000, 520, 7]
  const deadEnds = tree.nodes.filter(node => node.leadsTo.length === 0).length
  // Neighbouring dots are never closer than one share of the width, so this keeps them apart.
  const radius = Math.min(largest, (width / deadEnds) * 0.42)
  const places = layoutTree(tree, width, height)
  const questions = tree.nodes.filter(node => node.parent)
  const stateOf = id => (opened.has(id) ? 'opened' : 'unopened')

  return (
    <svg className="question-map" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {questions.map(({ id, parent }) => (
        <line
          key={id}
          className="map-line"
          data-state={stateOf(id)}
          x1={places[parent].x} y1={places[parent].y} x2={places[id].x} y2={places[id].y}
        />
      ))}
      <circle className="map-top" cx={places[tree.topId].x} cy={places[tree.topId].y} r={largest * 1.5} />
      {questions.map(({ id, text }) => (
        <circle
          key={id}
          className="map-dot"
          data-state={stateOf(id)}
          data-question={text}
          cx={places[id].x} cy={places[id].y} r={radius}
        >
          <title>{text}</title>
        </circle>
      ))}
    </svg>
  )
}

export default QuestionMap
