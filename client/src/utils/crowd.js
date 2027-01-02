import { votesOn } from './electorate'

const GAP = 22
// Narrow screens stack more people in each column, so the dots stay big enough to see.
const ROWS = { narrow: { home: 26, booth: 13 }, wide: { home: 22, booth: 12 } }
const NARROW = 500
const MIDDLE = 3
const MAX_SPACING = 11

const count = dots => {
  const yes = dots.filter(dot => dot.yes).length
  return { yes, no: dots.length - yes }
}

/** Who stands where on one policy. A visitor who voted on it is one more person, who always votes. */
export function crowdFor({ people, keenerSide }, policy, ratio, visitorVote = null) {
  const dots = people.map(({ wants, rolls }) => {
    const yes = wants[policy]
    return { yes, roll: rolls[policy], votes: votesOn(rolls[policy], yes === keenerSide[policy], ratio) }
  })
  if (visitorVote !== null) dots.push({ yes: visitorVote, roll: -1, votes: true, isVisitor: true })
  const [everyone, voting] = [count(dots), count(dots.filter(dot => dot.votes))]
  return { dots, everyone, voting, wanted: everyone.yes > everyone.no, decided: voting.yes > voting.no }
}

/** The first policy that follows most people when both sides are equally keen, and goes against them at twice. */
export function tippingPolicy(country) {
  const agrees = (policy, ratio) => {
    const { wanted, decided } = crowdFor(country, policy, ratio)
    return wanted === decided
  }
  return Math.max(0, country.keenerSide.findIndex((_, policy) => agrees(policy, 1) && !agrees(policy, 2)))
}

/**
 * Each dot's place among everyone (`home`) and among the voters (`booth`).
 * Booths fill outwards from the middle in order of roll, so people join and leave at the edge.
 */
export function layoutCrowd(dots, width, maxHeight = Infinity) {
  const rows = width < NARROW ? ROWS.narrow : ROWS.wide
  const { yes, no } = count(dots)
  const middle = width / 2
  const spacing = Math.min(
    MAX_SPACING,
    (middle - MIDDLE) / Math.ceil(Math.max(yes, no) / rows.home),
    (maxHeight - GAP) / (rows.home + rows.booth),
  )
  const boothTop = spacing * rows.home + GAP

  const placer = (perColumn, top) => {
    const placed = { true: 0, false: 0 }
    return side => {
      const n = placed[side]++
      const out = MIDDLE + spacing * (Math.floor(n / perColumn) + 0.5)
      return [middle + (side ? -out : out), top + spacing * ((n % perColumn) + 0.5)]
    }
  }

  const home = placer(rows.home, 0)
  const places = dots.map(dot => ({ home: home(dot.yes) }))
  const booth = placer(rows.booth, boothTop)
  const byRoll = dots.map((_, i) => i).sort((a, b) => dots[a].roll - dots[b].roll)
  for (const i of byRoll) places[i].booth = booth(dots[i].yes)

  return { places, radius: spacing * 0.38, height: boothTop + spacing * rows.booth }
}
