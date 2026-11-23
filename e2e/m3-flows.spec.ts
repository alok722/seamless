import { unzipSync } from 'fflate'
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { newProjectWith, resetDb, state, classicTemplates } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

const samples = (n: number) => Array.from({ length: n }, (_, i) => `public/samples/${String((i % 12) + 1).padStart(2, '0')}.jpg`)

type Item = { kind: string; text?: string; frame?: string; origin?: string; photoId?: string | null }
type Doc = { slides: number; items: Item[]; background: { kind: string; style?: string }; templateRef: { templateId: string } | null }
const doc = async (page: Page) => (await state(page)).doc as unknown as Doc

async function pickThemed(page: Page, family: string, theme: string) {
  if (!(await page.getByTestId('templates-panel').isVisible())) await page.getByTestId('rail-templates').click()
  await classicTemplates(page)
  await page.getByTestId(`tpl-filter-${family}`).click()
  await page.getByTestId(`tpl-theme-${theme}`).click()
  const first = page.locator(`[data-testid^="tpl-${family}:"][data-testid$="@${theme}"]`).first()
  const id = (await first.getAttribute('data-testid'))!.slice(4)
  await first.click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe(id)
}

async function exportSeams(page: Page) {
  await page.getByTestId('export-open').click()
  const dl = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  const zip = unzipSync(readFileSync((await (await dl).path())!))
  const files = Object.keys(zip).sort().map((n) => [...zip[n]])
  return page.evaluate(async (all) => {
    const cols = await Promise.all(
      all.map(async (b) => {
        const bmp = await createImageBitmap(new Blob([new Uint8Array(b)], { type: 'image/jpeg' }))
        const c = document.createElement('canvas')
        c.width = bmp.width
        c.height = bmp.height
        const ctx = c.getContext('2d')!
        ctx.drawImage(bmp, 0, 0)
        return { size: `${bmp.width}x${bmp.height}`, left: [...ctx.getImageData(0, 0, 1, bmp.height).data], right: [...ctx.getImageData(bmp.width - 1, 0, 1, bmp.height).data] }
      }),
    )
    const seams = cols.slice(1).map((s, k) => {
      const a = cols[k].right
      let sum = 0
      let n = 0
      for (let i = 0; i < a.length; i++) {
        if (i % 4 === 3) continue
        sum += Math.abs(a[i] - s.left[i])
        n++
      }
      return sum / n
    })
    return { sizes: cols.map((c) => c.size), seams }
  }, files)
}

test('soft waves curves dump exports seamless slides and a theme switch keeps user text', async ({ page }) => {
  test.setTimeout(120_000)
  await newProjectWith(page, samples(10))
  expect((await doc(page)).slides).toBe(4)

  await pickThemed(page, 'curves', 'soft-waves')
  const themed = await doc(page)
  expect(themed.background).toMatchObject({ kind: 'pattern', style: 'waves' })
  expect(themed.items.filter((i) => i.photoId)).toHaveLength(10)

  await page.getByTestId('rail-text').click()
  await page.getByTestId('text-preset-headline').click()
  await expect.poll(async () => (await doc(page)).items.filter((i) => i.kind === 'text' && i.origin !== 'template')).toHaveLength(1)
  const userText = (await doc(page)).items.find((i) => i.kind === 'text' && i.origin !== 'template')!.text

  const { sizes, seams } = await exportSeams(page)
  expect(sizes).toEqual(Array(4).fill('1080x1350'))
  for (const s of seams) expect(s).toBeLessThan(12)

  await page.keyboard.press('Escape')
  await pickThemed(page, 'curves', 'polaroid')
  const after = await doc(page)
  expect(after.background).toEqual({ kind: 'solid', color: '#efe9de' })
  expect(after.items.filter((i) => i.photoId)).toHaveLength(10)
  const user = after.items.filter((i) => i.kind === 'text' && i.origin !== 'template')
  expect(user.map((i) => i.text)).toEqual([userText])
})
