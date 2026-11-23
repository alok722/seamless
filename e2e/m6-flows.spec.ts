import { expect, test, type Page } from '@playwright/test'
import { exportPng, pngPixels, resetDb, stagePixel, state } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type Box = { kind: string; x: number; y: number; width: number; height: number }
const lastItem = async (page: Page) => (await state(page)).doc.items.at(-1) as unknown as Box & Record<string, unknown>
const slideX = (x: number) => x - Math.floor(x / 1080) * 1080
const slideFile = (x: number) => `${String(Math.floor(x / 1080) + 1).padStart(2, '0')}.png`

async function blank(page: Page) {
  await page.goto('/')
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.getByTestId('rail-elements').click()
}

test('arrow with a 12 px stroke exports', async ({ page }) => {
  await blank(page)
  await page.getByTestId('shape-arrow').click()
  await expect.poll(async () => (await lastItem(page))?.shape).toBe('arrow')
  await page.getByTestId('prop-shape-stroke-width').fill('12')
  await expect.poll(async () => (await lastItem(page)).stroke).toMatchObject({ width: 12 })
  const a = await lastItem(page)
  const x = slideX(a.x)
  const mid = a.y + a.height / 2
  const [line, head, above] = await pngPixels(page, (await exportPng(page))[slideFile(a.x)], [
    [x + a.width * 0.4, mid],
    [x + a.width - 30, mid - 12],
    [x + a.width * 0.4, mid - 12],
  ])
  expect(line[0]).toBeLessThan(80)
  expect(head[0]).toBeLessThan(80)
  expect(above[0]).toBeGreaterThan(200)
})

test('recoloured heart exports in its tint', async ({ page }) => {
  await blank(page)
  await page.getByTestId('sticker-pack-hearts').click()
  await page.getByTestId('sticker-heart').click()
  await expect.poll(async () => (await lastItem(page))?.kind).toBe('sticker')
  await page.getByTestId('prop-sticker-tint').fill('#00a0ff')
  await expect.poll(async () => (await lastItem(page)).tint).toBe('#00a0ff')
  const s = await lastItem(page)
  const [inside, outside] = await pngPixels(page, (await exportPng(page))[slideFile(s.x)], [
    [slideX(s.x) + s.width / 2, s.y + s.height * 0.55],
    [slideX(s.x) + 4, s.y + 4],
  ])
  expect(inside.slice(0, 3).every((v, i) => Math.abs(v - [0, 160, 255][i]) <= 3)).toBe(true)
  expect(outside.slice(0, 3)).toEqual([255, 255, 255])
})

async function addMySticker(page: Page, file: string) {
  await page.getByTestId('elements-tab-mine').click()
  await page.getByTestId('my-sticker-input').setInputFiles(file)
  await page.locator('[data-testid^="my-sticker-add-"]').last().click()
  await expect.poll(async () => ((await lastItem(page))?.ref as { set: string } | undefined)?.set).toBe('user')
  return lastItem(page)
}

const near = (a: number[], b: number[]) => b.every((v, i) => Math.abs(a[i] - v) <= 6)

test('uploaded PNG sticker renders after a reload', async ({ page }) => {
  await blank(page)
  const s = await addMySticker(page, 'tests/fixtures/red.png')
  const c = [s.x + s.width / 2, s.y + s.height / 2] as const
  await expect.poll(async () => near(await stagePixel(page, ...c), [255, 0, 0])).toBe(true)
  await page.reload()
  await expect.poll(async () => near(await stagePixel(page, ...c).catch(() => []), [255, 0, 0])).toBe(true)
})

test('a deleted sticker still exports in the project that uses it', async ({ page }) => {
  await blank(page)
  const s = await addMySticker(page, 'tests/fixtures/red.png')
  await page.locator('[data-testid^="my-sticker-delete-"]').click()
  await expect(page.locator('[data-testid^="my-sticker-add-"]')).toHaveCount(0)
  await page.reload()
  const [px] = await pngPixels(page, (await exportPng(page))[slideFile(s.x)], [[slideX(s.x) + s.width / 2, s.y + s.height / 2]])
  expect(near(px, [255, 0, 0])).toBe(true)
})

type Rect = [number, number, number, number]

async function pngInk(page: Page, png: Uint8Array, [x, y, w, h]: Rect) {
  return page.evaluate(
    async ([b, r]) => {
      const bmp = await createImageBitmap(new Blob([new Uint8Array(b as number[])], { type: 'image/png' }))
      const c = document.createElement('canvas')
      c.width = bmp.width
      c.height = bmp.height
      c.getContext('2d')!.drawImage(bmp, 0, 0)
      const [rx, ry, rw, rh] = [...r].map(Math.round)
      const d = c.getContext('2d')!.getImageData(rx, ry, rw, rh).data
      const box = [Infinity, -Infinity, Infinity, -Infinity]
      for (let j = 0; j < rh; j++)
        for (let i = 0; i < rw; i++) {
          const k = (j * rw + i) * 4
          if (d[k] < 100 && d[k + 1] < 100 && d[k + 2] < 100) box.splice(0, 4, Math.min(box[0], i), Math.max(box[1], i), Math.min(box[2], j), Math.max(box[3], j))
        }
      return box
    },
    [[...png], [x, y, w, h]] as const,
  )
}

