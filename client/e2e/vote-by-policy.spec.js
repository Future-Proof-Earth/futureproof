import { expect, test } from '@playwright/test'
import { overflowing } from './overflowing.js'

const open = async page => {
  await page.goto('/vote-by-policy')
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
}
const button = (page, name) => page.getByRole('button', { name })
const slider = page => page.getByRole('slider')
const RATIOS = ['1', '1.25', '1.5', '2']
const picture = page => page.locator('canvas').evaluate(canvas => canvas.toDataURL())

async function goToResults(page) {
  await button(page, /next/i).click()
  await page.getByRole('radio', { name: /none of them/i }).check()
  await button(page, /see what happens/i).click()
}

async function tabTo(page, target) {
  for (let i = 0; i < 60; i++) {
    if (await target.evaluate(el => el === document.activeElement)) return
    await page.keyboard.press('Tab')
  }
  throw new Error('The Tab key never reached the control')
}

const expectHeadingInView = async page => {
  await expect(page.getByRole('heading', { level: 2 })).toBeFocused()
  await expect.poll(() => page.evaluate(() => {
    const { top, bottom } = document.querySelector('h2').getBoundingClientRect()
    const edge = selector => document.querySelector(selector).getBoundingClientRect()
    return top >= edge('.nav-container').bottom && bottom <= edge('.footer').top
  })).toBe(true)
}

test('the whole demo works with only the keyboard', async ({ page }) => {
  await open(page)
  const firstPolicy = page.getByRole('group').first()
  await tabTo(page, firstPolicy.getByRole('radio', { name: 'Leave it' }))
  await page.keyboard.press('ArrowUp')
  await expect(firstPolicy.getByRole('radio', { name: 'No', exact: true })).toBeChecked()
  await tabTo(page, button(page, /next/i))
  await page.keyboard.press('Enter')

  await expectHeadingInView(page)
  await tabTo(page, page.getByRole('radio').first())
  await page.keyboard.press('Space')
  await tabTo(page, button(page, /see what happens/i))
  await page.keyboard.press('Enter')

  await expectHeadingInView(page)
  await tabTo(page, button(page, /next policy/i))
  const policy = page.getByRole('heading', { name: /\?$/ })
  const before = await policy.textContent()
  await page.keyboard.press('Enter')
  await expect(policy).not.toHaveText(before)
  await tabTo(page, slider(page))
  await page.keyboard.press('ArrowRight')
  await expect(slider(page)).not.toHaveValue('1')
  await tabTo(page, button(page, /another country/i))
  await page.keyboard.press('Enter')
  await tabTo(page, button(page, /change my votes/i))
  await page.keyboard.press('Enter')

  await expectHeadingInView(page)
  await expect(firstPolicy.getByRole('radio', { name: 'No', exact: true })).toBeChecked()
})

test('nothing overflows sideways at any step or setting', async ({ page }) => {
  await open(page)
  await expect(page.getByRole('heading', { level: 2 })).toBeVisible()
  expect(await overflowing(page)).toEqual([])
  for (const policy of await page.getByRole('group').all()) await policy.getByRole('radio', { name: 'Yes' }).check()
  await button(page, /next/i).click()
  await expect(button(page, /see what happens/i)).toBeVisible()
  expect(await overflowing(page)).toEqual([])
  await page.getByRole('radio').first().check()
  await button(page, /see what happens/i).click()
  for (const width of [page.viewportSize().width, 360]) {
    await page.setViewportSize({ width, height: 800 })
    for (const ratio of RATIOS) {
      await slider(page).fill(ratio)
      expect(await overflowing(page)).toEqual([])
    }
  }
})

test('no table heading or result runs into the next column', async ({ page }) => {
  await open(page)
  await goToResults(page)
  await slider(page).fill('2')
  const cells = page.locator('th, td')
  expect(await cells.count()).toBeGreaterThan(0)
  expect(await cells.evaluateAll(all => all.filter(el => el.scrollWidth > el.clientWidth).map(el => el.textContent))).toEqual([])
})

