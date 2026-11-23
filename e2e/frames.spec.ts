import { expect, test, type Page } from '@playwright/test'
import { exportPng, itemCenterOnScreen, newProjectWith, pngPixels, resetDb, selectItem, stagePixel, state } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type Photo = { x: number; y: number; width: number; height: number; rotation: number; photoId: string | null; frame: string; mask: { kind: string } }
const photo = async (page: Page, i = 0) => (await state(page)).doc.items[i] as unknown as Photo
const BG = '#203040'

async function darkBackground(page: Page) {
  await page.evaluate((color) => {
    ;(window as unknown as { __editor: { getState(): { setBackground(b: unknown): void } } }).__editor.getState().setBackground({ kind: 'solid', color })
  }, BG)
}

const isRed = ([r, g, b]: number[]) => r > 200 && g < 70 && b < 70
const isWhite = ([r, g, b]: number[]) => r > 240 && g > 240 && b > 240
const isBg = ([r, g, b]: number[]) => Math.abs(r - 0x20) < 24 && Math.abs(g - 0x30) < 24 && Math.abs(b - 0x40) < 24

test('an added polaroid frame takes a photo dragged from the Photos panel and exports framed', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.getByTestId('rail-elements').click()
  await page.getByTestId('elements-tab-frames').click()
  await expect(page.getByTestId('frames-hint')).toContainText('add it empty')
  await page.getByTestId('frame-preset-polaroid').click()
  await expect.poll(async () => (await state(page)).doc.items.length).toBe(1)
  const f = await photo(page)
  expect([f.frame, f.photoId, f.mask.kind]).toEqual(['polaroid', null, 'rect'])
  expect((await state(page)).selectedIds).toHaveLength(1)
  const side = 0.055 * f.width
  const bottom = Math.min(0.2 * f.width, 0.3 * f.height)
  const photoMid = { x: f.x + f.width / 2, y: f.y + side + (f.height - side - bottom) / 2 }
  const margin = { x: f.x + f.width / 2, y: f.y + f.height - bottom / 2 }
  expect((await stagePixel(page, photoMid.x, photoMid.y))[0]).toBeLessThan(245)
  expect((await stagePixel(page, margin.x, margin.y))[0]).toBeGreaterThanOrEqual(250)

  await darkBackground(page)
  await page.getByTestId('rail-photos').click()
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('add-photos').click()
  await (await chooser).setFiles(['tests/fixtures/red.jpg'])
  await expect(page.getByTestId('photo-thumb')).toHaveCount(1)
  const target = await itemCenterOnScreen(page, 0)
  const stage = (await page.getByTestId('stage').boundingBox())!
  await page.getByTestId('photo-thumb').dragTo(page.getByTestId('stage'), { targetPosition: { x: target.x - stage.x, y: target.y - stage.y } })
  await expect.poll(async () => (await photo(page)).photoId).not.toBeNull()
  expect((await state(page)).doc.items).toHaveLength(1)

  const [mid, paper, outside] = await pngPixels(page, (await exportPng(page))['01.png'], [
    [photoMid.x, photoMid.y],
    [margin.x, margin.y],
    [f.x - 20, f.y + f.height / 2],
  ])
  expect(isRed(mid), String(mid)).toBe(true)
  expect(isWhite(paper), String(paper)).toBe(true)
  expect(isBg(outside), String(outside)).toBe(true)
})

test('a frame preset restyles the selected template photo as a stamp in one undo step', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  const before = await photo(page)
  expect(before.rotation).toBe(0)
  await selectItem(page, 0)
  await page.getByTestId('rail-elements').click()
  await page.getByTestId('elements-tab-frames').click()
  await expect(page.getByTestId('frames-hint')).toContainText('restyle the selected photo')
  await page.getByTestId('frame-preset-stamp').click()
  await expect.poll(async () => (await photo(page)).frame).toBe('stamp')
  expect((await state(page)).doc.items).toHaveLength(1)
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await photo(page)).frame).toBe(before.frame)
  await page.keyboard.press('ControlOrMeta+Shift+z')
  await expect.poll(async () => (await photo(page)).frame).toBe('stamp')
  await expect(page.getByTestId('prop-frame-stamp')).toHaveAttribute('aria-pressed', 'true')

  await darkBackground(page)
  const it = await photo(page)
  const r = Math.max(1.5, 0.022 * Math.min(it.width, it.height))
  const n = Math.max(2, Math.round(it.width / (3.2 * r)))
  const pitch = it.width / n
  const pad = 0.09 * Math.min(it.width, it.height)
  const [hole, paper, mid, outside] = await pngPixels(page, (await exportPng(page))['01.png'], [
    [it.x + 1.5 * pitch, it.y + 1],
    [it.x + 2 * pitch, it.y + pad / 2],
    [it.x + it.width / 2, it.y + it.height / 2],
    [it.x + it.width / 2, it.y - 30],
  ])
  expect(Math.max(...hole.slice(0, 3)), String(hole)).toBeLessThan(110)
  expect(isWhite(paper), String(paper)).toBe(true)
  expect(isRed(mid), String(mid)).toBe(true)
  expect(isBg(outside) || it.y < 30, String(outside)).toBe(true)
})
