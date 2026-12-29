import { describe, expect, it } from 'vitest'
import { ELEMENTS, LINKS, dataDrivenSteps, stateOf } from './dataDrivenSteps'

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

describe('data-driven scene steps', () => {
  it('runs in the specified order', () => {
    expect(dataDrivenSteps.map(s => s.id)).toEqual(Object.keys(VISIBLE))
  })

  it.each(Object.entries(VISIBLE))('shows exactly the specified elements at "%s"', (id, expected) => {
    const visible = ELEMENTS.filter(el => stateOf(step(id), el) !== 'hidden')
    expect(visible.sort()).toEqual([...expected].sort())
  })

  it('refers only to elements that exist', () => {
    const used = dataDrivenSteps.flatMap(s => Object.keys(s.elements))
    expect(used.length).toBeGreaterThan(0)
    expect(used.filter(id => !ELEMENTS.includes(id))).toEqual([])
  })

  it('joins every link to two elements that exist', () => {
    expect(LINKS.length).toBe(11 + 8)
    const ends = LINKS.flatMap(l => [l.from, l.to])
    expect(ends.filter(id => !ELEMENTS.includes(id))).toEqual([])
  })

  it('never shows a link without both of its ends', () => {
    for (const s of dataDrivenSteps) {
      const broken = LINKS.filter(l => stateOf(s, l.id) !== 'hidden')
        .filter(l => [l.from, l.to].some(end => stateOf(s, end) === 'hidden'))
      expect(broken).toEqual([])
    }
  })

  it('turns the data points gold only from the data step', () => {
    const goldAt = dataDrivenSteps.filter(s => DATA.some(id => stateOf(s, id) === 'gold')).map(s => s.id)
    expect(goldAt).toEqual(['data', 'direct'])
  })

  it.each([['research', 'research'], ['business', 'business'], ['politician', 'politician'], ['broadcast', 'tv']])(
    'highlights the speaker at "%s"',
    (id, speaker) => expect(stateOf(step(id), speaker)).toBe('highlighted'),
  )
})
