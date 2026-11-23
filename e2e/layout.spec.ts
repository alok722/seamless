import { unzipSync } from 'fflate'
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { dragItem, itemCenterOnScreen, newProjectWith, resetDb, selectItem, state } from './helpers'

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

async function dragRightEdgeNearCut(page: Page, free: boolean) {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('slide-add').click()
  await expect.poll(async () => (await state(page)).doc.slides).toBe(2)
  await place(page, 0, { x: 100, y: 200, width: 400, height: 300 })
  await page.keyboard.press('ControlOrMeta+0')
  const k = await scale(page)
  const c = await itemCenterOnScreen(page, 0)
  const dx = (1080 - 500) * k - 3
  await page.mouse.move(c.x, c.y)
  if (free) await page.keyboard.down('ControlOrMeta')
  await page.mouse.down()
  await page.mouse.move(c.x + dx / 2, c.y, { steps: 5 })
  await page.mouse.move(c.x + dx, c.y, { steps: 5 })
  const guides = await guideCount(page)
  await page.mouse.up()
  if (free) await page.keyboard.up('ControlOrMeta')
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

test('holding Cmd or Ctrl disables snapping', async ({ page }) => {
  const r = await dragRightEdgeNearCut(page, true)
  expect(Math.abs(r.right - 1080)).toBeGreaterThan(1)
  expect(r.guides).toBe(0)
})

const three = ['tests/fixtures/red.jpg', 'tests/fixtures/gradient.jpg', 'tests/fixtures/split.png']

async function marqueeAll(page: Page) {
  const box = (await page.getByTestId('stage').boundingBox())!
  await page.mouse.move(box.x + 4, box.y + 4)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 })
  await page.mouse.move(box.x + box.width - 4, box.y + box.height - 4, { steps: 4 })
  await page.mouse.up()
}

test('marquee selects three items, group then drag moves all in one undo step', async ({ page }) => {
  await newProjectWith(page, three)
  await expect.poll(async () => (await state(page)).doc.items.length).toBe(3)
  await page.keyboard.press('ControlOrMeta+0')
  await marqueeAll(page)
  await expect.poll(async () => (await state(page)).selectedIds.length).toBe(3)
  await page.keyboard.press('ControlOrMeta+g')
  await expect.poll(async () => new Set((await state(page)).doc.items.map((i) => (i as { groupId?: string }).groupId)).size).toBe(1)
  expect((await state(page)).doc.items[0]).toHaveProperty('groupId')
  await page.keyboard.press('Escape')
  const before = (await state(page)).doc.items.map((i) => [i.id, i.x, i.y] as const)
  await dragItem(page, 0, { dx: 90, dy: 30 })
  await expect.poll(async () => (await state(page)).doc.items.find((i) => i.id === before[0][0])!.x).not.toBe(before[0][1])
  const after = (await state(page)).doc.items
  const dxs = before.map(([id, x]) => after.find((i) => i.id === id)!.x - x)
  expect(dxs.every((d) => Math.abs(d - dxs[0]) < 1e-6 && d > 0)).toBe(true)
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await state(page)).doc.items.map((i) => [i.id, i.x, i.y])).toEqual(expect.arrayContaining(before.map((b) => [...b])))
})

test('shift-click adds to the selection', async ({ page }) => {
  await newProjectWith(page, three)
  await selectItem(page, 0)
  const c = await itemCenterOnScreen(page, 1)
  await page.keyboard.down('Shift')
  await page.mouse.click(c.x, c.y)
  await page.keyboard.up('Shift')
  await expect.poll(async () => (await state(page)).selectedIds.length).toBe(2)
})

test('copy and paste lands offset by 40 px', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await selectItem(page, 0)
  await page.keyboard.press('ControlOrMeta+c')
  await page.keyboard.press('ControlOrMeta+v')
  await expect.poll(async () => (await state(page)).doc.items.length).toBe(2)
  const [a, b] = (await state(page)).doc.items
  expect([b.x - a.x, b.y - a.y]).toEqual([40, 40])
  expect(b.photoId).toBe(a.photoId)
  expect((await state(page)).selectedIds).toEqual([b.id])
})

test('the context menu deletes an item', async ({ page }) => {
  await newProjectWith(page, three)
  const c = await itemCenterOnScreen(page, 1)
  await page.mouse.click(c.x, c.y, { button: 'right' })
  await expect(page.getByRole('menu')).toBeVisible()
  await page.getByTestId('ctx-delete').click()
  await expect.poll(async () => (await state(page)).doc.items.length).toBe(2)
  await expect(page.getByRole('menu')).toHaveCount(0)
})

