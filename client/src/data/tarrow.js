// Tarrow is invented. Keep real parties, and policies this site campaigns for, out of it.
export const COUNTRY = 'Tarrow'

const PARTY_NAMES = ['Harbour Party', 'Orchard Party', 'Lantern Party']

const YES = true
const NO = false

// Each policy, then each party's position on it, in the order above.
const PLATFORMS = [
  ['Make buses free', [YES, NO, YES]],
  ['Ban cars from town centres', [YES, YES, NO]],
  ['Build a new reservoir', [NO, YES, YES]],
  ['Let big shops open all day on Sundays', [YES, NO, YES]],
  ['Move schools to a four-day week', [NO, YES, YES]],
  ['Raise the tax on tobacco', [YES, YES, NO]],
  ['Turn a tenth of farmland into woodland', [YES, YES, NO]],
  ['Replace coins and notes with digital money', [NO, NO, NO]],
  ['Give every town its own public holiday', [YES, NO, YES]],
]

export const POLICIES = PLATFORMS.map(([policy]) => policy)

export const PARTIES = PARTY_NAMES.map((name, party) => ({
  name,
  positions: PLATFORMS.map(([, positions]) => positions[party]),
}))

// From averageMatches. After changing anything above, the failing test prints the new figures.
export const AVERAGES = [
  { ratio: 1, party: 6.175, caring: 8.92 },
  { ratio: 1.25, party: 6.235, caring: 7.51 },
  { ratio: 1.5, party: 6.265, caring: 5.31 },
  { ratio: 2, party: 6.33, caring: 4.835 },
]
