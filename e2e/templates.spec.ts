import { expect, test } from '@playwright/test'
import { newProjectWith, resetDb, state, classicTemplates } from './helpers'

const ten = Array.from({ length: 10 }, () => 'tests/fixtures/gradient.jpg')

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

type Doc = { slides: number; templateRef: { templateId: string } | null; items: { kind: string; photoId: string | null; x: number; y: number }[] }
const doc = async (page: import('@playwright/test').Page) => (await state(page)).doc as unknown as Doc

test('photos-first opens templates panel with a template applied', async ({ page }) => {
  await newProjectWith(page, ten)
  await expect(page.getByTestId('templates-panel')).toBeVisible()
  expect((await doc(page)).templateRef).not.toBeNull()
  await classicTemplates(page)
  expect(await page.locator('[data-testid^="tpl-"][data-testid*=":"]').count()).toBeGreaterThanOrEqual(30)
})

test('clicking another template reflows the same photos and undo restores', async ({ page }) => {
  await newProjectWith(page, ten)
  const before = await doc(page)
  const ids = (d: Doc) => d.items.map((i) => i.photoId).filter(Boolean).sort()
  await classicTemplates(page)
  await page.getByTestId('tpl-grid:0').click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe('grid:0')
  const after = await doc(page)
  expect(ids(after)).toEqual(ids(before))
  expect(after.items.map((i) => `${Math.round(i.x)},${Math.round(i.y)}`)).not.toEqual(before.items.map((i) => `${Math.round(i.x)},${Math.round(i.y)}`))
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe(before.templateRef?.templateId)
  const pos = (d: Doc) => d.items.map((i) => `${i.photoId}@${Math.round(i.x)},${Math.round(i.y)}`)
  expect(pos(await doc(page))).toEqual(pos(before))
})

test('removed photos are not pulled back in', async ({ page }) => {
  await newProjectWith(page, ten)
  const framed = new Set((await doc(page)).items.map((i) => i.photoId))
  await page.getByTestId('rail-photos').click()
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('add-photos').click()
  await (await chooser).setFiles(['tests/fixtures/red.png'])
  await expect(page.getByTestId('photo-thumb')).toHaveCount(11)
  const extra = page.getByTestId('photo-thumb').last()
  await extra.hover()
  await extra.getByRole('button', { name: /Remove/ }).click()
  await expect(page.getByTestId('photo-thumb')).toHaveCount(10)
  await page.getByTestId('rail-templates').click()
  await classicTemplates(page)
  await page.getByTestId('tpl-grid:0').click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe('grid:0')
  const after = await doc(page)
  expect(after.items.filter((i) => i.photoId)).toHaveLength(10)
  expect(new Set(after.items.map((i) => i.photoId))).toEqual(framed)
})

test('removed photos stay removed after reload', async ({ page }) => {
  await newProjectWith(page, ten)
  const framed = new Set((await doc(page)).items.map((i) => i.photoId))
  await page.getByTestId('rail-photos').click()
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('add-photos').click()
  await (await chooser).setFiles(['tests/fixtures/red.png'])
  await expect(page.getByTestId('photo-thumb')).toHaveCount(11)
  const extra = page.getByTestId('photo-thumb').last()
  await extra.hover()
  await extra.getByRole('button', { name: /Remove/ }).click()
  await expect(page.getByTestId('photo-thumb')).toHaveCount(10)
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          new Promise<number>((resolve) => {
            const open = indexedDB.open('seamless')
            open.onsuccess = () => {
              const req = open.result.transaction('photos').objectStore('photos').getAll()
              req.onsuccess = () => {
                resolve((req.result as { hidden?: boolean }[]).filter((p) => p.hidden).length)
                open.result.close()
              }
            }
          }),
      ),
    )
    .toBe(1)
  await page.reload()
  await expect(page.getByTestId('photo-thumb')).toHaveCount(10)
  await page.getByTestId('rail-templates').click()
  await classicTemplates(page)
  await page.getByTestId('tpl-grid:0').click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe('grid:0')
  const after = await doc(page)
  expect(after.items.filter((i) => i.photoId)).toHaveLength(10)
  expect(new Set(after.items.map((i) => i.photoId))).toEqual(framed)
})

test('template-first creates empty frames that fill from new photos', async ({ page }) => {
  await page.getByTestId('new-from-template').click()
  await expect(page).toHaveURL(/\/templates/)
  await page.getByTestId('tb-tab-classic').click()
  await page.locator('[data-testid^="tb-"][data-testid*=":"]').first().click()
  await expect(page).toHaveURL(/\/p\/.*panel=photos/)
  const frames = (await doc(page)).items.filter((i) => i.kind === 'photo')
  expect(frames.length).toBe(10)
  expect(frames.every((i) => i.photoId === null)).toBe(true)
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('add-photos').click()
  await (await chooser).setFiles(['tests/fixtures/red.jpg', 'tests/fixtures/red.png', 'tests/fixtures/gradient.jpg'])
  await page.getByTestId('prop-fill-empty').click()
  await expect.poll(async () => (await doc(page)).items.filter((i) => i.photoId).length).toBe(3)
})

