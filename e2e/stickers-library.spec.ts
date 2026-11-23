import { expect, test, type Page } from '@playwright/test'
import { exportPng, pngPixels, resetDb, state } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type Box = { kind: string; x: number; y: number; width: number; height: number; ref: { set: string; id?: string }; tint?: string }
const lastItem = async (page: Page) => (await state(page)).doc.items.at(-1) as unknown as Box
const slideX = (x: number) => x - Math.floor(x / 1080) * 1080
const slideFile = (x: number) => `${String(Math.floor(x / 1080) + 1).padStart(2, '0')}.png`

async function blank(page: Page) {
  await page.goto('/')
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.getByTestId('rail-elements').click()
}

test('search finds an illustrated coffee that exports and shows in Recent after a reload', async ({ page }) => {
  await blank(page)
  await page.getByTestId('sticker-search').fill('coffee')
  await expect(page.getByTestId('sticker-ph-coffee')).toBeVisible()
  await page.getByTestId('sticker-fl-2615').click()
  await expect.poll(async () => (await lastItem(page))?.ref?.id).toBe('fl-2615')
  const s = await lastItem(page)
  const points: [number, number][] = [0.3, 0.45, 0.6].flatMap((fx) => [0.5, 0.7].map((fy) => [slideX(s.x) + s.width * fx, s.y + s.height * fy] as [number, number]))
  const pixels = await pngPixels(page, (await exportPng(page))[slideFile(s.x)], points)
  expect(pixels.some((p) => p.slice(0, 3).some((v) => v < 235))).toBe(true)
  await page.reload()
  await page.getByTestId('rail-elements').click()
  await expect(page.getByTestId('sticker-recent-builtin:fl-2615')).toBeVisible()
})

test('a tinted icon exports in its colour with a translucent duotone fill', async ({ page }) => {
  await blank(page)
  await page.getByTestId('sticker-search').fill('heart')
  await page.getByTestId('sticker-ph-heart').click()
  await expect.poll(async () => (await lastItem(page))?.ref?.id).toBe('ph-heart')
  await page.getByTestId('prop-sticker-tint').fill('#ff0000')
  await expect.poll(async () => (await lastItem(page)).tint).toBe('#ff0000')
  const s = await lastItem(page)
  const [centre] = await pngPixels(page, (await exportPng(page))[slideFile(s.x)], [[slideX(s.x) + s.width / 2, s.y + s.height / 2]])
  expect(centre[0]).toBeGreaterThan(245)
  expect(centre[1]).toBeGreaterThan(170)
  expect(centre[1]).toBeLessThan(235)
  expect(Math.abs(centre[1] - centre[2])).toBeLessThanOrEqual(6)
})

test('illustrated and icon packs are browsable from the chips', async ({ page }) => {
  await blank(page)
  await page.getByTestId('sticker-pack-food').click()
  await expect(page.getByTestId('sticker-fl-2615')).toBeVisible()
  await page.getByTestId('sticker-pack-icons').click()
  await expect(page.locator('[data-testid^="sticker-ph-"]').first()).toBeVisible()
  expect(await page.locator('[data-testid^="sticker-ph-"] img[loading="lazy"]').count()).toBeGreaterThan(500)
})

test('sticker tiles stay light in dark mode so black icons remain visible', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await blank(page)
  await page.getByTestId('sticker-pack-icons').click()
  const bg = await page.locator('[data-testid^="sticker-ph-"]').first().evaluate((el) => getComputedStyle(el).backgroundColor)
  const [r, g, b] = bg.match(/\d+/g)!.map(Number)
  expect((r + g + b) / 3).toBeGreaterThan(200)
})

test('a one-letter search caps the grid and offers show all', async ({ page }) => {
  await blank(page)
  await page.getByTestId('sticker-search').fill('c')
  const cells = page.locator('.sticker-grid [data-testid^="sticker-"]')
  await expect(cells).toHaveCount(120)
  await page.getByTestId('sticker-show-all').click()
  expect(await cells.count()).toBeGreaterThan(120)
})

test('recent emoji keep their names', async ({ page }) => {
  await blank(page)
  await page.getByTestId('elements-tab-emoji').click()
  await page.getByTestId('emoji-1f600').click()
  await page.getByTestId('elements-tab-stickers').click()
  await expect(page.getByTestId('sticker-recent-emoji:1f600')).toHaveAttribute('aria-label', 'Add grinning face')
})
