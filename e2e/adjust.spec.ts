import { unzipSync } from 'fflate'
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { newProjectWith, resetDb, selectItem, state, classicTemplates } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

const samples = (n: number) => Array.from({ length: n }, (_, i) => `public/samples/${String((i % 12) + 1).padStart(2, '0')}.jpg`)

type Photo = { id: string; kind: string; photoId: string | null; filter?: string; filterAmount?: number; adjust?: Record<string, number>; x: number; y: number; width: number; height: number }
const photos = async (page: Page) => ((await state(page)).doc.items as unknown as Photo[]).filter((i) => i.kind === 'photo')

const POINTS = [
  [0.3, 0.35],
  [0.5, 0.5],
  [0.7, 0.65],
]

async function exportPng(page: Page) {
  await page.getByTestId('export-open').click()
  await page.getByTestId('export-format').selectOption('png')
  const dl = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  const zip = unzipSync(readFileSync((await (await dl).path())!))
  await expect(page.getByTestId('export-go')).toBeHidden()
  return [...zip['01.png']]
}

async function exportSamples(page: Page, bytes: number[], it: Photo) {
  return page.evaluate(
    async ({ b, pts }) => {
      const bmp = await createImageBitmap(new Blob([new Uint8Array(b)], { type: 'image/png' }))
      const c = document.createElement('canvas')
      c.width = bmp.width
      c.height = bmp.height
      const ctx = c.getContext('2d')!
      ctx.drawImage(bmp, 0, 0)
      return pts.map(([x, y]) => {
        const d = ctx.getImageData(Math.round(x) - 4, Math.round(y) - 4, 9, 9).data
        const sum = [0, 0, 0]
        for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) sum[k] += d[i + k]
        return sum.map((v) => v / 81)
      })
    },
    { b: bytes, pts: POINTS.map(([fx, fy]) => [it.x + fx * it.width, it.y + fy * it.height]) },
  )
}

async function canvasSamples(page: Page, it: Photo) {
  return page.evaluate((pts) => {
    const w = window as unknown as {
      Konva: { stages: { toCanvas(o: { x: number; y: number; width: number; height: number; pixelRatio: number }): HTMLCanvasElement }[] }
      __editorViewport: { x: number; y: number; scale: number }
    }
    const vp = w.__editorViewport
    return pts.map(([x, y]) => {
      const c = w.Konva.stages[0].toCanvas({ x: vp.x + (x - 4) * vp.scale, y: vp.y + (y - 4) * vp.scale, width: 9 * vp.scale, height: 9 * vp.scale, pixelRatio: 1 / vp.scale })
      const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
      const sum = [0, 0, 0]
      for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) sum[k] += d[i + k]
      return sum.map((v) => v / (d.length / 4))
    })
  }, POINTS.map(([fx, fy]) => [it.x + fx * it.width, it.y + fy * it.height]))
}

const maxDiff = (a: number[][], b: number[][]) => Math.max(...a.flatMap((p, i) => p.map((v, k) => Math.abs(v - b[i][k]))))

test('film at 50% exports what the canvas shows', async ({ page }) => {
  test.setTimeout(90_000)
  await newProjectWith(page, samples(1))
  const it = (await photos(page))[0]
  const plain = await exportSamples(page, await exportPng(page), it)
  await selectItem(page, 0)
  await page.getByTestId('adjust-preset-film').click()
  await page.getByTestId('adjust-amount').fill('50')
  await expect.poll(async () => (await photos(page))[0]).toMatchObject({ filter: 'film', filterAmount: 50 })
  const film = await exportSamples(page, await exportPng(page), it)
  expect(maxDiff(plain, film)).toBeGreaterThan(3)
  await expect.poll(async () => maxDiff(await canvasSamples(page, it), film)).toBeLessThanOrEqual(6)
})

test('a slider drag is one undo step', async ({ page }) => {
  await newProjectWith(page, samples(2))
  await selectItem(page, 0)
  const before = (await photos(page))[0]
  await page.getByTestId('adjust-exposure').scrollIntoViewIfNeeded()
  const box = (await page.getByTestId('adjust-exposure').boundingBox())!
  const y = box.y + box.height / 2
  await page.mouse.move(box.x + box.width / 2, y)
  await page.mouse.down()
  for (let i = 1; i <= 8; i++) await page.mouse.move(box.x + box.width / 2 + i * (box.width / 20), y)
  await page.mouse.up()
  await expect.poll(async () => (await photos(page))[0].adjust?.exposure ?? 0).toBeGreaterThan(20)
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await photos(page))[0]).toEqual(before)
})

test('apply to all changes all 10 photos in one step', async ({ page }) => {
  await newProjectWith(page, samples(10))
  await selectItem(page, 0)
  await page.getByTestId('adjust-preset-warm').click()
  await page.getByTestId('adjust-amount').fill('70')
  await page.getByTestId('adjust-apply-all').click()
  await expect.poll(async () => (await photos(page)).map((p) => `${p.filter}:${p.filterAmount}`)).toEqual(Array(10).fill('warm:70'))
  await page.getByTestId('undo').click()
  await expect.poll(async () => (await photos(page)).filter((p) => p.filter === 'warm')).toHaveLength(1)
})

test('a template switch keeps a photo preset', async ({ page }) => {
  await newProjectWith(page, samples(3))
  await selectItem(page, 0)
  const photoId = (await photos(page))[0].photoId
  await page.getByTestId('adjust-preset-vivid').click()
  await expect.poll(async () => (await photos(page))[0].filter).toBe('vivid')
  await classicTemplates(page)
  await page.getByTestId('tpl-filter-grid').click()
  await page.locator('[data-testid^="tpl-grid:"]').first().click()
  await expect.poll(async () => ((await state(page)).doc as unknown as { templateRef: { templateId: string } | null }).templateRef?.templateId).toMatch(/^grid:/)
  await expect.poll(async () => (await photos(page)).find((p) => p.photoId === photoId)?.filter).toBe('vivid')
})
