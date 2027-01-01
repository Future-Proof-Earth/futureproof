import { expect, test } from 'vitest'
import { AVERAGES, PARTIES, POLICIES } from '../data/tarrow'
import { addVisitor, averageMatches, buildCountry, byEveryone, byParty, byThoseWhoCare, buildPeople, SETTINGS, VOTERS, votersAt } from './electorate'

const build = options => buildCountry({ parties: PARTIES, seed: 1, ratio: 1, ...options })
const agreement = ({ wants, cares }, { positions }) => wants.filter((want, i) => cares[i] && want === positions[i]).length

// One policy, two parties. Each voter is [wants, cares, party].
const country = (...voters) => voters.map(([wants, cares, party]) => ({ wants: [wants], cares: [cares], party }))
const twoParties = [{ name: 'Against', positions: [false] }, { name: 'For', positions: [true] }]

test('every party has a position on every policy', () => {
  expect(new Set(POLICIES).size).toBe(POLICIES.length)
  for (const { positions } of PARTIES) {
    expect(positions).toHaveLength(POLICIES.length)
    expect(positions.every(position => typeof position === 'boolean')).toBe(true)
  }
})

test('the same seed and setting always give the same country, and another seed gives another', () => {
  expect(build()).toHaveLength(VOTERS)
  expect(build()).toEqual(build())
  expect(build({ seed: 2 })).not.toEqual(build())
})

const RATIOS = Array.from({ length: 21 }, (_, i) => 1 + i * 0.05)

test('a keener side changes who votes, and never what anyone wants', () => {
  const country = buildPeople({ parties: PARTIES, seed: 1 })
  const at = RATIOS.map(ratio => votersAt(country, PARTIES, ratio))
  at.forEach(voters => expect(voters.map(({ wants }) => wants)).toEqual(country.people.map(({ wants }) => wants)))
  expect(at.at(-1).map(({ cares }) => cares)).not.toEqual(at[0].map(({ cares }) => cares))
})

test('as one side gets keener nobody on it stops voting, and nobody on the other side starts', () => {
  const country = buildPeople({ parties: PARTIES, seed: 1 })
  const wrongWay = RATIOS.slice(1).flatMap((ratio, step) => {
    const [before, after] = [RATIOS[step], ratio].map(r => votersAt(country, PARTIES, r))
    return after.flatMap(({ wants, cares }, person) => cares.filter((caring, i) =>
      caring !== before[person].cares[i] && caring !== (wants[i] === country.keenerSide[i])))
  })
  expect(wrongWay).toEqual([])
})

test.each([1, 1.25, 1.5, 2])('at %s times, one side of every policy is that much more likely to vote', ratio => {
  const voters = build({ ratio, voters: 60000 })
  POLICIES.forEach((_, i) => {
    const [yes, no] = [true, false].map(side => {
      const holders = voters.filter(({ wants }) => wants[i] === side)
      return holders.filter(({ cares }) => cares[i]).length / holders.length
    })
    expect(Math.max(yes, no) / Math.min(yes, no) / ratio).toBeGreaterThan(0.9)
    expect(Math.max(yes, no) / Math.min(yes, no) / ratio).toBeLessThan(1.1)
  })
})

test('the keener side is yes on some policies and no on others', () => {
  const keenOnYes = [1, 2, 3].flatMap(seed => {
    const voters = build({ seed, ratio: 2, voters: 5000 })
    return POLICIES.map((_, i) => {
      const [yes, no] = [true, false].map(side => voters.filter(({ wants, cares }) => wants[i] === side && cares[i]).length
        / voters.filter(({ wants }) => wants[i] === side).length)
      return yes > no
    })
  })
  expect(new Set(keenOnYes).size).toBe(2)
})

test('people agree with their party on seven policies in ten, and care about three in nine', () => {
  const voters = build({ voters: 20000 })
  const agreed = POLICIES.findIndex((_, i) => new Set(PARTIES.map(({ positions }) => positions[i])).size === 1)
  const holders = voters.filter(({ wants }) => wants[agreed] === PARTIES[0].positions[agreed])
  expect(holders.length / voters.length).toBeCloseTo(0.7, 1)
  for (const ratio of [1, 1.5, 2]) {
    const choices = build({ ratio, voters: 20000 }).flatMap(({ cares }) => cares.filter(Boolean)).length
    expect(choices / 20000).toBeCloseTo(3, 0)
  }
})

