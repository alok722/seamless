import { expect, test, type Page } from '@playwright/test'
import { itemCenterOnScreen, newProjectWith, resetDb, state } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

async function place(page: Page, index: number, geo: { x: number; y: number; width: number; height: number }) {
  await page.evaluate(
    ([i, g]) => {
      const s = (window as unknown as { __editor: { getState(): { doc: { items: { id: string }[] }; updateItem(id: string, p: object): void } } }).__editor.getState()
      s.updateItem(s.doc.items[i as number].id, g as object)
    },
    [index, geo] as const,
  )
}

async function scale(page: Page) {
  return page.evaluate(() => (window as unknown as { __editorViewport: { scale: number } }).__editorViewport.scale)
}

const guideCount = (page: Page) =>
  page.evaluate(() => (window as unknown as { Konva: { stages: { find(s: string): unknown[] }[] } }).Konva.stages.reduce((n, st) => n + st.find('.snap-guide').length, 0))

async function dragRightEdgeNearCut(page: Page, alt: boolean) {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('slide-add').click()
  await expect.poll(async () => (await state(page)).doc.slides).toBe(2)
  await place(page, 0, { x: 100, y: 200, width: 400, height: 300 })
  await page.keyboard.press('ControlOrMeta+0')
  const k = await scale(page)
  const c = await itemCenterOnScreen(page, 0)
  const dx = (1080 - 500) * k - 3
  await page.mouse.move(c.x, c.y)
  if (alt) await page.keyboard.down('Alt')
  await page.mouse.down()
  await page.mouse.move(c.x + dx / 2, c.y, { steps: 5 })
  await page.mouse.move(c.x + dx, c.y, { steps: 5 })
  const guides = await guideCount(page)
  await page.mouse.up()
  if (alt) await page.keyboard.up('Alt')
  await expect.poll(async () => (await state(page)).doc.items[0].x).not.toBe(100)
  const it = (await state(page)).doc.items[0]
  return { right: it.x + it.width, guides, after: await guideCount(page) }
}

test('dragging a photo near a cut snaps its edge exactly to the cut', async ({ page }) => {
  const r = await dragRightEdgeNearCut(page, false)
  expect(r.right).toBeCloseTo(1080, 6)
  expect(r.guides).toBeGreaterThan(0)
  expect(r.after).toBe(0)
})

test('holding Alt disables snapping', async ({ page }) => {
  const r = await dragRightEdgeNearCut(page, true)
  expect(Math.abs(r.right - 1080)).toBeGreaterThan(1)
  expect(r.guides).toBe(0)
})
