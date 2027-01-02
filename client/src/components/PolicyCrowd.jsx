import { POLICIES } from '../data/tarrow'
import KeennessSlider from './KeennessSlider'
import VoterCrowd from './VoterCrowd'

function PolicyCrowd({ country, votes, policy, onPolicy, ratio, onRatio }) {
  const move = by => onPolicy((policy + by + POLICIES.length) % POLICIES.length)

  return (
    <div className="policy-crowd">
      <div className="crowd-policy">
        <button type="button" aria-label="Previous policy" onClick={() => move(-1)}>‹</button>
        <h3>{POLICIES[policy]}?</h3>
        <button type="button" aria-label="Next policy" onClick={() => move(1)}>›</button>
      </div>
      <VoterCrowd country={country} policy={policy} ratio={ratio} visitorVote={votes[policy]} />
      <KeennessSlider ratio={ratio} keenerSide={country.keenerSide[policy]} onChange={onRatio} />
    </div>
  )
}

export default PolicyCrowd
