import { expect, test } from 'vitest'
import { wealthTaxQuestions } from '../data/wealthTaxQuestions'
import { buildTree, layoutTree, waitingCount } from './questionTree'

const small = { text: 'Top?', leadsTo: [
  { text: 'A?', leadsTo: [{ text: 'A1?' }, { text: 'A2?' }] },
  { text: 'B?' },
] }
const idOf = (tree, text) => tree.nodes.find(node => node.text === text).id

test('waiting counts the questions shown so far and not opened', () => {
  const tree = buildTree(small)
  expect(tree.total).toBe(4)
  expect(waitingCount(tree, new Set())).toBe(2)
  expect(waitingCount(tree, new Set([idOf(tree, 'A?')]))).toBe(3)
  expect(waitingCount(tree, new Set([idOf(tree, 'A?'), idOf(tree, 'A1?')]))).toBe(2)
  expect(waitingCount(tree, new Set([idOf(tree, 'B?')]))).toBe(1)
})

test('the map gives every question its own place inside the drawing, below the one above it', () => {
  const tree = buildTree(wealthTaxQuestions)
  for (const [width, height] of [[1000, 420], [340, 420]]) {
    const places = layoutTree(tree, width, height)
    expect(Object.keys(places)).toHaveLength(tree.nodes.length)
    expect(new Set(Object.values(places).map(({ x, y }) => `${x},${y}`)).size).toBe(tree.nodes.length)
    for (const { id, parent } of tree.nodes) {
      expect(places[id].x).toBeGreaterThan(0)
      expect(places[id].x).toBeLessThan(width)
      expect(places[id].y).toBeGreaterThan(0)
      expect(places[id].y).toBeLessThan(height)
      if (parent) expect(places[id].y).toBeGreaterThan(places[parent].y)
    }
  }
})

test('every entry is a question and appears once', () => {
  const texts = buildTree(wealthTaxQuestions).nodes.map(node => node.text)
  expect(texts.length).toBeGreaterThan(1)
  expect(texts.filter(text => !text.endsWith('?'))).toEqual([])
  expect(new Set(texts).size).toBe(texts.length)
})
