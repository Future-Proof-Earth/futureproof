import { expect, test } from '@playwright/test'

const scene = page => page.locator('[data-scene="crowd"]')
const scrollTo = async (page, step) => {
  await page.evaluate(id => {
    const { top, height } = document.querySelector(`[data-scene="crowd"] [data-caption="${id}"]`).getBoundingClientRect()
    window.scrollTo(0, window.scrollY + top + height / 2 - window.innerHeight / 2)
  }, step)
  await expect(scene(page)).toHaveAttribute('data-step', step)
}

test.beforeEach(async ({ page }) => {
  await page.goto('/composition-over-inheritance')
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
})

test('the picture stays still and everything fits at every step', async ({ page }) => {
  const places = []
  for (const step of ['everyone', 'care', 'fair', 'keener', 'tips', 'yours']) {
    await scrollTo(page, step)
    const { spill, canvas } = await page.evaluate(() => {
      const stage = document.querySelector('[data-scene="crowd"] .scene-stage > *')
      const { top, bottom, left, right } = stage.getBoundingClientRect()
      const boxes = [...stage.querySelectorAll('p, canvas, input')].map(el => [el, el.getBoundingClientRect()])
      const spill = boxes.filter(([, box]) => box.top < top - 1 || box.bottom > bottom + 1 || box.left < left - 1 || box.right > right + 1)
        .map(([el]) => el.className || el.tagName)
      const overlap = boxes.filter(([, box], i) => i > 0 && box.top < boxes[i - 1][1].bottom - 1).map(([el]) => `overlap ${el.className || el.tagName}`)
      const { y, height } = stage.querySelector('canvas').getBoundingClientRect()
      return { spill: [...spill, ...overlap], canvas: [Math.round(y), Math.round(height)] }
    })
    expect(spill, step).toEqual([])
    places.push(canvas)
  }
  expect(places[0][1]).toBeGreaterThan(150)
  expect(new Set(places.map(String)).size).toBe(1)
})

test('the slider follows the story, can be moved at the end, and the story takes it back', async ({ page }) => {
  const slider = scene(page).getByRole('slider')
  await scrollTo(page, 'fair')
  await expect(slider).toHaveCount(0)
  await scrollTo(page, 'tips')
  const told = await slider.inputValue()
  const verdict = scene(page).locator('.crowd-verdict')
  await expect(verdict).toHaveAttribute('data-against', 'true')
  await scrollTo(page, 'yours')
  await slider.fill('1')
  await expect(verdict).toHaveAttribute('data-against', 'false')
  await scrollTo(page, 'tips')
  await expect(slider).toHaveValue(told)
  await expect(verdict).toHaveAttribute('data-against', 'true')
})
