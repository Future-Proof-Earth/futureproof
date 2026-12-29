import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, test } from 'vitest'
import { wealthTaxQuestions as top } from '../data/wealthTaxQuestions'
import DecisionExplorer from './DecisionExplorer'

beforeEach(() => { render(<MemoryRouter><DecisionExplorer /></MemoryRouter>) })

const total = (function count(node) { return (node.leadsTo ?? []).reduce((sum, child) => sum + 1 + count(child), 0) })(top)
const holes = () => within(screen.getByRole('list', { name: /leads to/i })).getAllByRole('button')
const open = question => fireEvent.click(holes().find(button => button.dataset.question === question.text))
const goBackTo = question => fireEvent.click(within(screen.getByRole('navigation', { name: /path/i })).getByRole('button', { name: question.text }))
const counts = () => screen.getByRole('status').textContent.match(/\d+/g).map(Number)
const vote = answer => fireEvent.click(screen.getByRole('button', { name: answer }))
const dots = state => document.querySelectorAll(`.map-dot[data-state="${state}"]`)

const deepest = (function walk(node) {
  const paths = (node.leadsTo ?? []).map(walk)
  return [node, ...paths.sort((a, b) => b.length - a.length)[0] ?? []]
})(top)

test('opening a question shows exactly the ones it leads to, all the way down', () => {
  for (const [i, question] of deepest.entries()) {
    if (i > 0) open(question)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(question.text)
    if (question.leadsTo) expect(holes().map(button => button.dataset.question)).toEqual(question.leadsTo.map(child => child.text))
    else expect(screen.queryByRole('list', { name: /leads to/i })).toBeNull()
  }
  expect(document.activeElement).toHaveTextContent(deepest.at(-1).text)
})

test('the counts never count a question twice or fall when going back', () => {
  const [first] = top.leadsTo
  expect(counts()).toEqual([0, top.leadsTo.length])
  open(first)
  const after = [1, top.leadsTo.length - 1 + first.leadsTo.length]
  expect(counts()).toEqual(after)
  goBackTo(top)
  expect(counts()).toEqual(after)
  open(first)
  expect(counts()).toEqual(after)
})

test('voting straight away shows the whole map unlit', () => {
  vote('Yes')
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/yes/i)
  expect(counts()).toEqual([0, total])
  expect(dots('opened')).toHaveLength(0)
  expect(dots('unopened')).toHaveLength(total)
})

test('the map lights exactly the opened questions, names them, and going back keeps the path', () => {
  const path = deepest.slice(1, 4)
  path.forEach(open)
  const before = counts()
  vote('No')
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/no/i)
  expect(counts()).toEqual([path.length, total])
  expect([...dots('opened')].map(dot => dot.dataset.question)).toEqual(path.map(question => question.text))
  expect(within(screen.getByRole('list', { name: /opened/i })).getAllByRole('listitem').map(item => item.textContent)).toEqual(path.map(question => question.text))
  expect(screen.getByRole('link')).toHaveAttribute('href', '/future-proofing-governance')

  fireEvent.click(screen.getByRole('button', { name: /back to the questions/i }))
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(path.at(-1).text)
  expect(counts()).toEqual(before)
})
