import { expect, test } from '@playwright/test'
import { newProjectWith, resetDb } from './helpers'

const ten = Array.from({ length: 10 }, () => 'tests/fixtures/gradient.jpg')

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

test('preview shows one phone-sized slide at a time and swipes with keys and drag', async ({ page }) => {
  await newProjectWith(page, ten)
  await page.getByTestId('preview-open').click()
  const dialog = page.getByTestId('preview-dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByTestId('preview-slide')).toHaveCount(4)
  await expect(dialog.getByTestId('preview-counter')).toHaveText('1/4')
  const track = dialog.getByTestId('preview-track')
  const box = (await track.boundingBox())!
  expect(box.width).toBeLessThan(440)
  expect(box.height / box.width).toBeCloseTo(1350 / 1080, 1)
  await page.keyboard.press('ArrowRight')
  await expect(dialog.getByTestId('preview-counter')).toHaveText('2/4')
  await expect(dialog.getByTestId('preview-dot').nth(1)).toHaveAttribute('aria-current', 'true')
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2, { steps: 8 })
  await page.mouse.up()
  await expect(dialog.getByTestId('preview-counter')).toHaveText('3/4')
  await dialog.getByTestId('preview-prev').click()
  await expect(dialog.getByTestId('preview-counter')).toHaveText('2/4')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('preview slides are rendered from the canvas', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  await page.getByTestId('preview-open').click()
  const slide = page.getByTestId('preview-slide').first().locator('canvas')
  await expect(slide).toBeVisible()
  const colors = await slide.evaluate((c: HTMLCanvasElement) => {
    const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
    let red = 0
    for (let i = 0; i < d.length; i += 4) if (d[i] > 200 && d[i + 1] < 60 && d[i + 2] < 60) red++
    return red
  })
  expect(colors).toBeGreaterThan(100)
})
