import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import { PAGES } from '../pages'
import Home from './Home'
import Tools from './Tools'

const REFORMS = ['/composition-over-inheritance', '/continuous-integration-and-delivery', '/data-driven-decisions']
const DEMOS = ['/narrative-shift', '/decision-explorer', '/vote-by-policy']
const show = Page => render(<MemoryRouter><Page /></MemoryRouter>).container
const linksIn = element => [...element.querySelectorAll('a')].map(link => link.getAttribute('href'))

test('each problem leads to the reform that answers it, in the same order', () => {
  show(Home)
  expect(linksIn(screen.getByRole('list', { name: /problem/i }))).toEqual(REFORMS)
})

test('the page runs from the problem to the idea, the crowd, what it asks, what is unsolved, and joining in', () => {
  show(Home)
  const order = [/problem/i, /idea/i, /try/i, /asks/i, /haven.t solved/i, /join/i]
  const headings = screen.getAllByRole('heading', { level: 2 }).map(heading => heading.textContent)
  expect(headings).toHaveLength(order.length)
  headings.forEach((heading, i) => expect(heading).toMatch(order[i]))
})

test('a visitor can tip the result without leaving the page', () => {
  show(Home)
  const verdict = () => screen.getByRole('status').getAttribute('data-against')
  expect(verdict()).toBe('false')
  fireEvent.change(screen.getByRole('slider'), { target: { value: '2' } })
  expect(verdict()).toBe('true')
})

test('the waitlist form still asks only for an email, and says how it is handled', () => {
  const page = show(Home)
  const form = page.querySelector('form')
  expect(form).toHaveAttribute('method', 'POST')
  expect(form.action).toMatch(/^https:\/\/formspree\.io\//)
  expect([...form.elements].filter(({ name }) => name).map(({ name, type, required }) => [name, type, required])).toEqual([['email', 'email', true]])
  expect(linksIn(page)).toContain('/privacy')
})

test('the tools page leads to every demo, and every link on both pages is a page that exists', () => {
  const tools = show(Tools)
  expect(linksIn(tools).filter(link => DEMOS.includes(link))).toEqual(DEMOS)
  const addresses = PAGES.map(({ path }) => path)
  const links = [...linksIn(tools), ...linksIn(show(Home))]
  expect(links.filter(link => !addresses.includes(link))).toEqual([])
  expect(within(tools).getAllByRole('heading', { level: 3 })).toHaveLength(DEMOS.length)
})
