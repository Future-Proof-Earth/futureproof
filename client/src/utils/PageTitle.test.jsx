import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import { NOT_FOUND_TITLE, PAGES } from '../pages.js'
import PageTitle from './PageTitle'

const titleAt = address => {
  render(<MemoryRouter initialEntries={[address]}><PageTitle /></MemoryRouter>)
  return document.title
}

test.each(PAGES)('$path has its own title, with or without a trailing slash', ({ path, title }) => {
  expect(titleAt(path)).toBe(title)
  expect(titleAt(`${path}/`.replace('//', '/'))).toBe(title)
})

test('an unknown address has the not found title', () => {
  expect(titleAt('/no-such-page')).toBe(NOT_FOUND_TITLE)
})
