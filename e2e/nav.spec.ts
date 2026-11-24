import { expect, test } from '@playwright/test'
import { resetDb } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
})

test('hero sparkles come to rest within five seconds', async ({ page }) => {
  const ends = await page.locator('.hero__sparkle').evaluateAll((els) =>
    els.map((el) => {
      const [a] = el.getAnimations()
      return a ? Number(a.effect!.getComputedTiming().endTime) : -1
    }),
  )
  expect(ends).toHaveLength(4)
  for (const end of ends) {
    expect(end).toBeGreaterThan(0)
    expect(end).toBeLessThanOrEqual(5000)
  }
})

test('hero stickers come to rest within five seconds', async ({ page }) => {
  const ends = await page.locator('.hero__sticker').evaluateAll((els) =>
    els.map((el) => {
      const [a] = el.getAnimations()
      return a ? Number(a.effect!.getComputedTiming().endTime) : -1
    }),
  )
  expect(ends).toHaveLength(2)
  for (const end of ends) {
    expect(end).toBeGreaterThan(0)
    expect(end).toBeLessThanOrEqual(5000)
  }
})

test('hero sparkles stay still with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect(await page.locator('.hero__sparkle').evaluateAll((els) => els.map((el) => el.getAnimations().length))).toEqual([0, 0, 0, 0])
})

test('nav count and call to action styles stay inside the pill nav', async ({ page }) => {
  const styles = await page.evaluate(() => {
    const read = (el: Element) => {
      const s = getComputedStyle(el)
      return { background: s.backgroundColor, border: s.borderTopWidth, weight: s.fontWeight }
    }
    const stray = ['topnav__count', 'topnav__cta'].map((name) => {
      const el = document.createElement('span')
      el.className = name
      document.body.append(el)
      const out = read(el)
      el.remove()
      return out
    })
    return { stray, count: read(document.querySelector('.pillnav .topnav__count')!), cta: read(document.querySelector('.pillnav .topnav__cta')!) }
  })
  for (const s of styles.stray) expect(s).toEqual({ background: 'rgba(0, 0, 0, 0)', border: '0px', weight: '400' })
  expect(styles.count.background).not.toBe('rgba(0, 0, 0, 0)')
  expect(styles.count.weight).toBe('800')
  expect(styles.cta.background).not.toBe('rgba(0, 0, 0, 0)')
  expect(styles.cta.border).toBe('2px')
  expect(styles.cta.weight).toBe('750')
})

test('start creating during an import points at the progress instead of starting another', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('new-with-photos').click()
  await (await chooser).setFiles(Array.from({ length: 20 }, () => 'tests/fixtures/big.jpg'))
  await expect(page.getByTestId('import-progress')).toBeVisible()
  let choosers = 0
  page.on('filechooser', () => choosers++)
  await page.getByTestId('start-creating').click()
  await expect(page.getByTestId('import-progress')).toBeFocused()
  await expect(page.getByTestId('import-progress')).toContainText('of 20')
  await expect(page).toHaveURL(/\/p\//, { timeout: 30_000 })
  expect(choosers).toBe(0)
  expect(errors).toEqual([])
})

test('the closing band during an import points at the progress instead of starting another', async ({ page }) => {
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('new-with-photos').click()
  await (await chooser).setFiles(Array.from({ length: 20 }, () => 'tests/fixtures/big.jpg'))
  await expect(page.getByTestId('import-progress')).toBeVisible()
  await page.getByTestId('cta-photos').click()
  await expect(page.getByTestId('import-progress')).toBeFocused()
  await expect(page).toHaveURL(/\/p\//, { timeout: 30_000 })
})
