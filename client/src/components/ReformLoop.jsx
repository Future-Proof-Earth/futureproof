import { Link } from 'react-router-dom'
import '../styles/loop.css'

const STEPS = [
  ['Evidence suggests a change', 'Data driven decisions', '/data-driven-decisions'],
  ['People vote on that one policy', 'Composition over inheritance', '/composition-over-inheritance'],
  ['It goes out as a small, tested step', 'Continuous integration and delivery', '/continuous-integration-and-delivery'],
  ['We measure what happened, and start again', 'Data driven decisions', '/data-driven-decisions'],
]

const ReformLoop = () => (
  <ol className="reform-loop">
    {STEPS.map(([step, reform, path]) => (
      <li key={step}>
        <Link to={path}><strong>{step}</strong> <span>{reform}</span></Link>
      </li>
    ))}
  </ol>
)

export default ReformLoop
