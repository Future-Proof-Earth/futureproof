import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { PAGES } from './pages.js'

test('every route in the app has an entry, or its direct links return 404', () => {
  const app = readFileSync('src/App.jsx', 'utf8')
  const routes = [...app.matchAll(/<Route path="([^"]+)"/g)].map(match => match[1]).filter(route => route !== '*')
  expect(routes.length).toBeGreaterThan(0)
  expect(PAGES.map(page => page.path).sort()).toEqual(routes.sort())
})

test('titles and descriptions are all different', () => {
  for (const field of ['title', 'description']) {
    expect(new Set(PAGES.map(page => page[field])).size).toBe(PAGES.length)
  }
})