async function stageInk(page: Page, [x, y, w, h]: Rect) {
  return page.evaluate(
    ([x, y, w, h]) => {
      const win = window as unknown as {
        Konva: { stages: { toCanvas(o: Record<string, number>): HTMLCanvasElement }[] }
        __editorViewport: { x: number; y: number; scale: number }
      }
      const vp = win.__editorViewport
      const c = win.Konva.stages[0].toCanvas({ x: vp.x + x * vp.scale, y: vp.y + y * vp.scale, width: w * vp.scale, height: h * vp.scale, pixelRatio: 1 / vp.scale })
      const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
      const box = [Infinity, -Infinity, Infinity, -Infinity]
      for (let j = 0; j < c.height; j++)
        for (let i = 0; i < c.width; i++) {
          const k = (j * c.width + i) * 4
          if (d[k + 3] > 128 && d[k] < 100 && d[k + 1] < 100 && d[k + 2] < 100) box.splice(0, 4, Math.min(box[0], i), Math.max(box[1], i), Math.min(box[2], j), Math.max(box[3], j))
        }
      return box
    },
    [x, y, w, h] as const,
  )
}

type TextBox = Box & { style: { fontFamily: string; italic?: boolean } }
const lastText = async (page: Page) => (await lastItem(page)) as unknown as TextBox
const exportRect = (t: Box): Rect => [slideX(t.x), t.y, t.width, t.height]
const close = (a: number[], b: number[], tol: number) => a.every((v, i) => Math.abs(v - b[i]) <= tol)

async function addHeading(page: Page) {
  await page.goto('/')
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.getByTestId('rail-text').click()
  await page.getByTestId('text-add-heading').click()
  await expect.poll(async () => (await lastItem(page))?.kind).toBe('text')
}

test('italic text exports slanted and the canvas agrees', async ({ page }) => {
  await addHeading(page)
  const t = await lastText(page)
  const upright = await pngInk(page, (await exportPng(page))[slideFile(t.x)], exportRect(t))
  await page.getByTestId('prop-italic').click()
  await expect.poll(async () => (await lastText(page)).style.italic).toBe(true)
  const it = await lastText(page)
  const italic = await pngInk(page, (await exportPng(page))[slideFile(it.x)], exportRect(it))
  expect(italic).not.toEqual(upright)
  await page.evaluate(() => (window as unknown as { __editor: { getState(): { select(ids: string[]): void } } }).__editor.getState().select([]))
  const canvas = await stageInk(page, [it.x, it.y, it.width, it.height])
  expect(close(canvas, italic, 6)).toBe(true)
})

test('an uploaded font survives a reload and exports in its own face', async ({ page }) => {
  await addHeading(page)
  await page.getByTestId('font-upload-input').setInputFiles('tests/fixtures/Pacifico Upload.woff2')
  await expect.poll(async () => (await lastText(page)).style.fontFamily).toBe('Pacifico Upload')
  await page.reload()
  const t = await lastText(page)
  const uploaded = await pngInk(page, (await exportPng(page))[slideFile(t.x)], exportRect(t))
  await page.evaluate(() => {
    const s = (window as unknown as { __editor: { getState(): { doc: { items: { id: string }[] }; select(ids: string[]): void } } }).__editor.getState()
    s.select([s.doc.items.at(-1)!.id])
  })
  await page.getByTestId('prop-font').selectOption('Pacifico')
  await expect.poll(async () => (await lastText(page)).style.fontFamily).toBe('Pacifico')
  const builtin = await pngInk(page, (await exportPng(page))[slideFile(t.x)], exportRect(await lastText(page)))
  expect(close(uploaded, builtin, 1)).toBe(true)
})

test('an SVG upload never runs its scripts or loads external references', async ({ page }) => {
  const dialogs: string[] = []
  const probes: string[] = []
  page.on('dialog', (d) => {
    dialogs.push(d.message())
    void d.dismiss()
  })
  page.on('request', (r) => {
    if (r.url().includes('__probe')) probes.push(r.url())
  })
  await blank(page)
  const s = await addMySticker(page, 'tests/fixtures/evil.svg')
  const c = [s.x + s.width / 2, s.y + s.height / 2] as const
  await expect.poll(async () => near(await stagePixel(page, ...c), [0, 160, 0])).toBe(true)
  expect(await page.evaluate(() => (window as unknown as { __pwned?: string }).__pwned)).toBeUndefined()
  expect(dialogs).toEqual([])
  expect(probes).toEqual([])
})
