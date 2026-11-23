import { expect, test, type Page } from '@playwright/test'
import { dragItem, itemCenterOnScreen, newProjectWith, resetDb, selectItem, state } from './helpers'

const two = ['tests/fixtures/gradient.jpg', 'tests/fixtures/red.jpg']

type Photo = { id: string; x: number; y: number; photoId: string | null; crop: { focusX: number } }
const photo = async (page: Page, i: number) => (await state(page)).doc.items[i] as unknown as Photo
const cropId = (page: Page) => page.evaluate(() => (window as unknown as { __editor: { getState(): { cropId: string | null } } }).__editor.getState().cropId)
const swapOutlines = (page: Page) =>
  page.evaluate(() => (window as unknown as { Konva: { stages: { find(s: string): unknown[] }[] } }).Konva.stages[0].find('.swap-target').length)

async function setup(page: Page) {
  await newProjectWith(page, two)
  await page.evaluate(() => {
    const s = (window as unknown as { __editor: { getState(): { doc: { items: { id: string }[] }; updateItem(id: string, p: object): void } } }).__editor.getState()
    s.updateItem(s.doc.items[0].id, { x: 100, y: 100, width: 300, height: 300, rotation: 0 })
    s.updateItem(s.doc.items[1].id, { x: 600, y: 100, width: 300, height: 300, rotation: 0 })
  })
  await expect.poll(async () => (await photo(page, 1)).x).toBe(600)
  return [await photo(page, 0), await photo(page, 1)]
}

async function dragOnto(page: Page, from: number, to: number, alt = false) {
  const a = await itemCenterOnScreen(page, from)
  const b = await itemCenterOnScreen(page, to)
  if (alt) await page.keyboard.down('Alt')
  await page.mouse.move(a.x, a.y)
  await page.mouse.down()
  await page.mouse.move((a.x + b.x) / 2, b.y, { steps: 5 })
  await page.mouse.move(b.x, b.y, { steps: 5 })
  const outlines = await swapOutlines(page)
  await page.mouse.up()
  if (alt) await page.keyboard.up('Alt')
  return outlines
}

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

test('a plain drag onto another photo swaps them and one undo restores both', async ({ page }) => {
  const [a, b] = await setup(page)
  expect(await dragOnto(page, 0, 1)).toBe(1)
  await expect.poll(async () => (await photo(page, 0)).photoId).toBe(b.photoId)
  expect((await photo(page, 1)).photoId).toBe(a.photoId)
  expect((await photo(page, 0)).x).toBe(a.x)
  expect(await swapOutlines(page)).toBe(0)
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await photo(page, 0)).photoId).toBe(a.photoId)
  expect((await photo(page, 1)).photoId).toBe(b.photoId)
  expect((await photo(page, 0)).x).toBe(a.x)
})

test('a drag to empty canvas moves the photo without swapping', async ({ page }) => {
  const [a, b] = await setup(page)
  await dragItem(page, 0, { dx: 0, dy: 200 })
  await expect.poll(async () => (await photo(page, 0)).y).toBeGreaterThan(a.y + 50)
  expect((await photo(page, 0)).photoId).toBe(a.photoId)
  expect((await photo(page, 1)).photoId).toBe(b.photoId)
})

test('nudging a photo that overlaps a neighbour moves it without swapping', async ({ page }) => {
  const [a, b] = await setup(page)
  await page.evaluate((id) => (window as unknown as { __editor: { getState(): { updateItem(id: string, p: object): void } } }).__editor.getState().updateItem(id, { x: 300 }), b.id)
  await expect.poll(async () => (await photo(page, 1)).x).toBe(300)
  const vp = await page.evaluate(() => (window as unknown as { __editorViewport: { x: number; y: number; scale: number } }).__editorViewport)
  const box = (await page.getByTestId('stage').boundingBox())!
  const at = { x: box.x + vp.x + 350 * vp.scale, y: box.y + vp.y + 250 * vp.scale }
  await page.mouse.move(at.x, at.y)
  await page.mouse.down()
  await page.mouse.move(at.x + 20 * vp.scale, at.y, { steps: 3 })
  await page.mouse.move(at.x + 40 * vp.scale, at.y, { steps: 3 })
  expect(await swapOutlines(page)).toBe(0)
  await page.mouse.up()
  await expect.poll(async () => (await photo(page, 1)).x).toBeGreaterThan(300)
  expect((await photo(page, 0)).photoId).toBe(a.photoId)
  expect((await photo(page, 1)).photoId).toBe(b.photoId)
})

test('an Alt-drag onto another photo moves it without swapping', async ({ page }) => {
  const [a, b] = await setup(page)
  expect(await dragOnto(page, 0, 1, true)).toBe(0)
  await expect.poll(async () => (await photo(page, 0)).x).toBeGreaterThan(a.x + 200)
  expect((await photo(page, 0)).photoId).toBe(a.photoId)
  expect((await photo(page, 1)).photoId).toBe(b.photoId)
})

test('a locked photo is never a swap target', async ({ page }) => {
  const [a, b] = await setup(page)
  await page.evaluate((id) => (window as unknown as { __editor: { getState(): { setLocked(ids: string[], v: boolean): void } } }).__editor.getState().setLocked([id], true), b.id)
  expect(await dragOnto(page, 0, 1)).toBe(0)
  await expect.poll(async () => (await photo(page, 0)).x).toBeGreaterThan(a.x + 200)
  expect((await photo(page, 0)).photoId).toBe(a.photoId)
  expect((await photo(page, 1)).photoId).toBe(b.photoId)
})

test('a multi-selection drag never swaps', async ({ page }) => {
  const [a, b] = await setup(page)
  await page.evaluate(() => {
    const s = (window as unknown as { __editor: { getState(): { doc: { items: { id: string }[] }; select(ids: string[]): void } } }).__editor.getState()
    s.select(s.doc.items.map((i) => i.id))
  })
  await dragOnto(page, 0, 1)
  await expect.poll(async () => (await photo(page, 0)).x).toBeGreaterThan(a.x + 200)
  expect((await photo(page, 0)).photoId).toBe(a.photoId)
  expect((await photo(page, 1)).photoId).toBe(b.photoId)
})

test('the Reposition button enters crop mode and a drag pans the crop', async ({ page }) => {
  const [a] = await setup(page)
  await selectItem(page, 0)
  await page.getByTestId('prop-reposition').click()
  await expect.poll(() => cropId(page)).toBe(a.id)
  const c = await itemCenterOnScreen(page, 0)
  await page.mouse.move(c.x, c.y)
  await page.mouse.down()
  await page.mouse.move(c.x + 30, c.y, { steps: 4 })
  await page.mouse.up()
  await expect.poll(async () => (await photo(page, 0)).crop.focusX).not.toBe(a.crop.focusX)
  expect((await photo(page, 0)).x).toBe(a.x)
})

test('Enter enters crop mode on a selected photo and Escape exits', async ({ page }) => {
  const [a] = await setup(page)
  await selectItem(page, 0)
  await page.keyboard.press('Enter')
  await expect.poll(() => cropId(page)).toBe(a.id)
  await page.keyboard.press('Escape')
  await expect.poll(() => cropId(page)).toBeNull()
})

test('the context menu offers Reposition photo', async ({ page }) => {
  const [a] = await setup(page)
  const c = await itemCenterOnScreen(page, 0)
  await page.mouse.click(c.x, c.y, { button: 'right' })
  await page.getByTestId('ctx-reposition').click()
  await expect.poll(() => cropId(page)).toBe(a.id)
})
