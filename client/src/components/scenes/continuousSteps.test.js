import { describe, expect, it } from 'vitest'
import { describeSteps } from '../../test/describeSteps'
import { stateOf } from '../scroll/steps'
import { ELEMENTS, LINKS, continuousSteps } from './continuousSteps'

const EVENTS = ['pandemic', 'water', 'war', 'energy', 'costOfLiving']
const range = (from, to, name) => Array.from({ length: to - from + 1 }, (_, i) => name(from + i))
const A = ['axis', 'partyA', ...range(1, 6, n => `goal${n}`)]
const B = [...A, 'partyB', ...[1, 2, 4, 6].map(n => `goal${n}Cancelled`), ...range(7, 9, n => `goal${n}`)]
const AGAIN = [...B, 'partyAgain', ...[2, 4, 6].map(n => `goal${n}Restarted`), 'goal7Cancelled', 'goal9Cancelled']
const GRAPH = ['axis', ...range(1, 9, n => `node${n}`), ...LINKS.map(l => l.id)]

const VISIBLE = {
  intro: ['voter'],
  release: ['timeline', 'voteStart', 'voteEnd'],
  events: ['timeline', 'voteStart', 'voteEnd', ...EVENTS],
  updates: ['timeline', 'ticks', ...EVENTS],
  votes: ['timeline', ...EVENTS, ...range(1, 5, n => `vote${n}`)],
  partyA: A,
  partyB: B,
  partyAgain: AGAIN,
  slow: AGAIN,
  modular: GRAPH,
  agile: GRAPH,
}

describeSteps('continuous scene', { steps: continuousSteps, elements: ELEMENTS, links: LINKS, visible: VISIBLE, linkCount: 8 })

describe('continuous scene content', () => {
  it('highlights exactly the cancelled stretches at "slow"', () => {
    const slow = continuousSteps.find(s => s.id === 'slow')
    const lit = ELEMENTS.filter(id => stateOf(slow, id) === 'highlighted')
    expect(lit).toHaveLength(6)
    expect(lit.every(id => id.endsWith('Cancelled'))).toBe(true)
  })

  it('connects every policy to the rest', () => {
    const joined = new Set(LINKS.flatMap(l => [l.from, l.to]))
    expect(joined.size).toBe(9)
  })
})
