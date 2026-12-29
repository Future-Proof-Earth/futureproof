import { all, idsOf } from '../scroll/steps'

export const PARTIES = { conservative: 'Conservative', libDem: 'Lib Dem', labour: 'Labour', green: 'Green' }
export const FIT = { fitConservative: 38, fitLibDem: 58, fitLabour: 75, fitGreen: 64 }
export const EXPERTS = {
  energyA: 'Energy', energyB: 'Energy', financeA: 'Finance', financeB: 'Finance',
  healthA: 'Health', healthB: 'Health', environmentA: 'Environment', environmentB: 'Environment',
}
export const CARDS = {
  cardEnergy: { title: 'Energy', icon: 'bolt' },
  cardEnvironment: { title: 'Environment', icon: 'drop' },
  cardHealth: { title: 'Health', icon: 'heart' },
  cardFinance: { title: 'Finance', icon: 'pound' },
}

const PARTY_IDS = Object.keys(PARTIES)
const CARD_IDS = Object.keys(CARDS)
const MARKS = ['markConservative', 'markLibDem', 'markLabourA', 'markLabourB', 'markGreen']
const CHOSEN = ['energyB', 'healthB', 'environmentA', 'financeB']
const POLICIES = [1, 2, 3, 4, 5, 6].map(n => `policy${n}`)
const WINNERS = ['policy3', 'policy4', 'policy6']

// Which figure in the crowd votes for which policy.
const VOTES = [[0, 1], [1, 3], [2, 2], [4, 4], [5, 4], [6, 4], [8, 6], [9, 6], [10, 3]]

const AGREE_LINKS = MARKS.map(mark => ({ id: `voter-${mark}`, from: 'voter', to: mark, step: 'agree', axis: 'x' }))
const CHOICE_LINKS = CHOSEN.map(expert => ({ id: `voter-${expert}`, from: 'voter', to: expert, step: 'choose', axis: 'y' }))
const VOTE_LINKS = VOTES.map(([person, policy]) => ({ id: `vote-${person}`, from: 'crowd', to: `policy${policy}`, person, step: 'everyone', axis: 'y' }))
const WINNER_LINKS = WINNERS.map(policy => ({ id: `${policy}-card`, from: policy, to: 'cardEnergy', step: 'winners', axis: 'y' }))
const cardLinks = manifesto => CARD_IDS.map(card => ({ id: `${manifesto}-${card}`, from: manifesto, to: card, step: 'mine', axis: 'x' }))
const MINE_LINKS = cardLinks('myManifesto')
const SOCIETY_LINKS = cardLinks('societyManifesto')

export const LINKS = [...AGREE_LINKS, ...CHOICE_LINKS, ...VOTE_LINKS, ...WINNER_LINKS, ...MINE_LINKS, ...SOCIETY_LINKS]

export const ELEMENTS = [
  ...idsOf(LINKS), ...PARTY_IDS, ...Object.keys(FIT), 'legend', ...MARKS,
  ...Object.keys(EXPERTS), 'crowd', ...POLICIES, 'myManifesto', 'societyManifesto', ...CARD_IDS,
  'voter', 'questions', 'sayClosest',
]

const parties = state => all(PARTY_IDS, state)
const fits = state => all([...Object.keys(FIT), 'legend'], state)

export const policiesSteps = [
  {
    id: 'intro',
    caption: "Ever feel like political parties don't really get you? They offer a one-size-fits-all manifesto, but what if you could pick and choose policies to reflect your unique beliefs?",
    elements: { voter: 'normal' },
  },
  {
    id: 'parties',
    caption: 'In the UK, you have a choice of roughly 18 national parties. Of these, 13 have House of Commons representation, and only a few will likely form the majority government.',
    elements: { voter: 'normal', ...parties('normal') },
  },
  {
    id: 'fit',
    caption: 'When you vote for a party, you inherit all their policies, whether you agree with them or not.',
    aside: 'In this example, the voter agrees with 38% of the Conservative manifesto, 58% of the Lib Dem, 75% of the Labour and 64% of the Green.',
    elements: { voter: 'normal', ...parties('normal'), ...fits('normal') },
  },
  {
    id: 'closest',
    caption: 'Either we have to vote based on the best fit manifesto…',
    aside: 'The voter says: I must vote Labour, which is the closest fit to me.',
    elements: { voter: 'normal', ...parties('dimmed'), ...fits('dimmed'), legend: 'normal', labour: 'normal', fitLabour: 'normal', sayClosest: 'highlighted' },
  },
  {
    id: 'agree',
    caption: 'Or we vote based on a policy we care most about… I agree with all these policies.',
    aside: 'The voter is linked to one Conservative policy, one Lib Dem, two Labour and one Green.',
    elements: { voter: 'normal', ...parties('normal'), ...all([...MARKS, ...idsOf(AGREE_LINKS)], 'normal') },
  },
  {
    id: 'care',
    caption: 'But I care about this one more than anything else.',
    aside: 'The Conservative policy stands out from the rest.',
    elements: {
      voter: 'normal', ...parties('normal'), ...all([...MARKS, ...idsOf(AGREE_LINKS)], 'dimmed'),
      markConservative: 'highlighted', 'voter-markConservative': 'highlighted',
    },
  },
  {
    id: 'forced',
    caption: 'So I must vote for Conservative.',
    elements: { voter: 'normal', ...parties('dimmed'), conservative: 'normal' },
  },
  {
    id: 'slim',
    caption: "Whether you choose a party that's a close match or focus on one key policy, the odds of agreeing with everything else in their manifesto are slim.",
    elements: { voter: 'normal', ...parties('normal'), questions: 'normal' },
  },
  {
    id: 'imagine',
    caption: 'Imagine a new way to vote: creating a personal manifesto by selecting policies (or experts) that matter most to you.',
    aside: 'Experts in energy, finance, health and the environment each put forward a policy proposal.',
    elements: { voter: 'normal', ...all(Object.keys(EXPERTS), 'normal') },
  },
  {
    id: 'choose',
    caption: 'I like these proposed policies.',
    aside: 'The voter picks one proposal each for energy, health, the environment and finance.',
    elements: { voter: 'normal', ...all(Object.keys(EXPERTS), 'dimmed'), ...all(CHOSEN, 'highlighted'), ...all(idsOf(CHOICE_LINKS), 'normal') },
  },
  {
    id: 'mine',
    caption: 'This approach allows your vote to truly reflect your interests and values, offering a more accurate and satisfying representation of your individuality.',
    aside: 'My ideal manifesto, made up of energy, environment, health and finance.',
    elements: all(['myManifesto', ...CARD_IDS, ...idsOf(MINE_LINKS)], 'normal'),
  },
  {
    id: 'everyone',
    caption: 'Now imagine everyone doing the same. Here, for energy.',
    aside: 'A crowd votes on six energy policies. Policies 3, 4 and 6 get the most votes.',
    elements: all(['crowd', ...POLICIES, ...idsOf(VOTE_LINKS)], 'normal'),
  },
  {
    id: 'winners',
    caption: 'The policies with the most support come together.',
    aside: 'Policies 3, 4 and 6 form the energy section.',
    elements: all([...WINNERS, 'cardEnergy', ...idsOf(WINNER_LINKS)], 'normal'),
  },
  {
    id: 'society',
    caption: "And together, those choices become society's manifesto.",
    aside: "Society's ideal manifesto, made up of energy, environment, health and finance.",
    elements: all(['societyManifesto', ...CARD_IDS, ...idsOf(SOCIETY_LINKS)], 'normal'),
  },
]
