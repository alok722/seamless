import { unzipSync } from 'fflate'
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { newProjectWith, resetDb, selectItem, state } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type Doc = { background: { kind: string; style?: string; seed?: number }; items: { id: string; kind: string; mask?: { kind: string }; frame?: string; filter?: string; shadow?: unknown; x: number; y: number; width: number; height: number; shape?: string; fill?: string }[] }
const doc = async (page: Page) => (await state(page)).doc as unknown as Doc

async function exportPng(page: Page) {
  await page.getByTestId('export-open').click()
  await page.getByTestId('export-format').selectOption('png')
  const dl = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  const zip = unzipSync(readFileSync((await (await dl).path())!))
  return Object.keys(zip)
    .sort()
    .map((n) => [...zip[n]])
}

async function pixel(page: Page, bytes: number[], x: number, y: number) {
  return page.evaluate(
    async ([b, px, py]) => {
      const bmp = await createImageBitmap(new Blob([new Uint8Array(b as number[])], { type: 'image/png' }))
      const c = document.createElement('canvas')
      c.width = bmp.width
      c.height = bmp.height
      const ctx = c.getContext('2d')!
      ctx.drawImage(bmp, 0, 0)
      return [...ctx.getImageData(px as number, py as number, 1, 1).data].slice(0, 3)
    },
    [bytes, x, y],
  )
}

test('set arch mask and polaroid frame, undo', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await selectItem(page, 0)
  await page.getByTestId('prop-mask-arch').click()
  await expect.poll(async () => (await doc(page)).items[0].mask?.kind).toBe('arch')
  await page.getByTestId('prop-frame-polaroid').click()
  await expect.poll(async () => (await doc(page)).items[0].frame).toBe('polaroid')
  await page.getByTestId('prop-shadow-photo').click()
  await expect.poll(async () => (await doc(page)).items[0].shadow).not.toBeNull()
  await page.keyboard.press('ControlOrMeta+z')
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await doc(page)).items[0].frame).toBe('none')
  expect((await doc(page)).items[0].mask?.kind).toBe('arch')
})

test('bw filter exports grey', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await selectItem(page, 0)
  await page.getByTestId('adjust-preset-bw').click()
  await expect.poll(async () => (await doc(page)).items[0].filter).toBe('bw')
  const it = (await doc(page)).items[0]
  const [slide] = await exportPng(page)
  const [r, g, b] = await pixel(page, slide, Math.round(it.x + it.width / 2), Math.round(it.y + it.height / 2))
  expect(Math.max(Math.abs(r - g), Math.abs(g - b))).toBeLessThanOrEqual(2)
})

test('torn strip shape is added, edited and exported', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('rail-elements').click()
  await page.getByTestId('shape-torn-strip').click()
  await expect.poll(async () => (await doc(page)).items.at(-1)?.shape).toBe('torn-strip')
  const before = (await doc(page)).items.at(-1)!
  await page.getByTestId('prop-shape-shuffle').click()
  await expect.poll(async () => (await doc(page)).items.at(-1)).not.toEqual(before)
  const s = (await doc(page)).items.at(-1)!
  const [slide] = await exportPng(page)
  expect(await pixel(page, slide, Math.round(s.x + s.width / 2), Math.round(s.y + s.height / 2))).toEqual([244, 239, 230])
})

test('pattern background with shuffle', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('rail-background').click()
  await page.getByTestId('bg-pattern-waves').click()
  await expect.poll(async () => (await doc(page)).background.style).toBe('waves')
  const seed = (await doc(page)).background.seed
  await page.getByTestId('bg-pattern-shuffle').click()
  await expect.poll(async () => (await doc(page)).background.seed).not.toBe(seed)
  await page.getByTestId('bg-palette-2').click()
  await expect.poll(async () => (await doc(page)).background.kind).toBe('pattern')
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await doc(page)).background.seed).not.toBe(seed)
})
