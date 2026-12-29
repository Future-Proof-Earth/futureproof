import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, expect, test } from 'vitest'
import * as articles from '../data/articles'
import { FACTS } from '../data/narrativeFacts'
import NarrativeShift from './NarrativeShift'

beforeEach(() => { render(<NarrativeShift />) })

const slider = () => screen.getByRole('slider')
const moveTo = value => fireEvent.change(slider(), { target: { value: String(value) } })
const options = () => screen.getAllByRole('option')
const openAxis = index => fireEvent.change(screen.getByRole('combobox'), { target: { value: options()[index].value } })
const poles = () => [...document.querySelector('.slider-labels').children].map(label => label.textContent)
const readout = () => document.querySelector('.position-label').textContent
const factButtons = () => within(screen.getByRole('list', { name: /facts/i })).getAllByRole('button')
const buttonFor = id => factButtons()[FACTS.findIndex(fact => fact.id === id)]
const highlighted = () => [...document.querySelectorAll('mark')].map(mark => mark.textContent)

const passagesAt = (set, position) => set.versions[position].paragraphs.flat()
const stateOf = (passages, id) => {
  if (passages.some(passage => passage.facts?.includes(id))) return 'told'
  return passages.some(passage => passage.vague?.includes(id)) ? 'vague' : 'left out'
}

test('the slider keeps its eleven positions and starts in the middle', () => {
  expect(slider()).toHaveAttribute('min', '-5')
  expect(slider()).toHaveAttribute('max', '5')
  expect(slider()).toHaveAttribute('step', '1')
  expect(slider()).toHaveValue('0')
})

test('on every axis the readout names the pole the slider is nearest', () => {
  expect(options()).toHaveLength(Object.keys(articles).length)
  options().forEach((_, axis) => {
    openAxis(axis)
    const [left, , right] = poles()
    moveTo(-5)
    expect(readout()).toContain(left)
    moveTo(5)
    expect(readout()).toContain(right)
  })
})

test('the count and every fact match the version on screen, on every axis', () => {
  Object.values(articles).forEach((set, axis) => {
    openAxis(axis)
    for (let position = -5; position <= 5; position++) {
      moveTo(position)
      const states = FACTS.map(({ id }) => stateOf(passagesAt(set, position), id))
      expect(factButtons().map(button => button.dataset.state)).toEqual(states)
      factButtons().forEach((button, i) => expect(button).toHaveAccessibleName(expect.stringContaining(states[i])))
      const told = states.filter(state => state === 'told').length
      expect(screen.getByRole('status')).toHaveTextContent(new RegExp(`\\b${told}\\b.*\\b${FACTS.length}\\b`))
    }
  })
})

test('selecting a fact highlights its passages, follows the slider, and clears again', () => {
  const set = articles.leftRightArticles
  const passagesFor = position => passagesAt(set, position).filter(passage => passage.facts?.includes('taxCut')).map(passage => passage.text)
  expect(highlighted()).toEqual([])

  fireEvent.click(buttonFor('taxCut'))
  expect(buttonFor('taxCut')).toHaveAttribute('aria-pressed', 'true')
  for (const position of [0, -5, 5]) {
    moveTo(position)
    expect(passagesFor(position).length).toBeGreaterThan(0)
    expect(highlighted()).toEqual(passagesFor(position))
  }

  fireEvent.click(buttonFor('taxCut'))
  expect(buttonFor('taxCut')).toHaveAttribute('aria-pressed', 'false')
  expect(highlighted()).toEqual([])
})

test('a fact the version leaves out highlights nothing', () => {
  moveTo(5)
  fireEvent.click(buttonFor('cost'))
  expect(buttonFor('cost').dataset.state).toBe('left out')
  expect(highlighted()).toEqual([])
})
