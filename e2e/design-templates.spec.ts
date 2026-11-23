import { expect, test } from '@playwright/test'
import { newProjectWith, resetDb, state } from './helpers'

const ten = Array.from({ length: 10 }, () => 'tests/fixtures/gradient.jpg')

type Doc = { slides: number; templateRef: { templateId: string } | null; items: { kind: string; photoId?: string | null; text?: string }[] }
const doc = async (page: import('@playwright/test').Page) => (await state(page)).doc as unknown as Doc

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

test('design templates come first and apply with their own slides, photos and text', async ({ page }) => {
  await newProjectWith(page, ten)
  await expect(page.getByTestId('tpl-tab-design')).toHaveAttribute('aria-selected', 'true')
  await page.getByTestId('idea-occasion-party').click()
  const card = page.getByTestId('idea-afterglow-blocks')
  await expect(card.locator('img')).toHaveJSProperty('complete', true)
  expect(await card.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  await expect(page.getByTestId('idea-tidepool-pop')).toHaveCount(0)
  await card.click()
  await expect.poll(async () => (await doc(page)).templateRef?.templateId).toBe('idea:afterglow-blocks')
  const d = await doc(page)
  expect(d.slides).toBe(4)
  expect(d.items.filter((i) => i.kind === 'photo' && i.photoId)).toHaveLength(6)
  expect(d.items.some((i) => i.kind === 'text' && i.text === 'LAST NIGHT\nWAS A LOT')).toBe(true)
  await expect(card).toHaveAttribute('aria-pressed', 'true')
})

test('classic templates keep the layout families and the choice is remembered', async ({ page }) => {
  await newProjectWith(page, ten)
  await page.getByTestId('tpl-tab-classic').click()
  await expect(page.getByTestId('tpl-filter-all')).toBeVisible()
  expect(await page.locator('[data-testid^="tpl-"][data-testid*=":"]').count()).toBeGreaterThanOrEqual(30)
  await page.reload()
  if (!(await page.getByTestId('templates-panel').isVisible())) await page.getByTestId('rail-templates').click()
  await expect(page.getByTestId('tpl-tab-classic')).toHaveAttribute('aria-selected', 'true')
})

test('a design from the templates page starts a project with empty frames', async ({ page }) => {
  await page.goto('/templates')
  await expect(page.getByTestId('tb-tab-design')).toHaveAttribute('aria-selected', 'true')
  await page.getByTestId('tb-idea-tidepool-pop').click()
  await expect(page).toHaveURL(/\/p\/.*panel=photos/)
  const d = await doc(page)
  expect(d.slides).toBe(5)
  const frames = d.items.filter((i) => i.kind === 'photo')
  expect(frames).toHaveLength(7)
  expect(frames.every((i) => i.photoId === null)).toBe(true)
  expect(d.items.some((i) => i.kind === 'text' && i.text === 'OUT OF\nOFFICE')).toBe(true)
})

test('the Love chip shows romantic, valentines, anniversary and wedding designs together', async ({ page }) => {
  await page.goto('/templates')
  await page.getByTestId('tb-idea-occasion-love').click()
  await expect(page.getByTestId('tb-idea-valentines-be-mine')).toBeVisible()
  await expect(page.getByTestId('tb-idea-anniversary-red-thread')).toBeVisible()
  await expect(page.getByTestId('tb-idea-wedding-chapel-bells')).toBeVisible()
  await expect(page.getByTestId('tb-idea-afterglow-blocks')).toHaveCount(0)
  await expect(page.locator('.tpl-count')).toHaveText(/^\d{2,} designs/)
})

test('switching format re-renders the design previews in the new shape', async ({ page }) => {
  await page.goto('/templates')
  const img = page.getByTestId('tb-idea-afterglow-blocks').locator('img')
  await expect(img).toHaveJSProperty('complete', true)
  const portrait = await img.getAttribute('src')
  await page.getByTestId('tb-format-square').click()
  await expect.poll(() => img.getAttribute('src')).not.toBe(portrait)
})

test('the design grid fits a phone-width screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/templates')
  await expect(page.getByTestId('tb-idea-afterglow-blocks')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('arrow keys move between the Design and Classic tabs', async ({ page }) => {
  await page.goto('/templates')
  await page.getByTestId('tb-tab-design').focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByTestId('tb-tab-classic')).toBeFocused()
  await expect(page.getByTestId('tb-tab-classic')).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByTestId('tb-filter-all')).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByTestId('tb-tab-design')).toHaveAttribute('aria-selected', 'true')
})

test('panel occasion chips sit in one scrolling row that keeps the picked chip in view', async ({ page }) => {
  await newProjectWith(page, ten)
  const row = page.getByRole('group', { name: 'Filter by occasion' })
  const box = (await row.boundingBox())!
  expect(box.height).toBeLessThan(40)
  expect(await row.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
  await page.getByTestId('idea-occasion-friends').click()
  await page.reload()
  if (!(await page.getByTestId('templates-panel').isVisible())) await page.getByTestId('rail-templates').click()
  await expect(page.getByTestId('idea-occasion-friends')).toBeInViewport()
  await row.hover()
  const before = await row.evaluate((el) => el.scrollLeft)
  await page.mouse.wheel(0, -300)
  await expect.poll(() => row.evaluate((el) => el.scrollLeft)).toBeLessThan(before)
})
