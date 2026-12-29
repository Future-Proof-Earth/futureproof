import { describe, expect, it } from 'vitest'
import { stateOf } from '../scroll/steps'
import { ELEMENTS, LINKS, dataDrivenSteps } from './dataDrivenSteps'
import { describeSteps } from '../../test/describeSteps'

const DATA = ['dataResearch', 'dataBusiness', 'dataJournalist', 'dataCharity']
const NETWORK = [
  'frame', 'politician', 'leader', 'journalist', 'research', 'business', 'charity', ...DATA,
  'tv-politician', 'tv-leader', 'tv-journalist', 'politician-research', 'politician-business',
  'leader-charity', 'leader-journalist', 'research-data', 'business-data', 'charity-data', 'journalist-data',
]
const DIRECT = DATA.flatMap(id => [`voter-${id}`, `tv-${id}`])
const VIEW = ['voter', 'voterSees', 'tv']

const VISIBLE = {
  intro: ['voter'],
  claims: ['voter', 'politician', 'politicianB', 'tv', 'tvB', 'claimA', 'claimB', 'claimC', 'claimD'],
  visible: [...VIEW, 'tvClaim'],
  network: [...VIEW, 'tvClaim', ...NETWORK],
  research: [...VIEW, 'tvClaim', ...NETWORK, 'sayResearch'],
  business: [...VIEW, 'tvClaim', ...NETWORK, 'sayResearch', 'sayBusiness'],
  politician: [...VIEW, 'tvClaim', ...NETWORK, 'sayResearch', 'sayBusiness', 'sayPolitician'],
  broadcast: [...VIEW, 'tvSaving', ...NETWORK, 'sayResearch', 'sayBusiness', 'sayPolitician'],
  data: [...VIEW, 'tvClaim', ...NETWORK],
  direct: [...VIEW, 'tvLikely', ...DATA, ...DIRECT],
  method: ['politician', 'sayProposal', 'crowd', 'sayWorkings'],
  loop: ['politician', 'sayProposal', 'crowd', 'sayWorkings', 'loop'],
}

const step = id => dataDrivenSteps.find(s => s.id === id)

describeSteps('data-driven scene', { steps: dataDrivenSteps, elements: ELEMENTS, links: LINKS, visible: VISIBLE, linkCount: 11 + 8 })

describe('data-driven scene emphasis', () => {
  it('turns the data points gold only from the data step', () => {
    const goldAt = dataDrivenSteps.filter(s => DATA.some(id => stateOf(s, id) === 'gold')).map(s => s.id)
    expect(goldAt).toEqual(['data', 'direct'])
  })

  it.each([['research', 'research'], ['business', 'business'], ['politician', 'politician'], ['broadcast', 'tv']])(
    'highlights the speaker at "%s"',
    (id, speaker) => expect(stateOf(step(id), speaker)).toBe('highlighted'),
  )
})
