import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/narrative-shift')
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
})

const facts = page => page.getByRole('list', { name: /facts/i }).getByRole('button')

test('the slider changes the article and the facts from the keyboard', async ({ page }) => {
  const title = page.locator('.article-title')
  const neutral = await title.textContent()
  await expect(page.locator('[data-state="left out"]')).toHaveCount(0)
  await page.getByRole('slider').focus()
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('slider')).toHaveValue('-5')
  await expect(title).not.toHaveText(neutral)
  await expect(page.locator('[data-state="left out"]')).not.toHaveCount(0)
})

test('a fact can be selected from the keyboard and stays selected as the slider moves', async ({ page }) => {
  await facts(page).first().focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('mark')).toBeVisible()
  const before = await page.locator('mark').textContent()
  await page.getByRole('slider').fill('5')
  await expect(page.locator('mark')).not.toHaveText(before)
  await expect(facts(page).first()).toHaveAttribute('aria-pressed', 'true')
})

test('the slider and the count are clear of the fixed footer when the page opens', async ({ page }) => {
  const bottom = async locator => locator.evaluate(el => el.getBoundingClientRect().bottom)
  const footer = await page.locator('.footer').evaluate(el => el.getBoundingClientRect().top)
  expect(await bottom(page.getByRole('slider'))).toBeLessThan(footer)
  expect(await bottom(page.getByRole('status'))).toBeLessThanOrEqual(footer)
})

test('the facts sit beside the article on wide screens and below it on phones', async ({ page }, { project }) => {
  const article = await page.locator('.article-container').boundingBox()
  const sheet = await page.getByRole('list', { name: /facts/i }).boundingBox()
  if (project.name === 'phone') expect(sheet.y).toBeGreaterThanOrEqual(article.y + article.height)
  else expect(sheet.x).toBeGreaterThanOrEqual(article.x + article.width)
})

test('nothing overflows sideways at any position', async ({ page }) => {
  for (const option of await page.locator('option').all()) {
    await page.getByRole('combobox').selectOption(await option.getAttribute('value'))
    for (let position = -5; position <= 5; position++) {
      await page.getByRole('slider').fill(String(position))
      const wide = await page.evaluate(() => [...document.querySelectorAll('.main-container *')]
        .filter(el => el.getBoundingClientRect().right > innerWidth + 1 || el.getBoundingClientRect().left < -1).map(el => el.className || el.tagName))
      expect(wide).toEqual([])
    }
  }
})

test('nothing animates when reduced motion is set', async ({ page }) => {
  const moving = () => page.locator('.fact').evaluateAll(all => all.filter(el => getComputedStyle(el).transitionDuration !== '0s').length)
  expect(await moving()).toBeGreaterThan(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(await moving()).toBe(0)
})
