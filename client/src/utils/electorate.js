export const VOTERS = 1000
export const LOYALTY = 0.7
export const CARE = 1 / 3
export const SETTINGS = [1, 1.25, 1.5, 2]
const COUNTRIES_PER_AVERAGE = 200

/**
 * @typedef {Object} Party
 * @property {string} name
 * @property {boolean[]} positions  one per policy
 *
 * @typedef {Object} Voter
 * @property {(boolean|null)[]} wants  one opinion per policy. Only the visitor's can be null, for a blank
 * @property {boolean[]} cares         the policies this voter votes on
 * @property {number|null} party       index of the party they vote for
 */

// Mulberry32. Math.random cannot be seeded, and "Try another country" has to be repeatable.
function seededRandom(seed) {
  let state = seed
  return () => {
    state = (state + 0x6D2B79F5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

function chooseParty(wants, cares, parties, random) {
  if (!cares.includes(true)) return null
  const scores = parties.map(({ positions }) => wants.filter((want, i) => cares[i] && want === positions[i]).length)
  const best = Math.max(...scores)
  const closest = parties.map((_, i) => i).filter(i => scores[i] === best)
  return closest[Math.floor(random() * closest.length)]
}

/**
 * One side of every policy is `ratio` times as likely to vote on it as the other.
 * @returns {Voter[]}
 */
export function buildCountry({ parties, seed, ratio, voters = VOTERS }) {
  const random = seededRandom(seed)
  const tilt = (ratio - 1) / (ratio + 1)
  const keenerSide = parties[0].positions.map(() => random() < 0.5)

  return Array.from({ length: voters }, () => {
    const { positions } = parties[Math.floor(random() * parties.length)]
    const wants = positions.map(position => (random() < LOYALTY ? position : !position))
    const cares = wants.map((want, i) => random() < CARE * (want === keenerSide[i] ? 1 + tilt : 1 - tilt))
    return { wants, cares, party: chooseParty(wants, cares, parties, random) }
  })
}

/** Adds the visitor as one more voter. A null vote is a policy they left blank. */
export const addVisitor = (voters, { votes, party }) =>
  [...voters, { wants: votes, cares: votes.map(vote => vote !== null), party }]

function decide(voters, votesOn) {
  return voters[0].wants.map((_, i) => {
    const votes = voters.filter(voter => voter.wants[i] !== null && votesOn(voter, i))
    return votes.filter(({ wants }) => wants[i]).length > votes.length / 2
  })
}

export const byEveryone = voters => decide(voters, () => true)

export const byThoseWhoCare = voters => decide(voters, ({ cares }, i) => cares[i])

export function byParty(voters, parties) {
  const votes = parties.map((_, i) => voters.filter(({ party }) => party === i).length)
  const winner = votes.indexOf(Math.max(...votes))
  return { winner, results: parties[winner].positions }
}

export const countMatches = (results, wanted) => results.filter((result, i) => result === wanted[i]).length

/** How many results match what most people want, averaged over many countries without a visitor. */
export function averageMatches(parties, ratio) {
  const totals = { party: 0, caring: 0 }
  for (let seed = 1; seed <= COUNTRIES_PER_AVERAGE; seed++) {
    const voters = buildCountry({ parties, seed, ratio })
    const wanted = byEveryone(voters)
    totals.party += countMatches(byParty(voters, parties).results, wanted)
    totals.caring += countMatches(byThoseWhoCare(voters), wanted)
  }
  return { party: totals.party / COUNTRIES_PER_AVERAGE, caring: totals.caring / COUNTRIES_PER_AVERAGE }
}
