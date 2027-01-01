import { POLICIES } from '../data/tarrow'

const ANSWERS = [['Yes', true], ['No', false], ['Leave it', null]]

function PolicyVotes({ votes, onVote, onNext }) {
  const voted = votes.filter(vote => vote !== null).length
  const left = POLICIES.length - voted

  return (
    <>
      <div className="policy-votes">
        {POLICIES.map((policy, i) => (
          <fieldset key={policy} className="policy-vote">
            <legend>{policy}</legend>
            <div className="choices">
              {ANSWERS.map(([label, vote]) => (
                <label key={label} className="choice">
                  <input type="radio" name={`policy-${i}`} checked={votes[i] === vote} onChange={() => onVote(i, vote)} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <p className="question-count" role="status">
        You&apos;ve voted on <strong>{voted}</strong> of {POLICIES.length}.
        {left > 0 && ` The other ${left} ${left === 1 ? 'is' : 'are'} left to people who care about ${left === 1 ? 'it' : 'them'}.`}
      </p>
      <div className="map-actions">
        <button type="button" className="vote-button" onClick={onNext}>Next</button>
      </div>
    </>
  )
}

export default PolicyVotes
