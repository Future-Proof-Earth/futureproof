import { expect, test } from '@playwright/test'

const PAGE = '/future-proofing-governance'
const STEPS = ['intro', 'claims', 'visible', 'network', 'research', 'business', 'politician', 'broadcast', 'data', 'direct', 'method', 'loop']
const SCENE = '[data-scene="data-driven"]'

const scene = page => page.locator(SCENE)
const currentStep = page => scene(page).getAttribute('data-step')

// The other two embeds are dead Google URLs until their scenes are built.
test.beforeEach(({ page }) => page.route('https://docs.google.com/**', route => route.abort()))

// The page grows by hundreds of pixels when the web font arrives, so nothing is measured before then.
const open = async page => {
  await page.goto(PAGE)
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
}

const scrollToStep = (page, id) => page.evaluate(([selector, stepId]) => {
  const block = document.querySelector(`${selector} [data-caption="${stepId}"]`)
  const { top, height } = block.getBoundingClientRect()
  window.scrollTo(0, window.scrollY + top + height / 2 - window.innerHeight / 2)
}, [SCENE, id])

async function stepsSeen(page, direction) {
  const { top, height, view } = await scene(page).evaluate(el => ({
    top: el.getBoundingClientRect().top + window.scrollY,
    height: el.offsetHeight,
    view: window.innerHeight,
  }))
  const seen = []
  const stops = []
  for (let y = top; y <= top + height - view; y += 120) stops.push(y)
  if (direction === 'up') stops.reverse()
  for (const y of stops) {
    await page.evaluate(to => new Promise(done => {
      window.scrollTo(0, to)
      requestAnimationFrame(() => requestAnimationFrame(done))
    }), y)
    const id = await currentStep(page)
    if (seen.at(-1) !== id) seen.push(id)
  }
  return seen
}

test('scrolls through every step in order, and back', async ({ page }) => {
  await open(page)
  expect(await stepsSeen(page, 'down')).toEqual(STEPS)
  expect(await stepsSeen(page, 'up')).toEqual([...STEPS].reverse())
})

test('replaces only the third embed', async ({ page }) => {
  await open(page)
  await expect(page.locator('iframe')).toHaveCount(2)
  await expect(scene(page)).toHaveCount(1)
})

test('keeps the drawing clear of the nav and footer', async ({ page }) => {
  await open(page)
  for (const id of STEPS) {
    await scrollToStep(page, id)
    await expect(scene(page)).toHaveAttribute('data-step', id)
    const box = await page.evaluate(selector => {
      const rect = s => document.querySelector(s).getBoundingClientRect()
      const svg = rect(`${selector} svg`)
      return { top: svg.top, bottom: svg.bottom, nav: rect('.nav-container').bottom, footer: rect('.footer').top }
    }, SCENE)
    expect(box.top, id).toBeGreaterThanOrEqual(box.nav - 1)
    expect(box.bottom, id).toBeLessThanOrEqual(box.footer + 1)
  }
})

test('keeps the active caption readable: on screen and off the drawing', async ({ page }, info) => {
  await open(page)
  for (const id of STEPS) {
    await scrollToStep(page, id)
    await expect(scene(page)).toHaveAttribute('data-step', id)
    const box = await page.evaluate(([selector, stepId]) => {
      const rect = s => document.querySelector(s).getBoundingClientRect()
      const text = rect(`${selector} [data-caption="${stepId}"] .scene-caption`)
      return { top: text.top, bottom: text.bottom, svg: rect(`${selector} svg`).bottom, nav: rect('.nav-container').bottom, footer: rect('.footer').top }
    }, [SCENE, id])
    expect(box.top, id).toBeGreaterThanOrEqual(info.project.name === 'phone' ? box.svg - 1 : box.nav)
    expect(box.bottom, id).toBeLessThanOrEqual(box.footer + 1)
  }
})

test('has no text outside the drawing, and none smaller than 12px', async ({ page }) => {
  await open(page)
  for (const id of STEPS) {
    await scrollToStep(page, id)
    await expect(scene(page)).toHaveAttribute('data-step', id)
    await page.waitForTimeout(1300)
    const texts = await page.evaluate(selector => {
      const svg = document.querySelector(`${selector} svg`)
      const view = svg.getBoundingClientRect()
      return [...svg.querySelectorAll('text')]
        .filter(t => !t.closest('[data-state="hidden"]'))
        .map(t => {
          const r = t.getBoundingClientRect()
          const size = parseFloat(getComputedStyle(t).fontSize) * t.getScreenCTM().a
          return { text: t.textContent, size, inside: r.left >= view.left - 1 && r.right <= view.right + 1 && r.top >= view.top - 1 && r.bottom <= view.bottom + 1 }
        })
    }, SCENE)
    if (id !== 'intro') expect(texts.length, id).toBeGreaterThan(0)
    expect(texts.filter(t => !t.inside || t.size < 12), id).toEqual([])
  }
})

test('shows the right step after a jump and after a reload', async ({ page }) => {
  await open(page)
  await page.keyboard.press('End')
  await page.waitForFunction(() => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1)
  await expect(scene(page)).toHaveAttribute('data-step', 'loop')
  await scrollToStep(page, 'data')
  await expect(scene(page)).toHaveAttribute('data-step', 'data')
  await page.reload()
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  await scrollToStep(page, 'politician')
  await expect(scene(page)).toHaveAttribute('data-step', 'politician')
})

test('never scrolls sideways', async ({ page }) => {
  await open(page)
  const widths = [page.viewportSize().width, 360]
  for (const width of widths) {
    await page.setViewportSize({ width, height: 800 })
    await scrollToStep(page, 'network')
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(scrollWidth).toBeLessThanOrEqual(width)
  }
})

test('drops all movement when reduced motion is on', async ({ page }) => {
  const longest = () => page.evaluate(selector => Math.max(
    ...[...document.querySelectorAll(`${selector} *`)].map(el => parseFloat(getComputedStyle(el).transitionDuration)),
  ), SCENE)
  await open(page)
  expect(await longest()).toBeGreaterThan(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(await longest()).toBe(0)
  await scrollToStep(page, 'loop')
  await expect(scene(page)).toHaveAttribute('data-step', 'loop')
})

test('lets Tab move past the scene', async ({ page }) => {
  await open(page)
  await scrollToStep(page, 'network')
  await expect(scene(page).locator('a, button, input, [tabindex]')).toHaveCount(0)
  await page.getByRole('link', { name: 'email' }).focus()
  await page.keyboard.press('Shift+Tab')
  expect(await page.evaluate(() => document.activeElement.tagName)).toBe('A')
})

test('logs no errors', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error' && !message.text().includes('net::ERR_FAILED')) errors.push(message.text())
  })
  await open(page)
  await stepsSeen(page, 'down')
  expect(errors).toEqual([])
})
