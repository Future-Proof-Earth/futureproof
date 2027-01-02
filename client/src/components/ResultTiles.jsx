import { useId } from 'react'
import { POLICIES } from '../data/tarrow'
import { countMatches } from '../utils/electorate'
import { yesNo } from '../utils/yesNo'

/** One way of deciding: a tile for each policy, solid when the result is what most people want. */
function ResultTiles({ title, choices, results, wanted, votes, policy, onPolicy }) {
  const id = useId()
  const voted = votes.filter(vote => vote !== null).length

  return (
    <div className="tile-row" role="group" aria-labelledby={id}>
      <h4 id={id}>{title}</h4>
      <p>
        <strong>{countMatches(results, wanted)} of {POLICIES.length}</strong> match most people. {choices} each.
        {voted > 0 && ` ${countMatches(results, votes)} of your ${voted} went your way.`}
      </p>
      <div className="tiles">
        {results.map((result, i) => {
          const matches = result === wanted[i]
          return (
            <label key={POLICIES[i]} className="tile" data-matches={matches}>
              <input
                type="radio" name={id} checked={policy === i} onChange={() => onPolicy(i)}
                aria-label={`${POLICIES[i]}: ${yesNo(result).toLowerCase()}, ${matches ? 'as most people want' : 'against most people'}`}
              />
              <span aria-hidden="true">{matches ? '✓' : '✕'}</span>
            </label>
          )
        })}
      </div>
    </div>
  )
}

export default ResultTiles
