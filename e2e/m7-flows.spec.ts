import { expect, test, type Page } from '@playwright/test'
import { exportPng, itemCenterOnScreen, newProjectWith, resetDb, selectItem, state, classicTemplates } from './helpers'

const ten = Array.from({ length: 10 }, () => 'tests/fixtures/gradient.jpg')

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type Item = { id: string; kind: string; photoId: string | null; x: number; y: number; width: number; filter?: string; text?: string }
type Doc = { id: string; slides: number; templateRef: { templateId: string } | null; items: Item[] }
const doc = async (page: Page) => (await state(page)).doc as unknown as Doc
const where = (d: Doc) => d.items.map((i) => `${i.id}@${Math.round(i.x)},${Math.round(i.y)}`)

async function themedTenOnFour(page: Page) {
  await newProjectWith(page, ten)
  await classicTemplates(page)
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
  await classicTemplates(page)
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

test('dragging the third photo snaps its gap to the first gap and shows both gaps', async ({ page }) => {
  await newProjectWith(page, ten.slice(0, 3))
  await classicTemplates(page)
  await page.getByTestId('tpl-filter-film').click()
  await page.getByTestId('tpl-film:0').click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe('film:0')
  const photos = (await doc(page)).items.filter((i) => i.kind === 'photo').sort((a, b) => a.x - b.x)
  const gap = photos[1].x - (photos[0].x + photos[0].width)
  const third = (await doc(page)).items.findIndex((i) => i.id === photos[2].id)
  await selectItem(page, third)
  for (let i = 0; i < 20; i++) await page.keyboard.press('Shift+ArrowRight')
  await expect.poll(async () => (await doc(page)).items[third].x).toBeCloseTo(photos[2].x + 200, 3)

  const scale = await page.evaluate(() => (window as unknown as { __editorViewport: { scale: number } }).__editorViewport.scale)
  const from = await itemCenterOnScreen(page, third)
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(from.x - 100 * scale, from.y, { steps: 4 })
  await page.mouse.move(from.x - 192 * scale, from.y, { steps: 4 })
  const markers = await page.evaluate(() => (window as unknown as { Konva: { stages: { find(s: string): unknown[] }[] } }).Konva.stages[0].find('.snap-spacing').length)
  await page.mouse.up()
  expect(markers).toBe(2)
  const after = (await doc(page)).items[third]
  expect(after.x - (photos[1].x + photos[1].width)).toBeCloseTo(gap, 3)
})

async function importBackupFile(page: Page, file: string) {
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('import-backup').click()
  await (await chooser).setFiles(file)
}

test('a backup imported twice gives two independent projects', async ({ page }) => {
  await newProjectWith(page, ten.slice(0, 3))
  const original = await doc(page)
  await page.goto('/')
  const dl = page.waitForEvent('download')
  await page.getByTestId('card-backup').click()
  const download = await dl
  expect(download.suggestedFilename()).toBe('Untitled.seamless')
  const file = (await download.path())!
  await importBackupFile(page, file)
  await expect(page.getByTestId('project-card')).toHaveCount(2)
  await importBackupFile(page, file)
  await expect(page.getByTestId('project-card')).toHaveCount(3)

  const hrefs = await page.locator('[data-testid="project-card"] .pcard__name').evaluateAll((els) => els.map((e) => e.getAttribute('href')!))
  const copies = hrefs.filter((h) => !h.endsWith(original.id))
  expect(copies).toHaveLength(2)

  await page.goto(copies[0])
  const a = await doc(page)
  expect(a.items).toHaveLength(original.items.length)
  expect(a.items.some((i) => original.items.some((j) => j.id === i.id || j.photoId === i.photoId))).toBe(false)
  await selectItem(page, 0)
  await page.keyboard.press('Delete')
  await expect.poll(async () => (await doc(page)).items.length).toBe(original.items.length - 1)
  await expect.poll(async () => (await state(page)).saveStatus).toBe('saved')
  await page.waitForTimeout(600)

  await page.goto(copies[1])
  const b = await doc(page)
  expect(b.items).toHaveLength(original.items.length)
  expect(b.items.filter((i) => i.photoId)).toHaveLength(3)
  expect(b.items.some((i) => a.items.some((j) => j.id === i.id || (i.photoId && j.photoId === i.photoId)))).toBe(false)
})

test('a damaged backup shows an error and adds nothing', async ({ page }) => {
  await page.goto('/')
  await importBackupFile(page, 'tests/fixtures/notes.pdf')
  await expect(page.getByTestId('backup-error')).toContainText('not a Seamless backup')
  await expect(page.getByTestId('project-card')).toHaveCount(0)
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
  await page.keyboard.down('Alt')
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(from.x - dx / 2, from.y, { steps: 5 })
  await page.mouse.move(from.x - dx, from.y, { steps: 5 })
  await page.mouse.up()
  await page.keyboard.up('Alt')
  await expect.poll(async () => (await doc(page)).items[parked].x).toBeLessThan(3 * 1080)
})

test('undoing the slide change withdraws the re-layout offer', async ({ page }) => {
  await themedTenOnFour(page)
  await page.getByTestId('slide-add').click()
  await expect(page.getByTestId('relayout-prompt')).toBeVisible()
  await page.getByTestId('undo').click()
  await expect.poll(async () => (await doc(page)).slides).toBe(4)
  await expect(page.getByTestId('relayout-prompt')).toBeHidden()
})
