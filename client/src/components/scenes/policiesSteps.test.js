import { describe, expect, it } from 'vitest'
import { describeSteps } from '../../test/describeSteps'
import { ELEMENTS, LINKS, policiesSteps } from './policiesSteps'

const PARTIES = ['conservative', 'libDem', 'labour', 'green']
const PIES = ['fitConservative', 'fitLibDem', 'fitLabour', 'fitGreen', 'legend']
const MARKS = ['markConservative', 'markLibDem', 'markLabourA', 'markLabourB', 'markGreen']
const EXPERTS = ['energyA', 'energyB', 'financeA', 'financeB', 'healthA', 'healthB', 'environmentA', 'environmentB']
const CARDS = ['cardEnergy', 'cardEnvironment', 'cardHealth', 'cardFinance']
const POLICIES = [1, 2, 3, 4, 5, 6].map(n => `policy${n}`)
const linksFrom = (...ids) => LINKS.filter(l => ids.includes(l.from)).map(l => l.id)
const linksTo = (...ids) => LINKS.filter(l => ids.includes(l.to)).map(l => l.id)

const VISIBLE = {
  intro: ['voter'],
  parties: ['voter', ...PARTIES],
  fit: ['voter', ...PARTIES, ...PIES],
  closest: ['voter', ...PARTIES, ...PIES, 'sayClosest'],
  agree: ['voter', ...PARTIES, ...MARKS, ...linksTo(...MARKS)],
  care: ['voter', ...PARTIES, ...MARKS, ...linksTo(...MARKS)],
  forced: ['voter', ...PARTIES],
  slim: ['voter', ...PARTIES, 'questions'],
  imagine: ['voter', ...EXPERTS],
  choose: ['voter', ...EXPERTS, ...linksTo(...EXPERTS)],
  mine: ['myManifesto', ...CARDS, ...linksFrom('myManifesto')],
  everyone: ['crowd', ...POLICIES, ...linksFrom('crowd')],
  winners: ['policy3', 'policy4', 'policy6', 'cardEnergy', ...linksFrom(...POLICIES)],
  society: ['societyManifesto', ...CARDS, ...linksFrom('societyManifesto')],
}

describeSteps('policies scene', { steps: policiesSteps, elements: ELEMENTS, links: LINKS, visible: VISIBLE, linkCount: 5 + 4 + 4 + 9 + 3 + 4 })

describe('policies scene content', () => {
  it('builds the manifesto from the same four areas the voter chose', () => {
    const chosen = linksTo(...EXPERTS).length
    expect(chosen).toBe(CARDS.length)
    const areas = LINKS.filter(l => EXPERTS.includes(l.to)).map(l => l.to.slice(0, -1).toLowerCase())
    expect(areas.sort()).toEqual(CARDS.map(c => c.replace('card', '').toLowerCase()).sort())
  })

  it('carries forward the three policies with the most votes', () => {
    const votes = id => LINKS.filter(l => l.from === 'crowd' && l.to === id).length
    const ranked = [...POLICIES].sort((a, b) => votes(b) - votes(a)).slice(0, 3)
    expect(ranked.sort()).toEqual(LINKS.filter(l => l.to === 'cardEnergy' && POLICIES.includes(l.from)).map(l => l.from).sort())
  })
})
