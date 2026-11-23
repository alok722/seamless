import { unzipSync } from 'fflate'
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { newProjectWith, resetDb, state } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type Sticker = { kind: 'sticker'; x: number; y: number; width: number; height: number; flipX: boolean; ref: { set: string } }
const items = async (page: Page) => (await state(page)).doc.items as unknown as (Sticker | { kind: 'photo' | 'text' })[]
const lastSticker = async (page: Page) => (await items(page)).filter((i): i is Sticker => i.kind === 'sticker').at(-1)

async function stagePixel(page: Page, cx: number, cy: number) {
  return page.evaluate(
    ([x, y]) => {
      const w = window as unknown as {
        Konva: { stages: { toCanvas(o: { pixelRatio: number }): HTMLCanvasElement }[] }
        __editorViewport: { x: number; y: number; scale: number }
      }
      const vp = w.__editorViewport
      const c = w.Konva.stages[0].toCanvas({ pixelRatio: 1 })
      const d = c.getContext('2d')!.getImageData(Math.round(vp.x + x * vp.scale), Math.round(vp.y + y * vp.scale), 1, 1).data
      return [d[0], d[1], d[2]]
    },
    [cx, cy],
  )
}

async function blank(page: Page) {
  await page.goto('/')
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
}

test('add emoji from search', async ({ page }) => {
  await blank(page)
  await page.getByTestId('rail-elements').click()
  await page.getByTestId('elements-tab-emoji').click()
  await page.getByTestId('emoji-search').fill('party')
  await page.locator('.emoji-grid [data-testid^="emoji-"]').first().click()
  await expect.poll(async () => (await lastSticker(page))?.ref.set).toBe('emoji')
  const s = (await lastSticker(page))!
  expect([s.width, s.height]).toEqual([240, 240])
  await expect.poll(async () => stagePixel(page, s.x + s.width / 2, s.y + s.height / 2)).not.toEqual([255, 255, 255])
})

test('add builtin sticker, flip, undo', async ({ page }) => {
  await blank(page)
  await page.getByTestId('rail-elements').click()
  await page.getByTestId('sticker-heart').click()
  await expect.poll(async () => (await lastSticker(page))?.ref.set).toBe('builtin')
  await page.getByTestId('prop-flip').click()
  await expect.poll(async () => (await lastSticker(page))?.flipX).toBe(true)
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await lastSticker(page))?.flipX).toBe(false)
})

test('sticker keeps its aspect ratio when resized from a corner', async ({ page }) => {
  await blank(page)
  await page.getByTestId('rail-elements').click()
  await page.getByTestId('sticker-star').click()
  await expect.poll(async () => (await lastSticker(page))?.ref.set).toBe('builtin')
  await page.getByTestId('prop-size').fill('400')
  await page.keyboard.press('Enter')
  await expect.poll(async () => (await lastSticker(page))?.width).toBe(400)
  expect((await lastSticker(page))!.height).toBe(400)
})

test('export includes sticker', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('rail-elements').click()
  await page.getByTestId('sticker-moon').click()
  await expect.poll(async () => (await lastSticker(page))?.ref.set).toBe('builtin')
  const s = (await lastSticker(page))!
  await page.getByTestId('export-open').click()
  await page.getByTestId('export-format').selectOption('png')
  const dl = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  const zip = unzipSync(readFileSync((await (await dl).path())!))
  const bytes = [...zip['01.png']]
  const slideX = s.x - Math.floor(s.x / 1080) * 1080
  const px = await page.evaluate(
    async ([b, x, y]) => {
      const bmp = await createImageBitmap(new Blob([new Uint8Array(b as number[])], { type: 'image/png' }))
      const c = document.createElement('canvas')
      c.width = bmp.width
      c.height = bmp.height
      const ctx = c.getContext('2d')!
      ctx.drawImage(bmp, 0, 0)
      return [...ctx.getImageData(x as number, y as number, 1, 1).data].slice(0, 3)
    },
    [bytes, Math.round(slideX + s.width * 0.35), Math.round(s.y + s.height / 2)],
  )
  expect(px[0] > 200 && px[1] > 180 && px[2] < 160).toBe(true)
})