test('style filter narrows the list', async ({ page }) => {
  await newProjectWith(page, ten)
  await classicTemplates(page)
  await page.getByTestId('tpl-filter-film').click()
  const ids = await page.locator('[data-testid^="tpl-"][data-testid*=":"]').evaluateAll((els) => els.map((e) => e.getAttribute('data-testid')))
  expect(ids.length).toBeGreaterThan(0)
  expect(ids.every((id) => id!.startsWith('tpl-film:'))).toBe(true)
})

test('clicking the current template again changes nothing', async ({ page }) => {
  await newProjectWith(page, ten)
  await classicTemplates(page)
  await page.getByTestId('tpl-filter-staggered').click()
  await page.getByTestId('tpl-staggered:0').click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe('staggered:0')
  const pos = (d: Doc) => d.items.map((i) => `${i.photoId}@${Math.round(i.x)},${Math.round(i.y)}`).sort()
  const once = pos(await doc(page))
  await page.getByTestId('tpl-staggered:0').click()
  await page.waitForTimeout(300)
  expect(pos(await doc(page))).toEqual(once)
  await expect(page.getByTestId('tpl-staggered:0')).toHaveAttribute('aria-pressed', 'true')
})

test('shuffle keeps the current template after a slide change', async ({ page }) => {
  await newProjectWith(page, ten)
  const before = (await doc(page)).templateRef!.templateId
  await page.getByTestId('slide-remove').click()
  await expect.poll(async () => (await doc(page)).slides).toBe(3)
  await page.getByTestId('tpl-shuffle').click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe(before)
  expect((await doc(page)).items.filter((i) => i.photoId)).toHaveLength(10)
})

test('template-first project keeps all its frames when switching templates', async ({ page }) => {
  await page.getByTestId('new-from-template').click()
  await page.getByTestId('tb-tab-classic').click()
  await page.locator('[data-testid^="tb-"][data-testid*=":"]').first().click()
  await expect(page).toHaveURL(/\/p\//)
  await page.getByTestId('rail-templates').click()
  await classicTemplates(page)
  await page.locator('[data-testid^="tpl-"][data-testid*=":"]').nth(3).click()
  await expect.poll(async () => (await doc(page)).items.filter((i) => i.kind === 'photo').length).toBe(10)
})

test('panel query is cleared after opening', async ({ page }) => {
  await newProjectWith(page, ten)
  await expect(page).not.toHaveURL(/panel=/)
  await expect(page.getByTestId('templates-panel')).toBeVisible()
})

test('template browser thumbnails use sample photos', async ({ page }) => {
  await page.goto('/templates')
  await page.getByTestId('tb-tab-classic').click()
  const canvas = page.locator('[data-testid^="tb-"][data-testid*=":"]').first().locator('canvas')
  await expect(page.getByTestId('tpl-grid')).toHaveAttribute('data-samples', 'ready')
  await expect(canvas).toBeVisible()
  await expect
    .poll(() =>
      canvas.evaluate((c: HTMLCanvasElement) => {
        const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
        const seen = new Set<number>()
        for (let i = 0; i < d.length; i += 16) seen.add((d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4))
        return seen.size
      }),
    )
    .toBeGreaterThan(40)
})

test('look filter shows one theme and applying it sets its background and frames', async ({ page }) => {
  await newProjectWith(page, ten)
  await classicTemplates(page)
  await page.getByTestId('tpl-theme-film').click()
  const ids = await page.locator('[data-testid^="tpl-"][data-testid*=":"]').evaluateAll((els) => els.map((e) => e.getAttribute('data-testid')!))
  expect(ids.length).toBeGreaterThan(5)
  expect(ids.every((id) => id.endsWith('@film'))).toBe(true)
  await page.locator(`[data-testid="${ids[0]}"]`).click()
  await expect.poll(async () => ((await state(page)).doc as unknown as { background: unknown }).background).toEqual({ kind: 'solid', color: '#0c0c0c' })
  const frames = ((await state(page)).doc as unknown as { items: { kind: string; frame?: string }[] }).items.filter((i) => i.kind === 'photo').map((i) => i.frame)
  expect(frames.every((f) => f === 'film')).toBe(true)
})

test('template page lists hundreds of looks and filters by theme', async ({ page }) => {
  await page.goto('/templates')
  await page.getByTestId('tb-tab-classic').click()
  await expect(page.locator('.tpl-count')).toHaveText(/^(\d{3,}) layouts/)
  await page.getByTestId('tb-theme-soft-waves').click()
  const ids = await page.locator('[data-testid^="tb-"][data-testid*="@"]').evaluateAll((els) => els.map((e) => e.getAttribute('data-testid')!))
  expect(ids.length).toBeGreaterThan(5)
  expect(ids.every((id) => id.endsWith('@soft-waves'))).toBe(true)
})
