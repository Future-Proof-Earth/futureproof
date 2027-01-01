import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import { PAGES } from '../pages'
import ReformLoop from './ReformLoop'

test('the loop runs from evidence, through a vote and a small change, back to evidence', () => {
  render(<MemoryRouter><ReformLoop /></MemoryRouter>)
  const links = within(screen.getByRole('list')).getAllByRole('link').map(link => link.getAttribute('href'))
  expect(links).toEqual([
    '/data-driven-decisions', '/composition-over-inheritance', '/continuous-integration-and-delivery', '/data-driven-decisions',
  ])
  const addresses = PAGES.map(({ path }) => path)
  expect(links.filter(link => !addresses.includes(link))).toEqual([])
})
