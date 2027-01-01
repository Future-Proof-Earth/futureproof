import { useState } from 'react'
import KeennessSlider from '../KeennessSlider'
import VoterCrowd from '../VoterCrowd'
import ScrollScene from '../scroll/ScrollScene'
import { COUNTRY, POLICY, crowdSteps, isShown } from './crowdSteps'

function CrowdStage({ step }) {
  // A move of the slider lasts until the story moves on.
  const [moved, setMoved] = useState({ step: null, ratio: 1 })
  const ratio = moved.step === step.id ? moved.ratio : step.ratio

  return (
    <div className="crowd-stage">
      <VoterCrowd
        fit country={COUNTRY} policy={POLICY} ratio={ratio}
        showVoters={isShown(step, 'voters')} showVerdict={isShown(step, 'verdict')}
      />
      <div className="crowd-stage-slider">
        {isShown(step, 'slider') && (
          <KeennessSlider ratio={ratio} keenerSide={COUNTRY.keenerSide[POLICY]} onChange={value => setMoved({ step: step.id, ratio: value })} />
        )}
      </div>
    </div>
  )
}

const CrowdScene = () => (
  <ScrollScene id="crowd" label="What happens when only the people who care vote, illustrated" steps={crowdSteps}>
    {index => <CrowdStage step={crowdSteps[index]} />}
  </ScrollScene>
)

export default CrowdScene