test('the navigation fits with this demo in it, and clears the page title', async ({ page }) => {
  await open(page)
  await expect(page.locator('.nav-container a[href="/vote-by-policy"]')).toBeVisible()
  const width = page.viewportSize().width
  const links = await Promise.all((await page.locator('.nav-container a').all()).map(link => link.boundingBox()))
  for (const { x, width: linkWidth } of links) {
    expect(x).toBeGreaterThanOrEqual(0)
    expect(x + linkWidth).toBeLessThanOrEqual(width)
  }
  const [nav, title] = await Promise.all(['.nav-container', 'h1'].map(selector => page.locator(selector).boundingBox()))
  expect(title.y).toBeGreaterThanOrEqual(nav.y + nav.height)
})

test('the home page leads to this demo', async ({ page }) => {
  await page.goto('/')
  await page.locator('.main-container a[href="/vote-by-policy"]').click()
  await expect(page.locator('h1')).toBeVisible()
  await expect(page).toHaveURL('/vote-by-policy')
})

test('moving the slider redraws the crowd and its results within 100ms', async ({ page }, { project }) => {
  test.skip(project.name === 'phone', 'The limit is for a desktop browser')
  await open(page)
  await goToResults(page)
  const times = await slider(page).evaluate(async input => {
    const shown = () => [document.querySelector('[role="status"]').textContent, document.querySelector('canvas').toDataURL()]
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
    const frame = () => new Promise(requestAnimationFrame)
    const taken = []
    for (const ratio of ['2', '1', '2', '1', '2']) {
      await new Promise(done => setTimeout(done, 900))
      const before = shown()
      const start = performance.now()
      setValue.call(input, ratio)
      input.dispatchEvent(new Event('input', { bubbles: true }))
      while (shown().some((part, i) => part === before[i]) && performance.now() - start < 2000) await frame()
      taken.push(performance.now() - start)
    }
    return taken
  })
  expect(times.sort((a, b) => a - b)[2]).toBeLessThan(100)
})

test('people travel to the vote, unless reduced motion is set', async ({ page }) => {
  await open(page)
  await goToResults(page)
  const settles = async ratio => {
    await slider(page).fill(ratio)
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
    const early = await picture(page)
    await page.waitForTimeout(1000)
    return early === await picture(page)
  }
  await page.waitForTimeout(1000)
  expect(await settles('2')).toBe(false)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const before = await picture(page)
  expect(await settles('1')).toBe(true)
  expect(await picture(page)).not.toBe(before)
})

test('the crowd, its verdict and the slider can all be seen at once', async ({ page }) => {
  await open(page)
  await goToResults(page)
  await expect(page.locator('canvas')).toHaveAttribute('style', /height/)
  const room = await page.evaluate(() => {
    const edge = selector => document.querySelector(selector).getBoundingClientRect()
    const needed = edge('input[type="range"]').bottom - edge('.crowd').top
    return edge('.footer').top - edge('.nav-container').bottom - needed
  })
  expect(room).toBeGreaterThanOrEqual(0)
})

test('the visitor can find their own white dot, among everyone and among the voters', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  const whiteDots = () => page.locator('canvas').evaluate(canvas => {
    const { width, height } = canvas
    const { data } = canvas.getContext('2d').getImageData(0, 0, width, height)
    const rows = new Set()
    for (let i = 0; i < data.length; i += 4) {
      const x = (i / 4) % width
      const besideTheLine = Math.abs(x - width / 2) < 3 * devicePixelRatio
      if (!besideTheLine && data[i] === 255 && data[i + 1] === 255 && data[i + 2] === 255 && data[i + 3] === 255) rows.add(Math.floor(i / 4 / width))
    }
    return [...rows].sort((a, b) => a - b).filter((row, i, all) => row - all[i - 1] !== 1).length
  })
  for (const policy of await page.getByRole('group').all()) await policy.getByRole('radio', { name: 'Yes' }).check()
  await goToResults(page)
  await expect.poll(whiteDots).toBe(2)
  await button(page, /change my votes/i).click()
  for (const policy of await page.getByRole('group').all()) await policy.getByRole('radio', { name: 'Leave it' }).check()
  await goToResults(page)
  await expect(page.locator('canvas')).toHaveAttribute('style', /height/)
  expect(await whiteDots()).toBe(0)
})
