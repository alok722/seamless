import { expect, test, type Page } from '@playwright/test'
import { newProjectWith, resetDb, selectItem, state } from './helpers'

const three = ['tests/fixtures/red.jpg', 'tests/fixtures/red.jpg', 'tests/fixtures/red.jpg']

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

async function stagePixel(page: Page, cx: number, cy: number) {
  return page.evaluate(
    ([x, y]) => {
      const w = window as unknown as {
        Konva: { stages: { toCanvas(o: { pixelRatio: number }): HTMLCanvasElement }[] }
        __editorViewport: { x: number; y: number; scale: number }
      }
      const vp = w.__editorViewport
      const c = w.Konva.stages[0].toCanvas({ pixelRatio: 1 })
      const d = c.getContext('2d')!.getImageData(Math.round(vp.x + x * vp.scale), Math.round(vp.y + y * vp.scale), 1, 1).data
      return [d[0], d[1], d[2]]
    },
    [cx, cy],
  )
}

test('corner radius slider rounds the frame', async ({ page }) => {
  await newProjectWith(page, three)
  await selectItem(page, 1)
  await page.getByTestId('prop-radius').fill('200')
  await expect.poll(async () => (await state(page)).doc.items[1]).toMatchObject({ cornerRadius: 200 })
  await page.keyboard.press('Escape')
  const it = (await state(page)).doc.items[1]
  await expect.poll(() => stagePixel(page, it.x + 20, it.y + 20)).toEqual([255, 255, 255])
  const mid = await stagePixel(page, it.x + it.width / 2 + 60, it.y + it.height / 2)
  expect(mid[0]).toBeGreaterThan(200)
  expect(mid[1]).toBeLessThan(60)
})

test('background panel gradient applies and undoes', async ({ page }) => {
  await newProjectWith(page, three)
  await page.getByTestId('rail-background').click()
  await page.getByTestId('bg-gradient-0').click()
  await expect.poll(async () => ((await state(page)).doc as unknown as { background: { kind: string } }).background.kind).toBe('linear')
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => ((await state(page)).doc as unknown as { background: { kind: string } }).background.kind).toBe('solid')
})

test('blurred photo background', async ({ page }) => {
  await newProjectWith(page, three)
  await page.getByTestId('rail-background').click()
  await page.getByTestId('bg-photo-0').click()
  await expect.poll(async () => ((await state(page)).doc as unknown as { background: { kind: string } }).background.kind).toBe('photo')
})

test('solid swatch changes the canvas colour', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await selectItem(page, 0)
  await page.keyboard.press('Delete')
  await page.getByTestId('rail-background').click()
  await page.getByTestId('bg-solid-6').click()
  await expect.poll(() => stagePixel(page, 5, 5)).toEqual([17, 17, 17])
})

test('each keyboard step on a slider is its own undo step, and undo works while the slider has focus', async ({ page }) => {
  await newProjectWith(page, three)
  await selectItem(page, 1)
  await page.getByTestId('prop-radius').focus()
  for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowRight')
  await expect.poll(async () => (await state(page)).doc.items[1]).toMatchObject({ cornerRadius: 3 })
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await state(page)).doc.items[1]).toMatchObject({ cornerRadius: 2 })
})

test('picking a colour is one undo step without leaving the picker', async ({ page }) => {
  await newProjectWith(page, three)
  await page.getByTestId('rail-background').click()
  await page.getByTestId('bg-solid-custom').focus()
  await page.getByTestId('bg-solid-custom').evaluate((el: HTMLInputElement) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    for (const v of ['#880000', '#ff0000']) {
      set.call(el, v)
      el.dispatchEvent(new Event('input', { bubbles: true }))
    }
    el.dispatchEvent(new Event('change', { bubbles: true }))
  })
  await expect.poll(async () => ((await state(page)).doc as unknown as { background: { color: string } }).background.color).toBe('#ff0000')
  await expect(page.getByTestId('undo')).toBeEnabled()
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => ((await state(page)).doc as unknown as { background: { color: string } }).background.color).toBe('#ffffff')
})
