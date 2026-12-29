import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

// jsdom has no layout, so it ships neither of these.
vi.stubGlobal('IntersectionObserver', class {
  observe() {}
  disconnect() {}
})
vi.stubGlobal('matchMedia', query => ({
  matches: false,
  media: query,
  addEventListener() {},
  removeEventListener() {},
}))

afterEach(cleanup)
