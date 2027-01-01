import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { PARTIES } from '../data/tarrow'
import { crowdFor, tippingPolicy } from '../utils/crowd'
import { buildPeople } from '../utils/electorate'
import KeennessSlider from './KeennessSlider'
import VoterCrowd from './VoterCrowd'

const country = buildPeople({ parties: PARTIES, seed: 1 })
const policy = tippingPolicy(country)
const numbers = block => document.querySelector(`[data-block="${block}"]`)?.textContent.match(/\d+/g).map(Number)
const show = props => render(<VoterCrowd country={country} policy={policy} {...props} />)

test('shows both counts beside the picture, and says in words when the result goes against most people', () => {
  const { rerender } = show({ ratio: 1 })
  const agreeing = screen.getByRole('status').textContent
  expect(agreeing).not.toMatch(/but most people/i)

  rerender(<VoterCrowd country={country} policy={policy} ratio={2} />)
  const { everyone, voting } = crowdFor(country, policy, 2)
  expect(numbers('everyone')).toEqual([everyone.yes, everyone.no])
  expect(numbers('voters')).toEqual([voting.yes, voting.no])
  expect(screen.getByRole('status')).toHaveTextContent(/but most people/i)
  expect(screen.getByRole('img')).toHaveAccessibleName()
})

test('tells the visitor which dot is theirs, only when they voted on this policy', () => {
  const { rerender } = show({ ratio: 1, visitorVote: true })
  const everyone = () => document.querySelector('[data-block="everyone"]')
  expect(everyone()).toHaveTextContent(/\byou\b/i)
  rerender(<VoterCrowd country={country} policy={policy} ratio={1} visitorVote={null} />)
  expect(everyone()).not.toHaveTextContent(/\byou\b/i)
})

test('can show everyone before anybody votes, with no result yet', () => {
  show({ ratio: 1, showVoters: false })
  expect(numbers('everyone')).toHaveLength(2)
  expect(numbers('voters')).toBeUndefined()
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
})

test('the slider says which side is keener and by how much', () => {
  const { rerender } = render(<KeennessSlider ratio={1.3} keenerSide={false} onChange={() => {}} />)
  const said = () => screen.getByRole('slider').getAttribute('aria-valuetext')
  expect(said()).toMatch(/\bno\b.*\b1\.3\b/i)
  rerender(<KeennessSlider ratio={1.3} keenerSide onChange={() => {}} />)
  expect(said()).toMatch(/\byes\b.*\b1\.3\b/i)
  rerender(<KeennessSlider ratio={1} keenerSide onChange={() => {}} />)
  expect(said()).not.toMatch(/\d/)
})

test('can hold back the result while people are still turning up', () => {
  show({ ratio: 2, showVerdict: false })
  expect(numbers('voters')).toHaveLength(2)
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
})