test('Cmd+A selects all and Cmd+L locks so drag does not move', async ({ page }) => {
  await newProjectWith(page, three)
  const box = (await page.getByTestId('stage').boundingBox())!
  await page.mouse.click(box.x + 3, box.y + 3)
  await page.keyboard.press('ControlOrMeta+a')
  await expect.poll(async () => (await state(page)).selectedIds.length).toBe(3)
  await page.keyboard.press('ControlOrMeta+l')
  await expect.poll(async () => (await state(page)).doc.items.every((i) => (i as { locked?: boolean }).locked)).toBe(true)
  const x = (await state(page)).doc.items[0].x
  await dragItem(page, 0, { dx: 80, dy: 0 })
  await page.waitForTimeout(200)
  expect((await state(page)).doc.items[0].x).toBe(x)
})

type Flags = { hidden?: boolean; locked?: boolean; name?: string }
const flags = async (page: Page, i: number) => (await state(page)).doc.items[i] as unknown as Flags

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

test('hiding an item in Layers skips it in export', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('rail-layers').click()
  await expect(page.getByTestId('layer-row')).toHaveCount(1)
  const it = (await state(page)).doc.items[0]
  const [before] = await exportPng(page)
  expect((await pixel(page, before, Math.round(it.x + it.width / 2), Math.round(it.y + it.height / 2)))[1]).toBeLessThan(60)
  await page.getByTestId('layer-hide').click()
  await expect.poll(async () => (await flags(page, 0)).hidden).toBe(true)
  const [after] = await exportPng(page)
  expect((await pixel(page, after, Math.round(it.x + it.width / 2), Math.round(it.y + it.height / 2)))[1]).toBeGreaterThan(150)
})

test('a layer locked in Layers ignores canvas drags but its row still selects it', async ({ page }) => {
  await newProjectWith(page, three)
  await page.getByTestId('rail-layers').click()
  const row = page.getByTestId('layer-row').last()
  await row.getByTestId('layer-lock').click()
  await expect.poll(async () => (await flags(page, 0)).locked).toBe(true)
  const { id, x } = (await state(page)).doc.items[0]
  await dragItem(page, 0, { dx: 80, dy: 0 })
  await page.waitForTimeout(200)
  expect((await state(page)).doc.items[0].x).toBe(x)
  await row.getByTestId('layer-name').click()
  await expect.poll(async () => (await state(page)).selectedIds).toEqual([id])
})

test('dragging a layer row reorders z-order in one undo step', async ({ page }) => {
  await newProjectWith(page, three)
  await page.getByTestId('rail-layers').click()
  const ids = (await state(page)).doc.items.map((i) => i.id)
  const rows = page.getByTestId('layer-row')
  await expect(rows).toHaveCount(3)
  await rows.nth(2).dragTo(rows.nth(0), { targetPosition: { x: 40, y: 3 } })
  await expect.poll(async () => (await state(page)).doc.items.map((i) => i.id)).toEqual([ids[1], ids[2], ids[0]])
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await state(page)).doc.items.map((i) => i.id)).toEqual(ids)
})

test('double-click renames a layer', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('rail-layers').click()
  await page.getByTestId('layer-name').dblclick()
  await page.getByTestId('layer-name-input').fill('Hero shot')
  await page.keyboard.press('Enter')
  await expect.poll(async () => (await flags(page, 0)).name).toBe('Hero shot')
  await expect(page.getByTestId('layer-name')).toHaveText('Hero shot')
})

test('a flipped photo pans with the pointer in crop mode', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/gradient.jpg'])
  await place(page, 0, { x: 300, y: 300, width: 300, height: 600 })
  await selectItem(page, 0)
  await page.getByTestId('prop-flip-photo').check()
  await expect.poll(async () => ((await state(page)).doc.items[0] as unknown as { flipX?: boolean }).flipX).toBe(true)
  await page.getByTestId('prop-reposition').click()
  const focusX = async () => ((await state(page)).doc.items[0] as unknown as { crop: { focusX: number } }).crop.focusX
  const before = await focusX()
  const c = await itemCenterOnScreen(page, 0)
  await page.mouse.move(c.x, c.y)
  await page.mouse.down()
  await page.mouse.move(c.x + 20, c.y, { steps: 4 })
  await page.mouse.up()
  await expect.poll(focusX).toBeGreaterThan(before)
})

test('align bar aligns one item to its slide and several to each other', async ({ page }) => {
  await newProjectWith(page, three)
  await place(page, 0, { x: 100, y: 200, width: 400, height: 300 })
  await selectItem(page, 0)
  await page.getByTestId('align-left').click()
  await expect.poll(async () => (await state(page)).doc.items[0].x).toBe(0)
  await page.getByTestId('align-bottom').click()
  await expect.poll(async () => (await state(page)).doc.items[0].y).toBe(1050)
  await page.keyboard.press('ControlOrMeta+a')
  await expect.poll(async () => (await state(page)).selectedIds.length).toBe(3)
  await page.getByTestId('align-top').click()
  await expect.poll(async () => new Set((await state(page)).doc.items.map((i) => Math.round(i.y))).size).toBe(1)
})
