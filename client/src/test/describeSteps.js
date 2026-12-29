import { describe, expect, it } from 'vitest'
import { stateOf } from '../components/scroll/steps'

/** Checks a scene's steps against the elements its spec says are visible at each one. */
export const describeSteps = (name, { steps, elements, links, visible, linkCount }) => describe(name, () => {
  it('runs in the specified order', () => {
    expect(steps.map(s => s.id)).toEqual(Object.keys(visible))
  })

  it.each(Object.entries(visible))('shows exactly the specified elements at "%s"', (id, expected) => {
    const step = steps.find(s => s.id === id)
    const shown = elements.filter(el => stateOf(step, el) !== 'hidden')
    expect(shown.sort()).toEqual([...expected].sort())
  })

  it('refers only to elements that exist', () => {
    const used = steps.flatMap(s => Object.keys(s.elements))
    expect(used.length).toBeGreaterThan(0)
    expect(used.filter(id => !elements.includes(id))).toEqual([])
  })

  it('joins every link to two elements that exist', () => {
    expect(links).toHaveLength(linkCount)
    expect(links.flatMap(l => [l.from, l.to]).filter(id => !elements.includes(id))).toEqual([])
  })

  it('never shows a link without both of its ends', () => {
    const broken = steps.flatMap(s => links
      .filter(l => stateOf(s, l.id) !== 'hidden')
      .filter(l => [l.from, l.to].some(end => stateOf(s, end) === 'hidden'))
      .map(l => `${s.id}: ${l.id}`))
    expect(broken).toEqual([])
  })
})
