import { readdirSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

const svgCount = (dir: string) => readdirSync(dir, { recursive: true }).filter((f) => String(f).endsWith('.svg')).length
const STICKER_ASSETS = svgCount('public/emoji') + svgCount('public/stickers')

const cachedStickerAssets = (page: Page) =>
  page.evaluate(async () => ((await caches.has('seamless-stickers')) ? (await (await caches.open('seamless-stickers')).keys()).length : 0))

test('precache leaves emoji and stickers to the runtime cache', async ({ request }) => {
  const sw = await (await request.get('/sw.js')).text()
  const urls = [...sw.matchAll(/url:"([^"]+)"/g)].map((m) => m[1])
  expect(urls.length).toBeGreaterThan(20)
  expect(urls.length).toBeLessThan(400)
  expect(urls.filter((u) => u.startsWith('emoji/') || u.startsWith('stickers/'))).toEqual([])
})

test('emoji and stickers are cached in the background after install', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await expect.poll(() => cachedStickerAssets(page), { timeout: 60_000 }).toBe(STICKER_ASSETS)
})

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

test('emoji works offline', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await expect.poll(() => cachedStickerAssets(page), { timeout: 60_000 }).toBe(STICKER_ASSETS)
  await page.reload()
  await context.setOffline(true)
  await page.reload()
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.getByTestId('rail-elements').click()
  await page.getByTestId('elements-tab-emoji').click()
  await page.getByTestId('emoji-search').fill('heart')
  await page.getByTestId('emoji-2764').click()
  await expect(page.getByRole('heading', { name: 'Sticker' })).toBeVisible()
  await expect
    .poll(() =>
      page.evaluate(() => {
        const wrap = document.querySelector('[data-testid="stage"]')!
        const canvas = wrap.querySelector('canvas')!
        const r = wrap.getBoundingClientRect()
        const k = canvas.width / canvas.getBoundingClientRect().width
        const d = canvas.getContext('2d')!.getImageData(Math.round((r.width / 2) * k), Math.round((r.height / 2) * k), 1, 1).data
        return d[0] > 180 && d[1] < 90 && d[2] < 110
      }),
    )
    .toBe(true)
})

test('a library background picked online still renders offline', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.reload()
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.getByTestId('rail-background').click()
  await page.getByTestId('bg-library-qwantani_noon_puresky').click()
  const blueAtCentre = () =>
    page.evaluate(() => {
      const wrap = document.querySelector('[data-testid="stage"]')!
      const canvas = wrap.querySelector('canvas')!
      const r = wrap.getBoundingClientRect()
      const k = canvas.width / canvas.getBoundingClientRect().width
      const d = canvas.getContext('2d')!.getImageData(Math.round((r.width / 2) * k), Math.round((r.height / 2) * k), 1, 1).data
      return d[2] > d[0] + 30
    })
  await expect.poll(blueAtCentre).toBe(true)
  await page.waitForTimeout(800)
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByTestId('stage')).toBeVisible()
  await expect.poll(blueAtCentre).toBe(true)
})
