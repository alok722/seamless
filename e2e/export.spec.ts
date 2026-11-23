import { expect, test } from '@playwright/test'
import { unzipSync } from 'fflate'
import { readFileSync } from 'node:fs'
import { newProjectWith, resetDb, selectItem, state } from './helpers'

const three = ['tests/fixtures/red.jpg', 'tests/fixtures/gradient.jpg', 'tests/fixtures/split.png']

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

test('export zip has one jpg per slide at 1080x1350 in order', async ({ page }) => {
  await newProjectWith(page, three)
  await page.getByTestId('export-open').click()
  const dl = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  const download = await dl
  expect(download.suggestedFilename()).toBe('Untitled.zip')
  const zip = unzipSync(readFileSync((await download.path())!))
  expect(Object.keys(zip)).toEqual(['01.jpg', '02.jpg'])
  const dims = await page.evaluate(async (b) => {
    const bm = await createImageBitmap(new Blob([new Uint8Array(b)], { type: 'image/jpeg' }))
    return [bm.width, bm.height]
  }, [...zip['01.jpg']])
  expect(dims).toEqual([1080, 1350])
})

test('png export and quality control visibility', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('export-open').click()
  await expect(page.getByTestId('export-quality')).toBeVisible()
  await page.getByTestId('export-format').selectOption('png')
  await expect(page.getByTestId('export-quality')).toBeHidden()
  const dl = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  const zip = unzipSync(readFileSync((await (await dl).path())!))
  expect(Object.keys(zip)).toEqual(['01.png'])
})

test('parked warning shown', async ({ page }) => {
  await newProjectWith(page, [...three, 'tests/fixtures/red.png'])
  await page.getByTestId('slide-remove').click()
  await page.getByTestId('export-open').click()
  await expect(page.getByText("2 item(s) outside the canvas won't be exported")).toBeVisible()
})

test('escape closes the dialog', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('export-open').click()
  await expect(page.getByTestId('export-go')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByTestId('export-go')).toBeHidden()
})

test('editor shortcuts do nothing while the export dialog is open', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await selectItem(page, 0)
  await page.getByTestId('export-open').click()
  await expect(page.getByTestId('export-go')).toBeFocused()
  await page.keyboard.press('Delete')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ControlOrMeta+d')
  const s = await state(page)
  expect(s.doc.items).toHaveLength(1)
  expect(s.doc.items[0].x).toBe(0)
  await page.keyboard.press('Escape')
  await expect(page.getByTestId('export-go')).toBeHidden()
  expect((await state(page)).selectedIds).toHaveLength(1)
})

test('a finished export says the ZIP is saved', async ({ page }) => {
  await newProjectWith(page, three)
  await page.getByTestId('export-open').click()
  const dl = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  await dl
  await expect(page.getByTestId('export-done')).toContainText('2 slides')
})
