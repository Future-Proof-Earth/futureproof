export const VOTERS = 1000
export const LOYALTY = 0.7
export const CARE = 1 / 3
/** How many times as likely one side is to vote: 1, 1.1, and so on to 2. */
export const SETTINGS = Array.from({ length: 11 }, (_, i) => 1 + i / 10)
export const COUNTRIES_PER_AVERAGE = 200

/**
 * @typedef {Object} Person     fixed, so a change in keenness only changes who votes
 * @property {boolean[]} wants  one opinion per policy
 * @property {number[]} rolls   0 to 1 per policy. A low roll is someone who votes even when their side is not keen
 * @property {number} tieBreak  0 to 1, settles equal parties
 *
 * @typedef {Object} Country
 * @property {Person[]} people
 * @property {boolean[]} keenerSide  per policy, whether yes is the keener side
 *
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

function chooseParty(wants, cares, tieBreak, parties) {
  if (!cares.includes(true)) return null
  const scores = parties.map(({ positions }) => wants.filter((want, i) => cares[i] && want === positions[i]).length)
  const best = Math.max(...scores)
  const closest = parties.map((_, i) => i).filter(i => scores[i] === best)
  return closest[Math.floor(tieBreak * closest.length)]
}

/**
 * Everything about a country that does not depend on how keen each side is.
 * @returns {Country}
 */
export function buildPeople({ parties, seed, people = VOTERS }) {
  const random = seededRandom(seed)
  const keenerSide = parties[0].positions.map(() => random() < 0.5)
  return {
    keenerSide,
    people: Array.from({ length: people }, () => {
      const { positions } = parties[Math.floor(random() * parties.length)]
      return {
        wants: positions.map(position => (random() < LOYALTY ? position : !position)),
        rolls: positions.map(() => random()),
        tieBreak: random(),
      }
    }),
  }
}

/** Whether someone votes on a policy, when its keener side is `ratio` times as likely to vote as the other. */
export function votesOn(roll, isKeener, ratio) {
  const tilt = (ratio - 1) / (ratio + 1)
  return roll < CARE * (isKeener ? 1 + tilt : 1 - tilt)
}

/** @returns {Voter[]} */
export const votersAt = ({ people, keenerSide }, parties, ratio) => people.map(({ wants, rolls, tieBreak }) => {
  const cares = wants.map((want, i) => votesOn(rolls[i], want === keenerSide[i], ratio))
  return { wants, cares, party: chooseParty(wants, cares, tieBreak, parties) }
})

export const buildCountry = ({ parties, seed, ratio, voters }) =>
  votersAt(buildPeople({ parties, seed, people: voters }), parties, ratio)

/** Adds the visitor as one more voter. A null vote is a policy they left blank. */
export const addVisitor = (voters, { votes, party }) =>
  [...voters, { wants: votes, cares: votes.map(vote => vote !== null), party }]

function decide(voters, counts) {
  return voters[0].wants.map((_, i) => {
    const votes = voters.filter(voter => voter.wants[i] !== null && counts(voter, i))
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

/** How many results match what most people want at each ratio, averaged over many countries without a visitor. */
export function averageMatches(parties, ratios) {
  const totals = ratios.map(() => ({ party: 0, caring: 0 }))
  for (let seed = 1; seed <= COUNTRIES_PER_AVERAGE; seed++) {
    const country = buildPeople({ parties, seed })
    const wanted = byEveryone(country.people)
    ratios.forEach((ratio, i) => {
      const voters = votersAt(country, parties, ratio)
      totals[i].party += countMatches(byParty(voters, parties).results, wanted)
      totals[i].caring += countMatches(byThoseWhoCare(voters), wanted)
    })
  }
  return totals.map(({ party, caring }, i) => ({ ratio: ratios[i], party: party / COUNTRIES_PER_AVERAGE, caring: caring / COUNTRIES_PER_AVERAGE }))
}
