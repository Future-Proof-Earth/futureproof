import { FACTS } from '../data/narrativeFacts'

function FactSheet({ states, selected, onSelect }) {
  return (
    <section className="fact-sheet">
      <h2 className="fact-sheet-title" id="fact-sheet-title">The facts</h2>
      <p className="fact-sheet-hint">Select one to see how this version tells it.</p>
      <ul className="fact-list" aria-labelledby="fact-sheet-title">
        {FACTS.map(({ id, text }) => (
          <li key={id}>
            <button
              type="button"
              className="fact"
              data-state={states[id]}
              aria-pressed={selected === id}
              onClick={() => onSelect(selected === id ? null : id)}
            >
              <span>{text}</span>{' '}
              <span className="fact-state">{states[id]}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default FactSheet