test('people vote for a party that agrees with them most on what they care about, or for none', () => {
  const voters = build()
  const indifferent = voters.filter(({ cares }) => !cares.includes(true))
  expect(indifferent.length).toBeGreaterThan(0)
  expect(indifferent.every(({ party }) => party === null)).toBe(true)

  const tiedChoices = new Set()
  for (const voter of voters.filter(({ cares }) => cares.includes(true))) {
    const scores = PARTIES.map(party => agreement(voter, party))
    const best = Math.max(...scores)
    expect(scores[voter.party]).toBe(best)
    if (scores.every(score => score === best)) tiedChoices.add(voter.party)
  }
  expect(tiedChoices.size).toBe(PARTIES.length)
})

test('by party, the party with most votes gets all its positions, even the ones most people oppose', () => {
  const voters = country([true, true, 0], [true, true, 0], [true, true, 1], [true, false, null])
  expect(byParty(voters, twoParties)).toEqual({ winner: 0, results: [false] })
  const tarrow = build()
  const { winner, results } = byParty(tarrow, PARTIES)
  const votes = PARTIES.map((_, i) => tarrow.filter(({ party }) => party === i).length)
  expect(votes[winner]).toBe(Math.max(...votes))
  expect(results).toEqual(PARTIES[winner].positions)
})

test('when parties tie, the one listed first wins', () => {
  expect(byParty(country([true, true, 1], [false, true, 0]), twoParties).winner).toBe(0)
})

test('everyone voting on everything gives what most people want', () => {
  const voters = build({ ratio: 2 })
  expect(byEveryone(voters)).toEqual(POLICIES.map((_, i) => voters.filter(({ wants }) => wants[i]).length > voters.length / 2))
})

test('only those who care counts nobody who left the policy blank', () => {
  const voters = country([false, true, 0], [true, false, null], [true, false, null])
  expect(byEveryone(voters)).toEqual([true])
  expect(byThoseWhoCare(voters)).toEqual([false])
})

test('a tied policy fails, and so does one nobody votes on', () => {
  const tied = country([true, true, 1], [false, true, 0])
  expect(byEveryone(tied)).toEqual([false])
  expect(byThoseWhoCare(tied)).toEqual([false])
  expect(byThoseWhoCare(country([true, false, null]))).toEqual([false])
})

test('the visitor can tip a result that is one vote short, each way', () => {
  const tied = country([true, true, 1], [false, true, 0])
  const before = structuredClone(tied)
  const withVisitor = addVisitor(tied, { votes: [true], party: 1 })
  expect(withVisitor).toHaveLength(tied.length + 1)
  expect(byParty(withVisitor, twoParties)).toEqual({ winner: 1, results: [true] })
  expect(byEveryone(withVisitor)).toEqual([true])
  expect(byThoseWhoCare(withVisitor)).toEqual([true])
  expect(tied).toEqual(before)
})

test('a policy the visitor leaves blank counts for neither side', () => {
  const tied = country([true, true, 1], [false, true, 0])
  const oneAhead = country([true, true, 1])
  for (const decide of [byEveryone, byThoseWhoCare]) {
    expect(decide(addVisitor(tied, { votes: [null], party: null }))).toEqual([false])
    expect(decide(addVisitor(oneAhead, { votes: [null], party: null }))).toEqual([true])
  }
})

test('the settings run from equally keen to twice as keen', () => {
  expect([SETTINGS[0], SETTINGS.at(-1)]).toEqual([1, 2])
  expect(SETTINGS).toHaveLength(11)
})

test('the stored averages are what the model gives now', () => {
  expect(AVERAGES.map(({ ratio }) => ratio)).toEqual(SETTINGS)
  expect(AVERAGES).toEqual(averageMatches(PARTIES, SETTINGS))
}, 30000)

// The wording on the page depends on this. If it stops being true, rewrite the page.
test('those who care beat parties when they are like everyone else, and lose when one side is twice as keen', () => {
  const at = ratio => AVERAGES.find(average => average.ratio === ratio)
  expect(at(1).caring).toBeGreaterThan(at(1).party)
  expect(at(2).caring).toBeLessThan(at(2).party)
})
