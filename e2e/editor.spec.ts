import { expect, test } from '@playwright/test'
import { dragItem, itemCornerOnScreen, newProjectWith, resetDb, selectItem, state } from './helpers'

const three = ['tests/fixtures/red.jpg', 'tests/fixtures/gradient.jpg', 'tests/fixtures/split.png']
const four = [...three, 'tests/fixtures/red.png']

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

test('photos-first strip renders one node per photo across slides', async ({ page }) => {
  await newProjectWith(page, three)
  const s = await state(page)
  expect(s.doc.slides).toBe(2)
  expect(s.doc.items).toHaveLength(3)
  await page.getByTestId('rail-photos').click()
  await expect(page.getByTestId('photo-thumb')).toHaveCount(3)
})

test('drag moves item and undo restores in one step', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  const before = (await state(page)).doc.items[0].x
  await dragItem(page, 0, { dx: 120, dy: 0 })
  await expect.poll(async () => (await state(page)).doc.items[0].x).toBeGreaterThan(before)
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await state(page)).doc.items[0].x).toBe(before)
})

test('properties panel edits rotation', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await selectItem(page, 0)
  await page.getByTestId('prop-rotation').fill('15')
  await page.keyboard.press('Enter')
  await expect.poll(async () => (await state(page)).doc.items[0].rotation).toBe(15)
})

test('removing slides parks items, undo restores', async ({ page }) => {
  await newProjectWith(page, four)
  await page.getByTestId('slide-remove').click()
  const s = await state(page)
  expect(s.doc.slides).toBe(1)
  expect(s.doc.items).toHaveLength(4)
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await state(page)).doc.slides).toBe(2)
})

test('slide count clamps at 20', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  for (let i = 0; i < 25; i++) {
    if (await page.getByTestId('slide-add').isDisabled()) break
    await page.getByTestId('slide-add').click()
  }
  expect((await state(page)).doc.slides).toBe(20)
  await expect(page.getByTestId('slide-add')).toBeDisabled()
  await expect(page.getByTestId('slide-count')).toHaveText('20')
})

test('edits survive reload', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await selectItem(page, 0)
  await page.keyboard.press('Shift+ArrowRight')
  await expect(page.getByTestId('save-status')).toHaveText('Saved')
  const x = (await state(page)).doc.items[0].x
  await page.reload()
  await expect.poll(async () => (await state(page)).doc.items[0].x).toBe(x)
})

test('reload within debounce window keeps the edit', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await selectItem(page, 0)
  await page.keyboard.press('Shift+ArrowRight')
  const x = (await state(page)).doc.items[0].x
  await page.reload()
  await expect.poll(async () => (await state(page)).doc.items[0].x).toBe(x)
})

test('format change to square keeps layout scaled', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('format-select').selectOption('square')
  const s = await state(page)
  expect(s.doc.format).toBe('square')
  expect(s.doc.items[0].height).toBeLessThanOrEqual(1080)
})

test('delete key removes selection and duplicate copies it', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await selectItem(page, 0)
  await page.keyboard.press('ControlOrMeta+d')
  await expect.poll(async () => (await state(page)).doc.items.length).toBe(2)
  await page.keyboard.press('Delete')
  await expect.poll(async () => (await state(page)).doc.items.length).toBe(1)
})

test('rename from top bar persists', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('topbar-name').fill('Goa dump')
  await page.keyboard.press('Enter')
  await expect.poll(async () => (await state(page)).doc.name).toBe('Goa dump')
})

test('add photos from panel and drop file on stage', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('rail-photos').click()
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('add-photos').click()
  await (await chooser).setFiles(['tests/fixtures/gradient.jpg'])
  await expect(page.getByTestId('photo-thumb')).toHaveCount(2)
  const bytes = await page.evaluate(async () => [...new Uint8Array(await (await fetch('/tests/fixtures/split.png')).arrayBuffer())])
  const dt = await page.evaluateHandle((b) => {
    const d = new DataTransfer()
    d.items.add(new File([new Uint8Array(b)], 'split.png', { type: 'image/png' }))
    return d
  }, bytes)
  await page.dispatchEvent('[data-testid="stage"]', 'drop', { dataTransfer: dt, clientX: 400, clientY: 300 })
  await expect.poll(async () => (await state(page)).doc.items.length).toBe(2)
  await expect(page.getByTestId('photo-thumb')).toHaveCount(3)
})

test('unknown project shows not found', async ({ page }) => {
  await page.goto('/p/does-not-exist')
  await expect(page.getByText('Project not found')).toBeVisible()
  await expect(page.getByText('Project not found')).toHaveCSS('text-align', 'center')
})

test('corner handle resizes and dragging past the opposite corner never collapses the photo', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('zoom-out').click()
  await selectItem(page, 0)
  const before = (await state(page)).doc.items[0]
  const br = await itemCornerOnScreen(page, 0, 'br')
  await page.mouse.move(br.x, br.y)
  await page.mouse.down()
  await page.mouse.move(br.x + 40, br.y + 40, { steps: 5 })
  await page.mouse.up()
  await expect.poll(async () => (await state(page)).doc.items[0].width).toBeGreaterThan(before.width)
  const grown = (await state(page)).doc.items[0]
  const br2 = await itemCornerOnScreen(page, 0, 'br')
  const tl = await itemCornerOnScreen(page, 0, 'tl')
  await page.mouse.move(br2.x, br2.y)
  await page.mouse.down()
  await page.mouse.move(tl.x - 60, tl.y - 60, { steps: 10 })
  await page.mouse.up()
  const after = (await state(page)).doc.items[0]
  expect(after.width).toBeGreaterThan(9)
  expect(after.height).toBeGreaterThan(9)
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await state(page)).doc.items[0].width).toBeCloseTo(grown.width, 0)
})

test('canvas refits when the window is resized', async ({ page }) => {
  await page.setViewportSize({ width: 1400, height: 900 })
  await newProjectWith(page, four)
  await state(page)
  await page.setViewportSize({ width: 1000, height: 800 })
  await expect
    .poll(async () => {
      const vp = await page.evaluate(() => (window as unknown as { __editorViewport: { x: number; scale: number } }).__editorViewport)
      const box = (await page.getByTestId('stage').boundingBox())!
      return vp.x >= 0 && vp.x + 2160 * vp.scale <= box.width
    })
    .toBe(true)
})
