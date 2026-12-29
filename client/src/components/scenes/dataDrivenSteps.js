/**
 * What each step of the data-driven scene shows. Anything a step does not list is hidden.
 *
 * @typedef {'hidden'|'dimmed'|'normal'|'highlighted'|'gold'} ElementState
 */

const DATA_POINTS = ['dataResearch', 'dataBusiness', 'dataJournalist', 'dataCharity']

const NETWORK_LINKS = [
  { id: 'tv-politician', from: 'tv', to: 'politician', label: '£' },
  { id: 'tv-leader', from: 'tv', to: 'leader', label: 'Vested interest' },
  { id: 'tv-journalist', from: 'tv', to: 'journalist', label: '£' },
  { id: 'politician-research', from: 'politician', to: 'research' },
  { id: 'politician-business', from: 'politician', to: 'business', label: 'Vested interest' },
  { id: 'leader-charity', from: 'leader', to: 'charity', label: 'Vested interest' },
  { id: 'leader-journalist', from: 'leader', to: 'journalist', label: 'Vested interest' },
  { id: 'research-data', from: 'research', to: 'dataResearch' },
  { id: 'business-data', from: 'business', to: 'dataBusiness' },
  { id: 'charity-data', from: 'charity', to: 'dataCharity' },
  { id: 'journalist-data', from: 'journalist', to: 'dataJournalist' },
]

const DIRECT_LINKS = DATA_POINTS.flatMap(data =>
  ['voter', 'tv'].map(viewer => ({ id: `${viewer}-${data}`, from: viewer, to: data, direct: true })),
)

export const LINKS = [...NETWORK_LINKS, ...DIRECT_LINKS]

export const ELEMENTS = [
  'frame', ...LINKS.map(link => link.id), ...DATA_POINTS,
  'voter', 'tv', 'tvB', 'politician', 'politicianB', 'leader', 'journalist', 'research', 'business', 'charity', 'crowd',
  'loop',
  'voterSees', 'claimA', 'claimB', 'claimC', 'claimD', 'tvClaim', 'tvSaving', 'tvLikely',
  'sayResearch', 'sayBusiness', 'sayPolitician', 'sayProposal', 'sayWorkings',
]

const all = (ids, state) => Object.fromEntries(ids.map(id => [id, state]))

const NETWORK = [
  'frame', 'politician', 'leader', 'journalist', 'research', 'business', 'charity',
  ...DATA_POINTS, ...NETWORK_LINKS.map(link => link.id),
]
const VIEW = ['voter', 'voterSees', 'tv']
const dimmedNetwork = all([...VIEW, 'tvClaim', ...NETWORK], 'dimmed')

export const dataDrivenSteps = [
  {
    id: 'intro',
    caption: 'Imagine if policy and law ideas were tested and backed by real evidence instead of rhetoric.',
    elements: { voter: 'normal' },
  },
  {
    id: 'claims',
    caption: "When we vote, we're often swayed, influenced or even manipulated by politicians and media, colleagues, friends and family. This creates a mix of contradictions and opposing viewpoints, making it hard to discern the truth.",
    elements: all(['voter', 'politician', 'politicianB', 'tv', 'tvB', 'claimA', 'claimB', 'claimC', 'claimD'], 'normal'),
  },
  {
    id: 'visible',
    caption: 'This is the part you see.',
    elements: all([...VIEW, 'tvClaim'], 'normal'),
  },
  {
    id: 'network',
    caption: "And this is what you don't see.",
    aside: 'Behind the television are a politician, a leader and a journalist, tied by money and vested interests to a research group, a business and a charity. The data sits behind them.',
    elements: all([...VIEW, 'tvClaim', ...NETWORK], 'normal'),
  },
  {
    id: 'research',
    caption: 'What can happen to the data going through this network? It starts with a research group.',
    aside: 'The research group says: we\'re spending up to 30% of the budget on this thing, however the average is 5%.',
    elements: { ...dimmedNetwork, research: 'highlighted', dataResearch: 'highlighted', 'research-data': 'normal', sayResearch: 'highlighted' },
  },
  {
    id: 'business',
    caption: 'A business sees an opportunity.',
    aside: 'The business says: we could provide this thing for 25% of your budget.',
    elements: { ...dimmedNetwork, business: 'highlighted', sayResearch: 'dimmed', sayBusiness: 'highlighted' },
  },
  {
    id: 'politician',
    caption: 'A politician compares the two numbers.',
    hideLinkLabels: true, // They would sit on top of the bubbles being compared.
    aside: 'The politician says: 25% is less than 30%.',
    elements: {
      ...dimmedNetwork, politician: 'highlighted', 'politician-research': 'normal', 'politician-business': 'normal',
      sayResearch: 'dimmed', sayBusiness: 'dimmed', sayPolitician: 'highlighted',
    },
  },
  {
    id: 'broadcast',
    caption: 'And this is what reaches you.',
    aside: 'The television says: by outsourcing this thing, we will save 5%. You say: I see.',
    elements: {
      ...dimmedNetwork, tvClaim: 'hidden', tv: 'highlighted', tvSaving: 'highlighted', 'tv-politician': 'normal',
      voter: 'normal', voterSees: 'normal', sayResearch: 'dimmed', sayBusiness: 'dimmed', sayPolitician: 'dimmed',
    },
  },
  {
    id: 'data',
    caption: 'The data was there all along.',
    elements: { ...dimmedNetwork, ...all([...VIEW, 'tvClaim'], 'normal'), ...all(DATA_POINTS, 'gold') },
  },
  {
    id: 'direct',
    caption: 'How can we see and trust the data which underpinned policy ideas, and use it to vote?',
    elements: { ...all([...VIEW, 'tvLikely', ...DIRECT_LINKS.map(link => link.id)], 'normal'), ...all(DATA_POINTS, 'gold') },
  },
  {
    id: 'method',
    caption: 'We use the scientific method for critical areas like environmental monitoring, medicine development, and building design. Why not apply the same approach to governance?',
    aside: 'A politician says: if we did this, this will happen. The public replies: interesting idea, show us your workings!',
    elements: all(['politician', 'sayProposal', 'crowd', 'sayWorkings'], 'normal'),
  },
  {
    id: 'loop',
    caption: 'What if policymakers used the scientific method to test and transparently communicate their ideas before putting them to the vote?',
    aside: 'A policy starts as a hypothesis, then is tested and measured. If it fails it is adjusted and tested again. If it works it is presented for voting. If voted in, its results are measured. If not, what was discovered feeds the next adjustment.',
    elements: all(['politician', 'sayProposal', 'crowd', 'sayWorkings', 'loop'], 'normal'),
  },
]

/** @returns {ElementState} */
export const stateOf = (step, id) => step.elements[id] ?? 'hidden'
