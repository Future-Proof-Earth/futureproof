import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import * as articles from '../data/articles'
import NarrativeShift from './NarrativeShift'

const axisCount = () => screen.getAllByRole('option').length

function openAxis(index) {
  const select = screen.getByRole('combobox')
  fireEvent.change(select, { target: { value: select.options[index].value } })
}

const poles = () => [...document.querySelector('.slider-labels').children].map(label => label.textContent)

function readoutAt(value) {
  fireEvent.change(screen.getByRole('slider'), { target: { value: String(value) } })
  return document.querySelector('.position-label').textContent
}

test('on every axis the readout names the pole the slider is nearest', () => {
  render(<NarrativeShift />)
  expect(axisCount()).toBeGreaterThan(0)
  for (let axis = 0; axis < axisCount(); axis++) {
    openAxis(axis)
    const [left, , right] = poles()
    expect(readoutAt(-5)).toContain(left)
    expect(readoutAt(5)).toContain(right)
  }
})

test('every axis has all eleven positions, with no unfilled placeholders', () => {
  const sets = Object.values(articles)
  render(<NarrativeShift />)
  expect(sets.length).toBe(axisCount())
  for (const { versions } of sets) {
    expect(Object.keys(versions).map(Number).sort((a, b) => a - b)).toEqual([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5])
    for (const { title, subtitle, paragraphs } of Object.values(versions)) {
      expect([title, subtitle, ...paragraphs].join(' ')).not.toMatch(/\[[^\]]*\]/)
    }
  }
})
