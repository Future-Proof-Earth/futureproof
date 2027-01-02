import { PARTIES, POLICIES } from '../data/tarrow'
import { countMatches } from '../utils/electorate'
import { yesNo } from '../utils/yesNo'

const NO_PARTY = 'None of them'

function PartyCards({ votes, choice, onChoose, onBack, onNext }) {
  const voted = votes.filter(vote => vote !== null).length
  const pick = (value, name) => (
    <label className="party-pick">
      <input type="radio" name="party" checked={choice === value} onChange={() => onChoose(value)} />
      <span>{name}</span>
    </label>
  )

  return (
    <>
      <fieldset className="party-cards">
        <legend>One of these will run the whole country. Which gets your vote?</legend>
        {PARTIES.map(({ name, positions }, party) => (
          <div key={name} className="party-card">
            {pick(party, name)}
            {voted > 0 && <p>Agrees with {countMatches(positions, votes)} of your {voted}</p>}
            <ul aria-label={`What the ${name} would do`}>
              {POLICIES.map((policy, i) => {
                const agrees = votes[i] === positions[i]
                return (
                  <li key={policy}>
                    <span className="position">{policy} <strong data-position={yesNo(positions[i])}>{yesNo(positions[i])}</strong></span>
                    {votes[i] !== null && (
                      <span className="verdict" data-agrees={agrees}> {agrees ? 'agrees' : 'disagrees'} with you</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        <div className="party-card party-none">{pick('none', NO_PARTY)}</div>
      </fieldset>
      <div className="map-actions">
        <button type="button" className="vote-button" disabled={choice === null} onClick={onNext}>See what happens</button>
        <button type="button" className="question-back" onClick={onBack}>Back</button>
      </div>
    </>
  )
}

export default PartyCards
