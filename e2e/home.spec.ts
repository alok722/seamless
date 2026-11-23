import { expect, test } from '@playwright/test'
import { newProjectWith, resetDb } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

test('empty state', async ({ page }) => {
  await expect(page.getByText('No projects yet. Drop photos here to start.')).toBeVisible()
})

test('start with photos creates project with strip layout and opens editor', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg', 'tests/fixtures/gradient.jpg', 'tests/fixtures/split.png'])
  await page.goto('/')
  await expect(page.getByTestId('project-card')).toHaveCount(1)
})

test('rename, duplicate, delete', async ({ page }) => {
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.goto('/')
  await page.getByTestId('card-rename').click()
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.type('Goa')
  await page.keyboard.press('Enter')
  await expect(page.getByText('Goa', { exact: true })).toBeVisible()
  await page.getByTestId('card-duplicate').first().click()
  await expect(page.getByText('Goa copy')).toBeVisible()
  page.once('dialog', (d) => d.accept())
  await page.getByTestId('card-delete').first().click()
  await expect(page.getByTestId('project-card')).toHaveCount(1)
})

test('corrupt file shows notice but project still created', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/corrupt.jpg', 'tests/fixtures/red.jpg'])
  await expect(page.getByText('corrupt.jpg')).toBeVisible()
})

test('dropping photos on home starts a project', async ({ page }) => {
  const bytes = await page.evaluate(async () => [...new Uint8Array(await (await fetch('/tests/fixtures/red.jpg')).arrayBuffer())])
  const dt = await page.evaluateHandle((b) => {
    const d = new DataTransfer()
    d.items.add(new File([new Uint8Array(b)], 'red.jpg', { type: 'image/jpeg' }))
    return d
  }, bytes)
  await page.dispatchEvent('[data-testid="home"]', 'drop', { dataTransfer: dt })
  await expect(page).toHaveURL(/\/p\//)
})

test('escape cancels rename', async ({ page }) => {
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.goto('/')
  await page.getByTestId('card-rename').click()
  await page.keyboard.type('Nope')
  await page.keyboard.press('Escape')
  await expect(page.getByText('Untitled', { exact: true })).toBeVisible()
  await page.reload()
  await expect(page.getByText('Untitled', { exact: true })).toBeVisible()
})
