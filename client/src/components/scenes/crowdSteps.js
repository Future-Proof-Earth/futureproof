import { PARTIES } from '../../data/tarrow'
import { buildPeople } from '../../utils/electorate'

// In this country free buses lose at about 1.35 times, and stay lost. A test checks the captions against it.
export const COUNTRY = buildPeople({ parties: PARTIES, seed: 2 })
export const POLICY = 0

/** `shows` adds up: each step keeps what the one before it showed. */
const SHOWS = { crowd: 0, voters: 1, verdict: 2, slider: 3 }
export const isShown = (step, part) => SHOWS[step.shows] >= SHOWS[part]

export const crowdSteps = [
  { id: 'everyone', ratio: 1, shows: 'crowd', caption: 'Here are a thousand people. Most of them want free buses.' },
  { id: 'care', ratio: 1, shows: 'voters', caption: "Most of them won't vote on it. They have other things to care about." },
  { id: 'fair', ratio: 1, shows: 'verdict', caption: 'When both sides are equally keen, the few decide what the many would have.' },
  { id: 'keener', ratio: 1.2, shows: 'slider', caption: 'But suppose the people against it are a little keener to vote.' },
  { id: 'tips', ratio: 1.5, shows: 'slider', caption: 'At some point the result flips, and most people lose.' },
  { id: 'yours', ratio: 1.5, shows: 'slider', caption: 'Move the slider yourself, and find the point where it tips.' },
]
