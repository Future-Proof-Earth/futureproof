import { expect, test } from 'vitest'
import { POLICIES } from '../../data/tarrow'
import { crowdFor } from '../../utils/crowd'
import { COUNTRY, POLICY, crowdSteps } from './crowdSteps'

const at = id => crowdFor(COUNTRY, POLICY, crowdSteps.find(step => step.id === id).ratio)

test('the story runs from everyone to a slider of your own', () => {
  expect(crowdSteps.map(({ id }) => id)).toEqual(['everyone', 'care', 'fair', 'keener', 'tips', 'yours'])
  expect(crowdSteps.every(({ caption }) => caption.length > 0)).toBe(true)
})

// The captions say these things, so the model has to agree.
test('what the captions claim is what the model does', () => {
  const { everyone, voting, wanted } = at('everyone')
  expect(POLICIES[POLICY]).toMatch(/buses free/i)
  expect(wanted).toBe(true)
  expect(everyone.yes + everyone.no).toBe(1000)
  expect(voting.yes + voting.no).toBeLessThan(500)
  expect(COUNTRY.keenerSide[POLICY]).toBe(false)
  expect(['fair', 'keener', 'tips'].map(id => at(id).decided)).toEqual([true, true, false])
  const ratios = crowdSteps.map(({ ratio }) => ratio)
  expect(ratios).toEqual([...ratios].sort((a, b) => a - b))
})
