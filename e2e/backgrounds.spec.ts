import { expect, test, type Page } from '@playwright/test'
import { exportPng, pngPixels, resetDb, stagePixel, state } from './helpers'

async function blankProject(page: Page, slides = 1) {
  await resetDb(page)
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  for (let i = 1; i < slides; i++) await page.getByTestId('slide-add').click()
  await expect(page.getByTestId('slide-count')).toHaveText(String(slides))
  await page.getByTestId('rail-background').click()
}

const background = async (page: Page) => (await state(page)) && (await page.evaluate(() => (window as unknown as { __editor: { getState(): { doc: { background: unknown } } } }).__editor.getState().doc.background)) as Record<string, unknown>
const near = (a: number[], b: number[], tol = 6) => a.slice(0, 3).every((v, i) => Math.abs(v - b[i]) <= tol)
const isRed = (p: number[]) => p[0] > 200 && p[1] < 60 && p[2] < 60

test('a library sky spans 4 slides with no seam in the export', async ({ page }) => {
  test.slow()
  await blankProject(page, 4)
  await page.getByTestId('bg-library-qwantani_dusk_2_puresky').click()
  expect(await background(page)).toMatchObject({ kind: 'image', source: { set: 'library', id: 'qwantani_dusk_2_puresky' }, fit: 'cover' })
  await expect.poll(async () => (await stagePixel(page, 2160, 300)).join()).not.toBe('255,255,255')
  const files = await exportPng(page)
  expect(Object.keys(files).sort()).toEqual(['01.png', '02.png', '03.png', '04.png'])
  const ys = [40, 300, 675, 1000, 1300]
  for (let i = 1; i <= 3; i++) {
    const left = await pngPixels(page, files[`0${i}.png`], ys.map((y) => [1079, y]))
    const right = await pngPixels(page, files[`0${i + 1}.png`], ys.map((y) => [0, y]))
    left.forEach((p, k) => expect(near(p, right[k]), `cut ${i} y=${ys[k]} ${p} vs ${right[k]}`).toBe(true))
    expect(left.some((p) => p.slice(0, 3).join() !== '255,255,255')).toBe(true)
  }
})

test('an uploaded background survives deletion through a backup', async ({ page }) => {
  await blankProject(page)
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('bg-upload').click()
  await (await chooser).setFiles('tests/fixtures/red.jpg')
  await expect(page.getByTestId('bg-mine-0')).toBeVisible()
  const bg = await background(page)
  expect(bg).toMatchObject({ kind: 'image', source: { set: 'user' }, fit: 'cover' })
  await expect.poll(async () => isRed(await stagePixel(page, 540, 675))).toBe(true)
  await page.waitForTimeout(800)
  await expect.poll(async () => (await state(page)).saveStatus).toBe('saved')
  const projectUrl = page.url()

  await page.goto('/')
  const dl = page.waitForEvent('download')
  await page.getByTestId('card-backup').click()
  const file = (await (await dl).path())!

  await page.goto(projectUrl)
  await page.getByTestId('rail-background').click()
  await page.getByTestId('bg-mine-0').hover()
  await page.getByTestId('bg-mine-delete-0').click()
  await expect(page.getByTestId('bg-mine-0')).toHaveCount(0)
  await expect.poll(async () => isRed(await stagePixel(page, 540, 675))).toBe(true)
  const id = (bg.source as { id: string }).id
  await page.evaluate(
    (key) =>
      new Promise<void>((resolve, reject) => {
        const req = indexedDB.open('seamless')
        req.onsuccess = () => {
          const tx = req.result.transaction('backgrounds', 'readwrite')
          tx.objectStore('backgrounds').delete(key)
          tx.oncomplete = () => {
            req.result.close()
            resolve()
          }
          tx.onerror = () => reject(tx.error)
        }
      }),
    id,
  )

  await page.goto('/')
  const chooserBackup = page.waitForEvent('filechooser')
  await page.getByTestId('import-backup').click()
  await (await chooserBackup).setFiles(file)
  await expect(page.getByTestId('project-card')).toHaveCount(2)
  const hrefs = await page.locator('[data-testid="project-card"] .pcard__name').evaluateAll((els) => els.map((e) => e.getAttribute('href')!))
  const copy = hrefs.find((h) => !projectUrl.endsWith(h))!
  await page.goto(copy)
  expect(await background(page)).toEqual(bg)
  await expect.poll(async () => isRed(await stagePixel(page, 540, 675))).toBe(true)
  await page.getByTestId('rail-background').click()
  await expect(page.getByTestId('bg-mine-0')).toHaveAttribute('aria-pressed', 'true')
})

test('a generated texture preset applies and exports like the canvas', async ({ page }) => {
  await blankProject(page, 2)
  await page.getByTestId('bg-texture-clouds-dusk').click()
  expect(await background(page)).toMatchObject({ kind: 'pattern', style: 'clouds', seed: 15 })
  await expect(page.getByTestId('bg-texture-clouds-dusk')).toHaveAttribute('aria-pressed', 'true')
  const points: [number, number][] = [
    [200, 200],
    [700, 900],
    [1500, 400],
    [1900, 1200],
  ]
  await expect.poll(async () => (await stagePixel(page, 200, 200)).join()).not.toBe('255,255,255')
  const onCanvas = await Promise.all(points.map(([x, y]) => stagePixel(page, x, y)))
  const files = await exportPng(page)
  const exported = [
    ...(await pngPixels(page, files['01.png'], points.slice(0, 2))),
    ...(await pngPixels(page, files['02.png'], points.slice(2).map(([x, y]) => [x - 1080, y] as [number, number]))),
  ]
  exported.forEach((p, i) => expect(near(p, onCanvas[i], 12), `${points[i]} ${p} vs ${onCanvas[i]}`).toBe(true))
})
