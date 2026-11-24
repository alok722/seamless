import { expect, test } from '@playwright/test'
import { resetDb } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

test('a template picked from far down the home page opens at the top of the templates page', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.getByTestId('marquee-browse').scrollIntoViewIfNeeded()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(400)
  await page.getByTestId('marquee-browse').click()
  await expect(page).toHaveURL(/\/templates$/)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  await page.goBack()
  await expect(page.getByTestId('home')).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(400)
  expect(errors).toEqual([])
})

test('start creating from the templates page on a phone scrolls the photo button into view', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/templates')
  await page.getByTestId('start-creating').click()
  await expect(page.getByTestId('new-with-photos')).toBeFocused()
  await expect(page.getByTestId('new-with-photos')).toBeInViewport()
})

test('layout chips with no layouts for the current counts are hidden', async ({ page }) => {
  await page.goto('/templates')
  await page.getByTestId('tb-tab-classic').click()
  await expect(page.getByTestId('tb-filter-all')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('tb-filter-panorama')).toBeVisible()
  await expect(page.getByTestId('tb-filter-fullbleed')).toHaveCount(0)
})
