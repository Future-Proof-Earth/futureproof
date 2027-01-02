import { expect, test } from '@playwright/test'


const PAGES = { policies: '/composition-over-inheritance', crowd: '/composition-over-inheritance', continuous: '/continuous-integration-and-delivery', 'data-driven': '/data-driven-decisions' }

const SCENES = {
  policies: ['intro', 'parties', 'fit', 'closest', 'agree', 'care', 'forced', 'slim', 'imagine', 'choose', 'mine', 'everyone', 'winners', 'society'],
  crowd: ['everyone', 'care', 'fair', 'keener', 'tips', 'yours'],
  continuous: ['intro', 'release', 'events', 'updates', 'votes', 'partyA', 'partyB', 'partyAgain', 'slow', 'modular', 'agile'],
  'data-driven': ['intro', 'claims', 'visible', 'network', 'research', 'business', 'politician', 'broadcast', 'data', 'direct', 'method', 'loop'],
}

// The page grows by hundreds of pixels when the web font arrives, so nothing is measured before then.
const fontsReady = page => page.evaluate(() => document.fonts.ready.then(() => undefined))
for (const [name, STEPS] of Object.entries(SCENES)) test.describe(name, () => {
  const SCENE = `[data-scene="${name}"]`
  const DRAWING = `${SCENE} .scene-stage > *`
  const isCrowd = name === 'crowd'

  const open = async page => {
    await page.goto(PAGES[name])
    await fontsReady(page)
  }

  const scene = page => page.locator(SCENE)
  const currentStep = page => scene(page).getAttribute('data-step')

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

  test('keeps the drawing clear of the nav and footer', async ({ page }) => {
    await open(page)
    for (const id of STEPS) {
      await scrollToStep(page, id)
      await expect(scene(page)).toHaveAttribute('data-step', id)
      const box = await page.evaluate(drawing => {
        const rect = s => document.querySelector(s).getBoundingClientRect()
        const svg = rect(drawing)
        return { top: svg.top, bottom: svg.bottom, nav: rect('.nav-container').bottom, footer: rect('.footer').top }
      }, DRAWING)
      expect(box.top, id).toBeGreaterThanOrEqual(box.nav - 1)
      expect(box.bottom, id).toBeLessThanOrEqual(box.footer + 1)
    }
  })

  test('keeps the active caption readable: on screen and off the drawing', async ({ page }, info) => {
    await open(page)
    for (const id of STEPS) {
      await scrollToStep(page, id)
      await expect(scene(page)).toHaveAttribute('data-step', id)
      const box = await page.evaluate(([selector, drawing, stepId]) => {
        const rect = s => document.querySelector(s).getBoundingClientRect()
        const text = rect(`${selector} [data-caption="${stepId}"] .scene-caption`)
        return { top: text.top, bottom: text.bottom, svg: rect(drawing).bottom, nav: rect('.nav-container').bottom, footer: rect('.footer').top }
      }, [SCENE, DRAWING, id])
      expect(box.top, id).toBeGreaterThanOrEqual(info.project.name === 'phone' ? box.svg - 1 : box.nav)
      expect(box.bottom, id).toBeLessThanOrEqual(box.footer + 1)
    }
  })

  test('keeps all drawing text inside, at 12px or more, and never overlapping', async ({ page }) => {
    test.skip(isCrowd, 'The crowd has no text in its drawing. Its own test is below')
    // Without movement the drawing settles at once, so nothing is measured mid-transition.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await open(page)
    let measured = 0
    for (const id of STEPS) {
      await scrollToStep(page, id)
      await expect(scene(page)).toHaveAttribute('data-step', id)
      const { texts, problems } = await page.evaluate(selector => {
        const svg = document.querySelector(`${selector} svg`)
        const view = svg.getBoundingClientRect()
        const texts = [...svg.querySelectorAll('text')]
          .filter(t => !t.closest('[data-state="hidden"]'))
          .map(t => ({
            text: t.textContent,
            box: t.getBoundingClientRect(),
            size: parseFloat(getComputedStyle(t).fontSize) * t.getScreenCTM().a,
            dimmed: Boolean(t.closest('[data-state="dimmed"]')),
          }))
        const problems = texts.flatMap(({ text, box, size }) => [
          ...(box.left < view.left - 1 || box.right > view.right + 1 || box.top < view.top - 1 || box.bottom > view.bottom + 1 ? [`outside: ${text}`] : []),
          ...(size < 12 ? [`${size.toFixed(1)}px: ${text}`] : []),
        ])
        const clear = texts.filter(t => !t.dimmed)
        clear.forEach((a, i) => clear.slice(i + 1).forEach(b => {
          const x = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left)
          const y = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top)
          if (x > 2 && y > 4) problems.push(`overlap: ${a.text} / ${b.text}`)
        }))
        return { texts: texts.length, problems }
      }, SCENE)
      measured += texts
      expect.soft(problems, id).toEqual([])
    }
    expect(measured).toBeGreaterThan(STEPS.length)
  })

  test('shows the right step after a jump and after a reload', async ({ page }) => {
    await open(page)
    await page.keyboard.press('End')
    await page.waitForFunction(() => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1)
    await expect(scene(page)).toHaveAttribute('data-step', STEPS.at(-1))
    await scrollToStep(page, STEPS.at(-3))
    await expect(scene(page)).toHaveAttribute('data-step', STEPS.at(-3))
    await page.reload()
    await fontsReady(page)
    await scrollToStep(page, STEPS.at(-4))
    await expect(scene(page)).toHaveAttribute('data-step', STEPS.at(-4))
  })

  test('never scrolls sideways', async ({ page }) => {
    await open(page)
    const widths = [page.viewportSize().width, 360]
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 })
      await scrollToStep(page, STEPS[3])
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
    await scrollToStep(page, STEPS.at(-1))
    await expect(scene(page)).toHaveAttribute('data-step', STEPS.at(-1))
  })

  test('lets Tab move past the scene', async ({ page }) => {
    await open(page)
    await scrollToStep(page, STEPS[3])
    if (!isCrowd) await expect(scene(page).locator('a, button, input, [tabindex]')).toHaveCount(0)
    await page.locator(`${SCENE} ~ * a`).first().focus()
    const where = () => page.evaluate(selector => (document.activeElement === document.body ? 'lost' : document.activeElement.closest(selector) ? 'inside' : 'outside'), SCENE)
    await page.keyboard.press('Shift+Tab')
    if (isCrowd) {
      expect(await where()).toBe('inside')
      await page.keyboard.press('Shift+Tab')
    }
    expect(await where()).toBe('outside')
  })

  test('logs no errors', async ({ page }) => {
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await open(page)
    await stepsSeen(page, 'down')
    expect(errors).toEqual([])
  })
})
