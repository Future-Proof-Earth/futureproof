import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/decision-explorer')
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
})

const holes = page => page.getByRole('list', { name: /leads to/i }).getByRole('button')
const overflowing = page => page.evaluate(() => [...document.querySelectorAll('.main-container *')]
  .filter(el => el.getBoundingClientRect().right > innerWidth + 1 || el.getBoundingClientRect().left < -1).map(el => el.className || el.tagName))

// The longest way down: always take the question that leads furthest.
async function goDown(page, onEach = async () => {}) {
  const { wealthTaxQuestions } = await import('../src/data/wealthTaxQuestions.js')
  const depth = node => 1 + Math.max(0, ...(node.leadsTo ?? []).map(depth))
  let node = wealthTaxQuestions
  while (node.leadsTo) {
    node = node.leadsTo.reduce((best, child) => (depth(child) > depth(best) ? child : best))
    await onEach(node.text)
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(node.text)
  }
}

test('the deepest hole can be followed by keyboard, with the question in view each time', async ({ page }) => {
  await goDown(page, async text => {
    await holes(page).filter({ hasText: text }).focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('heading', { level: 2 })).toBeFocused()
    await expect.poll(() => page.evaluate(() => {
      const { top, bottom } = document.querySelector('h2').getBoundingClientRect()
      const edge = selector => document.querySelector(selector).getBoundingClientRect()
      return top >= edge('.nav-container').bottom && bottom <= edge('.footer').top
    })).toBe(true)
  })
  await expect(page.getByText(/stopped writing here/i)).toBeVisible()
})

test('nothing overflows sideways on the way down or on the map', async ({ page }) => {
  expect(await overflowing(page)).toEqual([])
  await goDown(page, async text => {
    await holes(page).filter({ hasText: text }).click()
    expect(await overflowing(page)).toEqual([])
  })
  await page.getByRole('button', { name: 'Yes', exact: true }).click()
  await expect(page.locator('.map-dot').first()).toBeVisible()
  expect(await overflowing(page)).toEqual([])
})

test('dots on the map do not touch each other', async ({ page }) => {
  await page.getByRole('button', { name: 'No', exact: true }).click()
  const touching = await page.locator('.map-dot').evaluateAll(all => {
    const boxes = all.map(el => el.getBoundingClientRect())
    return boxes.flatMap((a, i) => boxes.slice(i + 1).filter(b => Math.hypot(a.x - b.x, a.y - b.y) < a.width)).length
  })
  expect(touching).toBe(0)
})

test('the map leads to the governance article', async ({ page }) => {
  await page.getByRole('button', { name: 'Yes', exact: true }).click()
  await page.locator('.main-container').getByRole('link').click()
  await expect(page).toHaveURL(/future-proofing-governance$/)
})

test('nothing moves when reduced motion is set', async ({ page }) => {
  const moving = () => page.locator('.question-map').evaluate(el => getComputedStyle(el).animationName)
  await page.getByRole('button', { name: 'Yes', exact: true }).click()
  expect(await moving()).not.toBe('none')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(await moving()).toBe('none')
})
