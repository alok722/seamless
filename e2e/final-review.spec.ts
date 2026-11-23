import { expect, test } from '@playwright/test'
import { unzipSync } from 'fflate'
import { readFileSync } from 'node:fs'
import { newProjectWith, resetDb, selectItem, state } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

test('deleting a photo then undoing the item removal still exports', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg', 'tests/fixtures/gradient.jpg'])
  await selectItem(page, 0)
  await page.keyboard.press('Delete')
  await page.getByTestId('rail-photos').click()
  await expect(page.getByTestId('photo-thumb')).toHaveCount(2)
  await page.getByTestId('photo-thumb').first().hover()
  await page.getByRole('button', { name: /^Remove / }).first().click()
  await expect(page.getByTestId('photo-thumb')).toHaveCount(1)
  await page.keyboard.press('ControlOrMeta+z')
  await expect.poll(async () => (await state(page)).doc.items.length).toBe(2)
  await expect(page.getByTestId('photo-thumb')).toHaveCount(2)
  await page.getByTestId('export-open').click()
  const dl = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  const zip = unzipSync(readFileSync((await (await dl).path())!))
  expect(Object.keys(zip)).toHaveLength(1)
})

test('a typed property value is applied when clicking the canvas', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await selectItem(page, 0)
  await page.getByTestId('prop-w').fill('300')
  const box = (await page.getByTestId('stage').boundingBox())!
  await page.mouse.click(box.x + 5, box.y + 5)
  await expect.poll(async () => (await state(page)).doc.items[0].width).toBe(300)
})

test('storage failure while adding photos shows a notice', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await state(page)
  await page.getByTestId('rail-photos').click()
  await page.evaluate(() => {
    IDBObjectStore.prototype.put = function () {
      throw new DOMException('quota', 'QuotaExceededError')
    }
  })
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('add-photos').click()
  await (await chooser).setFiles(['tests/fixtures/gradient.jpg'])
  await expect(page.getByText(/Could not save photos/)).toBeVisible()
})

test('the same project cannot be edited in two windows at once', async ({ page, context }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await state(page)
  const second = await context.newPage()
  await second.goto(page.url())
  await expect(second.getByText('This project is open in another window')).toBeVisible()
  await page.close()
  await second.reload()
  await expect(second.getByTestId('stage')).toBeVisible()
})

test('storage failure on blank project and duplicate shows a notice', async ({ page }) => {
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.goto('/')
  await page.evaluate(() => {
    IDBObjectStore.prototype.put = function () {
      throw new DOMException('quota', 'QuotaExceededError')
    }
  })
  await page.getByTestId('new-blank').click()
  await expect(page.getByText(/Could not create project/)).toBeVisible()
  await page.getByTestId('card-duplicate').click()
  await expect(page.getByText(/Could not duplicate project/)).toBeVisible()
})
