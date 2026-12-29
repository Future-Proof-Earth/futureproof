import { all, idsOf } from '../scroll/steps'

export const EVENTS = {
  pandemic: { label: 'Pandemic', icon: 'heart' },
  water: { label: 'Water shortage', icon: 'drop' },
  war: { label: 'War starts', icon: 'missile' },
  energy: { label: 'Energy crisis', icon: 'bolt' },
  costOfLiving: { label: 'Cost of living', icon: 'house' },
}

/** Each stretch of a goal's life, on a scale where 0 is Party A's first term and 100 is the end of the chart. */
export const GOALS = [
  { id: 'goal1', row: 0, from: 0, to: 28, party: 'A' },
  { id: 'goal1Cancelled', row: 0, from: 28, to: 46 },
  { id: 'goal2', row: 1, from: 0, to: 47, party: 'A' },
  { id: 'goal2Cancelled', row: 1, from: 47, to: 76 },
  { id: 'goal2Restarted', row: 1, from: 76, to: 100, party: 'A' },
  { id: 'goal3', row: 2, from: 0, to: 23, party: 'A' },
  { id: 'goal4', row: 3, from: 0, to: 33, party: 'A' },
  { id: 'goal4Cancelled', row: 3, from: 33, to: 67 },
  { id: 'goal4Restarted', row: 3, from: 67, to: 91, party: 'A' },
  { id: 'goal5', row: 4, from: 0, to: 62, party: 'A' },
  { id: 'goal6', row: 5, from: 0, to: 33, party: 'A' },
  { id: 'goal6Cancelled', row: 5, from: 33, to: 59 },
  { id: 'goal6Restarted', row: 5, from: 59, to: 83, party: 'A' },
  { id: 'goal7', row: 6, from: 28, to: 59, party: 'B' },
  { id: 'goal7Cancelled', row: 6, from: 59, to: 85 },
  { id: 'goal8', row: 7, from: 28, to: 52, party: 'B' },
  { id: 'goal9', row: 8, from: 28, to: 76, party: 'B' },
  { id: 'goal9Cancelled', row: 8, from: 76, to: 96 },
]
export const TERMS = { partyA: { label: 'Party A', from: 0 }, partyB: { label: 'Party B', from: 28 }, partyAgain: { label: 'Party A', from: 59 } }

const EVENT_IDS = Object.keys(EVENTS)
const VOTES = [1, 2, 3, 4, 5].map(n => `vote${n}`)
const NODES = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `node${n}`)

const JOINS = [[1, 2], [1, 3], [1, 4], [2, 5], [2, 6], [5, 7], [7, 8], [6, 9]]
export const LINKS = JOINS.map(([a, b]) => ({ id: `node${a}-node${b}`, from: `node${a}`, to: `node${b}`, step: 'modular', axis: 'x' }))

export const ELEMENTS = [
  ...idsOf(LINKS), 'timeline', 'ticks', ...EVENT_IDS, 'voteStart', 'voteEnd', ...VOTES,
  'axis', ...Object.keys(TERMS), ...idsOf(GOALS), ...NODES, 'voter',
]

const firstTerm = all(['axis', 'partyA', ...[1, 2, 3, 4, 5, 6].map(n => `goal${n}`)], 'normal')
const secondTerm = {
  ...firstTerm,
  ...all(['partyB', 'goal1Cancelled', 'goal2Cancelled', 'goal4Cancelled', 'goal6Cancelled', 'goal7', 'goal8', 'goal9'], 'normal'),
}
const thirdTerm = {
  ...secondTerm,
  ...all(['partyAgain', 'goal2Restarted', 'goal4Restarted', 'goal6Restarted', 'goal7Cancelled', 'goal9Cancelled'], 'normal'),
}
const graph = all(['axis', ...NODES, ...idsOf(LINKS)], 'normal')

export const continuousSteps = [
  {
    id: 'intro',
    caption: 'Ever feel the need to voice your opinion during major events but find no opportunity to do so?',
    elements: { voter: 'normal' },
  },
  {
    id: 'release',
    caption: 'Remember when software updates came on CDs every few years, bringing all the new features and bug fixes at once? Our government works similarly, with a new "release" every 4 to 5 years.',
    aside: 'A timeline with one vote at the start and one at the end.',
    elements: all(['timeline', 'voteStart', 'voteEnd'], 'normal'),
  },
  {
    id: 'events',
    caption: 'How can the government effectively address local and global issues in line with public opinion when we only vote for new leadership every 4 to 5 years?',
    aside: 'Between the two votes come a pandemic, a water shortage, a war, an energy crisis and a rise in the cost of living.',
    elements: all(['timeline', 'voteStart', 'voteEnd', ...EVENT_IDS], 'normal'),
  },
  {
    id: 'updates',
    caption: 'Now, companies like Amazon release software updates over a hundred thousand times a day, allowing for quick fixes and continuous improvement. What if our governance worked the same way?',
    aside: 'The timeline fills with small, frequent updates.',
    elements: { ...all(['timeline', 'ticks'], 'normal'), ...all(EVENT_IDS, 'dimmed') },
  },
  {
    id: 'votes',
    caption: 'We could constantly test and iterate on decisions, making our system more adaptive and responsive to the needs of the population.',
    aside: 'Every event on the timeline now has its own vote.',
    elements: all(['timeline', ...EVENT_IDS, ...VOTES], 'normal'),
  },
  {
    id: 'partyA',
    caption: 'In the UK, government changes can lead to significant policy shifts. Party A comes to power with six goals.',
    elements: firstTerm,
  },
  {
    id: 'partyB',
    caption: 'Party B takes over. Some goals are cancelled, and new ones begin.',
    aside: 'Goals 1, 2, 4 and 6 are cancelled. Goals 7, 8 and 9 begin.',
    elements: secondTerm,
  },
  {
    id: 'partyAgain',
    caption: 'Party A returns. Old goals restart, and newer ones are cancelled in turn.',
    aside: 'Goals 2, 4 and 6 restart. Goals 7 and 9 are cancelled.',
    elements: thirdTerm,
  },
  {
    id: 'slow',
    caption: 'A monolithic system of policy implementation means goals are frequently disrupted.',
    aside: 'Six of the nine goals are cancelled at some point.',
    elements: {
      ...all(Object.keys(thirdTerm), 'dimmed'),
      ...all(Object.keys(thirdTerm).filter(id => id.endsWith('Cancelled')), 'highlighted'),
    },
  },
  {
    id: 'modular',
    caption: 'A more modular system of policy implementation means goals are not heavily disrupted.',
    aside: 'Small policies branch from one another along the timeline.',
    elements: graph,
  },
  {
    id: 'agile',
    caption: 'By being agile and continuously responsive, governance can adapt to immediate challenges without losing sight of overarching objectives.',
    aside: 'One policy is dropped. The others carry on.',
    elements: { ...graph, ...all(['node4', 'node1-node4'], 'dimmed'), ...all(['node8', 'node9'], 'highlighted') },
  },
]
