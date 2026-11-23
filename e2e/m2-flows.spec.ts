import { unzipSync } from 'fflate'
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { itemCenterOnScreen, newProjectWith, resetDb, state, classicTemplates } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

const samples = (n: number) => Array.from({ length: n }, (_, i) => `public/samples/${String((i % 12) + 1).padStart(2, '0')}.jpg`)

type Item = { kind: string; photoId?: string | null; crop?: { focusX: number }; style?: { fontFamily: string } }
const doc = async (page: Page) => (await state(page)).doc as unknown as { slides: number; items: Item[]; background: { kind: string }; templateRef: { templateId: string } | null }

async function exportSlides(page: Page) {
  await page.getByTestId('export-open').click()
  const dl = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  const zip = unzipSync(readFileSync((await (await dl).path())!))
  const names = Object.keys(zip).sort()
  return { names, files: names.map((n) => [...zip[n]]) }
}

async function slideStats(page: Page, files: number[][]) {
  return page.evaluate(async (all) => {
    const decoded = await Promise.all(
      all.map(async (b) => {
        const bmp = await createImageBitmap(new Blob([new Uint8Array(b)], { type: 'image/jpeg' }))
        const c = document.createElement('canvas')
        c.width = bmp.width
        c.height = bmp.height
        const ctx = c.getContext('2d')!
        ctx.drawImage(bmp, 0, 0)
        return { w: bmp.width, h: bmp.height, left: [...ctx.getImageData(0, 0, 1, bmp.height).data], right: [...ctx.getImageData(bmp.width - 1, 0, 1, bmp.height).data] }
      }),
    )
    const seams = decoded.slice(1).map((s, k) => {
      const a = decoded[k].right
      const b = s.left
      let sum = 0
      let n = 0
      for (let i = 0; i < a.length; i++) {
        if (i % 4 === 3) continue
        sum += Math.abs(a[i] - b[i])
        n++
      }
      return sum / n
    })
    return { sizes: decoded.map((d) => `${d.w}x${d.h}`), seams }
  }, files)
}

test('travel dump end to end', async ({ page }) => {
  test.setTimeout(90_000)
  await newProjectWith(page, samples(10))
  expect((await doc(page)).slides).toBe(4)
  await classicTemplates(page)
  await page.getByTestId('tpl-filter-panorama').click()
  await page.getByTestId('tpl-panorama:0').click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe('panorama:0')

  const first = (await doc(page)).items.findIndex((i) => i.kind === 'photo')
  const before = (await doc(page)).items[first].crop!.focusX
  const c = await itemCenterOnScreen(page, first)
  await page.mouse.dblclick(c.x, c.y)
  await page.mouse.move(c.x, c.y)
  await page.mouse.down()
  await page.mouse.move(c.x + 25, c.y, { steps: 4 })
  await page.mouse.up()
  await page.keyboard.press('Escape')
  await expect.poll(async () => (await doc(page)).items[first].crop!.focusX).not.toBe(before)

  await page.getByTestId('rail-text').click()
  await page.getByTestId('text-preset-date').click()
  await expect.poll(async () => (await doc(page)).items.some((i) => i.style?.fontFamily === 'Bebas Neue')).toBe(true)

  await page.getByTestId('rail-elements').click()
  await page.getByTestId('elements-tab-emoji').click()
  await page.getByTestId('emoji-search').fill('airplane')
  await page.getByTestId('emoji-2708').click()
  await expect.poll(async () => (await doc(page)).items.some((i) => i.kind === 'sticker')).toBe(true)

  await page.getByTestId('rail-background').click()
  await page.getByTestId('bg-gradient-0').click()
  await expect.poll(async () => (await doc(page)).background.kind).toBe('linear')

  const { names, files } = await exportSlides(page)
  expect(names).toEqual(['01.jpg', '02.jpg', '03.jpg', '04.jpg'])
  const stats = await slideStats(page, files)
  expect(stats.sizes).toEqual(Array(4).fill('1080x1350'))
  for (const s of stats.seams) expect(s).toBeLessThan(12)
})

test('party dump end to end', async ({ page }) => {
  test.setTimeout(90_000)
  await newProjectWith(page, samples(15))
  expect((await doc(page)).slides).toBe(6)
  await classicTemplates(page)
  await page.getByTestId('tpl-filter-scattered').click()
  await page.locator('[data-testid^="tpl-scattered:"]').first().click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toMatch(/^scattered:/)
  await page.getByTestId('rail-text').click()
  await page.getByTestId('text-preset-headline').click()
  await expect.poll(async () => (await doc(page)).items.some((i) => i.style?.fontFamily === 'Anton')).toBe(true)
  const { names, files } = await exportSlides(page)
  expect(names).toHaveLength(6)
  expect((await slideStats(page, files)).sizes).toEqual(Array(6).fill('1080x1350'))
})
