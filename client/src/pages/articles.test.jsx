import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import { policiesSteps, PARTIES } from '../components/scenes/policiesSteps'
import * as tarrow from '../data/tarrow'
import Composition from './Composition'
import ContinuousDelivery from './ContinuousDelivery'
import DataDriven from './DataDriven'
import FutureProofingGovernance from './FutureProofingGovernance'

const show = Page => render(<MemoryRouter><Page /></MemoryRouter>).container
const linksOn = container => [...container.querySelectorAll('a')].map(link => link.getAttribute('href'))
const scenesOn = container => [...container.querySelectorAll('[data-scene]')].map(scene => scene.dataset.scene)

test('the introduction leads to all three articles and holds no presentation itself', () => {
  const page = show(FutureProofingGovernance)
  expect(linksOn(page)).toEqual(expect.arrayContaining([
    '/composition-over-inheritance', '/continuous-integration-and-delivery', '/data-driven-decisions',
  ]))
  expect(scenesOn(page)).toEqual([])
})

test.each([
  ['composition', Composition, ['policies', 'crowd'], ['/narrative-shift', '/decision-explorer', '/vote-by-policy', '/continuous-integration-and-delivery']],
  ['continuous integration and delivery', ContinuousDelivery, ['continuous'], ['/data-driven-decisions']],
  ['data driven decisions', DataDriven, ['data-driven'], ['/future-proofing-governance']],
])('the %s article has its own presentation and leads on', (_, Page, scenes, links) => {
  const page = show(Page)
  expect(scenesOn(page)).toEqual(scenes)
  expect(linksOn(page)).toEqual(expect.arrayContaining(links))
})

test('no real party is named in the presentation or the invented country', () => {
  const words = JSON.stringify([PARTIES, policiesSteps, tarrow])
  expect(words).toContain('Harbour')
  expect(words).not.toMatch(/conservative|labour|lib ?dem|\bgreen\b|reform uk|tory|tories/i)
})
