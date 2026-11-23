import { expect, test, type Page } from '@playwright/test'
import { itemCenterOnScreen, itemCornerOnScreen, newProjectWith, resetDb, state } from './helpers'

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
  await expect.poll(async () => (await last(page)).style.fontFamily).toBe('Bebas Neue')
  await expect(page.getByTestId('prop-bold')).toBeDisabled()
  await page.getByTestId('prop-uppercase').click()
  await expect.poll(async () => (await state(page)).doc.items.at(-1)).toMatchObject({ style: { uppercase: true } })
})
