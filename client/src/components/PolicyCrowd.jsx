import { useState } from 'react'
import { POLICIES } from '../data/tarrow'
import { tippingPolicy } from '../utils/crowd'
import KeennessSlider from './KeennessSlider'
import VoterCrowd from './VoterCrowd'

function PolicyCrowd({ country, votes, ratio, onRatio }) {
  const [policy, setPolicy] = useState(() => tippingPolicy(country))
  const move = by => setPolicy((policy + by + POLICIES.length) % POLICIES.length)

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
