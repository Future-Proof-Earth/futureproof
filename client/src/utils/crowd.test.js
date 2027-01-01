import { expect, test } from 'vitest'
import { PARTIES, POLICIES } from '../data/tarrow'
import { crowdFor, layoutCrowd, tippingPolicy } from './crowd'
import { addVisitor, buildPeople, byEveryone, byThoseWhoCare, votersAt } from './electorate'

const country = buildPeople({ parties: PARTIES, seed: 1 })
const RATIOS = Array.from({ length: 21 }, (_, i) => 1 + i * 0.05)

test('the crowd counts what the model counts, for every policy and slider position', () => {
  const votes = POLICIES.map((_, i) => [true, false, null][i % 3])
  for (const ratio of RATIOS) {
    const voters = addVisitor(votersAt(country, PARTIES, ratio), { votes, party: null })
    POLICIES.forEach((_, i) => {
      const count = (yes, voting) => voters.filter(({ wants, cares }) => wants[i] === yes && (!voting || cares[i])).length
      const { everyone, voting, wanted, decided } = crowdFor(country, i, ratio, votes[i])
      expect(everyone).toEqual({ yes: count(true), no: count(false) })
      expect(voting).toEqual({ yes: count(true, true), no: count(false, true) })
      expect([wanted, decided]).toEqual([byEveryone(voters)[i], byThoseWhoCare(voters)[i]])
    })
  }
})

test.each([256, 286, 480, 736])('at %spx wide, every dot has its own place inside the drawing, on its own side', width => {
  POLICIES.forEach((_, i) => {
    const { dots } = crowdFor(country, i, 2)
    const { places, radius, height } = layoutCrowd(dots, width)
    expect(places).toHaveLength(dots.length)
    const ends = [1, 2].map(ratio => crowdFor(country, i, ratio).dots)
    const booths = places.filter((_, dot) => ends.some(people => people[dot].votes)).map(({ booth }) => booth)
    expect(booths.length).toBeGreaterThan(0)
    const all = [...places.map(({ home }) => home), ...booths]
    expect(all.filter(([x, y]) => x < radius || x > width - radius || y < radius || y > height - radius)).toEqual([])
    expect(new Set(all.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)).size).toBe(all.length)
    places.forEach(({ home, booth }, dot) => [home, booth].forEach(([x]) => expect(x < width / 2).toBe(dots[dot].yes)))
  })
})

test('people join and leave at the edge, so nobody else has to move', () => {
  const [fewer, more] = [1, 2].map(ratio => crowdFor(country, 0, ratio).dots)
  expect(layoutCrowd(fewer, 600).places).toEqual(layoutCrowd(more, 600).places)
  const gap = ([x]) => Math.abs(x - 300)
  const { places } = layoutCrowd(more, 600)
  for (const yes of [true, false]) {
    const edges = voting => places.filter((_, i) => more[i].yes === yes && more[i].votes === voting).map(({ booth }) => gap(booth))
    expect(Math.max(...edges(true))).toBeLessThanOrEqual(Math.min(...edges(false)))
  }
})

test('the crowd opens on a policy that goes wrong as one side gets keener', () => {
  for (const seed of [1, 2, 3, 4, 5]) {
    const people = buildPeople({ parties: PARTIES, seed })
    const policy = tippingPolicy(people)
    const agrees = ratio => { const { wanted, decided } = crowdFor(people, policy, ratio); return wanted === decided }
    expect([agrees(1), agrees(2)]).toEqual([true, false])
  }
})

test('a short space makes a smaller crowd that still fits it', () => {
  const { dots } = crowdFor(country, 0, 2)
  for (const width of [300, 800]) {
    const { height } = layoutCrowd(dots, width, 180)
    expect(height).toBeLessThanOrEqual(180)
    expect(height).toBeGreaterThan(150)
  }
})
