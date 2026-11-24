import { expect, test, type Page } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  page.on('dialog', (d) => {
    throw new Error(d.type())
  })
  await page.goto('/')
  await page.getByTestId('features').scrollIntoViewIfNeeded()
})

const tab = (page: Page, id: string) => page.locator(`#deck-tab-${id}`)

async function swipe(page: Page, dx: number) {
  await expect(page.locator('.deck-card.is-throw, .deck-card.is-return')).toHaveCount(0)
  const box = (await page.locator('.deck-card.is-front').boundingBox())!
  const x = box.x + box.width / 2
  const y = box.y + box.height - 40
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + dx / 2, y, { steps: 4 })
  await page.mouse.move(x + dx, y, { steps: 4 })
  await page.mouse.up()
}

test('deck tabs are a vertical list that Up and Down walk through', async ({ page }) => {
  await expect(page.getByTestId('features').getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical')
  await tab(page, 'seamless').focus()
  await page.keyboard.press('ArrowDown')
  await expect(tab(page, 'layouts')).toHaveAttribute('aria-selected', 'true')
  await expect(tab(page, 'layouts')).toBeFocused()
  await page.keyboard.press('ArrowUp')
  await expect(tab(page, 'seamless')).toHaveAttribute('aria-selected', 'true')
  await expect(tab(page, 'seamless')).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(tab(page, 'layouts')).toHaveAttribute('aria-selected', 'true')
})

test('deck tabs report a horizontal list at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await expect(page.getByTestId('features').getByRole('tablist')).toHaveAttribute('aria-orientation', 'horizontal')
})

test('the pause button keeps its name and reports its state as pressed', async ({ page }) => {
  const pause = page.getByTestId('features').getByRole('button', { name: 'Pause slideshow' })
  await expect(pause).toHaveAttribute('aria-pressed', 'false')
  await pause.click()
  await expect(pause).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('features').getByRole('button', { name: 'Play slideshow' })).toHaveCount(0)
})

test('pausing the deck freezes the animations inside the front card', async ({ page }) => {
  await tab(page, 'preview').click()
  const dot = page.locator('#deck-card-preview .deck-phone__dots span').first()
  const playState = () => dot.evaluate((el) => getComputedStyle(el).animationPlayState)
  await expect.poll(playState).toBe('running')
  await page.getByTestId('features').getByRole('button', { name: 'Pause slideshow' }).click()
  await expect.poll(playState).toBe('paused')
  await page.getByTestId('features').getByRole('button', { name: 'Pause slideshow' }).click()
  await expect.poll(playState).toBe('running')
})

test('reduced motion keeps the front card still and hides the pause button', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await tab(page, 'preview').click()
  const dot = page.locator('#deck-card-preview .deck-phone__dots span').first()
  await expect.poll(() => dot.evaluate((el) => getComputedStyle(el).animationName)).toBe('none')
  await expect(page.getByTestId('features').getByRole('button', { name: 'Pause slideshow' })).toHaveCount(0)
})

test('swiping left goes to the next card and swiping right to the previous', async ({ page }) => {
  await expect(tab(page, 'seamless')).toHaveAttribute('aria-selected', 'true')
  await swipe(page, -160)
  await expect(tab(page, 'layouts')).toHaveAttribute('aria-selected', 'true')
  await expect(page.locator('#deck-card-layouts')).toHaveClass(/is-front/)
  await swipe(page, 160)
  await expect(tab(page, 'seamless')).toHaveAttribute('aria-selected', 'true')
  await swipe(page, 160)
  await expect(tab(page, 'export')).toHaveAttribute('aria-selected', 'true')
})
