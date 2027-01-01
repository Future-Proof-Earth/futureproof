import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

// jsdom has no layout, so it does not ship this.
vi.stubGlobal('matchMedia', query => ({
  matches: false,
  media: query,
  addEventListener() {},
  removeEventListener() {},
}))
// Nor does it scroll.
Element.prototype.scrollIntoView = () => {}
vi.stubGlobal('scrollTo', () => {})

// Nor draw on a canvas, or watch sizes.
HTMLCanvasElement.prototype.getContext = () => null
vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} })

afterEach(cleanup)
