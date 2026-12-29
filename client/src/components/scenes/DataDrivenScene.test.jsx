import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import DataDrivenScene from './DataDrivenScene'
import { dataDrivenSteps } from './dataDrivenSteps'

describe('DataDrivenScene', () => {
  it('renders every caption as page text, in order', () => {
    const { container } = render(<DataDrivenScene />)
    const captions = [...container.querySelectorAll('[data-caption]')].map(c => c.dataset.caption)
    expect(captions).toHaveLength(12)
    expect(captions).toEqual(dataDrivenSteps.map(s => s.id))
  })

  it('hides the drawing from screen readers', () => {
    const { container } = render(<DataDrivenScene />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it.each([
    ['research', ['30%', '5%']],
    ['business', ['25%']],
    ['politician', ['25%', '30%']],
    ['broadcast', ['5%']],
  ])('gives screen readers the figures shown only in the "%s" bubble', (id, figures) => {
    const { container } = render(<DataDrivenScene />)
    const hidden = container.querySelector(`[data-caption="${id}"] .visually-hidden`)
    figures.forEach(figure => expect(hidden).toHaveTextContent(figure))
  })
})
