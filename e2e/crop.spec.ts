import { expect, test } from '@playwright/test'
import { itemCenterOnScreen, newProjectWith, resetDb, selectItem, state } from './helpers'

const wide = ['tests/fixtures/gradient.jpg', 'tests/fixtures/red.jpg']

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type PhotoState = { photoId: string | null; crop: { focusX: number; focusY: number; zoom: number }; x: number; y: number }
const photo = async (page: import('@playwright/test').Page, i: number) => (await state(page)).doc.items[i] as unknown as PhotoState

test('double-click enters crop, drag pans, Escape exits, undo restores', async ({ page }) => {
  await newProjectWith(page, wide)
  const before = (await photo(page, 0)).crop
  const c = await itemCenterOnScreen(page, 0)
  await page.mouse.dblclick(c.x, c.y)
  await expect.poll(async () => (await page.evaluate(() => (window as unknown as { __editor: { getState(): { cropId: string | null } } }).__editor.getState().cropId))).not.toBeNull()
  await page.mouse.move(c.x, c.y)
  await page.mouse.down()
  await page.mouse.move(c.x + 30, c.y, { steps: 4 })
  await page.mouse.up()
  await expect.poll(async () => (await photo(page, 0)).crop.focusX).not.toBe(before.focusX)
  await page.keyboard.press('Escape')
  await expect.poll(async () => page.evaluate(() => (window as unknown as { __editor: { getState(): { cropId: string | null } } }).__editor.getState().cropId)).toBeNull()
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await photo(page, 0)).crop).toEqual(before)
})

test('double-click on an already selected photo enters crop', async ({ page }) => {
  await newProjectWith(page, wide)
  await selectItem(page, 0)
  const c = await itemCenterOnScreen(page, 0)
  await page.mouse.dblclick(c.x, c.y)
  await expect.poll(async () => page.evaluate(() => (window as unknown as { __editor: { getState(): { cropId: string | null } } }).__editor.getState().cropId)).not.toBeNull()
})

test('drop panel photo on a frame replaces its photo', async ({ page }) => {
  await newProjectWith(page, wide)
  const target = await photo(page, 0)
  const other = (await photo(page, 1)).photoId
  const c = await itemCenterOnScreen(page, 0)
  const dt = await page.evaluateHandle((id) => {
    const d = new DataTransfer()
    d.setData('application/x-seamless-photo', id!)
    return d
  }, other)
  await page.dispatchEvent('[data-testid="stage"]', 'drop', { dataTransfer: dt, clientX: c.x, clientY: c.y })
  await expect.poll(async () => (await photo(page, 0)).photoId).toBe(other)
  expect((await state(page)).doc.items).toHaveLength(2)
  expect((await photo(page, 0)).x).toBe(target.x)
})

test('option-drag swaps two frames', async ({ page }) => {
  await newProjectWith(page, wide)
  const [a, b] = [await photo(page, 0), await photo(page, 1)]
  const from = await itemCenterOnScreen(page, 0)
  const to = await itemCenterOnScreen(page, 1)
  await page.keyboard.down('Alt')
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move((from.x + to.x) / 2, to.y, { steps: 5 })
  await page.mouse.move(to.x, to.y, { steps: 5 })
  await page.mouse.up()
  await page.keyboard.up('Alt')
  await expect.poll(async () => (await photo(page, 0)).photoId).toBe(b.photoId)
  expect((await photo(page, 1)).photoId).toBe(a.photoId)
  expect((await photo(page, 0)).x).toBe(a.x)
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await photo(page, 0)).photoId).toBe(a.photoId)
})

test('double-click empty frame fills it from the file chooser', async ({ page }) => {
  await newProjectWith(page, wide)
  await page.evaluate(() =>
    (window as unknown as { __editor: { getState(): { commit(f: (d: { items: { photoId: string | null }[] }) => void): void } } }).__editor
      .getState()
      .commit((d) => {
        d.items[0].photoId = null
      }),
  )
  const c = await itemCenterOnScreen(page, 0)
  const chooser = page.waitForEvent('filechooser')
  await page.mouse.dblclick(c.x, c.y)
  await (await chooser).setFiles(['tests/fixtures/split.png'])
  await expect.poll(async () => (await photo(page, 0)).photoId).not.toBeNull()
  expect((await state(page)).doc.items).toHaveLength(2)
})

test('duplicate is ignored while cropping', async ({ page }) => {
  await newProjectWith(page, wide)
  const c = await itemCenterOnScreen(page, 0)
  await page.mouse.dblclick(c.x, c.y)
  await expect.poll(async () => page.evaluate(() => (window as unknown as { __editor: { getState(): { cropId: string | null } } }).__editor.getState().cropId)).not.toBeNull()
  await page.keyboard.press('ControlOrMeta+d')
  await page.waitForTimeout(200)
  expect((await state(page)).doc.items).toHaveLength(2)
})
