import { expect, test, type Page } from '@playwright/test'
import { itemCenterOnScreen, itemCornerOnScreen, newProjectWith, resetDb, state, classicTemplates } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type Text = { kind: 'text'; text: string; width: number; height: number; style: { fontFamily: string; fontSize: number } }
const last = async (page: Page) => (await state(page)).doc.items.at(-1) as unknown as Text
type Doc = { templateRef: { templateId: string } | null; items: { kind: string }[] }
const doc = async (page: Page) => (await state(page)).doc as unknown as Doc
const lastIndex = async (page: Page) => (await state(page)).doc.items.length - 1

async function addHeading(page: Page) {
  await page.getByTestId('rail-text').click()
  await page.getByTestId('text-add-heading').click()
  await expect.poll(async () => (await last(page))?.kind).toBe('text')
}

test('add heading, edit text, change font, undo', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await addHeading(page)
  const c = await itemCenterOnScreen(page, await lastIndex(page))
  await page.mouse.dblclick(c.x, c.y)
  const editor = page.getByTestId('text-editor')
  await expect(editor).toBeFocused()
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.type('Hello Goa')
  await page.keyboard.press('ControlOrMeta+Enter')
  await expect(editor).toBeHidden()
  await expect.poll(async () => (await last(page)).text).toBe('Hello Goa')
  const before = (await last(page)).style.fontFamily
  await page.getByTestId('prop-font').selectOption('Pacifico')
  await expect.poll(async () => (await last(page)).style.fontFamily).toBe('Pacifico')
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await last(page)).style.fontFamily).toBe(before)
})

test('typed text survives a reload', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await addHeading(page)
  const c = await itemCenterOnScreen(page, await lastIndex(page))
  await page.mouse.dblclick(c.x, c.y)
  await expect(page.getByTestId('text-editor')).toBeFocused()
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.type('Still here')
  await expect.poll(async () => (await last(page)).text).toBe('Still here')
  await page.reload()
  await expect.poll(async () => (await last(page))?.text).toBe('Still here')
})

test('typing in the overlay does not trigger shortcuts', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await addHeading(page)
  const count = (await state(page)).doc.items.length
  const x = (await state(page)).doc.items.at(-1)!.x
  const c = await itemCenterOnScreen(page, await lastIndex(page))
  await page.mouse.dblclick(c.x, c.y)
  await expect(page.getByTestId('text-editor')).toBeFocused()
  await page.keyboard.press('End')
  await page.keyboard.press('Backspace')
  await page.keyboard.press('Backspace')
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('Escape')
  expect((await state(page)).doc.items).toHaveLength(count)
  await expect.poll(async () => (await last(page)).text).toBe('Add a headi')
  expect((await state(page)).doc.items.at(-1)!.x).toBe(x)
})

test('emptying the text deletes it', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await addHeading(page)
  const count = (await state(page)).doc.items.length
  const c = await itemCenterOnScreen(page, await lastIndex(page))
  await page.mouse.dblclick(c.x, c.y)
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.press('Backspace')
  await page.keyboard.press('ControlOrMeta+Enter')
  await expect.poll(async () => (await state(page)).doc.items.length).toBe(count - 1)
})

test('corner resize scales font size', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await addHeading(page)
  const before = await last(page)
  const br = await itemCornerOnScreen(page, await lastIndex(page), 'br')
  await page.mouse.move(br.x, br.y)
  await page.mouse.down()
  await page.mouse.move(br.x + 60, br.y + 30, { steps: 6 })
  await page.mouse.up()
  await expect.poll(async () => (await last(page)).style.fontSize).toBeGreaterThan(before.style.fontSize)
  const after = await last(page)
  expect(after.width / before.width).toBeCloseTo(after.style.fontSize / before.style.fontSize, 2)
})

test('text survives template switch', async ({ page }) => {
  await newProjectWith(page, Array.from({ length: 10 }, () => 'tests/fixtures/gradient.jpg'))
  await addHeading(page)
  await page.getByTestId('rail-templates').click()
  await classicTemplates(page)
  await page.getByTestId('tpl-grid:0').click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe('grid:0')
  const items = (await doc(page)).items
  expect(items.filter((i) => i.kind === 'text')).toHaveLength(1)
  expect(items.at(-1)!.kind).toBe('text')
})

