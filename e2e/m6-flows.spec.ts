import { expect, test, type Page } from '@playwright/test'
import { exportPng, pngPixels, resetDb, state } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type Box = { kind: string; x: number; y: number; width: number; height: number }
const lastItem = async (page: Page) => (await state(page)).doc.items.at(-1) as unknown as Box & Record<string, unknown>
const slideX = (x: number) => x - Math.floor(x / 1080) * 1080
const slideFile = (x: number) => `${String(Math.floor(x / 1080) + 1).padStart(2, '0')}.png`

async function blank(page: Page) {
  await page.goto('/')
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.getByTestId('rail-elements').click()
}

test('arrow with a 12 px stroke exports', async ({ page }) => {
  await blank(page)
  await page.getByTestId('shape-arrow').click()
  await expect.poll(async () => (await lastItem(page))?.shape).toBe('arrow')
  await page.getByTestId('prop-shape-stroke-width').fill('12')
  await expect.poll(async () => (await lastItem(page)).stroke).toMatchObject({ width: 12 })
  const a = await lastItem(page)
  const x = slideX(a.x)
  const mid = a.y + a.height / 2
  const [line, head, above] = await pngPixels(page, (await exportPng(page))[slideFile(a.x)], [
    [x + a.width * 0.4, mid],
    [x + a.width - 30, mid - 12],
    [x + a.width * 0.4, mid - 12],
  ])
  expect(line[0]).toBeLessThan(80)
  expect(head[0]).toBeLessThan(80)
  expect(above[0]).toBeGreaterThan(200)
})

test('recoloured heart exports in its tint', async ({ page }) => {
  await blank(page)
  await page.getByTestId('sticker-pack-hearts').click()
  await page.getByTestId('sticker-heart').click()
  await expect.poll(async () => (await lastItem(page))?.kind).toBe('sticker')
  await page.getByTestId('prop-sticker-tint').fill('#00a0ff')
  await expect.poll(async () => (await lastItem(page)).tint).toBe('#00a0ff')
  const s = await lastItem(page)
  const [inside, outside] = await pngPixels(page, (await exportPng(page))[slideFile(s.x)], [
    [slideX(s.x) + s.width / 2, s.y + s.height * 0.55],
    [slideX(s.x) + 4, s.y + 4],
  ])
  expect(inside.slice(0, 3).every((v, i) => Math.abs(v - [0, 160, 255][i]) <= 3)).toBe(true)
  expect(outside.slice(0, 3)).toEqual([255, 255, 255])
})
