import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import Footer from './Footer'

beforeEach(() => {
  vi.useFakeTimers({ now: new Date('2031-06-01') })
  render(<MemoryRouter><Footer /></MemoryRouter>)
})
afterEach(() => { vi.useRealTimers() })

test('shows the current year', () => {
  expect(screen.getByRole('contentinfo')).toHaveTextContent('2031')
})

// A limited company must show these on its website.
test('shows the registered name and number, and links to the privacy notice', () => {
  expect(screen.getByRole('contentinfo')).toHaveTextContent(/strange labs computers ltd/i)
  expect(screen.getByRole('contentinfo')).toHaveTextContent('13846296')
  expect(screen.getByRole('link')).toHaveAttribute('href', '/privacy')
})
