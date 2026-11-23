import { expect, test } from '@playwright/test'

test('app loads offline after first visit', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.reload()
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByTestId('new-blank')).toBeVisible()
})

test('manifest is served and linked', async ({ page, request }) => {
  const r = await request.get('/manifest.webmanifest')
  const m = await r.json()
  expect([m.name, m.display]).toEqual(['Seamless', 'standalone'])
  await page.goto('/')
  await expect(page.locator('link[rel="manifest"]')).toHaveCount(1)
})

test('heic decoder is available offline', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.reload()
  await context.setOffline(true)
  await page.reload()
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('new-with-photos').click()
  await (await chooser).setFiles(['tests/fixtures/sample.heic'])
  await expect(page).toHaveURL(/\/p\//)
})
