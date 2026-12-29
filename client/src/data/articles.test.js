import { expect, test } from 'vitest'
import * as sets from './articles'
import { FACTS } from './narrativeFacts'

const POSITIONS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]
const ids = FACTS.map(fact => fact.id)
const figures = text => text.match(/\d+(?:\.\d+)?/g) ?? []

for (const [name, { versions }] of Object.entries(sets)) {
  test.each(POSITIONS)(`${name} at %i uses only the fact sheet`, position => {
    const { title, subtitle, paragraphs } = versions[position]
    const passages = paragraphs.flat()
    const allowed = new Set(FACTS.flatMap(fact => figures(fact.text)))
    const everything = [title, subtitle, ...passages.map(passage => passage.text)].join(' ')
    expect(figures(everything).filter(figure => !allowed.has(figure))).toEqual([])

    for (const { text, facts = [], vague = [] } of passages) {
      expect(ids).toEqual(expect.arrayContaining([...facts, ...vague]))
      // A figure must belong to a fact the passage is tagged with.
      const tagged = new Set(FACTS.filter(fact => facts.includes(fact.id)).flatMap(fact => figures(fact.text)))
      expect(figures(text).filter(figure => !tagged.has(figure))).toEqual([])
    }
  })

  test(`${name} tells every fact at the neutral position and leaves some out at both ends`, () => {
    const told = position => new Set(versions[position].paragraphs.flat().flatMap(passage => passage.facts ?? []))
    expect(told(0).size).toBe(FACTS.length)
    expect(told(-5).size).toBeLessThan(FACTS.length)
    expect(told(5).size).toBeLessThan(FACTS.length)
  })
}