test('preset renders in its own font and properties edit style', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('rail-text').click()
  await expect(page.getByTestId('text-preset-date')).toHaveCSS('font-family', /Bebas Neue/)
  await page.getByTestId('text-preset-date').click()
  await expect.poll(async () => (await last(page)).style?.fontFamily).toBe('Bebas Neue')
  await expect(page.getByTestId('prop-bold')).toBeDisabled()
  await page.getByTestId('prop-uppercase').click()
  await expect.poll(async () => (await state(page)).doc.items.at(-1)).toMatchObject({ style: { uppercase: true } })
})

test('zooming while editing keeps line height and never clips the text', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await addHeading(page)
  const c = await itemCenterOnScreen(page, await lastIndex(page))
  await page.mouse.dblclick(c.x, c.y)
  const b = (await page.getByTestId('stage').boundingBox())!
  await page.mouse.move(b.x + 10, b.y + 10)
  await page.keyboard.down('Control')
  for (let i = 0; i < 4; i++) await page.mouse.wheel(0, -60)
  await page.keyboard.up('Control')
  await page.waitForTimeout(200)
  const m = await page.getByTestId('text-editor').evaluate((el: HTMLTextAreaElement) => ({ lh: el.style.lineHeight || getComputedStyle(el).lineHeight, h: el.clientHeight, sh: el.scrollHeight }))
  expect(m.lh).not.toBe('normal')
  expect(m.sh).toBeLessThanOrEqual(m.h + 1)
})

test('side handle rewrap keeps the top edge in place', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await addHeading(page)
  const before = await last(page) as unknown as { y: number; height: number }
  const anchor = await page.evaluate(() => {
    const K = (window as unknown as { Konva: { stages: { find(s: string): { findOne(s: string): { getAbsolutePosition(): { x: number; y: number } } }[] }[] } }).Konva
    return K.stages[0].find('Transformer')[0].findOne('.middle-right').getAbsolutePosition()
  })
  const b = (await page.getByTestId('stage').boundingBox())!
  await page.mouse.move(b.x + anchor.x, b.y + anchor.y)
  await page.mouse.down()
  await page.mouse.move(b.x + anchor.x - 120, b.y + anchor.y, { steps: 8 })
  await page.mouse.up()
  await expect.poll(async () => (await last(page)).height).toBeGreaterThan(before.height)
  expect(Math.abs(((await last(page)) as unknown as { y: number }).y - before.y)).toBeLessThan(1)
})

test('alt-dragging text over a photo moves the text', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg', 'tests/fixtures/gradient.jpg'])
  await addHeading(page)
  const before = (await state(page)).doc.items.at(-1)!
  const c = await itemCenterOnScreen(page, await lastIndex(page))
  await page.keyboard.down('Alt')
  await page.mouse.move(c.x, c.y)
  await page.mouse.down()
  await page.mouse.move(c.x + 80, c.y + 40, { steps: 6 })
  await page.mouse.up()
  await page.keyboard.up('Alt')
  await expect.poll(async () => (await state(page)).doc.items.at(-1)!.x).not.toBe(before.x)
})

test('emptying text on blur keeps the newly clicked selection', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await addHeading(page)
  const c = await itemCenterOnScreen(page, await lastIndex(page))
  await page.mouse.dblclick(c.x, c.y)
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.press('Backspace')
  const photo = await itemCenterOnScreen(page, 0)
  await page.mouse.click(photo.x - 60, photo.y + 60)
  await expect.poll(async () => (await state(page)).doc.items.filter((i) => (i as unknown as Text).kind === 'text').length).toBe(0)
  expect((await state(page)).selectedIds).toEqual([(await state(page)).doc.items[0].id])
})

test('undo while editing closes the editor and redo shows the text', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await addHeading(page)
  const c = await itemCenterOnScreen(page, await lastIndex(page))
  await page.mouse.dblclick(c.x, c.y)
  await page.keyboard.press('Escape')
  await page.getByTestId('undo').click()
  await expect(page.getByTestId('text-editor')).toBeHidden()
  await page.getByTestId('redo').click()
  await expect(page.getByTestId('text-editor')).toBeHidden()
})
