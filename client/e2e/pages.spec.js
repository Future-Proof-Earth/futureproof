import { expect, test } from '@playwright/test'
import { PAGES, SITE } from '../src/pages.js'

for (const { path, title, description } of PAGES) {
  test.describe(path, () => {
    // Read the served HTML, because search engines and link previews may not run the app.
    test('serves its own HTML with its title, description and address', async ({ request, page }) => {
      const response = await request.get(path)
      expect(response.status()).toBe(200)

      await page.route('**/*.js', route => route.abort())
      await page.goto(path)
      await expect(page).toHaveTitle(title)
      const head = selector => page.locator(selector)
      await expect(head('meta[name="description"]')).toHaveAttribute('content', description)
      await expect(head('meta[property="og:title"]')).toHaveAttribute('content', title)
      await expect(head('meta[property="og:description"]')).toHaveAttribute('content', description)
      await expect(head('link[rel="canonical"]')).toHaveAttribute('href', SITE + path)

      const image = await head('meta[property="og:image"]').getAttribute('content')
      expect(image.startsWith(`${SITE}/`)).toBe(true)
      const file = await request.get(new URL(image).pathname)
      expect(file.headers()['content-type']).toBe('image/png')
      const png = await file.body()
      const size = ['width', 'height'].map(side => head(`meta[property="og:image:${side}"]`).getAttribute('content'))
      expect((await Promise.all(size)).map(Number)).toEqual([png.readUInt32BE(16), png.readUInt32BE(20)])
    })

    test('opens the page from a direct link', async ({ page }) => {
      await page.goto(path)
      await expect(page.locator('#root h1, #root h2').first()).toBeVisible()
      expect(new URL(page.url()).pathname).toBe(path)
    })
  })
}

test('the tab title follows links inside the site', async ({ page }) => {
  const [home, target] = ['/', '/narrative-shift'].map(path => PAGES.find(p => p.path === path))
  await page.goto(home.path)
  await page.locator(`a[href="${target.path}"]`).first().click()
  await expect(page).toHaveTitle(target.title)
})

// GitHub Pages answers an unknown address with 404.html. The preview server does not, so this stands in for it.
test('an unknown address says so, keeps its address and leads home', async ({ page, request }) => {
  const notFound = await (await request.get('/404.html')).text()
  await page.route('**/no-such-page', route => route.fulfill({ status: 404, contentType: 'text/html', body: notFound }))
  const response = await page.goto('/no-such-page')
  expect(response.status()).toBe(404)
  await expect(page.locator('#root h1')).toBeVisible()
  expect(new URL(page.url()).pathname).toBe('/no-such-page')
  expect(PAGES.map(({ title }) => title)).not.toContain(await page.title())
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)

  await page.locator('#root .main-container a[href="/"]').click()
  await expect(page).toHaveTitle(PAGES.find(({ path }) => path === '/').title)
})

test('the waitlist form links to the privacy notice', async ({ page }) => {
  await page.goto('/')
  await page.locator('.waitlist a').click()
  await expect(page).toHaveURL('/privacy')
  await expect(page.locator('#root h1')).toBeVisible()
})

test('the footer covers none of the last lines of the privacy page', async ({ page }) => {
  await page.goto('/privacy')
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  const [last, footer] = await Promise.all(['.content-section p >> nth=-1', '.footer'].map(s => page.locator(s).boundingBox()))
  expect(last.y + last.height).toBeLessThanOrEqual(footer.y)
})

test('the vision page indents its list, so the markers sit inside the text column', async ({ page }) => {
  await page.goto('/vision')
  const column = await page.locator('.content-section p').first().boundingBox()
  const items = await page.locator('.content-section li').all()
  expect(items.length).toBeGreaterThan(0)
  const markerRoom = 20
  for (const item of items) expect((await item.boundingBox()).x).toBeGreaterThanOrEqual(column.x + markerRoom)
})

for (const path of ['/', '/tools', '/future-proofing-governance']) {
  test(`${path} has nothing wider than a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto(path)
    await expect(page.locator('#root h1, #root h2, #root .tagline').first()).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
  })
}

test('the loop on the introduction can be followed by keyboard to an article', async ({ page }) => {
  await page.goto('/future-proofing-governance')
  await page.locator('.reform-loop a').nth(1).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/composition-over-inheritance')
})

test('every page is two steps or fewer from the menu', async ({ page }) => {
  const pathsIn = selector => page.locator(selector).evaluateAll(all => all.map(link => new URL(link.href)).filter(({ origin }) => origin === location.origin).map(({ pathname }) => pathname))
  await page.goto('/tools')
  const menu = await pathsIn('.nav-container a')
  const reached = new Set([...menu, ...await pathsIn('.footer a')])
  for (const path of menu) {
    await page.goto(path)
    await expect(page.locator('#root h1, #root h2').first()).toBeVisible()
    for (const next of await pathsIn('.main-container a')) reached.add(next)
  }
  expect(PAGES.map(({ path }) => path).filter(path => !reached.has(path))).toEqual([])
})

test('the crowd on the home page fits on screen with its slider, and answers to the keyboard', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  const verdict = page.locator('.crowd-verdict')
  await expect(page.locator('canvas')).toHaveAttribute('style', /height/)
  const room = await page.evaluate(() => {
    const edge = selector => document.querySelector(selector).getBoundingClientRect()
    return edge('.footer').top - edge('.nav-container').bottom - (edge('input[type="range"]').bottom - edge('.crowd').top)
  })
  expect(room).toBeGreaterThanOrEqual(0)
  await page.getByRole('slider').focus()
  await page.keyboard.press('End')
  await expect(verdict).toHaveAttribute('data-against', 'true')
})

test('demo descriptions have room to be read on any screen', async ({ page }) => {
  await page.goto('/tools')
  const shares = await page.locator('.demo-item').evaluateAll(all => all.map(item => item.querySelector('p').offsetWidth / item.offsetWidth))
  expect(shares).toHaveLength(3)
  expect(Math.min(...shares)).toBeGreaterThan(0.6)
})
