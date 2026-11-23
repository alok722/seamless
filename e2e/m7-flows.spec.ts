import { expect, test, type Page } from '@playwright/test'
import { exportPng, itemCenterOnScreen, newProjectWith, resetDb, selectItem, state } from './helpers'

const ten = Array.from({ length: 10 }, () => 'tests/fixtures/gradient.jpg')

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type Item = { id: string; kind: string; photoId: string | null; x: number; y: number; width: number; filter?: string; text?: string }
type Doc = { slides: number; templateRef: { templateId: string } | null; items: Item[] }
const doc = async (page: Page) => (await state(page)).doc as unknown as Doc
const where = (d: Doc) => d.items.map((i) => `${i.id}@${Math.round(i.x)},${Math.round(i.y)}`)

async function themedTenOnFour(page: Page) {
  await newProjectWith(page, ten)
  await page.getByTestId('tpl-theme-minimal').click()
  await page.locator('[data-testid^="tpl-grid:"][data-testid$="@minimal"]').first().click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toMatch(/^grid:\d+@minimal$/)
  expect((await doc(page)).slides).toBe(4)
}

test('re-layout from 4 to 6 slides keeps text and looks in one undo step', async ({ page }) => {
  await themedTenOnFour(page)
  const templateId = (await doc(page)).templateRef!.templateId
  await selectItem(page, 0)
  const vivid = (await doc(page)).items[0].photoId
  await page.getByTestId('adjust-preset-vivid').click()
  await expect.poll(async () => (await doc(page)).items[0].filter).toBe('vivid')
  await page.getByTestId('rail-text').click()
  await page.getByTestId('text-add-heading').click()
  await expect.poll(async () => (await doc(page)).items.filter((i) => i.kind === 'text')).toHaveLength(1)
  await page.keyboard.press('Escape')
  const text = (await doc(page)).items.find((i) => i.kind === 'text')!

  await page.getByTestId('slide-add').click()
  await page.getByTestId('slide-add').click()
  await expect(page.getByTestId('relayout-go')).toHaveText('Re-layout for 6 slides')
  const kept = await doc(page)
  await page.getByTestId('relayout-go').click()
  await expect(page.getByTestId('relayout-prompt')).toBeHidden()

  const after = await doc(page)
  expect(after.slides).toBe(6)
  expect(after.templateRef?.templateId).toBe(templateId)
  expect(after.items.find((i) => i.id === text.id)).toMatchObject({ x: text.x, y: text.y, text: text.text })
  expect(after.items.find((i) => i.photoId === vivid)?.filter).toBe('vivid')
  const photos = after.items.filter((i) => i.kind === 'photo')
  expect(photos.map((i) => i.photoId).sort()).toEqual(kept.items.filter((i) => i.kind === 'photo').map((i) => i.photoId).sort())
  expect(Math.max(...photos.map((i) => i.x + i.width))).toBeGreaterThan(5 * 1080)

  await page.getByTestId('undo').click()
  await expect.poll(async () => where(await doc(page))).toEqual(where(kept))
})

test('keep my layout leaves every item where it was', async ({ page }) => {
  await themedTenOnFour(page)
  const before = await doc(page)
  await page.getByTestId('slide-add').click()
  await page.getByTestId('relayout-keep').click()
  await expect(page.getByTestId('relayout-prompt')).toBeHidden()
  const after = await doc(page)
  expect(after.slides).toBe(5)
  expect(where(after)).toEqual(where(before))
})

test('a saved template fills 7 photos into a 10 slot layout in a new project', async ({ page }) => {
  await themedTenOnFour(page)
  await page.getByTestId('tpl-save-open').click()
  await page.getByTestId('tpl-save-name').fill('Ten grid')
  await page.getByTestId('tpl-save-go').click()
  await expect(page.getByTestId('tpl-filter-mine')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('[data-testid^="tpl-user:"]')).toHaveCount(1)

  await newProjectWith(page, ten.slice(0, 7))
  await page.getByTestId('slide-add').click()
  await page.getByTestId('tpl-filter-mine').click()
  const tpl = page.locator('[data-testid^="tpl-user:"]')
  await expect(tpl).toHaveAttribute('title', 'Ten grid')
  await tpl.click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toMatch(/^user:/)
  const frames = (await doc(page)).items.filter((i) => i.kind === 'photo')
  expect(frames).toHaveLength(10)
  expect(frames.filter((i) => i.photoId)).toHaveLength(7)
  expect(new Set(frames.map((i) => i.photoId).filter(Boolean)).size).toBe(7)

  await tpl.hover()
  await page.locator('[data-testid^="tpl-delete-user:"]').click()
  await expect(tpl).toHaveCount(0)
})

test('4 to 3 slides parks items, exports 3 slides and a parked item drags back', async ({ page }) => {
  await themedTenOnFour(page)
  const before = await doc(page)
  await page.getByTestId('slide-remove').click()
  await page.getByTestId('relayout-keep').click()
  const after = await doc(page)
  expect(where(after)).toEqual(where(before))
  const parked = after.items.findIndex((i) => i.x >= 3 * 1080)
  expect(parked).toBeGreaterThanOrEqual(0)
  expect(await page.evaluate(() => (window as unknown as { Konva: { stages: { find(s: string): unknown[] }[] } }).Konva.stages[0].find('.parked-strip').length)).toBe(1)

  const zip = await exportPng(page)
  expect(Object.keys(zip).sort()).toEqual(['01.png', '02.png', '03.png'])

  const from = await itemCenterOnScreen(page, parked)
  const scale = await page.evaluate(() => (window as unknown as { __editorViewport: { scale: number } }).__editorViewport.scale)
  const dx = (after.items[parked].x - 2 * 1080) * scale
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(from.x - dx / 2, from.y, { steps: 5 })
  await page.mouse.move(from.x - dx, from.y, { steps: 5 })
  await page.mouse.up()
  await expect.poll(async () => (await doc(page)).items[parked].x).toBeLessThan(3 * 1080)
})
