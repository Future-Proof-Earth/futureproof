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
